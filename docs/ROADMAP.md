# Roadmap

Releases são sequenciais. **R2 e seguintes só começam quando o release anterior estiver validado com usuários reais** — números atingidos, não estimados. Este roadmap registra intenção e ordem, não datas prometidas. Mudanças entram por PR (ver `DIAGNOSTICO.md`, seção 5).

## R1 — A waitlist é o mapa (este release — entregue)

**Objetivo:** provar demanda entregando o momento "não estou sozinha" no primeiro acesso: cadastro de e-mail + cidade acende uma estrela anônima no céu generativo da cidade.

**Entregáveis:**
- Landing com formulário (detecção silenciosa de cidade + busca na base IBGE), confirmação com contador por faixas, céu da cidade, visão nacional, admin protegido por senha e página de privacidade LGPD.
- API `POST /api/estrelas` com validação no servidor, honeypot, rate-limit e dedupe por e-mail; SQLite local com camada de storage isolada; seeds de demonstração; testes Vitest.
- E-mail apenas como adapter stub (console) — nenhuma mensagem é enviada no R1.

**Critério de passagem para o R2:** métricas do `PRD-R1.md` atingidas com usuários reais — 1.000+ e-mails em 4 semanas, 3 capitais com 100+ cadastros, 50+ interessados em estrela-guia — com operação estável durante a captação.

## R2 — E-mails, deploy público e perfis com segurança (a Fase 1 histórica real)

**Objetivo:** transformar a lista em relação contínua e abrir a camada de identidade com segurança: cada pessoa escolhe como aparece, e nada fica público sem moderação.

**Entregáveis:**
- Conta Resend ligada ao adapter de e-mail existente + sequência real de 5 e-mails (confirmação, atualizações das semanas 2 e 4, convite de estrela-guia, lançamento).
- Domínio `constelacao.app` e deploy público: Vercel + Turso ou Postgres, trocando apenas a camada de storage isolada (ADR 0005).
- Perfis com níveis de visibilidade Conectar / Explorar / Observar.
- Moderação antes de qualquer visibilidade pública, com denúncia e bloqueio — pré-requisito obrigatório do ADR 0006.

**Critério de passagem para o R3** (herdado da Fase 1 histórica): 500+ cadastros em 2 semanas do lançamento dos perfis; 70%+ escolhendo aparecer (Conectar ou Explorar); 3+ capitais com 50+ perfis ativos; retenção D7 ≥ 30%; NPS ≥ 40 com 20 usuários entrevistados. A taxa de abertura de e-mails (meta ≥ 40%) passa a ser medida neste release (ADR 0007).

## R3 — Eventos (a Fase 2 histórica)

**Objetivo:** levar a comunidade ao espaço físico. Organizadores chegam porque a audiência já está visível — as estrelas já brilham quando eles aparecem.

**Entregáveis:**
- Eventos por cidade: publicação por organizadores, página de evento, confirmação de presença.
- Ferramentas mínimas de segurança do evento: regras visíveis, contato do organizador, canal de denúncia.

**Critério de passagem para o R4:** eventos publicados e realizados em 3+ cidades, com organizadores retornando por conta própria e nenhuma ocorrência de segurança sem resposta. Com o R3 validado, avaliar app nativo — princípio "PWA antes de nativo" da VISION.

## R4 — Grupos (a Fase 3 histórica)

**Objetivo:** organização por afinidade — grupos por cidade, interesse e estilo relacional (as "nebulosas" da visão do produto).

**Entregáveis:**
- Grupos com entrada controlada e moderação própria por grupo.
- Ferramentas de organização interna: descrição, regras, gestão de membros.

**Critério de conclusão:** grupos ativos e auto-moderados nas cidades de maior densidade. A partir daqui o roadmap é revisto com base no uso real, por PR.

## Permanente — em nenhum release

- **Matching ou busca de parceiros. Nunca.** Se uma feature puxa para encontros 1:1 ou matching, não entra (princípio 1 da VISION).
- Boost de perfil ou ranking de pessoas.
- Pins fictícios ou métricas infladas.
