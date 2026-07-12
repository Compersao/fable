import type { Metadata } from "next";
import Link from "next/link";
import StarField from "@/components/StarField";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { cityToSlug } from "@/lib/cities";
import { nationalCounter, weeklyNote } from "@/lib/counterMessages";
import { getStore } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Todas as galáxias",
  description:
    "A constelação do Brasil não-monogâmico, cidade por cidade. Estrelas anônimas, comunidade real.",
};

export default function NationalConstellationPage() {
  const store = getStore();
  const total = store.getNationalCount();
  const national = nationalCounter(total);
  const weekly = weeklyNote(store.getNationalWeeklyCount());
  const cities = store.getCityAggregates();

  return (
    <div className="page">
      <StarField />
      <SiteHeader />

      <main className="sky-page">
        <div className="container">
          <div className="sky-head">
            <div>
              <span className="kicker">O universo não-mono brasileiro</span>
              <h1>
                {national.showNumber
                  ? `${national.number!.toLocaleString("pt-BR")} ${national.message}`
                  : national.message}
              </h1>
            </div>
            {weekly && (
              <div className="sky-meta">
                <span>✦ {weekly}</span>
              </div>
            )}
          </div>

          {cities.length === 0 ? (
            <div className="sky-frame">
              <div className="sky-empty">
                <span className="kicker">Céu limpo</span>
                <h2 className="display">A primeira estrela ainda não acendeu.</h2>
                <p>O universo não-mono é maior do que você imagina — ele só ainda não apareceu.</p>
                <Link className="btn btn-primary" style={{ width: "auto" }} href="/">
                  Reservar minha estrela ✦
                </Link>
              </div>
            </div>
          ) : (
            <ul className="galaxy-list">
              {cities.map((c) => (
                <li key={`${c.cityName}-${c.cityUf}`}>
                  <Link className="galaxy-card" href={`/constelacao/${cityToSlug(c.cityName, c.cityUf)}`}>
                    <span className="name">
                      {c.cityName}
                      <span className="uf">{c.cityUf}</span>
                    </span>
                    <span className="count">
                      {c.count >= 2 ? c.count : "✦"}
                      <span className="label">{c.count >= 2 ? "estrelas" : "acendendo"}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          )}

          <div className="sky-footer">
            <p className="muted small">
              Contagens anônimas por cidade. Ninguém aparece individualmente — a constelação
              mostra presença, não pessoas.
            </p>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
