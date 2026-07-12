/**
 * Céu de fundo — carta celeste discreta.
 * Determinístico (sem Math.random) para render idêntico em servidor e cliente.
 */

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

const W = 1440;
const H = 900;

function buildStars() {
  const rand = mulberry32(20260712);
  const stars: { x: number; y: number; r: number; o: number; tw: boolean; d: number }[] = [];
  for (let i = 0; i < 140; i++) {
    stars.push({
      x: Math.round(rand() * W),
      y: Math.round(rand() * H),
      r: rand() < 0.12 ? 1.6 + rand() : 0.5 + rand() * 0.8,
      o: 0.15 + rand() * 0.55,
      tw: rand() < 0.3,
      d: Math.round(rand() * 60) / 10,
    });
  }
  return stars;
}

const STARS = buildStars();

export default function StarField() {
  return (
    <div className="starfield" aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice">
        {/* linhas de carta celeste */}
        <circle className="chart-line" cx={W * 0.82} cy={H * 0.16} r={190} strokeDasharray="2 7" />
        <circle className="chart-line" cx={W * 0.82} cy={H * 0.16} r={128} />
        <circle className="chart-line" cx={W * 0.1} cy={H * 0.86} r={230} strokeDasharray="2 7" />
        <path className="chart-line" d={`M0 ${H * 0.32} Q ${W * 0.5} ${H * 0.22} ${W} ${H * 0.4}`} strokeDasharray="1 9" />
        <path className="chart-line" d={`M0 ${H * 0.72} Q ${W * 0.45} ${H * 0.86} ${W} ${H * 0.66}`} strokeDasharray="1 9" />
        <text className="chart-label" x={W * 0.82} y={H * 0.16 - 200} textAnchor="middle">
          DECL. +23°
        </text>
        <text className="chart-label" x={W * 0.055} y={H * 0.6}>
          MAG. 4.2
        </text>

        {STARS.map((s, i) => (
          <circle
            key={i}
            className={s.tw ? "bg-star twinkle" : "bg-star"}
            cx={s.x}
            cy={s.y}
            r={s.r}
            opacity={s.o}
            style={s.tw ? { animationDelay: `${s.d}s` } : undefined}
          />
        ))}
      </svg>
    </div>
  );
}
