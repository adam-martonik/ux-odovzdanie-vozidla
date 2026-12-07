import type { CarView, DamageType } from '../data/mock';

export type ScreenId =
  | 'end-trip' // 01 / E0
  | 'check' // 02
  | 'new-damage' // 04
  | 'camera' // 05 / E5
  | 'preview' // 06
  | 'summary' // 07 / E4 / E6
  | 'success' // 08 / 08b / E1b / E1c
  | 'offline-mode' // E1
  | 'ble-error' // E2
  | 'severe-confirm' // E3
  | 'assistance' // E3b
  | 'protocol'; // E8

export type Severity = 'minor' | 'severe';

export interface Photo {
  id: string;
  /** objectURL nahratého súboru alebo undefined = simulovaná fotka */
  src?: string;
  takenAt: string;
}

export interface DamageReport {
  view: CarView;
  zoneId?: string;
  zoneLabel?: string;
  type?: DamageType;
  severity: Severity;
  note: string;
  photos: Photo[];
}

export interface Simulation {
  online: boolean;
  bleFails: boolean;
  badLight: boolean;
}

export type LockState = 'unlocked' | 'locked-online' | 'locked-offline' | 'synced';

export interface Toast {
  id: number;
  text: string;
  tone: 'success' | 'warning' | 'danger' | 'info';
}

export interface AppState {
  history: ScreenId[];
  sim: Simulation;
  /** scenár 2 – vozidlo stojí v podzemnej garáži (poloha sa nemení so signálom) */
  inGarage: boolean;
  damage: DamageReport | null;
  /** pozičné zistenie – blesk sa po E5 automaticky zapne */
  autoFlash: boolean;
  lock: LockState;
  bleAttempts: number;
  vehicleDisabled: boolean;
  leaveDialogOpen: boolean;
  toasts: Toast[];
}
