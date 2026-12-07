import { usePrototype } from "./PrototypeContext";
import { Button, Card, Tag } from "./UI";

export function Simulator() {
  const { state, dispatch } = usePrototype();
  return (
    <aside className="simulator" aria-labelledby="simulator-title">
      <div className="sim-label">Nie je súčasťou produktu</div>
      <Card>
        <div className="sim-heading">
          <div>
            <span className="eyebrow">Testovacie ovládanie</span>
            <h2 id="simulator-title">Simulácia prototypu</h2>
          </div>
          <Tag tone="neutral">Ukážka</Tag>
        </div>
        <div className="switch-list">
          <label>
            <span>
              <strong>Mobilný signál</strong>
              <small>{state.online ? "Online" : "Garáž · bez signálu"}</small>
            </span>
            <input
              type="checkbox"
              checked={state.online}
              onChange={(e) => dispatch({ type: "SET", key: "online", value: e.target.checked })}
            />
          </label>
          <label>
            <span>
              <strong>Zlyhanie Bluetooth</strong>
              <small>Test uzamknutia vozidla</small>
            </span>
            <input
              type="checkbox"
              checked={state.bluetoothFailure}
              onChange={(e) =>
                dispatch({ type: "SET", key: "bluetoothFailure", value: e.target.checked })
              }
            />
          </label>
          <label>
            <span>
              <strong>Zlé svetlo</strong>
              <small>Automatický blesk a rozmazanie</small>
            </span>
            <input
              type="checkbox"
              checked={state.badLight}
              onChange={(e) => dispatch({ type: "SET", key: "badLight", value: e.target.checked })}
            />
          </label>
        </div>
        <div className="sim-actions">
          <Button onClick={() => dispatch({ type: "START", scenario: 1 })}>
            Scenár 1 · hlavný
          </Button>
          <Button variant="neutral" onClick={() => dispatch({ type: "START", scenario: 2 })}>
            Scenár 2 · garáž
          </Button>
        </div>
      </Card>
    </aside>
  );
}
