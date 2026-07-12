import { describe, expect, it } from "vitest";
import { generateConstellation, MAX_RENDERED, SKY_HEIGHT, SKY_WIDTH } from "./constellation";

describe("generateConstellation", () => {
  it("é determinística: mesma cidade e contagem → mesmo céu", () => {
    const a = generateConstellation("Brasília|DF", 40);
    const b = generateConstellation("Brasília|DF", 40);
    expect(JSON.stringify(a)).toBe(JSON.stringify(b));
  });

  it("cidades diferentes → céus diferentes", () => {
    const a = generateConstellation("Brasília|DF", 40);
    const b = generateConstellation("São Paulo|SP", 40);
    expect(JSON.stringify(a.stars)).not.toBe(JSON.stringify(b.stars));
  });

  it("estrelas crescem com a contagem e posições antigas permanecem", () => {
    const before = generateConstellation("Recife|PE", 10);
    const after = generateConstellation("Recife|PE", 11);
    expect(after.stars.length).toBe(11);
    for (let i = 0; i < 10; i++) {
      expect(after.stars[i].x).toBe(before.stars[i].x);
      expect(after.stars[i].y).toBe(before.stars[i].y);
    }
  });

  it("posições ficam dentro do viewBox", () => {
    const sky = generateConstellation("Curitiba|PR", 200);
    for (const s of sky.stars) {
      expect(s.x).toBeGreaterThanOrEqual(0);
      expect(s.x).toBeLessThanOrEqual(SKY_WIDTH);
      expect(s.y).toBeGreaterThanOrEqual(0);
      expect(s.y).toBeLessThanOrEqual(SKY_HEIGHT);
    }
  });

  it("respeita o teto de renderização mantendo o total real", () => {
    const sky = generateConstellation("São Paulo|SP", 5000);
    expect(sky.rendered).toBe(MAX_RENDERED);
    expect(sky.stars.length).toBe(MAX_RENDERED);
    expect(sky.total).toBe(5000);
  });

  it("arestas referenciam estrelas existentes", () => {
    const sky = generateConstellation("Salvador|BA", 60);
    for (const [a, b] of sky.edges) {
      expect(a).toBeGreaterThanOrEqual(0);
      expect(a).toBeLessThan(60);
      expect(b).toBeGreaterThanOrEqual(0);
      expect(b).toBeLessThan(60);
    }
    expect(sky.edges.length).toBeGreaterThan(0);
    expect(sky.edges.length).toBeLessThan(60);
  });

  it("céu vazio e céu de uma estrela não têm arestas", () => {
    expect(generateConstellation("Palmas|TO", 0).edges).toEqual([]);
    expect(generateConstellation("Palmas|TO", 1).edges).toEqual([]);
  });
});
