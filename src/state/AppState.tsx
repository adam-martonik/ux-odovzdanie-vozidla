import { createContext, useContext, useReducer, type Dispatch, type ReactNode } from 'react';
import { initialState, reducer, type Action } from './reducer';
import type { AppState } from './types';

const Ctx = createContext<{ state: AppState; dispatch: Dispatch<Action> } | null>(null);

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  return <Ctx.Provider value={{ state, dispatch }}>{children}</Ctx.Provider>;
}

export function useApp() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useApp musí byť použitý vnútri AppStateProvider');
  return ctx;
}

/** Odvodené hodnoty používané na viacerých obrazovkách. */
export function useDerived() {
  const { state } = useApp();
  const damage = state.damage;
  const hasDamage = !!damage && !!damage.zoneId && !!damage.type;
  const missingPhoto = hasDamage && damage!.photos.length === 0;
  const damageTitle = hasDamage ? `${damage!.zoneLabel} (${damage!.type})` : '';
  return { hasDamage, missingPhoto, damageTitle, offline: !state.sim.online };
}
