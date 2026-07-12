"use client";

import { useEffect, useState } from "react";
import ConstellationSky from "@/components/ConstellationSky";
import type { Constellation } from "@/lib/constellation";

type Props = {
  sky: Constellation;
  cityLabel: string;
  slug: string;
};

/**
 * Camada cliente do céu: realça a estrela de quem acabou de reservar
 * (sinal gravado em sessionStorage no envio do formulário).
 */
export default function CitySky({ sky, cityLabel, slug }: Props) {
  const [highlight, setHighlight] = useState(false);

  useEffect(() => {
    try {
      if (sessionStorage.getItem("constelacao:nova") === slug) {
        setHighlight(true);
      }
    } catch {
      // sem sessionStorage, sem realçe — o céu continua inteiro
    }
  }, [slug]);

  return (
    <ConstellationSky sky={sky} cityLabel={cityLabel} highlightNewest={highlight} />
  );
}
