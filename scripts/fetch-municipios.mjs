/**
 * Gera src/data/municipios.json a partir da API de localidades do IBGE
 * (fonte canônica). Roda no postinstall; não refaz se o arquivo já está
 * completo. Se o IBGE estiver fora do ar num clone novo, grava um fallback
 * com as 27 capitais e avisa — rodar de novo substitui pelo conjunto completo.
 */

import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "src", "data", "municipios.json");
const IBGE_URL = "https://servicodados.ibge.gov.br/api/v1/localidades/municipios?view=nivelado";

const FALLBACK_CAPITAIS = [
  ["Aracaju", "SE"], ["Belo Horizonte", "MG"], ["Belém", "PA"], ["Boa Vista", "RR"],
  ["Brasília", "DF"], ["Campo Grande", "MS"], ["Cuiabá", "MT"], ["Curitiba", "PR"],
  ["Florianópolis", "SC"], ["Fortaleza", "CE"], ["Goiânia", "GO"], ["João Pessoa", "PB"],
  ["Macapá", "AP"], ["Maceió", "AL"], ["Manaus", "AM"], ["Natal", "RN"],
  ["Palmas", "TO"], ["Porto Alegre", "RS"], ["Porto Velho", "RO"], ["Recife", "PE"],
  ["Rio Branco", "AC"], ["Rio de Janeiro", "RJ"], ["Salvador", "BA"], ["São Luís", "MA"],
  ["São Paulo", "SP"], ["Teresina", "PI"], ["Vitória", "ES"],
];

if (fs.existsSync(OUT)) {
  try {
    const current = JSON.parse(fs.readFileSync(OUT, "utf8"));
    if (Array.isArray(current) && current.length > 5000) {
      process.exit(0);
    }
  } catch {
    // arquivo corrompido: refaz abaixo
  }
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });

try {
  const res = await fetch(IBGE_URL);
  if (!res.ok) throw new Error(`IBGE respondeu ${res.status}`);
  const raw = await res.json();
  const slim = raw.map((m) => [m["municipio-nome"], m["UF-sigla"]]);
  slim.sort((a, b) => a[0].localeCompare(b[0], "pt-BR") || a[1].localeCompare(b[1]));
  fs.writeFileSync(OUT, JSON.stringify(slim));
  console.log(`✦ municipios.json gerado: ${slim.length} municípios (IBGE)`);
} catch (err) {
  if (!fs.existsSync(OUT)) {
    fs.writeFileSync(OUT, JSON.stringify(FALLBACK_CAPITAIS));
    console.warn(
      `✦ IBGE indisponível (${err.message}). Gravado fallback com as 27 capitais — ` +
        `rode "node scripts/fetch-municipios.mjs" mais tarde para o conjunto completo.`
    );
  } else {
    console.warn(`✦ IBGE indisponível (${err.message}); mantendo o arquivo existente.`);
  }
}
