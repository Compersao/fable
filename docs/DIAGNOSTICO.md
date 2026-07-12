# Diagnóstico — por que a Constelação nunca chegava ao ar

> Memória institucional do projeto. Este documento existe para impedir o próximo reinício. Antes de propor recomeçar qualquer coisa do zero, leia até o fim — em especial a seção 5.

**Data:** julho de 2026 · **Fonte:** plano aprovado "Constelação — Do Loop Infinito ao Produto no Ar"

## 1. O que foi absorvido para este diagnóstico

Quatro acervos foram lidos e cruzados antes de qualquer decisão:

- **Vault Obsidian** (`D:\Constelacao — Base de Inteligência`): base arquivística com 247 fontes triadas, 29 features e 30 decisões catalogadas, uma Timeline e uma Review Queue com 19 conflitos em aberto.
- **C:\PESQUISA\PESQUISA**: triagem de wiki, PRODUCT.md, DESIGN.md, sínteses de pesquisa, o Sistema de Linguagem e a pesquisa recente sobre IA-OS.
- **MASTER VAULT** (`CONSTELAÇÃO - APP NÃO-MONO`): VISION.md, Sistema de Linguagem completo, plano de execução da Fase 0, mockups (desktop carta-celeste e mobile) e manuais operacionais.
- **GitHub da Compersão**: um único repositório público — `fable`, criado vazio no dia do plano. Os repositórios anteriores não existem mais: foram deletados nos reinícios.

## 2. O núcleo que sobrevive a todas as tentativas

Em toda iteração do projeto, os mesmos elementos sobrevivem:

1. **Constelação** — plataforma de pertencimento para a comunidade não-monogâmica brasileira (~70 mil pessoas na @compersao_).
2. "Comunidade, não dating app."
3. A metáfora celestial e o Sistema de Linguagem ("acender sua estrela", "galáxia", "nebulosa", "estrela-guia").
4. Privacidade como feature.
5. Fase 0 = reserva de estrela (waitlist); Fase 1 = constelação da cidade.
6. Design "Celestial / Warm Cosmic".
7. Brasília primeiro, mobile-first, PWA antes de nativo.

O que sobrevive a anos de reinício não é o que precisa ser rediscutido. É o que precisa ser construído.

## 3. Os cinco padrões de falha

### 3.1 Meta-trabalho infinito

Manuais operacionais com mais de 1.400 linhas. "86 princípios". Sínteses de sínteses. Um vault com 247 fontes triadas e **zero itens adotados**. A energia mais recente foi para IA-OS/second-brain — infraestrutura para pensar sobre o projeto, no lugar do projeto. Meta-trabalho produz sensação de progresso sem produzir produto.

### 3.2 Bloqueios auto-impostos

A Fase 0 dependia de "Leo entregar": mockup aprovado, domínio comprado, textos de e-mail. Leo bloqueava Leo. E a regra "Leo não escreve código" fazia tudo depender de uma DEV que nunca executou. Nenhum desses bloqueios era técnico; todos eram organizacionais e evitáveis.

### 3.3 Reinício como padrão

Repositórios deletados. 74 duplicatas HTML. Pastas `(1)`. Versões `_CLAIRE`. "MASTER VAULT" → "PESQUISA" → "vault nova". Cada reinício descartou trabalho funcional e zerou o relógio do projeto — e o histórico mostra que o reinício nunca resolveu o problema que o motivou.

### 3.4 Paralisia por micro-decisões

19 conflitos catalogados na Review Queue, nenhum decidido: celestial vs cartográfico, Constelação vs Constelações, confirmação imediata vs moderação, métricas divergentes, entre outros. Cada conflito aberto funcionava como licença para não construir. Essas decisões estão agora fechadas e registradas em `docs/decisions/`.

### 3.5 Waitlist emocionalmente vazia

O plano histórico da Fase 0 era "cadastre e espere e-mails". O momento mágico do produto — ver a constelação da sua cidade — ficava para uma Fase 1 que nunca chegava. Uma waitlist sem retorno emocional imediato não dava a quem cadastrava nenhum motivo para compartilhar, nem prova de que o produto existia.

## 4. Conclusão estratégica

**Construir e shippar a Constelação** no repositório `Compersao/fable` — o MVP que funde a Fase 0 com o coração emocional da Fase 1:

> Não é "cadastre e espere". É **"acenda sua estrela e veja a constelação da sua cidade"**. A waitlist É o mapa.

- A visualização é **celestial e anônima**, agregada por cidade: sem perfis, sem login, sem pins identificáveis, sem endereço. Privacidade por construção — entrega o momento "não estou sozinha" sem nenhum risco de exposição para uma comunidade estigmatizada (ADR 0002, ADR 0004).
- **Por que não a Fase 1 completa (perfis + visibilidade):** perfis para uma comunidade estigmatizada, sem moderação e segurança reais, são risco inaceitável no v1. Ficam documentados como Release 2 (ADR 0006).
- **IA-OS/vault não é o produto.** Fica registrado aqui como o padrão de fuga (ver 3.1). O produto com audiência real é a Constelação.

As micro-decisões que travavam o projeto foram resolvidas e registradas como ADRs: nome (0001), mapa celestial (0002), confirmação imediata (0003), waitlist-é-o-mapa (0004), stack (0005), sem perfis no R1 (0006), métricas (0007). Os conflitos de workflow (OQ6–OQ10) foram resolvidos por prática: sem trackers manuais, ADRs em `docs/decisions/`, estrutura de raiz simples, scripts cross-platform.

## 5. Regra de ouro daqui pra frente

1. **Mudanças entram como issues e PRs neste repositório.** Nada de vault paralelo, pasta nova, documento-síntese fora do git ou "versão 2" em outro lugar.
2. **Reescrever do zero exige justificativa por escrito contra este diagnóstico**: apontar qual dos cinco padrões da seção 3 a reescrita não está repetindo, e por quê. Sem essa justificativa, a resposta padrão é evoluir o código existente.
3. **Conflito de produto novo vira ADR em `docs/decisions/`**, com decisão registrada. Conflito aberto não é licença para parar de construir.
4. Este documento só muda por PR, com a mudança explicada no próprio diff.
