import type { Dispatch } from 'react';
import type { Action } from '../state/reducer';
import type { AppState } from '../state/types';

/**
 * Uzamknutie vozidla. Online cez server, offline priamo cez Bluetooth (BLE).
 * Pri simulovanom zlyhaní BLE prejde aplikácia na obrazovku E2.
 */
export function lockVehicle(state: AppState, dispatch: Dispatch<Action>) {
  if (state.sim.online) {
    dispatch({ type: 'lock', mode: 'online' });
    dispatch({ type: 'go', screen: 'success' });
    return;
  }
  if (state.sim.bleFails) {
    dispatch({ type: 'bleFailed' });
    dispatch({ type: 'go', screen: 'ble-error' });
    return;
  }
  dispatch({ type: 'lock', mode: 'offline' });
  dispatch({ type: 'go', screen: 'success' });
}
