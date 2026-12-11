import type { Meta, StoryObj } from '@storybook/react-vite';
import { TextField } from './TextField';

const meta = {
  title: 'Componentes/TextField',
  component: TextField,
  args: { label: 'E-mail', placeholder: 'voce@empresa.com' },
} satisfies Meta<typeof TextField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Padrao: Story = { name: 'Padrão' };
export const ComDica: Story = { name: 'Com dica', args: { hint: 'Usamos só para login e avisos de cobrança.' } };
export const ComErro: Story = { name: 'Com erro', args: { error: 'Informe um e-mail válido.', defaultValue: 'vitor@' } };
export const Obrigatorio: Story = { name: 'Obrigatório', args: { required: true } };
