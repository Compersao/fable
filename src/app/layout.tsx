import type { Metadata, Viewport } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  axes: ["opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Constelação — Quantas pessoas não-monogâmicas existem perto de você?",
    template: "%s · Constelação",
  },
  description:
    "Uma lista de espera para pessoas não-monogâmicas encontrarem sinais de comunidade — sem pressa, sem exposição e sem precisar explicar o básico. Um projeto da Compersão.",
  openGraph: {
    title: "Constelação",
    description:
      "Quantas pessoas não-monogâmicas existem perto de você? Reserve sua estrela e veja a constelação da sua cidade.",
    url: siteUrl,
    siteName: "Constelação",
    locale: "pt_BR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Constelação",
    description:
      "Quantas pessoas não-monogâmicas existem perto de você? Reserve sua estrela e veja a constelação da sua cidade.",
  },
};

export const viewport: Viewport = {
  themeColor: "#08080e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${fraunces.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
