import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Notice } from '../components/Notice';
import { Screen } from '../components/Screen';
import { formatEur, trip } from '../data/mock';
import { useApp, useDerived } from '../state/AppState';
import { lockVehicle } from './lockVehicle';
import { useNav, useStep, vehicleName } from './common';

/** E1 – Režim bez signálu (podzemná garáž). */
export function OfflineModeScreen() {
  const { state, dispatch } = useApp();
  const { hasDamage, missingPhoto, damageTitle } = useDerived();
  const { go, back } = useNav();
  const step = useStep(4);

  return (
    <Screen
      header={<AppHeader title="Režim bez signálu" onBack={back} {...step} badge={{ text: 'Offline • BLE', tone: 'warning' }} />}
      footer={
        <>
          <Button icon="🔒" onClick={() => (missingPhoto ? go('summary') : lockVehicle(state, dispatch))}>
            Zamknúť auto
          </Button>
          <Button variant="neutral" onClick={() => go('ble-error')}>
            Problém s Bluetooth spojením?
          </Button>
          <Button
            variant="danger"
            icon="+"
            onClick={() => {
              dispatch({ type: 'startDamage' });
              go('new-damage');
            }}
          >
            {hasDamage ? 'Upraviť hlásenie poškodenia' : 'Nahlásiť poškodenie (offline)'}
          </Button>
        </>
      }
    >
      <Notice tone="warning" title="Režim bez signálu aktívny – proces prebehne lokálne cez Bluetooth." />
      <div className="split">
        <Card title={<><span aria-hidden="true">📷</span> Fotky uložené lokálne</>}>
          <p className="muted">
            {hasDamage
              ? `Poškodenie: ${damageTitle} – ${state.damage!.photos.length} fotka/y uložené v šifrovanej cache.`
              : 'Zatiaľ nie je nahlásené žiadne nové poškodenie.'}
          </p>
        </Card>
        <Card title={<><span aria-hidden="true">🔵</span> Uzamknutie auta cez Bluetooth</>}>
          <p className="muted">
            Vozidlo {vehicleName} uzamknete priamo z telefónu. Účtovanie ({formatEur(trip.priceEur)}) sa ihneď zastaví.
          </p>
        </Card>
      </div>
    </Screen>
  );
}
