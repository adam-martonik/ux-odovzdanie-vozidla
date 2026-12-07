import type { ReactNode } from 'react';

/** Spoločná kostra obrazovky: hlavička, rolovateľný obsah a lepkavá päta s akciami. */
export function Screen({ header, children, footer, dark }: { header: ReactNode; children: ReactNode; footer?: ReactNode; dark?: boolean }) {
  return (
    <div className={`screen ${dark ? 'screen--dark' : ''}`}>
      {header}
      <main id="obsah" className="screen__body">
        {children}
      </main>
      {footer && <div className="screen__footer">{footer}</div>}
    </div>
  );
}
