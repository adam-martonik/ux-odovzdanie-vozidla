import type { ReactNode } from 'react';

export function Card({ children, title, as: As = 'section' }: { children: ReactNode; title?: ReactNode; as?: 'section' | 'div' }) {
  return (
    <As className="card">
      {title && <h2 className="card__title">{title}</h2>}
      {children}
    </As>
  );
}

export function Stat({ label, value, accent }: { label: string; value: ReactNode; accent?: boolean }) {
  return (
    <div className="stat">
      <span className="stat__label">{label}</span>
      <span className={accent ? 'price' : 'big-number'}>{value}</span>
    </div>
  );
}

export function FactList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="facts">
      {items.map((it, i) => (
        <li key={i}>{it}</li>
      ))}
    </ul>
  );
}
