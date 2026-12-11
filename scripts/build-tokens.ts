/**
 * Gera src/styles/tokens.css a partir de src/tokens/brands.ts.
 * O CSS é derivado: nunca edite tokens.css na mão.
 */
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { brands, fontSize, semanticColorTokens, space, toCssVarName } from '../src/tokens/brands';

const lines: string[] = ['/* Gerado por scripts/build-tokens.ts. Não edite à mão. */', ''];

lines.push(':root {');
for (const [k, v] of Object.entries(space)) lines.push(`  --ds-space-${k}: ${v};`);
for (const [k, v] of Object.entries(fontSize)) lines.push(`  --ds-font-size-${k}: ${v};`);
lines.push('}', '');

for (const brand of brands) {
  for (const mode of ['light', 'dark'] as const) {
    const selector =
      mode === 'light'
        ? `[data-ds-brand='${brand.id}'], [data-ds-brand='${brand.id}'][data-ds-mode='light']`
        : `[data-ds-brand='${brand.id}'][data-ds-mode='dark']`;
    lines.push(`${selector} {`);
    if (mode === 'light') {
      lines.push(`  --ds-font-family: ${brand.fontFamily};`);
      for (const [k, v] of Object.entries(brand.radius)) lines.push(`  --ds-radius-${k}: ${v};`);
    }
    lines.push(`  color-scheme: ${mode};`);
    for (const token of semanticColorTokens) {
      lines.push(`  ${toCssVarName(token)}: ${brand.colors[mode][token]};`);
    }
    lines.push('}', '');
  }
}

const out = fileURLToPath(new URL('../src/styles/tokens.css', import.meta.url));
writeFileSync(out, lines.join('\n'));
console.log(`tokens.css gerado: ${brands.length} marcas x 2 modos`);
