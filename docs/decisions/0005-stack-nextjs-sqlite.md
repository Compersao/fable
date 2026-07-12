# ADR 0005 — Stack: Next.js 15 + SQLite local-first

**Status:** aceita · **Data:** 2026-07-12

## Contexto

Tentativas anteriores do projeto se perderam em decisões de infraestrutura antes de qualquer coisa funcionar. O R1 precisa: rodar localmente com dois comandos, um único processo, SSR para SEO e compartilhamento, API embutida, nenhum serviço externo obrigatório — e um caminho claro para o deploy público no R2. A máquina de desenvolvimento já tem Node 24 e pnpm 11.

## Decisão

- **Next.js 15 (App Router) + React 19 + TypeScript**: um processo com páginas e API juntas, SSR nativo, caminho Vercel pronto para o futuro.
- **better-sqlite3** com o banco no arquivo `data/constelacao.db`. A camada de storage fica isolada em `src/lib/db.ts`, para ser trocada por Turso ou Postgres no deploy público sem tocar o resto do código.
- **CSS puro** com custom properties dos tokens do design system "Celestial / Warm Cosmic". Sem Tailwind: design autoral e menos dependências.
- **Vitest** para a lógica core (validação, faixas do contador, determinismo da constelação, honeypot/dedupe).
- As páginas de céu são **server-rendered lendo o SQLite direto** — não existe GET público de dados.
- Municípios via JSON estático do IBGE embarcado; tipografia self-hosted via `next/font`.

## Consequências

- Local-first de verdade: `pnpm install` + `pnpm dev`, sem contas, chaves ou serviços externos.
- O deploy público (R2) exige trocar o SQLite em arquivo — o filesystem da Vercel é efêmero — e a troca está confinada à camada de storage isolada.
- better-sqlite3 é síncrono: adequado à escala do R1; revisitar se a carga real indicar contenção.
- Sem GET público de leitura, a superfície de scraping dos dados agregados é mínima.
- Sem Tailwind, os tokens CSS são a única fonte de estilo; novas telas devem consumi-los em vez de criar valores soltos.
