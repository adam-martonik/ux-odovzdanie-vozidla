import { useRef } from "react";
import { CarMap } from "./CarMap";
import { usePrototype, type Screen } from "./PrototypeContext";
import {
  Button,
  Card,
  Dialog,
  Icon,
  RadioField,
  ScreenBody,
  ScreenHeader,
  StatusBanner,
  Tag,
} from "./UI";

function nav(dispatch: ReturnType<typeof usePrototype>["dispatch"], screen: Screen) {
  dispatch({ type: "NAVIGATE", screen });
}

function LeaveDialog() {
  const { state, dispatch } = usePrototype();
  return (
    <Dialog
      open={state.leaveDialog}
      title="Naozaj chcete odísť?"
      onStay={() => dispatch({ type: "SET", key: "leaveDialog", value: false })}
      onLeave={() => {
        dispatch({ type: "RESET_REPORT" });
        nav(dispatch, "inspection");
      }}
    >
      Rozpracované hlásenie a lokálne fotografie sa zahodia.
    </Dialog>
  );
}

export function EndTripScreen() {
  const { state, dispatch } = usePrototype();
  return (
    <>
      <ScreenHeader title="Koniec jazdy" step="Krok 1 z 4" back={false} />
      <ScreenBody
        footer={
          <Button variant="danger" onClick={() => nav(dispatch, "inspection")}>
            {state.online ? "Ukončiť jazdu" : "Ukončiť jazdu offline"}
          </Button>
        }
      >
        {!state.online && (
          <StatusBanner icon="bluetooth" title="Ste bez signálu" tone="warning">
            Garáž OC Aupark −2 · vozidlo uzamkneme cez Bluetooth. Údaje sa bezpečne odošlú neskôr.
          </StatusBanner>
        )}
        <Card>
          <h2>VW Golf · EČV: BL 123CD</h2>
          <p className="location">
            <Icon name="pin" />
            Košice – Hlavná 48 (Zóna A1 · Parkovanie povolené)
          </p>
          <p className="muted-row">
            <Icon name="fuel" />
            Palivo: 78 % · Stav tachometra: 34 820 km
          </p>
        </Card>
        <Card>
          <div className="stat-grid">
            <div>
              <span>PREJDENÁ VZDIALENOSŤ</span>
              <strong>45 km</strong>
            </div>
            <div>
              <span>DOBA JAZDY</span>
              <strong>1 h 15 min</strong>
            </div>
          </div>
          <div className="price">
            <strong>Cena prenájmu (s DPH)</strong>
            <strong>12,50 €</strong>
          </div>
        </Card>
        <StatusBanner icon="shield" title="Garantovaná ochrana pred cudzími škodami">
          V ďalšom kroku skontrolujete stav vozidla na 2D mape auta. Ak nepribudla nová škoda,
          odovzdanie dokončíte bez fotenia.
        </StatusBanner>
      </ScreenBody>
    </>
  );
}

export function InspectionScreen() {
  const { state, dispatch } = usePrototype();
  return (
    <>
      <ScreenHeader title="Kontrola vozidla" step="Krok 2 z 4" />
      <ScreenBody
        footer={
          <div className="footer-stack">
            <Button variant="danger" onClick={() => nav(dispatch, "damage")}>
              {state.online ? "+ Nahlásiť nové poškodenie" : "+ Nahlásiť poškodenie (offline)"}
            </Button>
            <Button
              variant="neutral"
              onClick={() => {
                dispatch({ type: "RESET_REPORT" });
                nav(dispatch, "summary");
              }}
            >
              Pokračovať bez nového poškodenia
            </Button>
          </div>
        }
      >
        {!state.online && (
          <StatusBanner icon="bluetooth" title="Offline režim je aktívny" tone="warning">
            Kontrola a fotografie sa ukladajú šifrovane v tomto telefóne.
          </StatusBanner>
        )}
        <div className="count-row">
          <Card>
            <span>EVIDOVANÉ PRED JAZDOU</span>
            <strong>0</strong>
          </Card>
          <Card>
            <span>NOVÉ HLÁSENIA</span>
            <strong>{state.zone ? 1 : 0}</strong>
          </Card>
        </div>
        <Card>
          <h2>Skontrolujte karosériu</h2>
          <p className="muted">Prepnite pohľad a porovnajte stav vozidla.</p>
          <CarMap
            view={state.view}
            onView={(value) => dispatch({ type: "SET", key: "view", value })}
          />
        </Card>
      </ScreenBody>
    </>
  );
}

export function DamageScreen() {
  const { state, dispatch } = usePrototype();
  const errorRef = useRef<HTMLDivElement>(null);
  const types = ["Škrabanec", "Preliačina", "Ďobka na skle", "Disk / Koleso", "Interiér", "Iné"];
  function continueToCamera() {
    if (!state.zone || !state.damageType) {
      dispatch({ type: "SET", key: "error", value: "Vyberte miesto aj typ poškodenia." });
      setTimeout(() => errorRef.current?.focus());
      return;
    }
    nav(dispatch, "camera");
  }
  return (
    <>
      <ScreenHeader title="Nové poškodenie" step="Krok 2 z 4" />
      <ScreenBody
        footer={
          <Button variant="neutral" onClick={continueToCamera}>
            <Icon name="camera" />
            Odfotiť poškodenie (povinné)
          </Button>
        }
      >
        {!state.online && <Tag tone="warning">Ukladá sa offline</Tag>}
        {state.error && (
          <div ref={errorRef} tabIndex={-1} className="validation-error" role="alert">
            <Icon name="warning" />
            {state.error}
          </div>
        )}
        <Card className="map-card">
          <p className="instruction">
            <strong>1. Ťuknite na siluetu auta pre označenie miesta</strong>
          </p>
          <CarMap
            interactive
            view={state.view}
            zone={state.zone}
            onView={(value) => dispatch({ type: "SET", key: "view", value })}
            onZone={(value) => dispatch({ type: "SET", key: "zone", value })}
          />
        </Card>
        <div className="section-title">
          <h2>2. Typ poškodenia</h2>
          <span>Ťuknite pre výber</span>
        </div>
        <div className="chip-grid">
          {types.map((type) => (
            <button
              className={`chip ${state.damageType === type ? "selected" : ""}`}
              key={type}
              aria-pressed={state.damageType === type}
              onClick={() => dispatch({ type: "SET", key: "damageType", value: type })}
            >
              {state.damageType === type ? "✓ " : ""}
              {type}
            </button>
          ))}
        </div>
        <div role="radiogroup" aria-label="Závažnosť poškodenia" className="radio-list">
          <RadioField
            checked={state.severity === "small"}
            title="Malý škrabanec / odrenina"
            description="Vozidlo je pojazdné, bez vplyvu na bezpečnosť jazdy"
            onClick={() => dispatch({ type: "SET", key: "severity", value: "small" })}
          />
          <RadioField
            danger
            checked={state.severity === "severe"}
            title="Závažné poškodenie / auto je nepojazdné"
            onClick={() => {
              dispatch({ type: "SET", key: "severity", value: "severe" });
              nav(dispatch, "severe");
            }}
          />
        </div>
        <label className="textarea-label">
          <span>
            Krátky popis <em>voliteľné</em>
          </span>
          <textarea
            value={state.description}
            onChange={(e) => dispatch({ type: "SET", key: "description", value: e.target.value })}
            placeholder="Opíšte poškodenie…"
          />
        </label>
        <div className="quick-phrases">
          {["Na ľavých dverách", "Čerstvé poškodenie", "Bez ostrých hrán"].map((phrase) => (
            <Button
              key={phrase}
              variant="subtle"
              onClick={() => dispatch({ type: "SET", key: "description", value: phrase })}
            >
              {phrase}
            </Button>
          ))}
        </div>
      </ScreenBody>
      <LeaveDialog />
    </>
  );
}

export function CameraScreen() {
  const { state, dispatch } = usePrototype();
  return (
    <>
      <ScreenHeader title="Odfotiť poškodenie" step="Krok 3 z 4" />
      <ScreenBody>
        <div className={`viewfinder ${state.badLight ? "bad-light" : ""}`}>
          <div className="camera-top">
            <Tag tone={state.badLight ? "warning" : "neutral"}>Blesk · Auto</Tag>
            <span>GPS · 21:14</span>
          </div>
          <div className="guide-frame">
            <span>Zamerajte poškodenie do rámu</span>
          </div>
          {state.badLight && (
            <StatusBanner icon="warning" title="Málo svetla" tone="warning">
              Automatický blesk sa zapne. Telefón držte pevne.
            </StatusBanner>
          )}
          <button
            className="shutter"
            aria-label="Odfotiť poškodenie"
            onClick={() => {
              dispatch({ type: "SET", key: "photos", value: state.photos + 1 });
              dispatch({ type: "SET", key: "toast", value: "Fotografia bola uložená lokálne" });
              nav(dispatch, "preview");
            }}
          >
            <span />
          </button>
        </div>
        <p className="camera-tip">
          Tip: odfoťte detail aj širší pohľad. Poloha a čas sa pridajú automaticky.
        </p>
      </ScreenBody>
      <LeaveDialog />
    </>
  );
}

export function PhotoPreviewScreen() {
  const { state, dispatch } = usePrototype();
  return (
    <>
      <ScreenHeader title="Náhľad fotky" step="Krok 3 z 4" />
      <ScreenBody
        footer={<Button onClick={() => nav(dispatch, "summary")}>Pokračovať na súhrn</Button>}
      >
        <StatusBanner icon="lock" title="Fotka je uložená lokálne a šifrovane" tone="success">
          {state.online
            ? "Po odovzdaní sa odošle spolu s hlásením."
            : "Odošle sa automaticky po obnovení signálu."}
        </StatusBanner>
        {state.badLight && (
          <StatusBanner icon="warning" title="Fotka môže byť rozmazaná" tone="warning">
            Skontrolujte detail. Odporúčame fotku zopakovať s automatickým bleskom.
          </StatusBanner>
        )}
        {state.photos > 0 ? (
          <div className="photo-preview">
            <div className="damage-mark" />
            <span>{state.zone || "Poškodenie vozidla"}</span>
          </div>
        ) : (
          <div className="empty-photo">
            <Icon name="camera" />
            <strong>Fotka bola odstránená</strong>
            <span>Pred odovzdaním je fotografia povinná.</span>
          </div>
        )}
        <div className="photo-actions">
          <Button variant="neutral" onClick={() => nav(dispatch, "camera")}>
            Odfotiť znova
          </Button>
          <Button
            variant="subtle"
            onClick={() => dispatch({ type: "SET", key: "photos", value: 0 })}
          >
            <Icon name="trash" />
            Odstrániť
          </Button>
        </div>
        <Button variant="subtle" onClick={() => nav(dispatch, "camera")}>
          + Pridať druhú fotku ({state.photos}/2)
        </Button>
      </ScreenBody>
      <LeaveDialog />
    </>
  );
}

export function SummaryScreen() {
  const { state, dispatch } = usePrototype();
  function submit() {
    if (state.zone && !state.photos) {
      dispatch({
        type: "SET",
        key: "error",
        value: "Na odovzdanie nového poškodenia je potrebná aspoň jedna fotografia.",
      });
      return;
    }
    if (!state.online) nav(dispatch, state.bluetoothFailure ? "bluetoothFailure" : "certificate");
    else nav(dispatch, "success");
  }
  return (
    <>
      <ScreenHeader title="Súhrn odovzdania" step="Krok 4 z 4" />
      <ScreenBody footer={<Button onClick={submit}>Odovzdať vozidlo</Button>}>
        {state.error && (
          <div tabIndex={-1} className="validation-error" role="alert">
            <Icon name="warning" />
            {state.error}
          </div>
        )}
        <Card>
          <div className="summary-heading">
            <div>
              <span>EVIDOVANÉ ŠKODY</span>
              <strong>0</strong>
            </div>
            <Tag tone={state.zone ? "danger" : "success"}>
              {state.zone ? "1 nové hlásenie" : "Bez novej škody"}
            </Tag>
          </div>
        </Card>
        {state.zone ? (
          <Card className="damage-card">
            <div className="thumbnail">
              <span>{state.photos ? `${state.photos}×` : "0×"}</span>
            </div>
            <div>
              <Tag tone="danger">Nové poškodenie</Tag>
              <h2>{state.damageType}</h2>
              <p>
                {state.zone} ·{" "}
                {state.severity === "small" ? "Vozidlo je pojazdné" : "Vozidlo je nepojazdné"}
              </p>
            </div>
          </Card>
        ) : (
          <StatusBanner icon="check" title="Nezistili ste nové poškodenie" tone="success">
            Vozidlo môžete odovzdať bez fotografie.
          </StatusBanner>
        )}
        <Card>
          <h2>Kontrolný zoznam</h2>
          <ul className="checklist">
            <li>
              <Icon name="check" />
              Osobné veci sú vybraté
            </li>
            <li>
              <Icon name="check" />
              Okná a dvere sú zatvorené
            </li>
            <li>
              <Icon name="check" />
              Vozidlo je v zóne A1
            </li>
          </ul>
        </Card>
        {!state.online && (
          <StatusBanner icon="bluetooth" title="Uzamknutie cez Bluetooth" tone="warning">
            Po potvrdení vytvoríme lokálny certifikát odovzdania.
          </StatusBanner>
        )}
      </ScreenBody>
    </>
  );
}

export function SuccessScreen() {
  const { dispatch } = usePrototype();
  return (
    <>
      <ScreenHeader title="Odovzdanie úspešné" back={false} />
      <ScreenBody
        footer={
          <Button onClick={() => nav(dispatch, "protocol")}>Zobraziť protokol v aplikácii</Button>
        }
      >
        <div className="success-hero">
          <div className="success-icon">
            <Icon name="lock" />
          </div>
          <h2>VW Golf je bezpečne uzamknutý</h2>
          <p>Jazda bola ukončená. Ďakujeme za kontrolu vozidla.</p>
        </div>
        <Card>
          <div className="receipt-row">
            <span>Trvanie jazdy</span>
            <strong>1 h 15 min</strong>
          </div>
          <div className="receipt-row">
            <span>Vzdialenosť</span>
            <strong>45 km</strong>
          </div>
          <div className="receipt-row total">
            <span>Celkom</span>
            <strong>12,50 €</strong>
          </div>
        </Card>
        <StatusBanner icon="mail" title="Protokol #CS-2026-8412 bol odoslaný" tone="success">
          Kópia bola odoslaná na váš e-mail.
        </StatusBanner>
      </ScreenBody>
    </>
  );
}

export function BluetoothFailureScreen() {
  const { dispatch } = usePrototype();
  return (
    <>
      <ScreenHeader title="Vozidlo sa nepodarilo uzamknúť" />
      <ScreenBody>
        <div className="state-hero danger">
          <Icon name="bluetooth" />
          <h2>Bluetooth spojenie zlyhalo</h2>
          <p>
            Zostaňte pri vozidle. Skontrolujte, či sú všetky dvere zatvorené a Bluetooth je zapnutý.
          </p>
        </div>
        <Button onClick={() => nav(dispatch, "certificate")}>Skúsiť uzamknúť znova</Button>
        <Button variant="neutral">Kontaktovať podporu · 24/7</Button>
      </ScreenBody>
    </>
  );
}

export function CertificateScreen() {
  const { state, dispatch } = usePrototype();
  return (
    <>
      <ScreenHeader title="Vozidlo odovzdané offline" back={false} />
      <ScreenBody
        footer={
          <Button
            onClick={() => {
              dispatch({ type: "SET", key: "online", value: true });
              nav(dispatch, "syncDone");
            }}
          >
            Simulovať obnovenie signálu
          </Button>
        }
      >
        <div className="success-hero">
          <div className="success-icon">
            <Icon name="lock" />
          </div>
          <h2>Vozidlo je uzamknuté cez Bluetooth</h2>
          <p>Odovzdanie je platné aj bez mobilného signálu.</p>
        </div>
        <Card className="certificate">
          <Tag tone="warning">Čaká na synchronizáciu</Tag>
          <span>LOKÁLNY CERTIFIKÁT</span>
          <strong>#OFF-2026-8412</strong>
          <p>Uložené bezpečne v tomto telefóne · 21:14</p>
        </Card>
        <StatusBanner icon="shield" title="Nič nemusíte robiť" tone="info">
          Aplikácia odošle protokol a fotografie automaticky po obnovení signálu.
        </StatusBanner>
      </ScreenBody>
    </>
  );
}

export function SyncDoneScreen() {
  const { dispatch } = usePrototype();
  return (
    <>
      <ScreenHeader title="Synchronizácia dokončená" back={false} />
      <ScreenBody
        footer={<Button onClick={() => nav(dispatch, "protocol")}>Zobraziť protokol</Button>}
      >
        <div className="success-hero">
          <div className="success-icon">
            <Icon name="check" />
          </div>
          <h2>Všetky údaje sú synchronizované</h2>
          <p>Lokálny certifikát bol overený serverom.</p>
        </div>
        <StatusBanner icon="check" title="#OFF-2026-8412 → #CS-2026-8412" tone="success">
          Fotografie, poloha a čas odovzdania boli úspešne odoslané.
        </StatusBanner>
      </ScreenBody>
    </>
  );
}

export function SevereConfirmScreen() {
  const { dispatch } = usePrototype();
  return (
    <>
      <ScreenHeader title="Závažné poškodenie" />
      <ScreenBody>
        <div className="state-hero warning">
          <Icon name="warning" />
          <h2>Je vozidlo skutočne nepojazdné?</h2>
          <p>
            Nepokračujte v jazde, ak je poškodené koleso, unikajú kvapaliny alebo svieti
            bezpečnostná kontrolka.
          </p>
        </div>
        <Button variant="danger" onClick={() => nav(dispatch, "disabled")}>
          Áno, vozidlo je nepojazdné
        </Button>
        <Button variant="neutral" onClick={() => dispatch({ type: "BACK" })}>
          Nie, vozidlo je pojazdné
        </Button>
      </ScreenBody>
    </>
  );
}

export function DisabledCarScreen() {
  return (
    <>
      <ScreenHeader title="Vozidlo bolo odstavené" back={false} />
      <ScreenBody>
        <div className="state-hero danger">
          <Icon name="warning" />
          <h2>Jazda je z bezpečnostných dôvodov zablokovaná</h2>
          <p>Zostaňte na bezpečnom mieste. Asistenčná služba vás navedie na ďalší postup.</p>
        </div>
        <Button variant="danger">Zavolať asistenciu · 24/7</Button>
        <StatusBanner icon="shield" title="Hlásenie je uložené" tone="info">
          Poloha vozidla a údaje o jazde sú pripravené pre operátora.
        </StatusBanner>
      </ScreenBody>
    </>
  );
}

export function ProtocolScreen() {
  const { state, dispatch } = usePrototype();
  return (
    <>
      <ScreenHeader title="Protokol o odovzdaní" />
      <ScreenBody>
        <Card className="protocol">
          <div className="protocol-title">
            <div>
              <span>CARSHARE</span>
              <h2>#CS-2026-8412</h2>
            </div>
            <Tag tone="success">Overené</Tag>
          </div>
          <dl>
            <div>
              <dt>Vozidlo</dt>
              <dd>VW Golf · BL 123CD</dd>
            </div>
            <div>
              <dt>Miesto</dt>
              <dd>{state.online ? "Košice – Hlavná 48 · A1" : "Garáž OC Aupark −2"}</dd>
            </div>
            <div>
              <dt>Odovzdané</dt>
              <dd>18. 4. 2026 · 21:14</dd>
            </div>
            <div>
              <dt>Uzamknutie</dt>
              <dd>{state.online ? "Diaľkové · overené" : "Bluetooth · certifikát"}</dd>
            </div>
            <div>
              <dt>Nové poškodenie</dt>
              <dd>{state.zone ? `${state.damageType} · ${state.zone}` : "Bez novej škody"}</dd>
            </div>
          </dl>
        </Card>
        <Button variant="neutral" onClick={() => nav(dispatch, "end")}>
          Hotovo
        </Button>
      </ScreenBody>
    </>
  );
}
