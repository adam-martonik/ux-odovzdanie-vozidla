import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/Button';
import { FactList } from '../components/Card';
import { Notice } from '../components/Notice';
import { Screen } from '../components/Screen';
import { Tag } from '../components/Tag';
import { formatEur, protocolId, trip } from '../data/mock';
import { useApp, useDerived } from '../state/AppState';
import { useLocation, useNav, vehicleName } from './common';

/** E8 – Nedoručený e-mail → protokol priamo v aplikácii. */
export function ProtocolScreen() {
  const { state } = useApp();
  const { hasDamage } = useDerived();
  const { back } = useNav();
  const loc = useLocation();
  const now = new Date();
  const stamp = `${now.toLocaleDateString('sk-SK')} o ${now.toLocaleTimeString('sk-SK')} SEČ`;

  return (
    <Screen
      header={<AppHeader title="Preberací protokol" onBack={back} badge={{ text: 'Doklad ✓', tone: 'positive' }} />}
      footer={
        <>
          <Button icon="✓" onClick={back}>
            Zavrieť protokol
          </Button>
          <Button variant="neutral" icon="🖨" onClick={() => window.print()}>
            Uložiť ako PDF
          </Button>
        </>
      }
    >
      <article className="protocol" aria-labelledby="protocol-title">
        <h2 id="protocol-title" className="protocol__title">
          Digitálny preberací protokol #{protocolId}
        </h2>
        <FactList
          items={[
            `Dátum a čas: ${stamp}`,
            `Vodič: ${trip.driver} (ID #${trip.driverId}) • Vozidlo: ${vehicleName}`,
            `Miesto odovzdania: ${loc.label}, ${loc.gps}`,
            `Trasa a cena: ${trip.durationLabel} • ${trip.distanceKm} km • ${formatEur(trip.priceEur)} s DPH`,
            'Evidované škody pred jazdou: 0 (bez predchádzajúcich záznamov)',
            hasDamage ? `Nové hlásenia vodiča: 1× fotodokumentácia uložená (${state.damage!.photos.length} fotky) ✓` : 'Nové hlásenia vodiča: žiadne',
          ]}
        />
        {hasDamage && (
          <div className="row">
            <Tag tone="danger">{state.damage!.zoneLabel}</Tag>
            <Tag>{state.damage!.type}</Tag>
          </div>
        )}
      </article>
      <Notice tone="positive" icon="🛡️" title="Všetko je zaznamenané a v bezpečí. Protokol je kedykoľvek dostupný v aplikácii." />
    </Screen>
  );
}
