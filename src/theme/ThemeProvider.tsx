import { createContext, useContext, useMemo, type ReactNode } from 'react';
import type { BrandId, Mode } from '../tokens/brands';

interface ThemeValue {
  brand: BrandId;
  mode: Mode;
}

const ThemeContext = createContext<ThemeValue | null>(null);

export interface ThemeProviderProps {
  brand: BrandId;
  mode?: Mode;
  children: ReactNode;
  /** Classe extra no elemento raiz do tema. */
  className?: string;
}

/**
 * Aplica a marca e o modo como atributos no DOM.
 * Os componentes não leem o contexto para decidir cor: quem decide é o CSS,
 * via variáveis. O contexto existe só para quem precisa saber a marca (ex.: logo).
 */
export function ThemeProvider({ brand, mode = 'light', children, className }: ThemeProviderProps) {
  const value = useMemo(() => ({ brand, mode }), [brand, mode]);
  return (
    <ThemeContext.Provider value={value}>
      <div data-ds-brand={brand} data-ds-mode={mode} className={['ds-root', className].filter(Boolean).join(' ')}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme precisa estar dentro de <ThemeProvider>.');
  return ctx;
}
