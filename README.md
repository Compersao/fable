# ✦ Constelação

**Quantas pessoas não-monogâmicas existem perto de você?**

Plataforma de pertencimento para a comunidade não-monogâmica brasileira. Um projeto da [@compersao_](https://instagram.com/compersao_).

Este é o Release 1: a **waitlist que é o mapa**. Quem reserva sua estrela vê, na hora, a constelação da própria cidade crescer — contagens anônimas, sem perfis, sem endereços. Detalhes em [docs/PRD-R1.md](docs/PRD-R1.md); o porquê de tudo em [docs/DIAGNOSTICO.md](docs/DIAGNOSTICO.md).

## Rodar localmente

Pré-requisitos: Node 20+ e [pnpm](https://pnpm.io) (`npm i -g pnpm`).

```bash
pnpm install
pnpm dev
```

Abra http://localhost:3000. Pronto.

### Comandos úteis

| Comando | O que faz |
|---|---|
| `pnpm dev` | Servidor de desenvolvimento em http://localhost:3000 |
| `pnpm build && pnpm start` | Build e servidor de produção |
| `pnpm test` | Testes (Vitest) |
| `pnpm seed` | Popula o banco local com dados de demonstração (rotulados, removíveis) |
| `pnpm seed:reset` | Remove apenas os dados de demonstração |

### Painel interno (/admin)

Crie um arquivo `.env.local` na raiz (use `.env.example` como base):

```
ADMIN_PASSWORD=sua-senha
```

Reinicie o servidor e acesse http://localhost:3000/admin.

## Mapa do produto

| Rota | O que é |
|---|---|
| `/` | Landing com o formulário de reserva de estrela (e-mail + cidade) |
| `/reservada?cidade=slug` | Confirmação — contador nacional + mensagem da cidade |
| `/constelacao` | Todas as galáxias (cidades) com contagens |
| `/constelacao/[cidade]` | O céu da cidade — constelação generativa com as estrelas reais |
| `/privacidade` | Política de privacidade (LGPD, linguagem direta) |
| `/admin` | Painel interno protegido por senha |

## Stack

Next.js 15 (App Router) · React 19 · TypeScript · SQLite (better-sqlite3) · CSS puro com os tokens do design system "Celestial / Warm Cosmic" · Vitest.

Sem serviços externos em runtime: a base de municípios é baixada da API pública do IBGE uma única vez no `pnpm install` (com fallback embutido) e o banco é um arquivo local (`data/constelacao.db`, fora do git). A única chamada externa é a detecção opcional de cidade por IP (fail-open). Decisões de arquitetura em [docs/decisions/](docs/decisions/).

## Deploy público (quando você decidir apertar o botão)

O app roda em qualquer host Node. Para Vercel:

1. Importe o repo na Vercel (`vercel.com/new`).
2. Troque o storage: SQLite local não persiste em serverless — o ponto de troca é `src/lib/db.ts` (uma classe, seis métodos SQL). Turso (SQLite gerenciado) é o caminho de menor atrito; Postgres/Neon também serve. Ver [docs/decisions/0005-stack-nextjs-sqlite.md](docs/decisions/0005-stack-nextjs-sqlite.md).
3. Defina as envs `ADMIN_PASSWORD` e `NEXT_PUBLIC_SITE_URL`.
4. Aponte o domínio `constelacao.app`.

E-mails (sequência da Fase 0) entram no Release 2 via Resend — o ponto de integração já existe em `src/lib/email/`. Roadmap completo em [docs/ROADMAP.md](docs/ROADMAP.md).

## Princípios que o código respeita

- **Comunidade, não dating app.** Sem swipe, sem matching, sem ranking. Nunca.
- **Privacidade como feature.** Nada de endereço exato; contagens anônimas e agregadas.
- **Honestidade sobre crescimento.** Sem pins fictícios; os números 0 e 1 nunca aparecem — a mensagem celebra quem chegou primeiro.
- **Metáfora cósmica em emoção, clareza em instrução.** Formulários, erros e LGPD em português direto.
