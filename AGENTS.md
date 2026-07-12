# AGENTS.md — Constelação

Guia curto para agentes e devs trabalhando neste repo.

## Comandos

```bash
pnpm install        # dependências
pnpm dev            # dev server (porta 3000)
pnpm test           # Vitest — precisa passar antes de qualquer PR
pnpm build          # build de produção — precisa passar antes de qualquer PR
pnpm seed           # dados demo locais; pnpm seed:reset remove
```

## Mapa do repositório

- `src/app/` — rotas (App Router). Páginas server-first; client components só onde há interação.
- `src/lib/` — lógica pura e testada: validação, contadores, constelação generativa, cidades IBGE, storage SQLite (`db.ts`), rate limit.
- `src/components/` — UI. `SignupForm` é o único componente grande de cliente.
- `src/data/municipios.json` — gerado no postinstall por `scripts/fetch-municipios.mjs` (API do IBGE); não editar à mão.
- `docs/` — diagnóstico, PRD, roadmap e ADRs. **Leia `docs/DIAGNOSTICO.md` antes de propor mudanças estruturais.**
- `data/` — banco SQLite local (fora do git).

## Regras do produto (invariantes)

1. Sem matching, swipe, ranking ou busca de parceiros — em nenhuma hipótese.
2. Sem endereço exato ou geolocalização precisa de usuários.
3. Os números 0 e 1 nunca aparecem em contadores públicos (`src/lib/counterMessages.ts` é a fonte da verdade).
4. Sem estrelas/contagens fictícias em produção. Dados demo só via `pnpm seed`, rotulados.
5. Formulários, erros, privacidade e LGPD em linguagem direta, sem metáfora cósmica.
6. Nome do produto: **Constelação** (singular). Ver `docs/decisions/0001`.

## Convenções

- TypeScript estrito; sem `any`.
- CSS em `globals.css` com os tokens do design system — sem frameworks CSS.
- Strings de UI em pt-BR.
- Testes de lógica em `src/lib/*.test.ts`; toda função de regra de negócio nova precisa de teste.
- Decisões duráveis viram ADR em `docs/decisions/NN-titulo.md`.

## O que exige aprovação humana antes de implementar

- Mudanças de schema do banco.
- Qualquer coisa que toque privacidade, moderação ou visibilidade de dados.
- Novas dependências.
- Integrações externas (e-mail, analytics, geolocalização).
