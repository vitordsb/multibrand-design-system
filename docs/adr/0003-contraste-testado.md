# ADR 0003: contraste WCAG garantido por teste, não por revisão

- Data: 2026-12-11
- Status: aceita

## Contexto

Com 2 marcas e 2 modos, são 4 paletas. Conferir contraste no olho em toda mudança de cor não escala,
e o jsdom não calcula CSS, então o axe não consegue medir contraste nos testes de componente.

## Decisão

Os pares que o design system promete (texto sobre fundo, `onPrimary` sobre `primary`, etc.) ficam listados em
`src/tokens/contrast.ts`. Um teste calcula a razão de contraste WCAG de cada par, em cada marca e modo:
4.5:1 para texto e 3:1 para elementos de interface. O axe roda nos testes de componente para o resto
(nomes acessíveis, papéis, hierarquia de títulos), com a regra de contraste desligada porque ela já está coberta.

## Consequências

- Uma cor nova que reprova o contraste quebra o CI antes de chegar em produção.
- O axe já pegou um problema real durante o desenvolvimento: o título do `Card` era sempre `h3` e pulava nível
  depois de um `h1`. Virou a prop `headingLevel`, com `h2` como padrão.
