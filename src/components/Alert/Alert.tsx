import type { HTMLAttributes, ReactNode } from 'react';

export type AlertTone = 'info' | 'success' | 'warning' | 'danger';

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  tone?: AlertTone;
  title?: ReactNode;
}

/**
 * Erro e aviso usam role="alert" (anunciados na hora).
 * Info e sucesso usam role="status" (anunciados sem interromper).
 */
export function Alert({ tone = 'info', title, children, className, ...rest }: AlertProps) {
  const role = tone === 'danger' || tone === 'warning' ? 'alert' : 'status';
  return (
    <div role={role} className={['ds-alert', `ds-alert--${tone}`, className].filter(Boolean).join(' ')} {...rest}>
      {title && <p className="ds-alert__title">{title}</p>}
      {children && <div className="ds-alert__body">{children}</div>}
    </div>
  );
}
