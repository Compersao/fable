import { ImageResponse } from "next/og";
import { Sparkle } from "@/components/SparkleSvg";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt =
  "Constelação — Quantas pessoas não-monogâmicas existem perto de você?";

/** Estrelas fixas (determinísticas) para o cartão de compartilhamento. */
const STARS: [number, number, number, number][] = [
  [90, 80, 3, 0.9], [220, 180, 2, 0.5], [340, 60, 2, 0.7], [480, 150, 3, 0.8],
  [640, 90, 2, 0.5], [780, 200, 2, 0.6], [920, 70, 3, 0.9], [1060, 160, 2, 0.55],
  [150, 320, 2, 0.5], [1130, 320, 2, 0.7], [80, 500, 2, 0.6], [260, 560, 3, 0.75],
  [990, 540, 2, 0.6], [1120, 480, 3, 0.85], [560, 550, 2, 0.5], [700, 500, 2, 0.65],
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "linear-gradient(160deg, #0f1122 0%, #08080e 60%)",
          position: "relative",
          padding: 80,
        }}
      >
        {STARS.map(([x, y, r, o], i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              left: x,
              top: y,
              width: r * 2,
              height: r * 2,
              borderRadius: 999,
              background: "#f0d095",
              opacity: o,
            }}
          />
        ))}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            color: "#e8b857",
            fontSize: 30,
            letterSpacing: 12,
            textTransform: "uppercase",
          }}
        >
          <Sparkle size={30} />
          <span>Constelação</span>
        </div>
        <div
          style={{
            marginTop: 34,
            color: "#f4e4c8",
            fontSize: 64,
            textAlign: "center",
            lineHeight: 1.15,
            maxWidth: 940,
            fontWeight: 500,
          }}
        >
          Quantas pessoas não-monogâmicas existem perto de você?
        </div>
        <div
          style={{
            marginTop: 36,
            color: "#a09880",
            fontSize: 28,
          }}
        >
          Reserve sua estrela · Um projeto da Compersão
        </div>
      </div>
    ),
    size
  );
}
