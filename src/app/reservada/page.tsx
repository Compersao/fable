import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import StarField from "@/components/StarField";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { findCityBySlug } from "@/lib/cities";
import { cityTierMessage, nationalCounter } from "@/lib/counterMessages";
import { getStore } from "@/lib/db";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Sua estrela está reservada",
  robots: { index: false },
};

type Props = {
  searchParams: Promise<{ cidade?: string }>;
};

export default async function ReservadaPage({ searchParams }: Props) {
  const { cidade } = await searchParams;
  const city = cidade ? findCityBySlug(cidade) : null;
  if (!city) notFound();

  const store = getStore();
  const cityCount = store.getCityCount(city.name, city.uf);
  const national = nationalCounter(store.getNationalCount());
  const tier = cityTierMessage(cityCount, city.name);

  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  const shareText = `Você conhece alguém não-mono em ${city.name}? A Constelação está acendendo — reserve sua estrela: ${siteUrl}/?ref=whatsapp`;
  const shareHref = `https://wa.me/?text=${encodeURIComponent(shareText)}`;

  return (
    <div className="page">
      <StarField />
      <SiteHeader />

      <main className="confirm">
        <div className="container">
          <div className="ignition" aria-hidden="true">
            <span className="halo" />
            <span className="core">✦</span>
          </div>

          <span className="kicker">Reserva confirmada</span>
          <h1 className="display">Sua estrela está reservada ✦</h1>

          <div className="national-counter" aria-live="polite">
            {national.showNumber ? (
              <>
                <span className="number">{national.number!.toLocaleString("pt-BR")}</span>
                <span className="caption">{national.message}</span>
              </>
            ) : (
              <span className="caption">{national.message}</span>
            )}
          </div>

          <p className="tier-message">{tier}</p>

          <p className="muted small">
            Quando o mapa abrir, seu e-mail é o primeiro a saber.
          </p>

          <div className="confirm-actions">
            <Link
              className="btn btn-primary"
              style={{ width: "auto" }}
              href={`/constelacao/${cidade}`}
            >
              Ver a constelação de {city.name}
            </Link>
            <a className="btn btn-ghost" href={shareHref} target="_blank" rel="noopener noreferrer">
              Acender mais estrelas →
            </a>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
