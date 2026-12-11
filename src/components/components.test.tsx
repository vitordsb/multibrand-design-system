import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Alert } from './Alert/Alert';
import { Badge } from './Badge/Badge';
import { Button } from './Button/Button';
import { Card } from './Card/Card';
import { TextField } from './TextField/TextField';
import { useTheme } from '../theme/ThemeProvider';
import { axeViolations, renderWithTheme } from '../test-utils';
import { render } from '@testing-library/react';

describe('ThemeProvider', () => {
  it('aplica marca e modo como atributos, sem prop de cor nos componentes', () => {
    const { container } = renderWithTheme(<Button>Salvar</Button>, { brand: 'terra', mode: 'dark' });
    const root = container.querySelector('.ds-root');
    expect(root).toHaveAttribute('data-ds-brand', 'terra');
    expect(root).toHaveAttribute('data-ds-mode', 'dark');
  });

  it('useTheme fora do provider explica o erro', () => {
    function Leitor() {
      useTheme();
      return null;
    }
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Leitor />)).toThrow(/ThemeProvider/);
    spy.mockRestore();
  });
});

describe('Button', () => {
  it('dispara onClick', async () => {
    const onClick = vi.fn();
    renderWithTheme(<Button onClick={onClick}>Enviar</Button>);
    await userEvent.click(screen.getByRole('button', { name: 'Enviar' }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('em loading fica ocupado e não dispara clique', async () => {
    const onClick = vi.fn();
    renderWithTheme(
      <Button loading onClick={onClick}>
        Enviar
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Enviar' });
    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    await userEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it('é type="button" por padrão, para não enviar formulários sem querer', () => {
    renderWithTheme(<Button>Ok</Button>);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });
});

describe('TextField', () => {
  it('liga label, dica e erro ao input', () => {
    renderWithTheme(<TextField label="E-mail" hint="Usamos só para login" error="E-mail inválido" />);
    const input = screen.getByLabelText('E-mail');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    expect(input).toHaveAccessibleDescription('Usamos só para login E-mail inválido');
    expect(screen.getByRole('alert')).toHaveTextContent('E-mail inválido');
  });

  it('aceita digitação', async () => {
    renderWithTheme(<TextField label="Nome" />);
    const input = screen.getByLabelText('Nome');
    await userEvent.type(input, 'Vitor');
    expect(input).toHaveValue('Vitor');
  });
});

describe('Card', () => {
  it('vira região nomeada pelo título', () => {
    renderWithTheme(<Card title="Plano Pro">Conteúdo</Card>);
    expect(screen.getByRole('region', { name: 'Plano Pro' })).toBeInTheDocument();
  });

  it('dois cards têm ids de título diferentes', () => {
    renderWithTheme(
      <>
        <Card title="A">a</Card>
        <Card title="B">b</Card>
      </>,
    );
    expect(screen.getByRole('region', { name: 'A' })).toBeInTheDocument();
    expect(screen.getByRole('region', { name: 'B' })).toBeInTheDocument();
  });
});

describe('Alert', () => {
  it('erro interrompe (alert); sucesso não interrompe (status)', () => {
    renderWithTheme(
      <>
        <Alert tone="danger" title="Falhou" />
        <Alert tone="success" title="Salvo" />
      </>,
    );
    expect(screen.getByRole('alert')).toHaveTextContent('Falhou');
    expect(screen.getByRole('status')).toHaveTextContent('Salvo');
  });
});

describe('acessibilidade (axe)', () => {
  it.each(['aurora', 'terra'] as const)('tela completa sem violações na marca %s', async (brand) => {
    const { container } = renderWithTheme(
      <main>
        <h1>Conta</h1>
        <Card
          title="Dados pessoais"
          footer={
            <>
              <Button variant="ghost">Cancelar</Button>
              <Button>Salvar</Button>
            </>
          }
        >
          <TextField label="Nome" required />
          <TextField label="E-mail" error="E-mail inválido" />
        </Card>
        <Badge tone="success">Ativo</Badge>
        <Alert tone="warning" title="Pagamento pendente">
          Regularize até sexta.
        </Alert>
      </main>,
      { brand },
    );
    expect(await axeViolations(container)).toEqual([]);
  });
});

describe('Card: hierarquia de títulos', () => {
  it('usa h2 por padrão e aceita outro nível', () => {
    renderWithTheme(
      <>
        <Card title="Padrão">x</Card>
        <Card title="Aninhado" headingLevel={3}>
          y
        </Card>
      </>,
    );
    expect(screen.getByRole('heading', { name: 'Padrão', level: 2 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Aninhado', level: 3 })).toBeInTheDocument();
  });
});
