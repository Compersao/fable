# ADR 0006 — Sem perfis no R1

**Status:** aceita · **Data:** 2026-07-12

## Contexto

A Fase 1 histórica previa perfis com níveis de visibilidade (Conectar / Explorar / Observar). Para uma comunidade estigmatizada, perfis públicos sem moderação real criam risco de outing, assédio e perseguição — e no R1 não existe estrutura de moderação: nem política, nem ferramenta, nem gente, nem tempo de resposta definido. O diagnóstico também mostra que inflar escopo foi um dos padrões que impediram qualquer release de sair.

Publicar perfis "e moderar depois" inverte a ordem do risco: o dano acontece antes da capacidade de resposta existir.

## Decisão

O R1 **não tem contas, login, perfis nem qualquer identidade visível**. Os dados armazenados se limitam a: e-mail, cidade, flag opcional `guide_interest` e timestamps. As superfícies públicas renderizam apenas contagens agregadas e estrelas anônimas (posição, tamanho, brilho).

Perfis entram no R2 somente com estes pré-requisitos cumpridos, nesta ordem:

1. Moderação antes de qualquer visibilidade pública.
2. Denúncia e bloqueio funcionando.
3. Níveis de visibilidade Conectar / Explorar / Observar sob controle da pessoa.
4. Revisão de segurança e privacidade do fluxo completo.

## Consequências

- O pior cenário de incidente no R1 é limitado: uma lista de e-mail + cidade — grave, mas sem dados de orientação, relacionamento ou localização precisa.
- A superfície LGPD do R1 é pequena e está descrita em `/privacidade`.
- O produto não oferece descoberta pessoa-a-pessoa no R1. Limitação aceita: a prova de presença agregada já entrega o valor central.
- Este ADR é a referência contra a pressão de "adicionar perfis agora": qualquer antecipação precisa substituí-lo respondendo ao risco descrito no contexto.
