# PRD — Release 1: a waitlist é o mapa

**Status:** construído neste repositório · **Data:** julho de 2026 · **Decisões:** `docs/decisions/0001`–`0007`

## 1. Problema

Setenta mil pessoas interagem nos comentários da @compersao_ e depois desaparecem, sem saber que existem outras como elas na mesma cidade — às vezes a poucos quarteirões. A comunidade não-monogâmica brasileira existe dispersa em comentários, grupos de WhatsApp e festas, sem nenhuma prova visível da própria presença. Para uma comunidade estigmatizada, essa invisibilidade tem custo direto: cada pessoa conclui que está sozinha.

## 2. Público

- Comunidade não-monogâmica brasileira, partindo da audiência da @compersao_ (~70 mil seguidores).
- Mobile-first: a divulgação acontece no Instagram e no WhatsApp; a maior parte dos acessos vem de celular.
- Brasília primeiro: a divulgação inicial concentra em Brasília, depois nas demais capitais.

## 3. Proposta

> **"Acenda sua estrela e veja a constelação da sua cidade."**

A waitlist É o mapa. Quem cadastra e-mail e cidade vê, na hora, uma estrela anônima acender no céu generativo da sua cidade. O produto entrega a prova de presença no primeiro acesso — não a promessa de um produto futuro (ADR 0004). Não há login, perfis nem dados identificáveis em nenhuma superfície pública (ADR 0006).

## 4. Escopo por superfície

### 4.1 Landing — `/`

- Estética carta-celeste do design system "Celestial / Warm Cosmic" (serifa editorial, dourado sobre azul-noite). CSS puro com tokens; sem Tailwind.
- Headline: "Quantas pessoas não-monogâmicas existem perto de você?". Subhead: "Seja a primeira estrela a acender a Constelação na sua cidade."
- Formulário: e-mail + cidade. A cidade tenta ser detectada silenciosamente por geolocalização de IP (endpoint keyless, timeout curto, fail-open); se falhar ou estiver errada, busca manual na base IBGE embarcada.
- Checkbox opcional de interesse em ser estrela-guia (grava a flag `guide_interest` no mesmo registro).
- CTA: "Reservar minha estrela ✦". Microcopy de privacidade: "✦ Nunca mostramos seu endereço. Você escolhe como brilhar."
- Cards Descubra / Conecte-se / Com segurança. Footer: "um projeto da Compersão".
- Campo honeypot invisível para bots.

### 4.2 Confirmação — `/reservada?cidade=slug`

- "Sua estrela está reservada ✦", com animação da estrela acendendo (respeita `prefers-reduced-motion`).
- Contador nacional live e mensagem da cidade por faixa (ver 4.8).
- Botão "Ver a constelação de [cidade]" e compartilhamento via WhatsApp.

### 4.3 Céu da cidade — `/constelacao/[slug]`

- Céu generativo determinístico por cidade: hash xmur3 do slug alimenta o PRNG mulberry32; o céu de uma cidade é sempre o mesmo entre visitas.
- Estrelas anônimas: a renderização usa apenas posição, tamanho e brilho — nenhum dado pessoal chega ao cliente.
- Arestas de constelação por árvore geradora mínima, com corte das 30% mais longas; desenho progressivo animado.
- Cap de 400 estrelas renderizadas; viewBox 1000×620.
- Cabeçalho no formato "X estrelas em [cidade] · Y novas esta semana", sujeito à regra de contadores (4.8).
- Estado inicial: "Nenhuma estrela aqui ainda. Você pode ser a primeira."
- Página server-rendered lendo o SQLite direto; não existe GET público de dados.

### 4.4 Visão nacional — `/constelacao`

- Galáxias por cidade: visão agregada do país, cada cidade com brilho proporcional à contagem, linkando para o céu da cidade.
- Mesmas regras de anonimato e de contadores.

### 4.5 Admin — `/admin`

- Protegido por senha definida na variável de ambiente `ADMIN_PASSWORD`.
- Mostra: total de cadastros, tabela de cidades em ordem decrescente e contagem de interessados em estrela-guia. Nada mais.

### 4.6 Privacidade — `/privacidade`

- Página LGPD em linguagem 100% funcional (regra do Sistema de Linguagem: zero metáfora em contexto legal).
- Documenta: dados coletados (e-mail, cidade, flag de estrela-guia), finalidade, a tentativa de geolocalização por IP e a ausência de trackers de terceiros.

### 4.7 API e proteções — `POST /api/estrelas`

- Validação no servidor: formato de e-mail e cidade existente na base IBGE.
- Honeypot silencioso: requisição de bot recebe resposta de sucesso e nada é gravado.
- Rate-limit em memória: 5 requisições por minuto por IP.
- Dedupe por e-mail no banco: constraint `UNIQUE COLLATE NOCASE`.
- Sem endpoints públicos de leitura; as páginas de céu são renderizadas no servidor.

### 4.8 Regras transversais

**Contador por faixas** (herdadas da Fase 0):

| Cadastros na cidade | Mensagem |
|---|---|
| 0–9 | "Você está entre as primeiras estrelas a acender a Constelação em [cidade]" |
| 10–49 | "A Constelação em [cidade] está se formando — estrelas estão acendendo por aqui" |
| 50–99 | "A Constelação em [cidade] está se formando — Y estrelas já acenderam por aqui" |
| 100+ | "[cidade] já tem Y estrelas reservadas — caminho aberto para as estrelas-guia" |

- **Nunca exibir os números 0 ou 1 em nenhuma superfície.** Contadores que resultariam em 0 ou 1 omitem o número e usam a mensagem de faixa ou o estado inicial. A regra vale para contadores de cidade, nacionais e semanais. Enquanto há pouca gente, a mensagem celebra chegar primeiro — nunca informa que a pessoa está sozinha.
- **Cidades:** JSON estático do IBGE embarcado (5.571 municípios, tuplas `[nome, UF]`), busca com normalização de acentos, boost para capitais, slug no formato `nome-uf` (ex.: `brasilia-df`).
- **E-mail:** adapter stub (`consoleEmailAdapter`) registra no console; a sequência real de 5 e-mails entra no R2 com Resend (ver ROADMAP).
- **Persistência:** better-sqlite3 no arquivo `data/constelacao.db`, com camada de storage isolada para troca por Turso/Postgres no deploy público (ADR 0005).
- **Seeds:** `pnpm seed` popula dados de demonstração locais claramente rotulados como demonstração; `pnpm seed:reset` limpa. Em produção vale o princípio "sem pins fictícios".
- **PWA e compartilhamento:** manifest, ícones e theme-color; meta tags OG com imagem celestial para compartilhamento no WhatsApp e Instagram.
- **Acessibilidade:** WCAG AA — contraste, foco visível, `prefers-reduced-motion`, labels funcionais, `lang="pt-BR"`. Labels de formulário e mensagens de erro em português direto, sem metáfora.
- **Testes:** Vitest cobre a lógica core — validação, faixas do contador, determinismo da constelação, honeypot e dedupe.

## 5. Critérios de aceitação

### 5.1 Cadastro feliz

**Dado** que estou na landing com uma cidade válida selecionada (detectada ou buscada),
**quando** envio um e-mail válido,
**então** o registro é gravado, sou levada a `/reservada?cidade=slug` com "Sua estrela está reservada ✦", o contador nacional e a mensagem da faixa correta da minha cidade — e o céu em `/constelacao/[slug]` passa a contar a minha estrela.

### 5.2 E-mail duplicado

**Dado** que meu e-mail já está cadastrado, em qualquer combinação de maiúsculas e minúsculas,
**quando** envio o formulário de novo,
**então** nenhum registro novo é criado e a interface informa que o e-mail já está na lista.

### 5.3 Cidade via busca

**Dado** que a detecção silenciosa falhou ou que estou corrigindo a cidade sugerida,
**quando** digito "brasilia" sem acento,
**então** a busca normaliza os acentos, retorna Brasília – DF com prioridade de capital, e só permite escolher municípios da base IBGE.

### 5.4 Honeypot

**Dado** que um bot preencheu o campo oculto do formulário,
**quando** o POST chega em `/api/estrelas`,
**então** a resposta simula sucesso e nada é gravado no banco.

### 5.5 Faixas do contador

**Dado** que a cidade tem N cadastros,
**quando** a confirmação é exibida,
**então** a mensagem corresponde à faixa de N (0–9, 10–49, 50–99, 100+), mostra número apenas nas faixas 50–99 e 100+, e em nenhuma hipótese exibe 0 ou 1.

### 5.6 Admin

**Dado** que `ADMIN_PASSWORD` está definida no ambiente,
**quando** acesso `/admin` sem autenticar,
**então** vejo apenas o desafio de senha, sem nenhum dado;
**quando** informo a senha correta,
**então** vejo o total de cadastros, a tabela de cidades em ordem decrescente e a contagem de estrelas-guia.

## 6. Métricas de sucesso (ADR 0007)

- 1.000+ e-mails cadastrados em 4 semanas a partir da divulgação.
- 3 capitais com 100+ cadastros cada.
- 50+ pessoas com interesse em estrela-guia.

Métricas de abertura de e-mail ficam para o R2, quando houver provedor de e-mail ligado.

## 7. Fora de escopo do R1

- Login e perfis — R2, condicionados a moderação real (ADR 0006).
- E-mails automáticos — só o adapter stub no R1; sequência real no R2.
- Mapa cartográfico, tiles, GPS ou qualquer granularidade além da cidade (ADR 0002).
- **Matching ou busca de parceiros — nunca, em nenhum release.**
- Mensagens diretas.
- Eventos (R3) e grupos (R4).
- App nativo — PWA antes de nativo.
- Analytics de terceiros.
