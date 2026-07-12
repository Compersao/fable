/**
 * Dados de demonstração LOCAIS para testar a Constelação.
 *
 * Princípio do projeto: "Honestidade sobre crescimento. Sem pins fictícios."
 * Este seed existe apenas para desenvolvimento local — os e-mails usam o domínio
 * reservado @demo.constelacao.local e podem ser removidos com `pnpm seed:reset`
 * sem tocar em cadastros reais. Nunca rode em produção.
 */

import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";

const DB_PATH = process.env.DATABASE_PATH || path.join(process.cwd(), "data", "constelacao.db");
const DEMO_DOMAIN = "demo.constelacao.local";

const SCHEMA = `
CREATE TABLE IF NOT EXISTS stars (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  email TEXT NOT NULL UNIQUE COLLATE NOCASE,
  city_name TEXT NOT NULL,
  city_uf TEXT NOT NULL,
  guide_interest INTEGER NOT NULL DEFAULT 0,
  origin TEXT,
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX IF NOT EXISTS idx_stars_city ON stars(city_name, city_uf);
CREATE INDEX IF NOT EXISTS idx_stars_created ON stars(created_at);
`;

const CITIES = [
  ["Brasília", "DF", 87],
  ["São Paulo", "SP", 143],
  ["Rio de Janeiro", "RJ", 76],
  ["Belo Horizonte", "MG", 42],
  ["Recife", "PE", 28],
  ["Porto Alegre", "RS", 19],
  ["Curitiba", "PR", 12],
  ["Salvador", "BA", 9],
  ["Florianópolis", "SC", 6],
  ["Goiânia", "GO", 4],
  ["Campo Grande", "MS", 2],
  ["Belém", "PA", 1],
];

fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
const db = new Database(DB_PATH);
db.pragma("journal_mode = WAL");
db.exec(SCHEMA);

const reset = process.argv.includes("--reset");

if (reset) {
  const info = db
    .prepare(`DELETE FROM stars WHERE email LIKE ?`)
    .run(`%@${DEMO_DOMAIN}`);
  console.log(`✦ Removidos ${info.changes} cadastros de demonstração.`);
  const rest = db.prepare(`SELECT COUNT(*) AS c FROM stars`).get();
  console.log(`  Cadastros restantes (reais): ${rest.c}`);
  process.exit(0);
}

const insert = db.prepare(
  `INSERT OR IGNORE INTO stars (email, city_name, city_uf, guide_interest, origin, created_at)
   VALUES (?, ?, ?, ?, ?, ?)`
);

let n = 0;
let inserted = 0;
const now = Date.now();

const tx = db.transaction(() => {
  for (const [city, uf, count] of CITIES) {
    for (let i = 0; i < count; i++) {
      n++;
      const email = `estrela-${String(n).padStart(4, "0")}@${DEMO_DOMAIN}`;
      const guide = n % 7 === 0 ? 1 : 0;
      const origin = n % 3 === 0 ? "instagram" : n % 5 === 0 ? "whatsapp" : null;
      // Espalha os cadastros pelos últimos 30 dias; ~30% na última semana.
      const daysAgo = n % 10 < 3 ? (n % 7) * 0.9 : 7 + (n % 23);
      const createdAt = new Date(now - daysAgo * 86_400_000).toISOString();
      const info = insert.run(email, city, uf, guide, origin, createdAt);
      inserted += info.changes;
    }
  }
});
tx();

console.log("✦ Dados de demonstração locais (não usar em produção)");
console.log(`  Inseridos agora: ${inserted} · já existiam: ${n - inserted}`);
for (const [city, uf] of CITIES) {
  const row = db
    .prepare(`SELECT COUNT(*) AS c FROM stars WHERE city_name = ? AND city_uf = ?`)
    .get(city, uf);
  console.log(`  ${city} · ${uf} — ${row.c}`);
}
const total = db.prepare(`SELECT COUNT(*) AS c FROM stars`).get();
console.log(`  Total no banco: ${total.c}`);
console.log("  Para remover: pnpm seed:reset");
