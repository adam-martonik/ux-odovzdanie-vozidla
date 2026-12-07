import { Tabs } from "./UI";

const zoneNames = [
  "Predný nárazník",
  "Kapota a sklo",
  "Strecha",
  "Zadný nárazník",
  "Ľavý predný roh",
  "Ľavé dvere",
  "Ľavý zadný blatník",
  "Pravý predný roh",
  "Pravé dvere",
];

export function CarMap({
  interactive = false,
  view,
  zone,
  onView,
  onZone,
}: {
  interactive?: boolean;
  view: string;
  zone?: string;
  onView: (v: string) => void;
  onZone?: (z: string) => void;
}) {
  return (
    <div className="car-map">
      <Tabs value={view} onChange={onView} />
      <div className={`silhouette view-${view.toLowerCase()}`}>
        <img src="/assets/311f3.svg" alt={`2D silueta vozidla – pohľad ${view.toLowerCase()}`} />
        {interactive &&
          zoneNames.map((name, index) => (
            <button
              key={name}
              className={`hotspot hotspot-${index + 1} ${zone === name ? "active" : ""}`}
              onClick={() => onZone?.(name)}
              aria-label={`Označiť zónu: ${name}`}
              aria-pressed={zone === name}
            >
              {zone === name ? "✓" : "+"}
            </button>
          ))}
      </div>
      {zone && (
        <p className="selected-zone">
          <strong>Vybrané miesto:</strong> {zone}
        </p>
      )}
    </div>
  );
}
