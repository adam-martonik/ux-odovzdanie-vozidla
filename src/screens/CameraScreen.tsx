import { useRef, useState } from 'react';
import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/Button';
import { Notice } from '../components/Notice';
import { PhotoView } from '../components/PhotoView';
import { Screen } from '../components/Screen';
import { Tag } from '../components/Tag';
import { useApp } from '../state/AppState';
import { useLocation, useNav, useStep } from './common';

const now = () => new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' });

/** 05 – Odfotiť poškodenie / E5 – Zlé svetlo (rozmazaná fotka). */
export function CameraScreen() {
  const { state, dispatch } = useApp();
  const { back } = useNav();
  const step = useStep(3);
  const loc = useLocation();
  const damage = state.damage!;
  const [badShot, setBadShot] = useState(false);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const savePhoto = (src?: string) => {
    dispatch({ type: 'addPhoto', photo: { id: crypto.randomUUID(), src, takenAt: now() } });
    dispatch({ type: 'replace', screen: 'preview' });
  };

  const shoot = () => {
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      // E5: pri zlom svetle prvý záber neprejde kontrolou kvality, asistent zapne blesk.
      if (state.sim.badLight && !state.autoFlash) {
        setBadShot(true);
        dispatch({ type: 'autoFlash' });
        return;
      }
      savePhoto();
    }, 500);
  };

  return (
    <Screen
      dark
      header={<AppHeader dark title={badShot ? 'Kontrola záberu' : 'Odfotiť poškodenie'} onBack={back} {...step} />}
      footer={
        <>
          <Button variant={badShot ? 'neutral' : 'primary'} className="btn--on-dark" icon="📷" onClick={shoot} disabled={busy} aria-busy={busy}>
            {busy ? 'Ukladám záber…' : badShot ? 'Odfotiť znova' : 'Odfotiť poškodenie'}
          </Button>
          <Button variant="subtle" className="btn--subtle-dark" onClick={() => fileRef.current?.click()}>
            Nahrať fotku z galérie
          </Button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            capture="environment"
            className="visually-hidden"
            tabIndex={-1}
            aria-hidden="true"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) savePhoto(URL.createObjectURL(f));
            }}
          />
          <Button variant="subtle" className="btn--subtle-dark" onClick={() => dispatch({ type: 'replace', screen: 'summary' })}>
            Odfotiť neskôr (prejsť na súhrn)
          </Button>
        </>
      }
    >
      <div className="row row--between">
        <Tag tone={state.autoFlash ? 'warning' : 'neutral'}>⚡ {state.autoFlash ? 'Auto-blesk aktivovaný' : 'Blesk: Auto'}</Tag>
        <Tag tone={badShot ? 'danger' : 'positive'}>{badShot ? '◎ Rozmazané' : '◎ Ostrosť OK'}</Tag>
      </div>

      <p className="camera__context">
        Fotíte: <strong>{damage.zoneLabel}</strong> ({damage.type}) • fotka {damage.photos.length + 1}
      </p>

      {badShot ? (
        <div className="stack" role="alert">
          <Notice tone="warning" title="Nedostatočné osvetlenie alebo rozmazaný záber" strong>
            Poškodenie: {damage.zoneLabel} ({damage.type}). Obrys dielu je nedostatočne ostrý. Kamera automaticky aktivovala prisvetlenie bleskom.
          </Notice>
          <div className="dark-card">
            <p className="dark-card__title">⚡ Auto-blesk aktivovaný</p>
            <ul>
              <li>Podržte telefón pevne po dobu 1 sekundy.</li>
              <li>Zachovajte odstup približne 1 meter pre zachytenie celého dielu.</li>
            </ul>
          </div>
        </div>
      ) : null}

      <div className="viewfinder" aria-label="Hľadáčik kamery">
        <PhotoView alt="Živý náhľad kamery – bok vozidla" blurry={state.sim.badLight && !state.autoFlash} />
        <span className="viewfinder__corner tl" aria-hidden="true" />
        <span className="viewfinder__corner tr" aria-hidden="true" />
        <span className="viewfinder__corner bl" aria-hidden="true" />
        <span className="viewfinder__corner br" aria-hidden="true" />
      </div>

      <p className="camera__tip">
        <span aria-hidden="true">💡</span> TIP: Dostatok svetla • Odfoťte celý diel z odstupu aspoň 1 meter.
        <br />
        <span aria-hidden="true">📍</span> GPS: {loc.label} • Dnes {now()} (automatický zápis)
      </p>
    </Screen>
  );
}
