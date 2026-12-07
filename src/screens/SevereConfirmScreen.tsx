import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/Button';
import { Card, FactList } from '../components/Card';
import { Notice } from '../components/Notice';
import { Screen } from '../components/Screen';
import { useApp } from '../state/AppState';
import { useNav, vehicleName } from './common';

/** E3 – Potvrdenie nepojazdného vozidla (prevencia omylu). */
export function SevereConfirmScreen() {
  const { state, dispatch } = useApp();
  const { back } = useNav();
  const d = state.damage!;
  return (
    <Screen
      header={<AppHeader title="Závažné poškodenie" onBack={back} progress={0.5} badge={{ text: 'Potvrdenie', tone: 'warning' }} />}
      footer={
        <>
          <Button
            variant="danger"
            onClick={() => {
              dispatch({ type: 'disableVehicle' });
              dispatch({ type: 'replace', screen: 'assistance' });
            }}
          >
            Potvrdiť a vyradiť vozidlo
          </Button>
          <Button
            variant="neutral"
            icon="←"
            onClick={() => {
              dispatch({ type: 'updateDamage', patch: { severity: 'minor' } });
              dispatch({ type: 'back' });
            }}
          >
            Vozidlo je pojazdné (vrátiť sa k hláseniu)
          </Button>
        </>
      }
    >
      <Notice tone="warning" icon="❓" title="Naozaj je vozidlo nepojazdné?" strong>
        Nahlásené poškodenie: {d.zoneLabel} ({d.type}, závažné / nepojazdné). Potvrdením okamžite vyradíte vozidlo z prevádzky a pozastavíte účtovanie jazdy.
      </Notice>
      <Card title="Čo sa stane po potvrdení:">
        <FactList
          items={[
            `Vozidlo ${vehicleName} sa zablokuje pre ďalšie rezervácie.`,
            'Účtovanie prenájmu sa ihneď zastaví.',
            'Sprístupní sa priame volanie na nonstop asistenčnú linku.',
          ]}
        />
      </Card>
    </Screen>
  );
}
