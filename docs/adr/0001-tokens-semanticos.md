# ADR 0001: componentes só conhecem tokens semânticos

- Data: 2026-12-11
- Status: aceita

## Contexto

Um design system que atende mais de uma marca tende a acumular `if (marca === 'x')` dentro dos componentes,
ou props de cor espalhadas. Cada marca nova vira mudança em todos os componentes.

## Decisão

Os componentes só usam tokens **semânticos** (`--ds-color-primary`, `--ds-color-on-danger`, `--ds-color-surface`),
nunca cor crua nem nome de marca. Cada marca define o mesmo conjunto de tokens em `src/tokens/brands.ts`,
para o modo claro e o escuro. O CSS é gerado a partir desse arquivo (`scripts/build-tokens.ts`).

## Alternativas consideradas

- **Prop `brand` nos componentes:** descartada. Espalha a marca pela árvore e obriga cada componente a conhecer todas as marcas.
- **Um pacote por marca:** descartada. Duplica componentes e os bugs.
- **Tokens primitivos direto no componente (`violet-600`):** descartada. Trocar de marca exigiria mexer no componente.

## Consequências

- Marca nova = um objeto novo em `brands.ts`. Nenhum componente muda.
- O tipo `ColorScheme` obriga toda marca a definir todos os tokens; esquecer um não compila e quebra o teste.
- Perde-se a liberdade de uma marca ter um componente visualmente diferente das outras. Se isso aparecer, vira token novo, não exceção no componente.
