import type { Photo } from '../state/types';

/** Simulovaná fotka poškodenia (bok auta so škrabancom) alebo skutočne nahratý obrázok. */
export function PhotoView({ photo, alt, blurry }: { photo?: Photo; alt: string; blurry?: boolean }) {
  if (photo?.src) {
    return <img className="photo" src={photo.src} alt={alt} />;
  }
  return (
    <svg className={`photo ${blurry ? 'photo--blurry' : ''}`} viewBox="0 0 320 180" role="img" aria-label={alt}>
      <defs>
        <linearGradient id="g-bg" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor={blurry ? '#0b0f18' : '#1c2a40'} />
          <stop offset="1" stopColor={blurry ? '#151b26' : '#2b3c58'} />
        </linearGradient>
      </defs>
      <rect width="320" height="180" fill="url(#g-bg)" />
      <path d="M0 150 L20 80 Q40 50 110 46 L300 40 L320 60 L320 150 Z" fill={blurry ? '#3b4658' : '#7d8fa8'} />
      <circle cx="58" cy="146" r="30" fill="#0f1520" />
      <path d="M150 104 L230 96" stroke="#e5484d" strokeWidth="3" strokeLinecap="round" opacity={blurry ? 0.4 : 1} />
      <path d="M160 110 L215 104" stroke="#f3b0b2" strokeWidth="2" strokeLinecap="round" opacity={blurry ? 0.4 : 1} />
      {!blurry && <rect x="138" y="84" width="104" height="36" rx="4" fill="none" stroke="#e5484d" strokeDasharray="4 3" />}
    </svg>
  );
}
