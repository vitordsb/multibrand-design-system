/**
 * Fonte única de verdade dos tokens.
 *
 * Cada marca define os MESMOS tokens semânticos, para o modo claro e o escuro.
 * Componente nenhum conhece cor crua: ele só usa `var(--ds-color-primary)`.
 * Trocar de marca é trocar um atributo no HTML, nunca uma prop ou um `if`.
 */

export const semanticColorTokens = [
  'bg',
  'surface',
  'surfaceRaised',
  'text',
  'textMuted',
  'border',
  'primary',
  'primaryHover',
  'onPrimary',
  'danger',
  'onDanger',
  'success',
  'onSuccess',
  'warning',
  'onWarning',
  'focus',
] as const;

export type SemanticColorToken = (typeof semanticColorTokens)[number];
export type ColorScheme = Record<SemanticColorToken, string>;
export type Mode = 'light' | 'dark';

export interface Brand {
  id: string;
  name: string;
  fontFamily: string;
  radius: { sm: string; md: string; lg: string };
  colors: Record<Mode, ColorScheme>;
}

/** Aurora: produto financeiro, tom violeta, cantos discretos. */
const aurora: Brand = {
  id: 'aurora',
  name: 'Aurora',
  fontFamily: "'Inter', system-ui, sans-serif",
  radius: { sm: '4px', md: '8px', lg: '12px' },
  colors: {
    light: {
      bg: '#ffffff',
      surface: '#f7f6fb',
      surfaceRaised: '#ffffff',
      text: '#1b1530',
      textMuted: '#5b5472',
      border: '#d9d4e8',
      primary: '#5b3fd1',
      primaryHover: '#4a30b8',
      onPrimary: '#ffffff',
      danger: '#b42318',
      onDanger: '#ffffff',
      success: '#0e7a3d',
      onSuccess: '#ffffff',
      warning: '#8a5a00',
      onWarning: '#ffffff',
      focus: '#5b3fd1',
    },
    dark: {
      bg: '#0f0b1d',
      surface: '#18132b',
      surfaceRaised: '#221b3a',
      text: '#f1eefb',
      textMuted: '#b3abcc',
      border: '#3a3258',
      primary: '#b3a2ff',
      primaryHover: '#c7baff',
      onPrimary: '#1b1530',
      danger: '#ff9b91',
      onDanger: '#2a0a07',
      success: '#7ee2a4',
      onSuccess: '#052914',
      warning: '#f6c35b',
      onWarning: '#2a1c00',
      focus: '#b3a2ff',
    },
  },
};

/** Terra: produto de campo e logística, tom verde, cantos arredondados. */
const terra: Brand = {
  id: 'terra',
  name: 'Terra',
  fontFamily: "'Nunito Sans', system-ui, sans-serif",
  radius: { sm: '8px', md: '14px', lg: '24px' },
  colors: {
    light: {
      bg: '#fbfaf6',
      surface: '#f1efe6',
      surfaceRaised: '#ffffff',
      text: '#1d2418',
      textMuted: '#4f5946',
      border: '#d6d3c2',
      primary: '#2f6b2a',
      primaryHover: '#245520',
      onPrimary: '#ffffff',
      danger: '#a8341e',
      onDanger: '#ffffff',
      success: '#2f6b2a',
      onSuccess: '#ffffff',
      warning: '#7d5800',
      onWarning: '#ffffff',
      focus: '#2f6b2a',
    },
    dark: {
      bg: '#11150e',
      surface: '#1a2016',
      surfaceRaised: '#232b1e',
      text: '#eef2e6',
      textMuted: '#b2bca6',
      border: '#39442f',
      primary: '#9fd68f',
      primaryHover: '#b6e3a8',
      onPrimary: '#13200f',
      danger: '#ffa48f',
      onDanger: '#2b0b04',
      success: '#9fd68f',
      onSuccess: '#13200f',
      warning: '#f0c869',
      onWarning: '#2a1d00',
      focus: '#9fd68f',
    },
  },
};

export const brands = [aurora, terra] as const;
export type BrandId = (typeof brands)[number]['id'];

/** Espaçamento e tipografia são comuns a todas as marcas. */
export const space = { 1: '4px', 2: '8px', 3: '12px', 4: '16px', 5: '24px', 6: '32px' } as const;
export const fontSize = { sm: '0.875rem', md: '1rem', lg: '1.25rem', xl: '1.5rem' } as const;

export const toCssVarName = (token: string) =>
  `--ds-color-${token.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;
