import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import CitySky from "@/components/CitySky";
import StarField from "@/components/StarField";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { findCityBySlug } from "@/lib/cities";
import { skyHeadline, weeklyNote } from "@/lib/counterMessages";
import { generateConstellation } from "@/lib/constellation";
import { getStore } from "@/lib/db";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const city = findCityBySlug(slug);
  if (!city) return { title: "Galáxia não encontrada" };
  return {
    title: `A constelação de ${city.name}`,
    description: `Quantas pessoas não-monogâmicas existem em ${city.name}? Veja a constelação da cidade — estrelas anônimas, comunidade real.`,
  };
}

export default async function CityConstellationPage({ params }: Props) {
  const { slug } = await params;
  const city = findCityBySlug(slug);
  if (!city) notFound();

  const store = getStore();
  const count = store.getCityCount(city.name, city.uf);
  const weekly = weeklyNote(store.getCityWeeklyCount(city.name, city.uf));
  const headline = skyHeadline(count, city.name);
  const sky = generateConstellation(`${city.name}|${city.uf}`, count);
  const cityLabel = `${city.name} · ${city.uf}`;

  return (
    <div className="page">
      <StarField />
      <SiteHeader />

      <main className="sky-page">
        <div className="container">
          <div className="sky-head">
            <div>
              <span className="kicker">Galáxia de {city.name}</span>
              <h1>{headline}</h1>
            </div>
            {weekly && (
              <div className="sky-meta">
                <span>✦ {weekly}</span>
              </div>
            )}
          </div>

          {count === 0 ? (
            <div className="sky-frame">
              <div className="sky-empty">
                <span className="kicker">Céu limpo</span>
                <h2 className="display">Nenhuma estrela aqui ainda.</h2>
                <p>
                  Esta galáxia está esperando a primeira luz. Reserve sua estrela e comece a
                  constelação de {city.name}.
                </p>
                <Link className="btn btn-primary" style={{ width: "auto" }} href="/">
                  Reservar minha estrela ✦
                </Link>
              </div>
            </div>
          ) : (
            <CitySky sky={sky} cityLabel={cityLabel} slug={slug} />
          )}

          <div className="sky-footer">
            <p className="muted small">
              Cada ponto é uma pessoa real que reservou sua estrela. Sem nomes, sem endereços —
              só a prova de que a comunidade existe.
            </p>
            <Link className="link-button" href="/constelacao">
              Ver todas as galáxias →
            </Link>
          </div>
        </div>
      </main>

      <SiteFooter />
    </div>
  );
}
