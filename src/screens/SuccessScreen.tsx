import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/Button';
import { Card, FactList } from '../components/Card';
import { Notice } from '../components/Notice';
import { Screen } from '../components/Screen';
import { Tag } from '../components/Tag';
import { formatEur, offlineCertId, trip } from '../data/mock';
import { useApp, useDerived } from '../state/AppState';
import { useLocation, useNav, vehicleName } from './common';

/** 08 / 08b – Odovzdanie úspešné, E1b – Offline certifikát (čaká na sync), E1c – Synchronizácia dokončená. */
export function SuccessScreen() {
  const { state, dispatch } = useApp();
  const { hasDamage } = useDerived();
  const { go } = useNav();
  const loc = useLocation();
  const { lock, damage } = state;
  const pending = lock === 'locked-offline';
  const synced = lock === 'synced';
  const local = pending || synced;

  const facts = [
    `Vozidlo: ${vehicleName} • ${loc.label}`,
    `Doba jazdy: ${trip.durationLabel} • ${trip.distanceKm} km`,
    <>
      Konečná cena: <strong>{formatEur(trip.priceEur)}</strong> (Účtovanie zastavené)
    </>,
    hasDamage && damage ? (
      <>
        Počet nahlásených škôd: 1 (Fotodokumentácia {pending ? 'uložená lokálne' : 'odoslaná'} ✓)
        <span className="row">
          <Tag tone="danger">{damage.zoneLabel}</Tag>
          <Tag>{damage.type}</Tag>
        </span>
      </>
    ) : (
      'Počet nahlásených škôd: 0 (Žiadne nové poškodenie ✓)'
    ),
  ];

  const checkSync = () => {
    if (state.sim.online) {
      dispatch({ type: 'synced' });
      dispatch({ type: 'toast', text: 'Synchronizácia dokončená – protokol bol odoslaný na e-mail.', tone: 'success' });
    } else {
      dispatch({ type: 'toast', text: 'Stále bez signálu. Dáta sú v bezpečí a odošlú sa automaticky.', tone: 'warning' });
    }
  };

  return (
    <Screen
      header={
        <AppHeader
          title={local ? 'Vozidlo uzamknuté' : 'Odovzdanie úspešné'}
          progress={1}
          mode={pending ? 'offline' : synced ? 'synced' : 'online'}
          badge={pending ? { text: 'Offline • BLE', tone: 'warning' } : synced ? { text: 'Sync OK', tone: 'positive' } : { text: 'Hotovo ✓', tone: 'positive' }}
        />
      }
      footer={
        <>
          <Button onClick={() => dispatch({ type: 'reset' })}>Hotovo</Button>
          {pending ? (
            <Button variant="neutral" icon="↻" onClick={checkSync}>
              Skontrolovať stav synchronizácie
            </Button>
          ) : (
            <Button variant="neutral" icon="📄" onClick={() => go('protocol')}>
              Zobraziť protokol v aplikácii
            </Button>
          )}
        </>
      }
    >
      {pending && (
        <Notice tone="warning" icon="⏳" title="Čaká na pripojenie – fotky a protokol sa odošlú automaticky po obnovení signálu." />
      )}
      {synced && <Notice tone="positive" strong title="Signál obnovený – dáta a fotky boli automaticky synchronizované" />}

      <div className="split">
        <div className="hero" role="status">
          <p className="hero__title">
            <span aria-hidden="true">✓</span> {local ? 'Vozidlo bezpečne uzamknuté' : 'Vozidlo uzamknuté'}
          </p>
          {local && <p className="hero__cert">Lokálny certifikát #{offlineCertId}</p>}
          <p>
            {pending
              ? 'Jazda je ukončená a účtovanie zastavené. Všetky dáta sú bezpečne zašifrované v zariadení.'
              : synced
                ? 'Fotodokumentácia a preberací protokol boli úspešne nahrané na server a odoslané na váš e-mail.'
                : 'Všetko je zaznamenané a v bezpečí. Jazda je ukončená.'}
          </p>
        </div>
        <div className="stack">
          <Card>
            <FactList items={facts} />
          </Card>
          {!pending && (
            <Notice tone="info" icon="✉" title="Protokol s časovou pečiatkou bol odoslaný na váš e-mail.">
              Evidované škody pred jazdou: 0 • Protokol chráni váš záznam o stave vozidla.
            </Notice>
          )}
        </div>
      </div>
    </Screen>
  );
}
