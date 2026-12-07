import { useState } from 'react';
import { useApp } from '../state/AppState';

/**
 * Ovládací panel prototypu (nie je súčasťou produktu).
 * Simuluje podmienky, ktoré by v reálnej aplikácii prišli zo zariadenia:
 * mobilný signál, Bluetooth zámok vozidla a svetelné podmienky pre kameru.
 */
export function SimulationPanel() {
  const { state, dispatch } = useApp();
  const [open, setOpen] = useState(false);
  const { sim } = state;

  return (
    <aside className={`sim ${open ? 'is-open' : ''}`} aria-labelledby="sim-title">
      <button type="button" className="sim__toggle" aria-expanded={open} aria-controls="sim-content" onClick={() => setOpen(!open)}>
        <span aria-hidden="true">⚙</span> Simulácia prototypu
      </button>
      <div id="sim-content" className="sim__content">
        <h2 id="sim-title" className="sim__title">
          Simulácia prototypu
        </h2>
        <p className="muted">Panel nie je súčasťou aplikácie – nahrádza senzory telefónu a vozidla.</p>

        <fieldset className="sim__group">
          <legend>Scenáre</legend>
          <button type="button" className="sim__btn" onClick={() => dispatch({ type: 'reset', sim: { online: true, bleFails: false, badLight: false } })}>
            ▶ Scenár 1: Hlavný (s nahlásením škody)
          </button>
          <button type="button" className="sim__btn" onClick={() => dispatch({ type: 'reset', sim: { online: false, bleFails: false, badLight: false } })}>
            ▶ Scenár 2: Podzemná garáž bez signálu
          </button>
        </fieldset>

        <fieldset className="sim__group">
          <legend>Podmienky</legend>
          <label className="switch">
            <input type="checkbox" role="switch" checked={sim.online} onChange={(e) => dispatch({ type: 'sim', patch: { online: e.target.checked } })} />
            <span>Mobilný signál {sim.online ? '(5G)' : '(žiadny)'}</span>
          </label>
          <label className="switch">
            <input type="checkbox" role="switch" checked={sim.bleFails} onChange={(e) => dispatch({ type: 'sim', patch: { bleFails: e.target.checked } })} />
            <span>Bluetooth spojenie zlyhá (E2)</span>
          </label>
          <label className="switch">
            <input type="checkbox" role="switch" checked={sim.badLight} onChange={(e) => dispatch({ type: 'sim', patch: { badLight: e.target.checked } })} />
            <span>Zlé svetlo pri fotení (E5)</span>
          </label>
        </fieldset>

        <p className="muted sim__state">
          Obrazovka: <code>{state.history[state.history.length - 1]}</code>
        </p>
      </div>
    </aside>
  );
}
