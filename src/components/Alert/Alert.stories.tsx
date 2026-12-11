import type { Meta, StoryObj } from '@storybook/react-vite';
import { Alert } from './Alert';

const meta = {
  title: 'Componentes/Alert',
  component: Alert,
  args: { title: 'Pagamento pendente', children: 'Regularize até sexta para não perder o acesso.' },
  argTypes: { tone: { control: 'inline-radio', options: ['info', 'success', 'warning', 'danger'] } },
} satisfies Meta<typeof Alert>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Tons: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 520 }}>
      <Alert tone="info" title="Nova versão disponível">Atualize para ver os relatórios.</Alert>
      <Alert tone="success" title="Pagamento confirmado">Seu plano já está ativo.</Alert>
      <Alert tone="warning" title="Pagamento pendente">Regularize até sexta.</Alert>
      <Alert tone="danger" title="Cartão recusado">Tente outro cartão ou fale com o banco.</Alert>
    </div>
  ),
};
