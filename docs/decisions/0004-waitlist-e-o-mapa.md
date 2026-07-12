# ADR 0004 — A waitlist é o mapa

**Status:** aceita · **Data:** 2026-07-12 · **Decisão central do MVP**

## Contexto

O plano histórico da Fase 0 era uma waitlist convencional: "cadastre e espere e-mails". O diagnóstico (`docs/DIAGNOSTICO.md`, padrão 3.5) identificou isso como um dos motivos de o projeto nunca ir ao ar: o momento que dá sentido ao produto — ver que existem outras pessoas na sua cidade — ficava para uma Fase 1 que nunca chegava. A waitlist não dava a quem cadastrava nenhuma prova de presença e nenhum motivo para compartilhar.

Ao mesmo tempo, a Fase 1 completa (perfis com visibilidade) não pode entrar no v1 por risco de segurança (ver ADR 0006).

## Decisão

Fundir a Fase 0 com o coração emocional da Fase 1: **a waitlist É o mapa**.

- O cadastro acende imediatamente uma estrela anônima no céu generativo da cidade.
- A confirmação leva ao céu ("Ver a constelação de [cidade]"); a visão nacional existe desde o primeiro dia.
- A proposta do R1 é "acenda sua estrela e veja a constelação da sua cidade" — não "entre na lista de espera".

## Consequências

- O produto entrega retorno emocional no primeiro acesso, e o link compartilhado mostra algo real em vez de um formulário.
- O escopo do R1 cresce em relação a uma waitlist simples (céu generativo, contadores por faixa, visão nacional) — aumento aceito, porque elimina a dependência de um release futuro para o produto fazer sentido.
- Nenhum custo de privacidade: o céu é agregado e anônimo (ADR 0002), então a fusão não expõe ninguém.
- Perfis e visibilidade continuam sendo R2 (ADR 0006); as métricas de sucesso continuam sendo métricas de waitlist (ADR 0007).
