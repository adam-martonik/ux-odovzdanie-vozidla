import type { AppState, DamageReport, Photo, ScreenId, Simulation, Toast } from './types';
import type { CarView, DamageType } from '../data/mock';

export const initialState: AppState = {
  history: ['end-trip'],
  sim: { online: true, bleFails: false, badLight: false },
  inGarage: false,
  damage: null,
  autoFlash: false,
  lock: 'unlocked',
  bleAttempts: 0,
  vehicleDisabled: false,
  leaveDialogOpen: false,
  toasts: [],
};

export type Action =
  | { type: 'go'; screen: ScreenId }
  | { type: 'replace'; screen: ScreenId }
  | { type: 'back' }
  | { type: 'reset'; sim?: Partial<Simulation> }
  | { type: 'sim'; patch: Partial<Simulation> }
  | { type: 'startDamage' }
  | { type: 'updateDamage'; patch: Partial<Omit<DamageReport, 'photos'>> }
  | { type: 'selectZone'; view: CarView; zoneId: string; zoneLabel: string }
  | { type: 'selectType'; damageType: DamageType }
  | { type: 'addPhoto'; photo: Photo }
  | { type: 'removePhoto'; id: string }
  | { type: 'autoFlash' }
  | { type: 'lock'; mode: 'online' | 'offline' }
  | { type: 'bleFailed' }
  | { type: 'synced' }
  | { type: 'disableVehicle' }
  | { type: 'leaveDialog'; open: boolean }
  | { type: 'toast'; text: string; tone?: Toast['tone'] }
  | { type: 'dismissToast'; id: number };

let toastSeq = 1;

const current = (s: AppState) => s.history[s.history.length - 1];

function withToast(s: AppState, text: string, tone: Toast['tone'] = 'info'): AppState {
  return { ...s, toasts: [...s.toasts, { id: toastSeq++, text, tone }] };
}

export function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'go':
      if (current(state) === action.screen) return state;
      return { ...state, history: [...state.history, action.screen], leaveDialogOpen: false };
    case 'replace':
      return { ...state, history: [...state.history.slice(0, -1), action.screen], leaveDialogOpen: false };
    case 'back':
      if (state.history.length <= 1) return state;
      return { ...state, history: state.history.slice(0, -1), leaveDialogOpen: false };
    case 'reset': {
      const sim = { ...state.sim, ...action.sim };
      return { ...initialState, sim, inGarage: action.sim ? !sim.online : state.inGarage, toasts: [] };
    }
    case 'sim': {
      let next: AppState = { ...state, sim: { ...state.sim, ...action.patch } };
      // Automatická synchronizácia po obnovení signálu (E1b → E1c).
      if (action.patch.online === true && !state.sim.online && state.lock === 'locked-offline') {
        next = withToast({ ...next, lock: 'synced' }, 'Signál obnovený – dáta a fotky boli synchronizované.', 'success');
      } else if (action.patch.online === false && state.sim.online) {
        next = withToast(next, 'Stratili ste mobilný signál. Aplikácia pokračuje v režime bez signálu.', 'warning');
      } else if (action.patch.online === true && !state.sim.online) {
        next = withToast(next, 'Mobilný signál je opäť dostupný.', 'success');
      }
      return next;
    }
    case 'startDamage':
      return {
        ...state,
        damage: state.damage ?? { view: 'top', severity: 'minor', note: '', photos: [] },
      };
    case 'updateDamage':
      if (!state.damage) return state;
      return { ...state, damage: { ...state.damage, ...action.patch } };
    case 'selectZone':
      if (!state.damage) return state;
      return {
        ...state,
        damage: { ...state.damage, view: action.view, zoneId: action.zoneId, zoneLabel: action.zoneLabel },
      };
    case 'selectType':
      if (!state.damage) return state;
      return { ...state, damage: { ...state.damage, type: action.damageType } };
    case 'addPhoto':
      if (!state.damage) return state;
      return { ...state, damage: { ...state.damage, photos: [...state.damage.photos, action.photo] } };
    case 'removePhoto':
      if (!state.damage) return state;
      return {
        ...state,
        damage: { ...state.damage, photos: state.damage.photos.filter((p) => p.id !== action.id) },
      };
    case 'autoFlash':
      return { ...state, autoFlash: true };
    case 'lock':
      return { ...state, lock: action.mode === 'online' ? 'locked-online' : 'locked-offline', bleAttempts: 0 };
    case 'bleFailed':
      return { ...state, bleAttempts: state.bleAttempts + 1 };
    case 'synced':
      return { ...state, lock: 'synced' };
    case 'disableVehicle':
      return { ...state, vehicleDisabled: true };
    case 'leaveDialog':
      return { ...state, leaveDialogOpen: action.open };
    case 'toast':
      return withToast(state, action.text, action.tone);
    case 'dismissToast':
      return { ...state, toasts: state.toasts.filter((t) => t.id !== action.id) };
    default:
      return state;
  }
}

export const currentScreen = current;
