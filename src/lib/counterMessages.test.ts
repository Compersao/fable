import { describe, expect, it } from "vitest";
import { cityTierMessage, nationalCounter, skyHeadline, weeklyNote } from "./counterMessages";

describe("cityTierMessage — faixas da Fase 0", () => {
  it("0–9: celebra chegar primeiro, sem número", () => {
    for (const n of [0, 1, 5, 9]) {
      const msg = cityTierMessage(n, "Brasília");
      expect(msg).toContain("primeiras estrelas");
      expect(msg).not.toMatch(/\d/);
    }
  });

  it("10–49: em formação, sem número", () => {
    for (const n of [10, 25, 49]) {
      const msg = cityTierMessage(n, "Brasília");
      expect(msg).toContain("se formando");
      expect(msg).not.toMatch(/\d/);
    }
  });

  it("50–99: em formação, com número", () => {
    const msg = cityTierMessage(72, "Recife");
    expect(msg).toContain("72");
    expect(msg).toContain("se formando");
  });

  it("100+: caminho aberto para estrelas-guia, com número", () => {
    const msg = cityTierMessage(143, "São Paulo");
    expect(msg).toContain("143");
    expect(msg).toContain("estrelas-guia");
  });

  it("nunca renderiza 0 ou 1 como número", () => {
    for (let n = 0; n <= 120; n++) {
      const msg = cityTierMessage(n, "Cidade");
      expect(msg).not.toMatch(/(^|\s)[01](\s|\.|,|$)/);
    }
  });
});

describe("nationalCounter", () => {
  it("abaixo de 10 esconde o número", () => {
    for (const n of [0, 1, 9]) {
      const c = nationalCounter(n);
      expect(c.showNumber).toBe(false);
      expect(c.number).toBeNull();
      expect(c.message).toContain("primeiras estrelas");
    }
  });

  it("a partir de 10 mostra o número", () => {
    const c = nationalCounter(10);
    expect(c.showNumber).toBe(true);
    expect(c.number).toBe(10);
  });
});

describe("skyHeadline", () => {
  it("vazio: convite para ser a primeira", () => {
    expect(skyHeadline(0, "Palmas")).toContain("Você pode ser a primeira");
  });

  it("uma estrela: não expõe o número 1", () => {
    const msg = skyHeadline(1, "Palmas");
    expect(msg).not.toContain("1");
    expect(msg).toContain("começando");
  });

  it("duas ou mais: contagem direta", () => {
    expect(skyHeadline(42, "Belo Horizonte")).toBe("42 estrelas em Belo Horizonte");
  });
});

describe("weeklyNote", () => {
  it("esconde 0 e 1", () => {
    expect(weeklyNote(0)).toBeNull();
    expect(weeklyNote(1)).toBeNull();
  });

  it("mostra a partir de 2", () => {
    expect(weeklyNote(7)).toBe("7 novas esta semana");
  });
});
