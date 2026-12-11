import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert } from '../components/Alert/Alert';
import { Badge } from '../components/Badge/Badge';
import { Button } from '../components/Button/Button';
import { Card } from '../components/Card/Card';
import { TextField } from '../components/TextField/TextField';
import { ThemeProvider } from '../theme/ThemeProvider';
import { brands, semanticColorTokens, type Mode } from '../tokens/brands';
import { contrastPairs, contrastRatio } from '../tokens/contrast';

const meta = {
  title: 'Fundamentos/Multimarca',
  parameters: { layout: 'fullscreen' },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

function TelaDeExemplo() {
  return (
    <Card
      as="article"
      title="Assinatura"
      footer={
        <>
          <Button variant="ghost">Cancelar</Button>
          <Button>Confirmar</Button>
        </>
      }
    >
      <div style={{ display: 'grid', gap: 12 }}>
        <div style={{ display: 'flex', gap: 8 }}>
          <Badge tone="success">Ativo</Badge>
          <Badge tone="warning">Renova em 3 dias</Badge>
        </div>
        <TextField label="Nome no cartão" defaultValue="Ana Souza" />
        <TextField label="E-mail" defaultValue="ana@" error="Informe um e-mail válido." />
        <Alert tone="info" title="Sem fidelidade">
          Cancele quando quiser.
        </Alert>
      </div>
    </Card>
  );
}

/** A mesma tela, o mesmo código: só muda o atributo de marca e de modo. */
export const MesmaTelaQuatroTemas: Story = {
  name: 'Mesma tela, 2 marcas x 2 modos',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))' }}>
      {brands.flatMap((brand) =>
        (['light', 'dark'] as Mode[]).map((mode) => (
          <ThemeProvider key={`${brand.id}-${mode}`} brand={brand.id} mode={mode}>
            <div style={{ padding: 24 }}>
              <p style={{ margin: '0 0 12px', fontWeight: 700 }}>
                {brand.name} · {mode === 'light' ? 'claro' : 'escuro'}
              </p>
              <TelaDeExemplo />
            </div>
          </ThemeProvider>
        )),
      )}
    </div>
  ),
};

/** Todos os tokens semânticos e o contraste de cada par prometido. */
export const TokensEContraste: Story = {
  name: 'Tokens e contraste',
  render: () => (
    <div style={{ display: 'grid', gap: 32, padding: 24 }}>
      {brands.flatMap((brand) =>
        (['light', 'dark'] as Mode[]).map((mode) => {
          const c = brand.colors[mode];
          return (
            <section key={`${brand.id}-${mode}`}>
              <h2 style={{ margin: '0 0 12px' }}>
                {brand.name} · {mode === 'light' ? 'claro' : 'escuro'}
              </h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                {semanticColorTokens.map((t) => (
                  <div key={t} style={{ width: 120, fontSize: 12 }}>
                    <div style={{ height: 40, background: c[t], border: '1px solid #8886', borderRadius: 6 }} />
                    <code>{t}</code>
                    <div>{c[t]}</div>
                  </div>
                ))}
              </div>
              <table style={{ borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr>
                    <th style={{ textAlign: 'left', padding: 4 }}>Par</th>
                    <th style={{ textAlign: 'right', padding: 4 }}>Contraste</th>
                    <th style={{ textAlign: 'right', padding: 4 }}>Mínimo</th>
                  </tr>
                </thead>
                <tbody>
                  {contrastPairs.map((p) => {
                    const r = contrastRatio(c[p.fg], c[p.bg]);
                    return (
                      <tr key={`${p.fg}-${p.bg}`}>
                        <td style={{ padding: 4 }}>
                          <span style={{ background: c[p.bg], color: c[p.fg], padding: '2px 6px', borderRadius: 4 }}>
                            {p.fg} / {p.bg}
                          </span>
                        </td>
                        <td style={{ textAlign: 'right', padding: 4 }}>{r.toFixed(2)}:1</td>
                        <td style={{ textAlign: 'right', padding: 4 }}>{p.min}:1</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </section>
          );
        }),
      )}
    </div>
  ),
};
