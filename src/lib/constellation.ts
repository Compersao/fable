/**
 * Gerador determinístico de constelações.
 * A mesma cidade com o mesmo número de estrelas produz sempre o mesmo céu —
 * cada nova reserva acrescenta uma estrela em posição estável.
 * Estrelas são anônimas: apenas posição, tamanho e brilho. Nada de dados pessoais.
 */

export type Star = {
  x: number;
  y: number;
  r: number;
  brightness: number;
  twinkleDelay: number;
};

export type Edge = [number, number];

export type Constellation = {
  width: number;
  height: number;
  stars: Star[];
  edges: Edge[];
  /** Total real de estrelas (pode ser maior que as renderizadas). */
  total: number;
  rendered: number;
};

export const SKY_WIDTH = 1000;
export const SKY_HEIGHT = 620;
export const MAX_RENDERED = 400;

/** Hash xmur3 → semente de 32 bits a partir de uma string. */
function xmur3(str: string): () => number {
  let h = 1779033703 ^ str.length;
  for (let i = 0; i < str.length; i++) {
    h = Math.imul(h ^ str.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return (h ^= h >>> 16) >>> 0;
  };
}

/** PRNG mulberry32 — rápido e determinístico. */
function mulberry32(seed: number): () => number {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateConstellation(seedKey: string, total: number): Constellation {
  const rendered = Math.min(Math.max(total, 0), MAX_RENDERED);
  const seed = xmur3(seedKey)();
  const rand = mulberry32(seed);

  const margin = 42;
  const w = SKY_WIDTH - margin * 2;
  const h = SKY_HEIGHT - margin * 2;

  // Distância mínima entre estrelas encolhe conforme o céu enche.
  const area = w * h;
  const minDist = Math.max(14, Math.sqrt(area / Math.max(rendered, 1)) * 0.55);
  const minDistSq = minDist * minDist;

  const stars: Star[] = [];
  for (let i = 0; i < rendered; i++) {
    let x = 0;
    let y = 0;
    let placed = false;
    for (let attempt = 0; attempt < 24; attempt++) {
      x = margin + rand() * w;
      y = margin + rand() * h;
      let clear = true;
      for (const s of stars) {
        const dx = s.x - x;
        const dy = s.y - y;
        if (dx * dx + dy * dy < minDistSq) {
          clear = false;
          break;
        }
      }
      if (clear) {
        placed = true;
        break;
      }
    }
    if (!placed) {
      // céu cheio: aceita a última tentativa mesmo próxima
    }
    const bright = rand() < 1 / 12;
    stars.push({
      x: Math.round(x * 10) / 10,
      y: Math.round(y * 10) / 10,
      r: bright ? 2.6 + rand() * 1.4 : 1.1 + rand() * 1.1,
      brightness: bright ? 0.9 + rand() * 0.1 : 0.35 + rand() * 0.45,
      twinkleDelay: Math.round(rand() * 8000) / 1000,
    });
  }

  const edges = buildConstellationEdges(stars);

  return {
    width: SKY_WIDTH,
    height: SKY_HEIGHT,
    stars,
    edges,
    total,
    rendered,
  };
}

/**
 * Liga as estrelas com uma árvore geradora mínima (Prim) e descarta as
 * arestas mais longas — o resultado são cadeias orgânicas, como cartas celestes.
 */
function buildConstellationEdges(stars: Star[]): Edge[] {
  const n = stars.length;
  if (n < 2) return [];

  const inTree = new Array<boolean>(n).fill(false);
  const dist = new Array<number>(n).fill(Infinity);
  const parent = new Array<number>(n).fill(-1);
  dist[0] = 0;

  const mst: { a: number; b: number; d: number }[] = [];
  for (let iter = 0; iter < n; iter++) {
    let u = -1;
    let best = Infinity;
    for (let i = 0; i < n; i++) {
      if (!inTree[i] && dist[i] < best) {
        best = dist[i];
        u = i;
      }
    }
    if (u === -1) break;
    inTree[u] = true;
    if (parent[u] !== -1) {
      mst.push({ a: parent[u], b: u, d: dist[u] });
    }
    for (let v = 0; v < n; v++) {
      if (inTree[v] || v === u) continue;
      const dx = stars[u].x - stars[v].x;
      const dy = stars[u].y - stars[v].y;
      const d = dx * dx + dy * dy;
      if (d < dist[v]) {
        dist[v] = d;
        parent[v] = u;
      }
    }
  }

  // Mantém só as arestas curtas (70%) para formar grupos de constelações.
  mst.sort((e1, e2) => e1.d - e2.d);
  const keep = Math.max(1, Math.floor(mst.length * 0.7));
  return mst.slice(0, keep).map((e) => [e.a, e.b] as Edge);
}
