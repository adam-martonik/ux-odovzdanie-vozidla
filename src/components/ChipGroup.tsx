interface Props<T extends string> {
  legend: string;
  hint?: string;
  options: readonly T[];
  value?: T;
  onChange: (v: T) => void;
  invalid?: boolean;
}

/** Výber typu – 6 čipov namiesto kaskádových dropdownov (zistenie z 1. testovania). */
export function ChipGroup<T extends string>({ legend, hint, options, value, onChange, invalid }: Props<T>) {
  return (
    <fieldset className={`chips ${invalid ? 'is-invalid' : ''}`}>
      <legend className="section-title">
        {legend} {hint && <span className="muted chips__hint">{hint}</span>}
      </legend>
      <div className="chips__grid">
        {options.map((o) => (
          <button
            key={o}
            type="button"
            className={`chip ${value === o ? 'is-selected' : ''}`}
            aria-pressed={value === o}
            onClick={() => onChange(o)}
          >
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}
