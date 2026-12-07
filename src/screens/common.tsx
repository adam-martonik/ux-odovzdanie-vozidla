import { useApp, useDerived } from '../state/AppState';
import type { Mode } from '../components/AppHeader';
import { vehicle, locations } from '../data/mock';
import type { ScreenId } from '../state/types';

/** Spoločné údaje pre hlavičku: farba režimu a „Krok x z 4“. */
export function useStep(step: 1 | 2 | 3 | 4) {
  const { state } = useApp();
  const { offline } = useDerived();
  const mode: Mode = state.lock === 'synced' ? 'synced' : offline ? 'offline' : 'online';
  return {
    progress: step / 4,
    mode,
    badge: offline
      ? { text: `Offline • krok ${step}/4`, tone: 'warning' as const }
      : { text: `Krok ${step} z 4`, tone: 'info' as const },
  };
}

export function useLocation() {
  const { state } = useApp();
  return state.inGarage ? locations.offline : locations.online;
}

export function useNav() {
  const { state, dispatch } = useApp();
  const current = state.history[state.history.length - 1];
  const draftDirty =
    !!state.damage && (!!state.damage.zoneId || !!state.damage.type || state.damage.note.length > 0 || state.damage.photos.length > 0);
  return {
    go: (screen: ScreenId) => dispatch({ type: 'go', screen }),
    /** Späť – pri rozpracovanom hlásení sa najprv opýtame (E7). */
    back: () => {
      if (current === 'new-damage' && draftDirty) dispatch({ type: 'leaveDialog', open: true });
      else dispatch({ type: 'back' });
    },
  };
}

export const vehicleName = `${vehicle.model} (${vehicle.plate})`;
