# Design system multimarca

Um código, várias marcas. Componentes React e TypeScript que mudam de marca e de modo (claro e escuro)
trocando um atributo, com contraste WCAG garantido por teste.

**[Ver o Storybook](https://vitordsb.github.io/multibrand-design-system/)** · use a barra de ferramentas para trocar **Marca** e **Modo**.

![A mesma tela nas marcas Aurora e Terra, nos modos claro e escuro](docs/img/multimarca.png)

## Por que existe

Já mantive em produção um design system que atendia duas marcas com um único código. Este repositório é uma
reconstrução do zero, aberta, com marcas fictícias (Aurora e Terra), para mostrar a abordagem sem expor código de cliente.

## Como funciona

```tsx
import { ThemeProvider, Button, TextField } from 'multibrand-design-system';
import 'multibrand-design-system/styles.css';

export function App() {
  return (
    <ThemeProvider brand="terra" mode="dark">
      <TextField label="E-mail" hint="Usamos só para login" />
      <Button>Entrar</Button>
    </ThemeProvider>
  );
}
```

1. `src/tokens/brands.ts` é a fonte única: cada marca define os **mesmos** tokens semânticos (`primary`, `onPrimary`, `surface`, `danger`...) para o claro e o escuro.
2. `scripts/build-tokens.ts` gera as variáveis CSS a partir desse arquivo.
3. O `ThemeProvider` escreve `data-ds-brand` e `data-ds-mode` no DOM. O CSS faz o resto.
4. Os componentes só usam `var(--ds-color-*)`. Nenhum deles sabe que marca existe.

Marca nova é um objeto novo em `brands.ts`. Nenhum componente muda.

## O que é garantido por teste

| Garantia | Onde |
|---|---|
| Todo par de cor prometido passa no WCAG (4.5:1 texto, 3:1 interface), em cada marca e modo | `src/tokens/tokens.test.ts` |
| Toda marca define todos os tokens nos dois modos | `src/tokens/tokens.test.ts` |
| Uma tela completa passa no axe-core sem violações, em cada marca | `src/components/components.test.tsx` |
| Comportamento: loading bloqueia clique, erro do campo é anunciado, `type="button"` por padrão | `src/components/components.test.tsx` |

66 testes, rodando no CI a cada push, junto com typecheck e build do Storybook.

## Decisões de arquitetura

- [ADR 0001: componentes só conhecem tokens semânticos](docs/adr/0001-tokens-semanticos.md)
- [ADR 0002: marca e modo aplicados por atributo no DOM](docs/adr/0002-marca-por-atributo.md)
- [ADR 0003: contraste WCAG garantido por teste, não por revisão](docs/adr/0003-contraste-testado.md)

## Componentes

`Button` (primary, secondary, ghost, danger, loading) · `TextField` (label, dica, erro acessível) ·
`Card` (região nomeada, nível de título configurável) · `Badge` · `Alert` (`alert` ou `status` conforme a gravidade)

## Rodar localmente

```bash
npm install
npm run storybook   # http://localhost:6006
npm test            # testes
npm run ci          # tudo que o CI roda
```

## Stack

React 19 · TypeScript · Vite · Storybook · Vitest · Testing Library · axe-core · GitHub Actions

---

Feito por [Vitor de Souza Barreto](https://linkedin.com/in/vitordsb), Engenheiro de Software Frontend e Mobile.
