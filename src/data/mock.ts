// Simulované lokálne dáta – prototyp nepotrebuje backend ani databázu.

export const vehicle = {
  model: 'VW Golf',
  plate: 'BL 123CD',
  fuel: 78,
  odometerKm: 34820,
};

export const trip = {
  distanceKm: 45,
  durationLabel: '1 h 15 min',
  priceEur: 12.5,
  driver: 'Tomáš K.',
  driverId: 'TK-8821',
  startedAt: '19:59',
};

export const locations = {
  online: { label: 'Košice – Hlavná 48', detail: 'Zóna A1 • Parkovanie povolené', gps: '48.7204° N, 21.2581° E' },
  offline: { label: 'Košice – OC Aupark', detail: 'Podzemná garáž (−2. posch.)', gps: '48.7164° N, 21.2611° E' },
};

export const supportPhone = '+421 800 123 456';

export const protocolId = 'CS-2026-8412';
export const offlineCertId = 'OFF-2026-8412';
export const assistanceRef = 'AS-2026-8412';

export const formatEur = (v: number) =>
  v.toLocaleString('sk-SK', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + ' €';

export type CarView = 'top' | 'side' | 'front' | 'rear';

export const viewLabels: Record<CarView, string> = {
  top: 'Zhora',
  side: 'Zboku',
  front: 'Spredu',
  rear: 'Zozadu',
};

export interface Zone {
  id: string;
  label: string;
  /** pozícia hotspotu v % šírky/výšky siluety */
  x: number;
  y: number;
}

/** 9 symetrických klikateľných hotspotov pre každý pohľad (zistenie U3 z testovania). */
export const zones: Record<CarView, Zone[]> = {
  top: [
    { id: 'top-bumper-f', label: 'Predný nárazník', x: 50, y: 6 },
    { id: 'top-hood', label: 'Kapota', x: 50, y: 22 },
    { id: 'top-door-fl', label: 'Ľavé predné dvere', x: 20, y: 42 },
    { id: 'top-door-fr', label: 'Pravé predné dvere', x: 80, y: 42 },
    { id: 'top-roof', label: 'Strecha', x: 50, y: 50 },
    { id: 'top-door-rl', label: 'Ľavé zadné dvere', x: 20, y: 62 },
    { id: 'top-door-rr', label: 'Pravé zadné dvere', x: 80, y: 62 },
    { id: 'top-trunk', label: 'Kufor', x: 50, y: 80 },
    { id: 'top-bumper-r', label: 'Zadný nárazník', x: 50, y: 94 },
  ],
  side: [
    { id: 'side-bumper-f', label: 'Predný pravý nárazník', x: 7, y: 60 },
    { id: 'side-fender-f', label: 'Predný blatník', x: 22, y: 45 },
    { id: 'side-wheel-f', label: 'Predné koleso', x: 23, y: 80 },
    { id: 'side-mirror', label: 'Spätné zrkadlo', x: 38, y: 30 },
    { id: 'side-door-f', label: 'Predné dvere', x: 45, y: 55 },
    { id: 'side-door-r', label: 'Zadné dvere', x: 62, y: 55 },
    { id: 'side-sill', label: 'Prah', x: 52, y: 82 },
    { id: 'side-wheel-r', label: 'Zadné koleso', x: 77, y: 80 },
    { id: 'side-fender-r', label: 'Zadný blatník', x: 88, y: 48 },
  ],
  front: [
    { id: 'front-windshield', label: 'Čelné sklo', x: 50, y: 22 },
    { id: 'front-hood', label: 'Kapota', x: 50, y: 42 },
    { id: 'front-mirror-l', label: 'Ľavé zrkadlo', x: 8, y: 36 },
    { id: 'front-mirror-r', label: 'Pravé zrkadlo', x: 92, y: 36 },
    { id: 'front-light-l', label: 'Ľavý svetlomet', x: 22, y: 58 },
    { id: 'front-grille', label: 'Maska chladiča', x: 50, y: 60 },
    { id: 'front-light-r', label: 'Pravý svetlomet', x: 78, y: 58 },
    { id: 'front-bumper-l', label: 'Predný ľavý nárazník', x: 25, y: 80 },
    { id: 'front-bumper-r', label: 'Predný pravý nárazník', x: 75, y: 80 },
  ],
  rear: [
    { id: 'rear-window', label: 'Zadné sklo', x: 50, y: 22 },
    { id: 'rear-trunk', label: 'Veko kufra', x: 50, y: 44 },
    { id: 'rear-pillar-l', label: 'Ľavý zadný stĺpik', x: 12, y: 36 },
    { id: 'rear-pillar-r', label: 'Pravý zadný stĺpik', x: 88, y: 36 },
    { id: 'rear-light-l', label: 'Ľavé zadné svetlo', x: 22, y: 58 },
    { id: 'rear-plate', label: 'Evidenčné číslo', x: 50, y: 62 },
    { id: 'rear-light-r', label: 'Pravé zadné svetlo', x: 78, y: 58 },
    { id: 'rear-bumper-l', label: 'Zadný ľavý nárazník', x: 25, y: 80 },
    { id: 'rear-bumper-r', label: 'Zadný pravý nárazník', x: 75, y: 80 },
  ],
};

export const damageTypes = ['Škrabanec', 'Preliačina', 'Dobka na skle', 'Disk / Koleso', 'Interiér', 'Iné'] as const;
export type DamageType = (typeof damageTypes)[number];

export const quickPhrases = ['Odrenina od obrubníka', 'Škrabanec z parkoviska', 'Prasknutý plast'];
