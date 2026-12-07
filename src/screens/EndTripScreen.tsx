import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/Button';
import { Card, Stat } from '../components/Card';
import { Notice } from '../components/Notice';
import { Screen } from '../components/Screen';
import { formatEur, trip, vehicle } from '../data/mock';
import { useApp, useDerived } from '../state/AppState';
import { useLocation, useNav, useStep } from './common';

/** 01 – Koniec jazdy / E0 – Koniec jazdy bez signálu. */
export function EndTripScreen() {
  const { dispatch } = useApp();
  const { offline } = useDerived();
  const { go } = useNav();
  const step = useStep(1);
  const loc = useLocation();

  return (
    <Screen
      header={<AppHeader title="Koniec jazdy" {...step} badge={offline ? { text: 'Bez signálu • BLE', tone: 'warning' } : step.badge} />}
      footer={
        offline ? (
          <>
            <Button onClick={() => go('offline-mode')}>Pokračovať v offline režime</Button>
            <Button
              variant="danger"
              icon="+"
              onClick={() => {
                dispatch({ type: 'startDamage' });
                go('new-damage');
              }}
            >
              Nahlásiť poškodenie (offline)
            </Button>
          </>
        ) : (
          <Button onClick={() => go('check')}>Ukončiť jazdu</Button>
        )
      }
    >
      <div className="split">
        <Card>
          <h2 className="card__title card__title--lg">
            {vehicle.model} • EČV: {vehicle.plate}
          </h2>
          <p className={offline ? 'loc loc--neutral' : 'loc'}>
            <span aria-hidden="true">📍</span> {loc.label} ({loc.detail}
            {offline ? ')' : ' ✓)'}
          </p>
          <p className="muted">
            <span aria-hidden="true">⛽</span> Palivo: {vehicle.fuel} % • Stav tachometra: {vehicle.odometerKm.toLocaleString('sk-SK')} km
          </p>
        </Card>
        <Card>
          <div className="stats">
            <Stat label="Prejdená vzdialenosť" value={`${trip.distanceKm} km`} />
            <Stat label="Doba jazdy" value={trip.durationLabel} />
          </div>
          <div className="price-row">
            <span className="section-title">Cena prenájmu (s DPH)</span>
            <span className="price">{formatEur(trip.priceEur)}</span>
          </div>
        </Card>
      </div>
      {offline ? (
        <Notice tone="warning" title="Režim bez signálu aktívny (Podzemná garáž)">
          Mobilná sieť nie je dostupná. Známe škody načítame z lokálnej pamäte a vozidlo bezpečne uzamknete cez Bluetooth.
        </Notice>
      ) : (
        <Notice tone="info" title="Garantovaná ochrana pred cudzími škodami">
          V ďalšom kroku skontrolujete stav vozidla na 2D mape auta. Ak nepribudla nová škoda, odovzdanie dokončíte bez fotenia.
        </Notice>
      )}
    </Screen>
  );
}
