import type { ReactNode } from 'react';
import type { Tone } from './Tag';

const icons: Record<Tone, string> = {
  neutral: 'ℹ️',
  info: '🛡️',
  positive: '✓',
  warning: '⚠',
  danger: '✕',
};

interface Props {
  tone?: Tone;
  title: ReactNode;
  children?: ReactNode;
  icon?: string;
  /** role="alert" pre chyby, ktoré vznikli akciou používateľa */
  live?: boolean;
  strong?: boolean;
  action?: ReactNode;
}

/** Stavová karta (SDS Card + farebný okraj podľa stavu). */
export function Notice({ tone = 'neutral', title, children, icon, live, strong, action }: Props) {
  return (
    <div className={`notice notice--${tone} ${strong ? 'notice--strong' : ''}`} role={live ? 'alert' : undefined}>
      <p className="notice__title">
        <span aria-hidden="true" className="notice__icon">{icon ?? icons[tone]}</span> {title}
      </p>
      {children && <div className="notice__body">{children}</div>}
      {action && <div className="notice__action">{action}</div>}
    </div>
  );
}
