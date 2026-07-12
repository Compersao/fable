import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { StarStore } from "./db";

let store: StarStore;

beforeEach(() => {
  store = new StarStore(":memory:");
});

afterEach(() => {
  store.close();
});

const base = {
  email: "a@exemplo.com",
  cityName: "Brasília",
  cityUf: "DF",
  guideInterest: false,
  origin: null as string | null,
};

describe("StarStore", () => {
  it("insere e devolve contagens atualizadas", () => {
    const r1 = store.addStar(base);
    expect(r1.ok).toBe(true);
    if (r1.ok) {
      expect(r1.cityCount).toBe(1);
      expect(r1.nationalCount).toBe(1);
    }

    const r2 = store.addStar({ ...base, email: "b@exemplo.com" });
    if (r2.ok) {
      expect(r2.cityCount).toBe(2);
      expect(r2.nationalCount).toBe(2);
    }
  });

  it("bloqueia e-mail duplicado, inclusive com caixa diferente", () => {
    store.addStar(base);
    const dup = store.addStar({ ...base, email: "A@EXEMPLO.COM" });
    expect(dup).toEqual({ ok: false, error: "duplicate_email" });
    expect(store.getNationalCount()).toBe(1);
  });

  it("agrega por cidade em ordem decrescente", () => {
    store.addStar(base);
    store.addStar({ ...base, email: "b@exemplo.com", cityName: "São Paulo", cityUf: "SP" });
    store.addStar({ ...base, email: "c@exemplo.com", cityName: "São Paulo", cityUf: "SP" });
    const agg = store.getCityAggregates();
    expect(agg[0]).toEqual({ cityName: "São Paulo", cityUf: "SP", count: 2 });
    expect(agg[1]).toEqual({ cityName: "Brasília", cityUf: "DF", count: 1 });
  });

  it("conta estrelas-guia", () => {
    store.addStar(base);
    store.addStar({ ...base, email: "b@exemplo.com", guideInterest: true });
    expect(store.getGuideCount()).toBe(1);
  });

  it("contagem semanal inclui cadastros recentes", () => {
    store.addStar(base);
    expect(store.getCityWeeklyCount("Brasília", "DF")).toBe(1);
    expect(store.getNationalWeeklyCount()).toBe(1);
  });

  it("cidades distintas não se misturam", () => {
    store.addStar(base);
    expect(store.getCityCount("Brasília", "DF")).toBe(1);
    expect(store.getCityCount("São Paulo", "SP")).toBe(0);
  });
});
