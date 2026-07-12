import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Constelação",
    short_name: "Constelação",
    description:
      "Quantas pessoas não-monogâmicas existem perto de você? Reserve sua estrela e veja a constelação da sua cidade.",
    start_url: "/",
    display: "standalone",
    background_color: "#08080e",
    theme_color: "#08080e",
    lang: "pt-BR",
    icons: [
      { src: "/icon/small", sizes: "192x192", type: "image/png" },
      { src: "/icon/large", sizes: "512x512", type: "image/png" },
    ],
  };
}
