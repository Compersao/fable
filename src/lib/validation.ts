import { isValidCity } from "./cities";

export type SignupInput = {
  email?: unknown;
  cityName?: unknown;
  cityUf?: unknown;
  guideInterest?: unknown;
  origin?: unknown;
  /** Honeypot: humanos nunca preenchem este campo. */
  website?: unknown;
};

export type SignupData = {
  email: string;
  cityName: string;
  cityUf: string;
  guideInterest: boolean;
  origin: string | null;
};

export type SignupValidation =
  | { ok: true; data: SignupData }
  | { ok: false; error: "invalid_email" | "invalid_city" }
  | { ok: false; error: "bot_detected" };

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateEmail(email: string): boolean {
  return email.length <= 254 && EMAIL_RE.test(email);
}

const ALLOWED_ORIGINS = new Set(["instagram", "whatsapp", "outro"]);

export function validateSignup(input: SignupInput): SignupValidation {
  if (typeof input.website === "string" && input.website.trim() !== "") {
    return { ok: false, error: "bot_detected" };
  }

  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  if (!validateEmail(email)) {
    return { ok: false, error: "invalid_email" };
  }

  const cityName = typeof input.cityName === "string" ? input.cityName.trim() : "";
  const cityUf = typeof input.cityUf === "string" ? input.cityUf.trim().toUpperCase() : "";
  if (!cityName || !/^[A-Z]{2}$/.test(cityUf) || !isValidCity(cityName, cityUf)) {
    return { ok: false, error: "invalid_city" };
  }

  const rawOrigin = typeof input.origin === "string" ? input.origin.trim().toLowerCase() : "";
  const origin = ALLOWED_ORIGINS.has(rawOrigin) ? rawOrigin : null;

  return {
    ok: true,
    data: {
      email,
      cityName,
      cityUf,
      guideInterest: input.guideInterest === true,
      origin,
    },
  };
}
