import { describe, expect, it } from "vitest";
import {
  cityToSlug,
  findCityBySlug,
  isValidCity,
  matchDetectedCity,
  normalizeText,
  searchCities,
} from "./cities";

describe("normalizeText", () => {
  it("remove acentos e caixa", () => {
    expect(normalizeText("São Paulo")).toBe("sao paulo");
    expect(normalizeText("BRASÍLIA")).toBe("brasilia");
    expect(normalizeText("  Belém ")).toBe("belem");
  });
});

describe("searchCities", () => {
  it("encontra sem acento", () => {
    const results = searchCities("brasilia");
    expect(results[0]).toEqual({ name: "Brasília", uf: "DF" });
  });

  it("prioriza capitais no empate de prefixo", () => {
    const results = searchCities("sao paulo");
    expect(results[0]).toEqual({ name: "São Paulo", uf: "SP" });
  });

  it("exige pelo menos 2 caracteres", () => {
    expect(searchCities("a")).toEqual([]);
  });

  it("limita resultados", () => {
    expect(searchCities("santa", 5).length).toBeLessThanOrEqual(5);
  });
});

describe("isValidCity", () => {
  it("aceita municípios reais e rejeita inventados", () => {
    expect(isValidCity("Belo Horizonte", "MG")).toBe(true);
    expect(isValidCity("Cidade Inventada", "XX")).toBe(false);
    expect(isValidCity("São Paulo", "MG")).toBe(false);
  });
});

describe("cityToSlug / findCityBySlug", () => {
  it("faz ida e volta", () => {
    const slug = cityToSlug("São Paulo", "SP");
    expect(slug).toBe("sao-paulo-sp");
    expect(findCityBySlug(slug)).toEqual({ name: "São Paulo", uf: "SP" });
  });

  it("trata apóstrofos e espaços", () => {
    const slug = cityToSlug("Alta Floresta D'Oeste", "RO");
    expect(slug).toBe("alta-floresta-doeste-ro");
    expect(findCityBySlug(slug)).toEqual({ name: "Alta Floresta D'Oeste", uf: "RO" });
  });

  it("retorna null para slug desconhecido", () => {
    expect(findCityBySlug("atlantida-zz")).toBeNull();
  });
});

describe("matchDetectedCity", () => {
  it("resolve com UF", () => {
    expect(matchDetectedCity("Sao Paulo", "SP")).toEqual({ name: "São Paulo", uf: "SP" });
  });

  it("desambigua para a capital sem UF", () => {
    expect(matchDetectedCity("São Paulo")).toEqual({ name: "São Paulo", uf: "SP" });
  });

  it("retorna null para nome desconhecido", () => {
    expect(matchDetectedCity("Gotham")).toBeNull();
  });
});
