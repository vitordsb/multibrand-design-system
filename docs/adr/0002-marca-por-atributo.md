# ADR 0002: marca e modo aplicados por atributo no DOM

- Data: 2026-12-11
- Status: aceita

## Contexto

A troca de marca e de modo precisa funcionar sem re-renderizar a árvore inteira, sem piscar no carregamento
e permitindo duas marcas na mesma tela (ex.: uma prévia lado a lado).

## Decisão

O `ThemeProvider` escreve `data-ds-brand` e `data-ds-mode` num elemento raiz. O CSS gerado seleciona por esses
atributos. O contexto React existe só para quem precisa *saber* a marca (ex.: trocar o logo), nunca para decidir cor.

## Alternativas consideradas

- **CSS-in-JS com tema no contexto:** descartada. Custo de runtime e re-render a cada troca; não funciona sem JavaScript.
- **Classe por marca no `<body>`:** descartada. Impede duas marcas na mesma página.

## Consequências

- Temas aninhados funcionam: o atributo mais próximo vence.
- Renderização no servidor sai com a cor certa no primeiro byte, sem flash.
- A história "Mesma tela, 2 marcas x 2 modos" do Storybook só é possível por causa disso.
