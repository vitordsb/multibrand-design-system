import { render, type RenderOptions } from '@testing-library/react';
import axe from 'axe-core';
import type { ReactElement } from 'react';
import { ThemeProvider } from './theme/ThemeProvider';
import type { BrandId, Mode } from './tokens/brands';

export function renderWithTheme(ui: ReactElement, opts: { brand?: BrandId; mode?: Mode } & RenderOptions = {}) {
  const { brand = 'aurora', mode = 'light', ...rest } = opts;
  return render(
    <ThemeProvider brand={brand} mode={mode}>
      {ui}
    </ThemeProvider>,
    rest,
  );
}

/** Roda o axe e devolve só as violações, com mensagem legível quando falha. */
export async function axeViolations(container: Element) {
  const result = await axe.run(container, {
    // Contraste é garantido pelos testes de token: o jsdom não calcula CSS.
    rules: { 'color-contrast': { enabled: false } },
  });
  return result.violations.map((v) => `${v.id}: ${v.help}`);
}
