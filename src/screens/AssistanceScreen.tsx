import { AppHeader } from '../components/AppHeader';
import { Button, ButtonLink } from '../components/Button';
import { Card, FactList } from '../components/Card';
import { Notice } from '../components/Notice';
import { Screen } from '../components/Screen';
import { assistanceRef, formatEur, supportPhone, trip } from '../data/mock';
import { useApp } from '../state/AppState';
import { useLocation, useNav, vehicleName } from './common';

/** E3b – Vozidlo vyradené + asistencia. */
export function AssistanceScreen() {
  const { state, dispatch } = useApp();
  const { back } = useNav();
  const loc = useLocation();
  const d = state.damage!;
  return (
    <Screen
      header={<AppHeader title="Asistenčná služba" onBack={back} progress={0.5} mode="offline" badge={{ text: 'Núdzový stav', tone: 'danger' }} />}
      footer={
        <>
          <ButtonLink variant="danger" icon="📞" href={`tel:${supportPhone.replace(/\s/g, '')}`}>
            Volať asistenciu (nonstop linka)
          </ButtonLink>
          <Button variant="neutral" onClick={() => dispatch({ type: 'replace', screen: 'camera' })}>
            Pokračovať vo fotodokumentácii
          </Button>
        </>
      }
    >
      <Notice tone="danger" icon="🚫" title="Vozidlo bolo vyradené z prevádzky pre ďalšie rezervácie" strong live>
        Nahlásené poškodenie: {d.zoneLabel} ({d.type}). {vehicleName} • {loc.label} je zablokované. Zostaňte na bezpečnom mieste a zavolajte našu asistenčnú linku.
      </Notice>
      <Card title="Nonstop asistenčná služba (24/7)">
        <FactList
          items={[
            `Bezplatná linka: ${supportPhone}`,
            `Referenčné číslo: #${assistanceRef}`,
            `Poloha vozidla: ${loc.label} (odoslaná dispečingu)`,
            `Účtovanie jazdy bolo pozastavené (${formatEur(trip.priceEur)}).`,
          ]}
        />
      </Card>
    </Screen>
  );
}
