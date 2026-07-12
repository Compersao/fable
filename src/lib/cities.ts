import municipiosData from "@/data/municipios.json";

export type City = { name: string; uf: string };

/** Tuplas [nome, uf] vindas do IBGE (5.571 municípios). */
const MUNICIPIOS = municipiosData as [string, string][];

const CAPITAL_KEYS = new Set([
  "Rio Branco|AC", "Maceió|AL", "Macapá|AP", "Manaus|AM", "Salvador|BA",
  "Fortaleza|CE", "Brasília|DF", "Vitória|ES", "Goiânia|GO", "São Luís|MA",
  "Cuiabá|MT", "Campo Grande|MS", "Belo Horizonte|MG", "Belém|PA",
  "João Pessoa|PB", "Curitiba|PR", "Recife|PE", "Teresina|PI",
  "Rio de Janeiro|RJ", "Natal|RN", "Porto Alegre|RS", "Porto Velho|RO",
  "Boa Vista|RR", "Florianópolis|SC", "São Paulo|SP", "Aracaju|SE", "Palmas|TO",
]);

export function normalizeText(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .trim();
}

export function isCapital(name: string, uf: string): boolean {
  return CAPITAL_KEYS.has(`${name}|${uf}`);
}

let validKeys: Set<string> | null = null;
function getValidKeys(): Set<string> {
  if (!validKeys) {
    validKeys = new Set(MUNICIPIOS.map(([n, u]) => `${n}|${u}`));
  }
  return validKeys;
}

export function isValidCity(name: string, uf: string): boolean {
  return getValidKeys().has(`${name}|${uf}`);
}

export function searchCities(query: string, limit = 8): City[] {
  const q = normalizeText(query);
  if (q.length < 2) return [];

  const prefix: City[] = [];
  const contains: City[] = [];
  for (const [name, uf] of MUNICIPIOS) {
    const n = normalizeText(name);
    if (n.startsWith(q)) prefix.push({ name, uf });
    else if (n.includes(q)) contains.push({ name, uf });
    if (prefix.length >= limit * 4) break;
  }
  const boost = (c: City) => (isCapital(c.name, c.uf) ? 0 : 1);
  prefix.sort((a, b) => boost(a) - boost(b) || a.name.localeCompare(b.name, "pt-BR"));
  return [...prefix, ...contains].slice(0, limit);
}

export function cityToSlug(name: string, uf: string): string {
  const base = normalizeText(name)
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `${base}-${uf.toLowerCase()}`;
}

let slugIndex: Map<string, City> | null = null;
export function findCityBySlug(slug: string): City | null {
  if (!slugIndex) {
    slugIndex = new Map();
    for (const [name, uf] of MUNICIPIOS) {
      slugIndex.set(cityToSlug(name, uf), { name, uf });
    }
  }
  return slugIndex.get(slug) ?? null;
}

/** Resolve um palpite vindo da geolocalização por IP para um município válido. */
export function matchDetectedCity(name: string, uf?: string): City | null {
  const n = normalizeText(name);
  const candidates = MUNICIPIOS.filter(([m]) => normalizeText(m) === n);
  if (candidates.length === 0) return null;
  if (uf) {
    const exact = candidates.find(([, u]) => u.toLowerCase() === uf.toLowerCase());
    if (exact) return { name: exact[0], uf: exact[1] };
  }
  if (candidates.length === 1) {
    return { name: candidates[0][0], uf: candidates[0][1] };
  }
  const capital = candidates.find(([m, u]) => isCapital(m, u));
  if (capital) return { name: capital[0], uf: capital[1] };
  return null;
}
