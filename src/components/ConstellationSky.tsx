import type { Constellation } from "@/lib/constellation";

type Props = {
  sky: Constellation;
  cityLabel: string;
  /** Realça a estrela mais recente (a de quem acabou de reservar). */
  highlightNewest?: boolean;
  animateLines?: boolean;
};

export default function ConstellationSky({
  sky,
  cityLabel,
  highlightNewest = false,
  animateLines = true,
}: Props) {
  const newestIndex = sky.stars.length - 1;

  return (
    <div className="sky-frame">
      <span className="sky-corner tl">Carta celeste · {cityLabel}</span>
      <span className="sky-corner br">
        {sky.total > sky.rendered
          ? `${sky.rendered} de ${sky.total} estrelas visíveis`
          : "Constelação viva"}
      </span>
      <svg
        viewBox={`0 0 ${sky.width} ${sky.height}`}
        role="img"
        aria-label={`Constelação de ${cityLabel}: ${sky.total} estrelas anônimas ligadas por linhas de constelação.`}
      >
        <defs>
          <radialGradient id="star-halo">
            <stop offset="0%" stopColor="rgba(232, 184, 87, 0.55)" />
            <stop offset="100%" stopColor="rgba(232, 184, 87, 0)" />
          </radialGradient>
        </defs>

        {sky.edges.map(([a, b], i) => {
          const s1 = sky.stars[a];
          const s2 = sky.stars[b];
          return (
            <line
              key={`e${i}`}
              className={animateLines ? "constellation-edge draw" : "constellation-edge"}
              x1={s1.x}
              y1={s1.y}
              x2={s2.x}
              y2={s2.y}
              style={animateLines ? { animationDelay: `${(i % 24) * 0.09}s` } : undefined}
            />
          );
        })}

        {sky.stars.map((s, i) => {
          const isNewest = highlightNewest && i === newestIndex;
          return (
            <g key={`s${i}`}>
              <circle cx={s.x} cy={s.y} r={s.r * 3.2} fill="url(#star-halo)" opacity={s.brightness * 0.55} />
              <circle
                className={s.brightness > 0.72 ? "sky-star-core twinkle" : "sky-star-core"}
                cx={s.x}
                cy={s.y}
                r={s.r}
                opacity={0.35 + s.brightness * 0.65}
                style={s.brightness > 0.72 ? { animationDelay: `${s.twinkleDelay}s` } : undefined}
              />
              {isNewest && (
                <>
                  <circle className="nova-ring" cx={s.x} cy={s.y} r={s.r + 7} />
                  <text
                    className="nova-label"
                    x={s.x + 14}
                    y={s.y + 4}
                    textAnchor={s.x > sky.width - 130 ? "end" : "start"}
                    dx={s.x > sky.width - 130 ? -22 : 0}
                  >
                    sua estrela ✦
                  </text>
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
