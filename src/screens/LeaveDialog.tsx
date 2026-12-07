import { Button } from '../components/Button';
import { Dialog } from '../components/Dialog';
import { useApp } from '../state/AppState';
import { vehicleName } from './common';

/** E7 – Dialóg „Naozaj chcete odísť?“ – ochrana pred stratou rozpracovaného hlásenia. */
export function LeaveDialog() {
  const { state, dispatch } = useApp();
  const close = () => dispatch({ type: 'leaveDialog', open: false });
  return (
    <Dialog
      open={state.leaveDialogOpen}
      title="Naozaj chcete odísť?"
      onClose={close}
      actions={
        <>
          <Button onClick={close}>Pokračovať v odovzdávaní vozidla</Button>
          <Button
            variant="neutral"
            onClick={() => {
              dispatch({ type: 'back' });
              dispatch({ type: 'toast', text: 'Rozpracované hlásenie bolo uložené. Môžete sa k nemu vrátiť.', tone: 'info' });
            }}
          >
            Uložiť a vrátiť sa neskôr
          </Button>
        </>
      }
    >
      Rozpracované hlásenie sa uloží v aplikácii. Prenájom vozidla {vehicleName} však zatiaľ nie je ukončený.
    </Dialog>
  );
}
