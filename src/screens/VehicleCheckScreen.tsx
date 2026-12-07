import { useState } from 'react';
import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/Button';
import { CarSilhouette } from '../components/CarSilhouette';
import { Notice } from '../components/Notice';
import { Screen } from '../components/Screen';
import { Tabs } from '../components/Tabs';
import { viewLabels, zones, type CarView } from '../data/mock';
import { useApp, useDerived } from '../state/AppState';
import { useNav, useStep } from './common';

const viewOptions = (Object.keys(viewLabels) as CarView[]).map((v) => ({ value: v, label: viewLabels[v] }));

/** 02 – Kontrola vozidla (rozhodnutie: nahlásiť novú škodu alebo pokračovať). */
export function VehicleCheckScreen() {
  const { state, dispatch } = useApp();
  const { hasDamage, damageTitle } = useDerived();
  const { go, back } = useNav();
  const step = useStep(2);
  const [view, setView] = useState<CarView>(state.damage?.view ?? 'top');

  return (
    <Screen
      header={<AppHeader title="Kontrola vozidla" onBack={back} {...step} />}
      footer={
        hasDamage ? (
          <>
            <Button onClick={() => go('summary')}>Pokračovať na súhrn</Button>
            <Button variant="neutral" onClick={() => go('new-damage')}>
              Upraviť hlásenie
            </Button>
          </>
        ) : (
          <>
            <Button icon="✓" onClick={() => go('summary')}>
              Pokračovať bez nového poškodenia
            </Button>
            <Button
              variant="danger"
              icon="+"
              onClick={() => {
                dispatch({ type: 'startDamage' });
                go('new-damage');
              }}
            >
              Nahlásiť nové poškodenie
            </Button>
          </>
        )
      }
    >
      <div className="split">
        <div className="stack">
          <Notice tone="positive" title="Vozidlo bez evidovaných poškodení">
            Skontrolujte okolie vozidla. Ak nepribudla nová škoda, môžete odovzdanie rovno dokončiť.
          </Notice>
          <div className="row row--between">
            <span className="count count--ok">✓ Evidované škody pred jazdou: 0</span>
            <span className={`count ${hasDamage ? 'count--new' : ''}`}>
              <span aria-hidden="true">●</span> Nové hlásenia: {hasDamage ? 1 : 0}
            </span>
          </div>
          {hasDamage && (
            <Notice tone="danger" title="Nové hlásenie pripravené">
              {damageTitle} • fotky: {state.damage!.photos.length}
            </Notice>
          )}
        </div>
        <div className="stack">
          <Tabs label="Pohľad na vozidlo" options={viewOptions} value={view} onChange={setView} />
          <CarSilhouette view={view} zones={zones[view]} marked={state.damage?.view === view ? state.damage?.zoneId : undefined} />
        </div>
      </div>
    </Screen>
  );
}
