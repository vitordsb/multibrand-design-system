import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';
import { Card } from './Card';

const meta = {
  title: 'Componentes/Card',
  component: Card,
  args: { title: 'Plano Pro', children: 'Até 10 projetos ativos, suporte prioritário e relatórios mensais.' },
} satisfies Meta<typeof Card>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Simples: Story = {};

export const ComAcoes: Story = {
  name: 'Com ações',
  args: {
    footer: (
      <>
        <Button variant="ghost">Detalhes</Button>
        <Button>Assinar</Button>
      </>
    ),
    children: (
      <>
        <Badge tone="primary">Mais escolhido</Badge>
        <p>Até 10 projetos ativos, suporte prioritário e relatórios mensais.</p>
      </>
    ),
  },
};
