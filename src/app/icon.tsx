import { ImageResponse } from "next/og";
import { Sparkle } from "@/components/SparkleSvg";

export function generateImageMetadata() {
  return [
    { id: "favicon", size: { width: 48, height: 48 }, contentType: "image/png" },
    { id: "small", size: { width: 192, height: 192 }, contentType: "image/png" },
    { id: "large", size: { width: 512, height: 512 }, contentType: "image/png" },
  ];
}

export default function Icon({ id }: { id: string }) {
  const size = id === "large" ? 512 : id === "small" ? 192 : 48;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#08080e",
          borderRadius: size * 0.16,
        }}
      >
        <Sparkle size={size * 0.62} />
      </div>
    ),
    { width: size, height: size }
  );
}
