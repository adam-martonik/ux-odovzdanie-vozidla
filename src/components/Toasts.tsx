import { useEffect } from 'react';
import { useApp } from '../state/AppState';

/** Krátke notifikácie (Sync Toast a pod.) – oznámené čítačke cez aria-live. */
export function Toasts() {
  const { state, dispatch } = useApp();
  useEffect(() => {
    if (state.toasts.length === 0) return;
    const first = state.toasts[0];
    const t = setTimeout(() => dispatch({ type: 'dismissToast', id: first.id }), 4500);
    return () => clearTimeout(t);
  }, [state.toasts, dispatch]);

  return (
    <div className="toasts" role="status" aria-live="polite">
      {state.toasts.map((t) => (
        <div key={t.id} className={`toast toast--${t.tone}`}>
          <span>{t.text}</span>
          <button type="button" className="toast__close" aria-label="Zavrieť oznámenie" onClick={() => dispatch({ type: 'dismissToast', id: t.id })}>
            ×
          </button>
        </div>
      ))}
    </div>
  );
}
