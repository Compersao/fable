# ADR 0007 — Métricas consolidadas do R1

**Status:** aceita · **Data:** 2026-07-12 · **Resolve:** OQ2 da Review Queue

## Contexto

Os documentos históricos divergiam nos números da Fase 0: "1.000+ e-mails em 2 semanas" em um plano, sem prazo em outro; taxa de abertura "≥ 40%" num documento e "50%+ para o e-mail 1" em outro; "50–100 estrelas-guia" como intervalo. Com metas divergentes, nunca era possível afirmar que a fase estava concluída — e a divergência alimentava a paralisia descrita no diagnóstico (OQ2).

Além disso, o R1 não envia e-mails (adapter stub): metas de abertura de e-mail não são mensuráveis neste release.

## Decisão

As metas do R1 são um conjunto único:

- **1.000+ e-mails cadastrados em 4 semanas** a partir da divulgação pública.
- **3 capitais com 100+ cadastros** cada.
- **50+ pessoas com interesse em estrela-guia** (flag `guide_interest`).

Métricas de abertura de e-mail ficam adiadas para o R2, quando o Resend estiver ligado; a meta lá é **≥ 40% de abertura** na sequência.

## Consequências

- Existe uma única fonte de verdade para "R1 validado": este ADR e a seção 6 do `PRD-R1.md`. Números diferentes em documentos antigos são históricos e não valem.
- O painel `/admin` mostra exatamente o necessário para acompanhar as metas: total de cadastros, tabela por cidade e contagem de estrelas-guia.
- Atingir essas metas é o critério de passagem do R1 para o R2 (ver `ROADMAP.md`).
- Alterar as metas exige PR editando este ADR, com justificativa no diff — não a criação de um documento paralelo.
