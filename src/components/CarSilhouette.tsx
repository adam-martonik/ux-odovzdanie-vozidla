import type { CarView, Zone } from '../data/mock';

/** Jednoduché vektorové siluety VW Golf pre 4 pohľady. */
function Outline({ view }: { view: CarView }) {
  const body = { fill: '#e8eef7', stroke: '#3d4f6b', strokeWidth: 2 };
  const glass = { fill: '#b9c9de', stroke: '#3d4f6b', strokeWidth: 1.5 };
  const wheel = { fill: '#2c2c2c' };
  switch (view) {
    case 'top':
      return (
        <g>
          <rect x="62" y="8" width="76" height="184" rx="30" {...body} />
          <path d="M72 62 Q100 50 128 62 L124 84 Q100 78 76 84 Z" {...glass} />
          <rect x="76" y="88" width="48" height="48" rx="6" {...glass} opacity="0.55" />
          <path d="M76 140 Q100 146 124 140 L128 158 Q100 166 72 158 Z" {...glass} />
          <rect x="52" y="40" width="10" height="26" rx="4" {...wheel} />
          <rect x="138" y="40" width="10" height="26" rx="4" {...wheel} />
          <rect x="52" y="134" width="10" height="26" rx="4" {...wheel} />
          <rect x="138" y="134" width="10" height="26" rx="4" {...wheel} />
        </g>
      );
    case 'side':
      return (
        <g>
          <path d="M8 120 L12 92 Q16 82 40 78 L70 76 Q96 46 120 44 L160 44 Q178 46 190 76 L194 120 Z" {...body} />
          <path d="M78 76 Q98 52 118 52 L118 76 Z" {...glass} />
          <path d="M124 52 L156 52 Q170 56 180 76 L124 76 Z" {...glass} />
          <line x1="121" y1="78" x2="121" y2="118" stroke="#3d4f6b" strokeWidth="1.5" />
          <circle cx="46" cy="122" r="17" {...wheel} />
          <circle cx="156" cy="122" r="17" {...wheel} />
          <circle cx="46" cy="122" r="7" fill="#9aa7b8" />
          <circle cx="156" cy="122" r="7" fill="#9aa7b8" />
        </g>
      );
    case 'front':
    case 'rear':
      return (
        <g>
          <path d="M24 150 L24 104 Q26 80 50 72 L64 34 Q100 26 136 34 L150 72 Q174 80 176 104 L176 150 Z" {...body} />
          <path d="M68 40 Q100 32 132 40 L144 70 L56 70 Z" {...glass} />
          <rect x="34" y="96" width="34" height="14" rx="5" fill={view === 'front' ? '#fff6c7' : '#e06767'} stroke="#3d4f6b" />
          <rect x="132" y="96" width="34" height="14" rx="5" fill={view === 'front' ? '#fff6c7' : '#e06767'} stroke="#3d4f6b" />
          {view === 'front' ? (
            <rect x="76" y="100" width="48" height="18" rx="4" fill="#3d4f6b" />
          ) : (
            <rect x="80" y="112" width="40" height="12" rx="2" fill="#fff" stroke="#3d4f6b" />
          )}
          <rect x="30" y="150" width="22" height="16" rx="3" {...wheel} />
          <rect x="148" y="150" width="22" height="16" rx="3" {...wheel} />
          <rect x="10" y="78" width="16" height="10" rx="3" {...body} />
          <rect x="174" y="78" width="16" height="10" rx="3" {...body} />
        </g>
      );
  }
}

const viewBox: Record<CarView, string> = {
  top: '0 0 200 200',
  side: '0 30 200 112',
  front: '0 20 200 150',
  rear: '0 20 200 150',
};

interface Props {
  view: CarView;
  zones?: Zone[];
  selectedId?: string;
  onSelect?: (z: Zone) => void;
  /** zvýraznenie zóny bez interakcie (napr. v súhrne) */
  marked?: string;
}

/**
 * Silueta s 9 klikateľnými hotspotmi. Každý hotspot je samostatné <button>
 * s textovým názvom zóny (aria-label) a dotykovou plochou min. 44 × 44 px.
 */
export function CarSilhouette({ view, zones = [], selectedId, onSelect, marked }: Props) {
  const label = `Silueta vozidla – pohľad ${view}`;
  return (
    <div className={`car car--${view}`}>
      <svg viewBox={viewBox[view]} role="img" aria-label={label} className="car__svg">
        <Outline view={view} />
      </svg>
      {zones.map((z) => {
        const active = z.id === selectedId || z.id === marked;
        return onSelect ? (
          <button
            key={z.id}
            type="button"
            className={`hotspot ${active ? 'is-selected' : ''}`}
            style={{ left: `${z.x}%`, top: `${z.y}%` }}
            aria-pressed={active}
            aria-label={z.label}
            title={z.label}
            onClick={() => onSelect(z)}
          >
            <span aria-hidden="true">{active ? '!' : '+'}</span>
          </button>
        ) : active ? (
          <span key={z.id} className="hotspot is-selected is-static" style={{ left: `${z.x}%`, top: `${z.y}%` }} aria-hidden="true">
            !
          </span>
        ) : null;
      })}
    </div>
  );
}
