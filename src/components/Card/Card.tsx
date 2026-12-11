import { useId, type HTMLAttributes, type ReactNode } from 'react';

export interface CardProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  /**
   * Nível do título. Ajuste conforme onde o card está na página,
   * para a hierarquia de títulos não pular níveis (WCAG 1.3.1).
   */
  headingLevel?: 2 | 3 | 4;
  /** Área de ações no rodapé (botões, links). */
  footer?: ReactNode;
  /** Tag semântica do card. `div` não vira região nomeada. */
  as?: 'section' | 'article' | 'div';
}

export function Card({
  title,
  headingLevel = 2,
  footer,
  as: Tag = 'section',
  children,
  className,
  ...rest
}: CardProps) {
  const headingId = useId();
  const labelled = title && Tag !== 'div';
  const Heading = `h${headingLevel}` as const;
  return (
    <Tag
      className={['ds-card', className].filter(Boolean).join(' ')}
      aria-labelledby={labelled ? headingId : undefined}
      {...rest}
    >
      {title && (
        <Heading id={headingId} className="ds-card__title">
          {title}
        </Heading>
      )}
      <div className="ds-card__body">{children}</div>
      {footer && <div className="ds-card__footer">{footer}</div>}
    </Tag>
  );
}
