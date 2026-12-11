import type { Preview } from '@storybook/react-vite';
import { ThemeProvider } from '../src/theme/ThemeProvider';
import { brands, type BrandId, type Mode } from '../src/tokens/brands';
import '../src/styles/tokens.css';
import '../src/styles/components.css';

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    brand: {
      description: 'Marca',
      toolbar: {
        title: 'Marca',
        icon: 'paintbrush',
        items: brands.map((b) => ({ value: b.id, title: b.name })),
        dynamicTitle: true,
      },
    },
    mode: {
      description: 'Modo de cor',
      toolbar: {
        title: 'Modo',
        icon: 'mirror',
        items: [
          { value: 'light', title: 'Claro', icon: 'sun' },
          { value: 'dark', title: 'Escuro', icon: 'moon' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { brand: 'aurora', mode: 'light' },
  decorators: [
    (Story, context) => (
      <ThemeProvider brand={context.globals.brand as BrandId} mode={context.globals.mode as Mode}>
        <div style={{ padding: 24, minHeight: context.viewMode === 'docs' ? undefined : '100vh', boxSizing: 'border-box' }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
  parameters: {
    layout: 'fullscreen',
    a11y: { test: 'error' },
    controls: { expanded: true },
  },
};

export default preview;
