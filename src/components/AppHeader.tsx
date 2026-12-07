import { useEffect, useRef } from 'react';
import { Tag, type Tone } from './Tag';

export type Mode = 'online' | 'offline' | 'synced';

interface Props {
  title: string;
  onBack?: () => void;
  badge?: { text: string; tone: Tone };
  /** 0–1, zobrazí progress bar postupu odovzdania */
  progress?: number;
  mode?: Mode;
  dark?: boolean;
}

/** Hlavička obrazovky: späť, nadpis, stav/krok a progress bar farebne kódovaný podľa režimu. */
export function AppHeader({ title, onBack, badge, progress, mode = 'online', dark }: Props) {
  const h1 = useRef<HTMLHeadingElement>(null);
  // Po zmene obrazovky presunieme fokus na nadpis – čítačka obrazovky oznámi nový kontext.
  useEffect(() => {
    h1.current?.focus();
  }, [title]);

  return (
    <header className={`app-header ${dark ? 'app-header--dark' : ''}`}>
      <div className="app-header__bar">
        {onBack ? (
          <button type="button" className="icon-btn" onClick={onBack} aria-label="Späť">
            <span aria-hidden="true">←</span>
          </button>
        ) : (
          <span className="icon-btn icon-btn--placeholder" aria-hidden="true" />
        )}
        <h1 className="app-header__title" tabIndex={-1} ref={h1}>
          {title}
        </h1>
        <div className="app-header__badge">{badge && <Tag tone={badge.tone}>{badge.text}</Tag>}</div>
      </div>
      {progress !== undefined && (
        <div
          className={`progress progress--${mode}`}
          role="progressbar"
          aria-label="Postup odovzdania vozidla"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress * 100)}
        >
          <div className="progress__fill" style={{ width: `${progress * 100}%` }} />
        </div>
      )}
    </header>
  );
}
