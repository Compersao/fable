# ADR 0003 — Confirmação imediata, sem moderação na waitlist

**Status:** aceita · **Data:** 2026-07-12 · **Resolve:** OQ1 da Review Queue

## Contexto

O material histórico da Fase 0 previa uma tela de aguardo com moderação: "Estamos acendendo sua estrela. Em até 24h você recebe confirmação por email." O conflito entre confirmação imediata e moderação em 24h ficou catalogado como OQ1.

Na waitlist não existe perfil público: o cadastro guarda e-mail + cidade e acende uma estrela anônima. Não há conteúdo que um humano precise aprovar. Uma espera de 24h eliminaria o momento central do produto (ver ADR 0004) e criaria uma fila operacional permanente sem ganho de segurança.

## Decisão

Confirmação **imediata**. O cadastro leva direto à tela "Sua estrela está reservada ✦" e a estrela passa a contar no céu da cidade na hora. O controle de abuso é técnico, não humano:

- Validação no servidor (formato de e-mail, cidade existente na base IBGE).
- Honeypot silencioso: bots recebem resposta de sucesso e nada é gravado.
- Rate-limit em memória de 5 requisições por minuto por IP.
- Dedupe por e-mail no banco (`UNIQUE COLLATE NOCASE`).

## Consequências

- O retorno emocional acontece no primeiro acesso, sem fila e sem operação manual.
- Risco residual de cadastros falsos passa a ser mitigado por medidas técnicas — aceito, porque uma estrela anônima falsa não expõe ninguém.
- Moderação **não** desaparece do projeto: ela se torna pré-requisito obrigatório quando perfis entrarem no R2 (ver ADR 0006).
- A microcopy de aprovação do Sistema de Linguagem ("Sua luz foi acesa ✦") fica reservada para o fluxo de aprovação de perfis no R2.
