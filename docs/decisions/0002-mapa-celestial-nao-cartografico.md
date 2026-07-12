# ADR 0002 — Mapa celestial, não cartográfico

**Status:** aceita · **Data:** 2026-07-12 · **Resolve:** OQ3 da Review Queue

## Contexto

O conflito "mapa celestial vs cartográfico" ficou aberto durante todo o histórico do projeto — o próprio VISION.md hesita: "mapa celestial (ou cartografico?)". Um mapa cartográfico (tiles, coordenadas, pins sobre ruas) comunica localização com precisão. Para uma comunidade estigmatizada, isso é risco de exposição: um pin em cima de um quarteirão identifica. Além disso, cartografia exige APIs de mapa externas, chaves e custo.

## Decisão

A visualização é um **céu generativo por cidade**, sem nenhum elemento cartográfico:

- Determinístico por cidade: hash xmur3 do slug alimenta o PRNG mulberry32 — o céu de uma cidade é sempre o mesmo entre visitas.
- Estrelas anônimas: a renderização carrega apenas posição, tamanho e brilho. Nenhum dado pessoal chega ao cliente.
- Arestas por árvore geradora mínima, com corte das 30% mais longas, para o desenho ler como constelação e não como grafo denso.
- Cap de 400 estrelas renderizadas; viewBox 1000×620.
- A única granularidade geográfica armazenada e exibida é a **cidade**. Zero tiles, zero GPS, zero APIs de mapa.

## Consequências

- Privacidade por construção: é impossível localizar alguém a partir do céu, porque a posição das estrelas é gerada, não geográfica.
- Nenhuma dependência externa de mapas: sem chaves, sem custo, sem rastreamento de terceiros.
- O determinismo dá identidade visual estável a cada cidade e torna o compartilhamento coerente — quem abre o link vê o mesmo céu.
- Limitação aceita: o céu não mostra bairros. As "nebulosas" por bairro ficam para um release futuro, com design próprio e consentimento explícito de granularidade.
- Qualquer proposta futura de cartografia precisa substituir este ADR e responder ao risco de exposição descrito no contexto.
