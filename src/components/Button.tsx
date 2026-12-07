import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'neutral' | 'danger' | 'subtle';

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: 'md' | 'sm';
  icon?: ReactNode;
  block?: boolean;
}

/** SDS „Button“ – varianty Primary / Neutral / Danger / Subtle. */
export function Button({ variant = 'primary', size = 'md', icon, block = true, className = '', children, ...rest }: Props) {
  return (
    <button
      type="button"
      className={`btn btn--${variant} btn--${size} ${block ? 'btn--block' : ''} ${className}`}
      {...rest}
    >
      {icon && <span className="btn__icon" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </button>
  );
}

/** Odkaz vzhľadovo ako tlačidlo (napr. tel: linka). */
export function ButtonLink({
  variant = 'primary',
  icon,
  href,
  children,
}: {
  variant?: Variant;
  icon?: ReactNode;
  href: string;
  children: ReactNode;
}) {
  return (
    <a className={`btn btn--${variant} btn--md btn--block`} href={href}>
      {icon && <span className="btn__icon" aria-hidden="true">{icon}</span>}
      <span>{children}</span>
    </a>
  );
}
