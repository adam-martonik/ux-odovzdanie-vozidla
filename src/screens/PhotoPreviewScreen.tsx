import { AppHeader } from '../components/AppHeader';
import { Button } from '../components/Button';
import { Notice } from '../components/Notice';
import { PhotoView } from '../components/PhotoView';
import { Screen } from '../components/Screen';
import { useApp } from '../state/AppState';
import { useLocation, useNav, useStep } from './common';

const MAX_PHOTOS = 3;

/** 06 – Náhľad fotky. */
export function PhotoPreviewScreen() {
  const { state, dispatch } = useApp();
  const { go, back } = useNav();
  const step = useStep(3);
  const loc = useLocation();
  const photos = state.damage!.photos;
  const last = photos[photos.length - 1];

  const remove = (id: string) => {
    dispatch({ type: 'removePhoto', id });
    if (photos.length === 1) {
      dispatch({ type: 'replace', screen: 'camera' });
      dispatch({ type: 'toast', text: 'Fotka bola odstránená. Odfoťte poškodenie znova.', tone: 'info' });
    }
  };

  return (
    <Screen
      header={<AppHeader title="Náhľad fotky" onBack={back} {...step} />}
      footer={
        <Button onClick={() => go('summary')} disabled={!last}>
          Potvrdiť {photos.length > 1 ? 'fotky' : 'fotku'} a prejsť na súhrn →
        </Button>
      }
    >
      <Notice tone="positive" title="Uložená lokálne v šifrovanej pamäti telefónu">
        Kontext dielu je čitateľný • GPS: {loc.label} • {last?.takenAt}
      </Notice>
      <div className="split">
        <div className="photo-frame">
          <PhotoView photo={last} alt={`Fotka č. ${photos.length}: ${state.damage!.zoneLabel}, ${state.damage!.type}`} />
        </div>
        <div className="stack">
          <ul className="thumbs" aria-label="Priložené fotky">
            {photos.map((p, i) => (
              <li key={p.id} className="thumb">
                <span>
                  <span aria-hidden="true">📷</span> Fotka #{i + 1}
                  <span className="muted"> • {p.takenAt}</span>
                </span>
                <button type="button" className="link-btn link-btn--danger" onClick={() => remove(p.id)} aria-label={`Odstrániť fotku č. ${i + 1}`}>
                  🗑 Odstrániť
                </button>
              </li>
            ))}
          </ul>
          {photos.length < MAX_PHOTOS && (
            <Button variant="neutral" icon="+" onClick={() => dispatch({ type: 'replace', screen: 'camera' })}>
              Pridať {photos.length + 1}. fotku (voliteľné)
            </Button>
          )}
          <Button
            variant="neutral"
            icon="↻"
            onClick={() => {
              dispatch({ type: 'removePhoto', id: last.id });
              dispatch({ type: 'replace', screen: 'camera' });
            }}
          >
            Odfotiť znova
          </Button>
        </div>
      </div>
    </Screen>
  );
}
