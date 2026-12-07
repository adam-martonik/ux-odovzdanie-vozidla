import { useState } from 'react';
import { AppHeader } from '../components/AppHeader';
import { Button, ButtonLink } from '../components/Button';
import { Card } from '../components/Card';
import { Notice } from '../components/Notice';
import { Screen } from '../components/Screen';
import { formatEur, supportPhone, trip } from '../data/mock';
import { useApp } from '../state/AppState';
import { lockVehicle } from './lockVehicle';
import { useNav, vehicleName } from './common';

/** E2 – Zlyhanie Bluetooth (BLE). */
export function BleErrorScreen() {
  const { state, dispatch } = useApp();
  const { back } = useNav();
  const [connecting, setConnecting] = useState(false);
  const failed = state.bleAttempts > 0;

  const retry = () => {
    setConnecting(true);
    setTimeout(() => {
      setConnecting(false);
      if (state.sim.bleFails) dispatch({ type: 'bleFailed' });
      else {
        dispatch({ type: 'back' });
        lockVehicle(state, dispatch);
      }
    }, 1200);
  };

  return (
    <Screen
      header={<AppHeader title="Spojenie s vozidlom" onBack={back} progress={1} mode="offline" badge={{ text: 'Pomoc BLE', tone: 'warning' }} />}
      footer={
        <>
          <Button icon="↻" onClick={retry} disabled={connecting} aria-busy={connecting}>
            {connecting ? 'Pripájam sa k vozidlu…' : failed ? 'Skúsiť znova' : 'Zamknúť auto cez Bluetooth'}
          </Button>
          <ButtonLink variant="neutral" icon="📞" href={`tel:${supportPhone.replace(/\s/g, '')}`}>
            Kontaktovať zákaznícku podporu
          </ButtonLink>
        </>
      }
    >
      {failed ? (
        <Notice tone="danger" title="Nepodarilo sa spojiť cez Bluetooth" live strong>
          Vozidlo {vehicleName} neodpovedá na príkaz uzamknutia. Účtovanie jazdy je pozastavené ({formatEur(trip.priceEur)}).
          {state.bleAttempts > 1 && <p className="mono">Počet neúspešných pokusov: {state.bleAttempts}</p>}
        </Notice>
      ) : (
        <Notice tone="info" title="Ako funguje uzamknutie bez signálu?">
          Telefón sa spojí s vozidlom priamo cez Bluetooth – internet nepotrebujete.
        </Notice>
      )}
      <Card title="Odporúčaný postup:">
        <ol className="steps">
          <li>Priblížte sa k dverám vodiča na vzdialenosť do 1,5 metra.</li>
          <li>Skontrolujte, či sú všetky dvere a batožinový priestor dovreté.</li>
          <li>Uistite sa, že máte v telefóne zapnutý Bluetooth.</li>
        </ol>
      </Card>
    </Screen>
  );
}
