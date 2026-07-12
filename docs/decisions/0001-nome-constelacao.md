# ADR 0001 — "Constelação", no singular

**Status:** aceita · **Data:** 2026-07-12 · **Resolve:** OQ4 da Review Queue

## Contexto

O nome do produto oscilou entre "Constelação" (singular) e "Constelações" (plural) ao longo dos documentos. O próprio VISION.md tem título "Vision — Constelações" e corpo em singular. O conflito ficou catalogado como OQ4 na Review Queue e, enquanto aberto, travava tudo que depende do nome: domínio, handles, copy, identificadores no código e nos documentos.

O Sistema de Linguagem — o documento mais maduro do projeto — usa o singular de forma consistente e dá a razão conceitual: o produto é **uma** Constelação, revelada cidade a cidade. As unidades internas já têm nomes próprios: cidade é "galáxia", bairro denso é "nebulosa". Um plural no nome do produto competiria com essa hierarquia.

## Decisão

O nome do produto é **Constelação**, no singular, em todos os contextos: copy de interface, metadados, remetente de e-mail, documentação, identificadores e domínio (`constelacao.app`). O plural só aparece quando a gramática da frase exigir, nunca como nome.

## Consequências

- Copy e identidade ficam consistentes em todas as superfícies do R1 em diante.
- A hierarquia do Sistema de Linguagem permanece intacta: produto = Constelação; cidade = galáxia; bairro = nebulosa.
- Documentos históricos que usam o plural não são corrigidos retroativamente; valem como histórico.
- Renomear o produto no futuro exige um novo ADR que substitua este, com justificativa.
