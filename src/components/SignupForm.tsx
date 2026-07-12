"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import type { City } from "@/lib/cities";

type CityMode = "detecting" | "detected" | "search";

type Feedback =
  | { kind: "error"; text: string }
  | { kind: "duplicate"; citySlug: string }
  | null;

/** Carrega a base de municípios só quando necessária (chunk separado). */
type CitiesLib = typeof import("@/lib/cities");
let citiesLibPromise: Promise<CitiesLib> | null = null;
function loadCitiesLib(): Promise<CitiesLib> {
  if (!citiesLibPromise) citiesLibPromise = import("@/lib/cities");
  return citiesLibPromise;
}

async function detectCity(signal: AbortSignal): Promise<City | null> {
  try {
    const res = await fetch("https://ipwho.is/?fields=city,region_code,country_code,success", {
      signal,
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      success?: boolean;
      city?: string;
      region_code?: string;
      country_code?: string;
    };
    if (!data.success || data.country_code !== "BR" || !data.city) return null;
    const lib = await loadCitiesLib();
    return lib.matchDetectedCity(data.city, data.region_code);
  } catch {
    return null;
  }
}

export default function SignupForm() {
  const router = useRouter();
  const listboxId = useId();

  const [email, setEmail] = useState("");
  const [emailError, setEmailError] = useState<string | null>(null);
  const [city, setCity] = useState<City | null>(null);
  const [cityMode, setCityMode] = useState<CityMode>("detecting");
  const [cityQuery, setCityQuery] = useState("");
  const [options, setOptions] = useState<City[]>([]);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [guide, setGuide] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const originRef = useRef<string | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const raw = (params.get("ref") || params.get("utm_source") || "").toLowerCase();
    if (raw.includes("instagram") || raw === "ig") originRef.current = "instagram";
    else if (raw.includes("whatsapp") || raw === "wa") originRef.current = "whatsapp";
    else if (raw) originRef.current = "outro";

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    detectCity(controller.signal)
      .then((detected) => {
        if (detected) {
          setCity(detected);
          setCityMode("detected");
        } else {
          setCityMode("search");
        }
      })
      .finally(() => clearTimeout(timer));
    return () => {
      controller.abort();
      clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (cityMode !== "search") return;
    let cancelled = false;
    if (cityQuery.trim().length < 2) {
      setOptions([]);
      setActiveIndex(-1);
      return;
    }
    loadCitiesLib().then((lib) => {
      if (cancelled) return;
      setOptions(lib.searchCities(cityQuery, 8));
      setActiveIndex(0);
    });
    return () => {
      cancelled = true;
    };
  }, [cityQuery, cityMode]);

  function chooseCity(option: City) {
    setCity(option);
    setCityMode("detected");
    setCityQuery("");
    setOptions([]);
    setActiveIndex(-1);
  }

  function openSearch() {
    setCity(null);
    setCityMode("search");
    setTimeout(() => searchInputRef.current?.focus(), 0);
  }

  function onSearchKeyDown(e: React.KeyboardEvent<HTMLInputElement>) {
    if (options.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % options.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + options.length) % options.length);
    } else if (e.key === "Enter") {
      if (activeIndex >= 0) {
        e.preventDefault();
        chooseCity(options[activeIndex]);
      }
    } else if (e.key === "Escape") {
      setOptions([]);
      setActiveIndex(-1);
    }
  }

  function validateEmailField(): boolean {
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
    setEmailError(ok ? null : "Confira o formato do e-mail.");
    return ok;
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFeedback(null);

    if (!validateEmailField()) return;
    if (!city) {
      setFeedback({ kind: "error", text: "Escolha sua cidade para reservar a estrela." });
      return;
    }

    const form = e.currentTarget;
    const honeypot = (form.elements.namedItem("website") as HTMLInputElement | null)?.value ?? "";

    setSubmitting(true);
    try {
      const res = await fetch("/api/estrelas", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: email.trim(),
          cityName: city.name,
          cityUf: city.uf,
          guideInterest: guide,
          origin: originRef.current,
          website: honeypot,
        }),
      });

      const data = (await res.json()) as { ok?: boolean; error?: string; citySlug?: string };

      if (res.ok && data.ok && data.citySlug) {
        try {
          sessionStorage.setItem("constelacao:nova", data.citySlug);
        } catch {
          // sessionStorage indisponível não impede o fluxo
        }
        router.push(`/reservada?cidade=${encodeURIComponent(data.citySlug)}`);
        return;
      }

      if (res.status === 409 && data.error === "duplicate_email" && data.citySlug) {
        setFeedback({ kind: "duplicate", citySlug: data.citySlug });
      } else if (data.error === "invalid_email") {
        setEmailError("Confira o formato do e-mail.");
      } else if (data.error === "invalid_city") {
        setFeedback({ kind: "error", text: "Escolha uma cidade da lista." });
      } else if (res.status === 429) {
        setFeedback({ kind: "error", text: "Muitas tentativas. Aguarde um minuto e tente de novo." });
      } else {
        setFeedback({ kind: "error", text: "Não foi possível reservar agora. Tente novamente." });
      }
    } catch {
      setFeedback({ kind: "error", text: "Falha de conexão. Verifique sua internet e tente de novo." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form className="form-card" onSubmit={onSubmit} noValidate>
      <div className="form-card-head">
        <span className="kicker">Junte-se à Constelação</span>
        <span className="star-divider" aria-hidden="true">
          ✦
        </span>
      </div>

      {feedback?.kind === "error" && (
        <p className="form-feedback error" role="alert">
          {feedback.text}
        </p>
      )}
      {feedback?.kind === "duplicate" && (
        <p className="form-feedback info" role="status">
          Este e-mail já está na lista — sua estrela segue reservada.{" "}
          <a href={`/constelacao/${feedback.citySlug}`}>Ver a constelação</a>
        </p>
      )}

      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (emailError) setEmailError(null);
          }}
          onBlur={() => {
            if (email.trim() !== "") validateEmailField();
          }}
          aria-invalid={emailError ? true : undefined}
          aria-describedby={emailError ? "email-error" : undefined}
          required
        />
        {emailError && (
          <p className="field-error" id="email-error">
            {emailError}
          </p>
        )}
      </div>

      <div className="field">
        <label htmlFor="cidade">Cidade</label>

        {cityMode === "detecting" && (
          <p className="field-hint" aria-live="polite">
            Procurando sua cidade no céu…
          </p>
        )}

        {cityMode === "detected" && city && (
          <div className="city-detected">
            <span className="city-chip">
              <span className="star" aria-hidden="true">
                ✦
              </span>
              {city.name}, {city.uf}
            </span>
            <button type="button" className="link-button" onClick={openSearch}>
              Não é sua cidade?
            </button>
          </div>
        )}

        {cityMode === "search" && (
          <div className="city-combobox">
            <input
              ref={searchInputRef}
              id="cidade"
              name="cidade"
              type="text"
              role="combobox"
              placeholder="Digite sua cidade"
              autoComplete="off"
              value={cityQuery}
              onChange={(e) => setCityQuery(e.target.value)}
              onKeyDown={onSearchKeyDown}
              aria-expanded={options.length > 0}
              aria-controls={listboxId}
              aria-autocomplete="list"
              aria-activedescendant={
                activeIndex >= 0 ? `${listboxId}-opt-${activeIndex}` : undefined
              }
            />
            {options.length > 0 && (
              <ul className="city-listbox" role="listbox" id={listboxId} aria-label="Cidades">
                {options.map((option, i) => (
                  <li
                    key={`${option.name}-${option.uf}`}
                    id={`${listboxId}-opt-${i}`}
                    role="option"
                    aria-selected={i === activeIndex}
                    onMouseDown={(e) => {
                      e.preventDefault();
                      chooseCity(option);
                    }}
                    onMouseEnter={() => setActiveIndex(i)}
                  >
                    <span>{option.name}</span>
                    <span className="uf">{option.uf}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      <label className="check-field">
        <input
          type="checkbox"
          name="guia"
          checked={guide}
          onChange={(e) => setGuide(e.target.checked)}
        />
        <span>
          <strong>Quero ser estrela-guia</strong> — testar a Constelação antes de todo mundo.
        </span>
      </label>

      <div className="hp-wrap" aria-hidden="true">
        <label htmlFor="website">Não preencha este campo</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button className="btn btn-primary" type="submit" disabled={submitting}>
        {submitting ? "Reservando…" : "Reservar minha estrela ✦"}
      </button>

      <p className="form-privacy">
        <span className="star" aria-hidden="true">
          ✦
        </span>
        Nunca mostramos seu endereço. Você escolhe como brilhar.
      </p>
      <p className="form-consent">
        Guardamos seu e-mail e cidade para mostrar que sua comunidade existe perto de você.{" "}
        <a href="/privacidade">Como cuidamos dos seus dados</a>
      </p>
    </form>
  );
}
