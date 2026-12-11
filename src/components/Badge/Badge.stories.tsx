import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const meta = {
  title: 'Componentes/Badge',
  component: Badge,
  args: { children: 'Ativo' },
  argTypes: { tone: { control: 'inline-radio', options: ['neutral', 'primary', 'success', 'warning', 'danger'] } },
} satisfies Meta<typeof Badge>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tons: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 8 }}>
      <Badge>Rascunho</Badge>
      <Badge tone="primary">Novo</Badge>
      <Badge tone="success">Pago</Badge>
      <Badge tone="warning">Pendente</Badge>
      <Badge tone="danger">Atrasado</Badge>
    </div>
  ),
};
