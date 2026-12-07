import type { ReactNode } from 'react';

export type Tone = 'neutral' | 'info' | 'positive' | 'warning' | 'danger';

/** SDS „Tag“. */
export function Tag({ tone = 'neutral', children }: { tone?: Tone; children: ReactNode }) {
  return <span className={`tag tag--${tone}`}>{children}</span>;
}
