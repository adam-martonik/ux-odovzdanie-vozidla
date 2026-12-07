import { useRef, useState } from 'react';
import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/Button';
import { CarSilhouette } from '../components/CarSilhouette';
import { ChipGroup } from '../components/ChipGroup';
import { Notice } from '../components/Notice';
import { RadioGroup } from '../components/RadioGroup';
import { Screen } from '../components/Screen';
import { Tabs } from '../components/Tabs';
import { TextArea } from '../components/TextArea';
import { damageTypes, quickPhrases, viewLabels, zones, type CarView } from '../data/mock';
import { useApp, useDerived } from '../state/AppState';
import type { Severity } from '../state/types';
import { useNav, useStep } from './common';

const viewOptions = (Object.keys(viewLabels) as CarView[]).map((v) => ({ value: v, label: viewLabels[v] }));

/** 04 – Nové poškodenie: miesto na 2D siluete, typ, závažnosť a voliteľný popis. */
export function NewDamageScreen() {
  const { state, dispatch } = useApp();
  const { offline } = useDerived();
  const { go, back } = useNav();
  const step = useStep(2);
  const damage = state.damage!;
  const [view, setView] = useState<CarView>(damage.view);
  const [submitted, setSubmitted] = useState(false);
  const [dictating, setDictating] = useState(false);
  const errorRef = useRef<HTMLDivElement>(null);

  const missing: string[] = [];
  if (!damage.zoneId) missing.push('miesto poškodenia na siluete');
  if (!damage.type) missing.push('typ poškodenia');

  const proceed = () => {
    setSubmitted(true);
    if (missing.length) {
      // Fokus na súhrn chýb – viditeľný aj pre čítačku obrazovky.
      requestAnimationFrame(() => {
        errorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
        errorRef.current?.focus({ preventScroll: true });
      });
      return;
    }
    if (damage.severity === 'severe') go('severe-confirm');
    else go('camera');
  };

  const dictate = () => {
    // Simulácia diktovania – v reálnej aplikácii Web Speech API / natívne rozpoznávanie reči.
    setDictating(true);
    setTimeout(() => {
      dispatch({ type: 'updateDamage', patch: { note: `${damage.type ?? 'Poškodenie'} – ${damage.zoneLabel ?? 'karoséria'}, vznikol pri parkovaní` } });
      setDictating(false);
    }, 900);
  };

  return (
    <Screen
      header={<AppHeader title="Nové poškodenie" onBack={back} {...step} />}
      footer={
        <Button icon="📷" onClick={proceed}>
          {damage.severity === 'severe' ? 'Pokračovať (závažné poškodenie)' : 'Odfotiť poškodenie (povinné)'}
        </Button>
      }
    >
      {submitted && missing.length > 0 && (
        <div ref={errorRef} tabIndex={-1}>
          <Notice tone="danger" title="Doplňte, prosím, chýbajúce údaje" live>
            Chýba: {missing.join(' a ')}.
          </Notice>
        </div>
      )}
      {offline && (
        <Notice tone="warning" title="Ste offline">
          Hlásenie aj fotky sa uložia šifrovane v telefóne a odošlú sa po obnovení signálu.
        </Notice>
      )}
      <div className="split">
        <section className={`panel ${submitted && !damage.zoneId ? 'is-invalid' : ''}`} aria-labelledby="zone-title">
          <h2 id="zone-title" className="section-title">
            <span aria-hidden="true">👆</span> 1. Ťuknite na siluetu auta pre označenie miesta
          </h2>
          <Tabs label="Pohľad na vozidlo" options={viewOptions} value={view} onChange={setView} />
          <CarSilhouette
            view={view}
            zones={zones[view]}
            selectedId={damage.view === view ? damage.zoneId : undefined}
            onSelect={(z) => dispatch({ type: 'selectZone', view, zoneId: z.id, zoneLabel: z.label })}
          />
          <p className="selected-zone" aria-live="polite">
            {damage.zoneLabel ? (
              <>
                Vybrané miesto: <strong>{damage.zoneLabel}</strong> ({viewLabels[damage.view].toLowerCase()})
              </>
            ) : (
              <span className="muted">Zatiaľ nie je vybrané žiadne miesto.</span>
            )}
          </p>
        </section>

        <div className="stack stack--lg">
          <ChipGroup
            legend="2. Typ poškodenia"
            hint="Ťuknite pre výber"
            options={damageTypes}
            value={damage.type}
            onChange={(t) => dispatch({ type: 'selectType', damageType: t })}
            invalid={submitted && !damage.type}
          />
          <RadioGroup<Severity>
            name="severity"
            legend="3. Závažnosť"
            value={damage.severity}
            onChange={(v) => dispatch({ type: 'updateDamage', patch: { severity: v } })}
            options={[
              { value: 'minor', label: 'Malý škrabanec / odrenina (Vozidlo je pojazdné)', description: 'Povrchová vada bez vplyvu na bezpečnosť jazdy' },
              { value: 'severe', label: 'Závažné poškodenie / Auto je nepojazdné', description: 'Vozidlo bude vyradené a privoláme asistenciu', tone: 'danger' },
            ]}
          />
          <TextArea
            label="4. Krátky popis"
            placeholder="Pridať krátky popis (voliteľné)…"
            value={damage.note}
            onChange={(v) => dispatch({ type: 'updateDamage', patch: { note: v } })}
            suggestions={quickPhrases}
          />
          <Button variant="subtle" icon="🎤" block={false} onClick={dictate} disabled={dictating} aria-busy={dictating}>
            {dictating ? 'Počúvam…' : 'Diktovať popis'}
          </Button>
        </div>
      </div>
    </Screen>
  );
}
