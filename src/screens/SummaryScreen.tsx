import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/Button';
import { Card, FactList } from '../components/Card';
import { Notice } from '../components/Notice';
import { Screen } from '../components/Screen';
import { Tag } from '../components/Tag';
import { formatEur, trip } from '../data/mock';
import { useApp, useDerived } from '../state/AppState';
import { lockVehicle } from './lockVehicle';
import { useLocation, useNav, useStep, vehicleName } from './common';

/** 07 – Súhrn odovzdania / E4 – chýba povinná fotka / E6 – žiadne nové poškodenie. */
export function SummaryScreen() {
  const { state, dispatch } = useApp();
  const { hasDamage, missingPhoto, offline } = useDerived();
  const { go, back } = useNav();
  const step = useStep(4);
  const loc = useLocation();
  const damage = state.damage;

  return (
    <Screen
      header={<AppHeader title="Súhrn odovzdania" onBack={back} {...step} />}
      footer={
        <>
          <Button icon={missingPhoto ? '🔒' : '✓'} disabled={missingPhoto} aria-describedby={missingPhoto ? 'missing-photo' : undefined} onClick={() => lockVehicle(state, dispatch)}>
            {missingPhoto ? 'Odovzdať vozidlo (chýba fotka)' : offline ? 'Odovzdať a zamknúť cez Bluetooth' : 'Odovzdať vozidlo'}
          </Button>
          {!hasDamage && (
            <Button
              variant="neutral"
              icon="+"
              onClick={() => {
                dispatch({ type: 'startDamage' });
                go('new-damage');
              }}
            >
              Predsa nahlásiť poškodenie
            </Button>
          )}
        </>
      }
    >
      {missingPhoto && (
        <Notice tone="danger" title="Pre dokončenie chýba povinná fotodokumentácia" live strong>
          Každé nové poškodenie musí byť zdokumentované aspoň 1 fotografiou s kontextom dielu.
        </Notice>
      )}

      <div className="split">
        <div className="stack">
          <Card title="1. Evidované poškodenia pred jazdou">
            <p className="ok-line">✓ Žiadne evidované poškodenia pred jazdou (0)</p>
            <p className="muted">Prevzaté z predchádzajúceho záznamu o vozidle.</p>
          </Card>

          {hasDamage && damage ? (
            <section className="stack" aria-labelledby="new-dmg">
              <h2 id="new-dmg" className="section-title section-title--danger">
                2. Nové nahlásené poškodenie
              </h2>
              {missingPhoto ? (
                <Notice
                  tone="danger"
                  icon="✕"
                  title={`${damage.zoneLabel} (${damage.type}) — Chýba fotka (0/1)`}
                  action={
                    <Button variant="danger" icon="📷" onClick={() => go('camera')}>
                      Odfotiť poškodenie teraz
                    </Button>
                  }
                >
                  <span id="missing-photo">Priložte fotografiu poškodeného miesta pre sprístupnenie tlačidla odovzdania.</span>
                </Notice>
              ) : (
                <Notice tone="danger" icon="●" title={`Nové hlásenie • Fotodokumentácia priložená ✓ (${damage.photos.length})`}>
                  <div className="row">
                    <Tag tone="danger">{damage.zoneLabel}</Tag>
                    <Tag>{damage.type}</Tag>
                    {damage.severity === 'severe' && <Tag tone="danger">Nepojazdné</Tag>}
                  </div>
                  {damage.note && <p className="quote">„{damage.note}“</p>}
                  <p>Uložené {offline ? 'lokálne' : ''} s GPS a časovou pečiatkou • 0,00 € pokuta za riadne nahlásenie.</p>
                  <button type="button" className="link-btn" onClick={() => go('new-damage')}>
                    Upraviť hlásenie
                  </button>
                </Notice>
              )}
            </section>
          ) : (
            <Notice tone="positive" title="Vozidlo bez nového poškodenia">
              Vozidlo je bez evidovaných aj nových poškodení. Žiadne fotenie nie je potrebné.
            </Notice>
          )}
        </div>

        <div className="stack">
          {!missingPhoto && (
            <Notice tone="positive" title="Kontrolný zoznam pred uzamknutím vozidla">
              <FactList
                items={[
                  'Kontrola stavu vozidla dokončená (0 evidovaných škôd pred jazdou)',
                  hasDamage ? 'Nové poškodenie obsahuje povinnú fotku s kontextom' : 'Žiadne nové poškodenie',
                  `Vozidlo ${vehicleName} je v povolenej zóne ${loc.label.split(' – ')[0]}`,
                ]}
              />
            </Notice>
          )}
          <Card title="Jazda">
            <FactList
              items={[
                `Vozidlo: ${vehicleName}`,
                `Miesto: ${loc.label}`,
                <>
                  Konečná cena: <strong>{formatEur(trip.priceEur)}</strong> ({trip.distanceKm} km • {trip.durationLabel})
                </>,
              ]}
            />
          </Card>
        </div>
      </div>
    </Screen>
  );
}
