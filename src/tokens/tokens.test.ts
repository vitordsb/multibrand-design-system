import { brands, semanticColorTokens, toCssVarName } from './brands';
import { contrastPairs, contrastRatio } from './contrast';

describe('contraste WCAG por marca e modo', () => {
  for (const brand of brands) {
    for (const mode of ['light', 'dark'] as const) {
      describe(`${brand.name} (${mode})`, () => {
        it.each(contrastPairs)('$fg sobre $bg tem pelo menos $min:1', ({ fg, bg, min }) => {
          const ratio = contrastRatio(brand.colors[mode][fg], brand.colors[mode][bg]);
          expect(ratio).toBeGreaterThanOrEqual(min);
        });
      });
    }
  }
});

describe('estrutura dos tokens', () => {
  it('toda marca define todos os tokens semânticos nos dois modos', () => {
    for (const brand of brands) {
      for (const mode of ['light', 'dark'] as const) {
        expect(Object.keys(brand.colors[mode]).sort()).toEqual([...semanticColorTokens].sort());
      }
    }
  });

  it('ids de marca são únicos', () => {
    const ids = brands.map((b) => b.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('gera nomes de variável CSS em kebab-case', () => {
    expect(toCssVarName('onPrimary')).toBe('--ds-color-on-primary');
    expect(toCssVarName('surfaceRaised')).toBe('--ds-color-surface-raised');
  });
});

describe('contrastRatio', () => {
  it('preto sobre branco é 21:1', () => {
    expect(contrastRatio('#000000', '#ffffff')).toBeCloseTo(21, 1);
  });

  it('rejeita cor fora do formato #rrggbb', () => {
    expect(() => contrastRatio('red', '#ffffff')).toThrow(/Cor inválida/);
  });
});
