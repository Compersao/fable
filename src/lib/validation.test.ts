import { describe, expect, it } from "vitest";
import { validateEmail, validateSignup } from "./validation";

describe("validateEmail", () => {
  it("aceita formatos comuns", () => {
    expect(validateEmail("pessoa@exemplo.com")).toBe(true);
    expect(validateEmail("nome.sobrenome+tag@sub.dominio.com.br")).toBe(true);
  });

  it("rejeita formatos inválidos", () => {
    expect(validateEmail("")).toBe(false);
    expect(validateEmail("sem-arroba")).toBe(false);
    expect(validateEmail("a@b")).toBe(false);
    expect(validateEmail("a b@c.com")).toBe(false);
  });
});

describe("validateSignup", () => {
  const valid = {
    email: "Pessoa@Exemplo.com",
    cityName: "Brasília",
    cityUf: "df",
    guideInterest: true,
    website: "",
  };

  it("normaliza e aceita entrada válida", () => {
    const result = validateSignup(valid);
    expect(result.ok).toBe(true);
    if (result.ok) {
      expect(result.data.email).toBe("pessoa@exemplo.com");
      expect(result.data.cityUf).toBe("DF");
      expect(result.data.guideInterest).toBe(true);
      expect(result.data.origin).toBeNull();
    }
  });

  it("detecta honeypot preenchido", () => {
    const result = validateSignup({ ...valid, website: "http://spam.example" });
    expect(result).toEqual({ ok: false, error: "bot_detected" });
  });

  it("rejeita e-mail inválido", () => {
    const result = validateSignup({ ...valid, email: "nope" });
    expect(result).toEqual({ ok: false, error: "invalid_email" });
  });

  it("rejeita cidade fora da lista do IBGE", () => {
    const result = validateSignup({ ...valid, cityName: "Springfield", cityUf: "SP" });
    expect(result).toEqual({ ok: false, error: "invalid_city" });
  });

  it("só aceita origens conhecidas", () => {
    const ok = validateSignup({ ...valid, origin: "instagram" });
    expect(ok.ok && ok.data.origin).toBe("instagram");
    const weird = validateSignup({ ...valid, origin: "<script>" });
    expect(weird.ok && weird.data.origin).toBeNull();
  });
});
