import { useId } from 'react';

/**
 * Textové pole popisu. V 2. testovaní používatelia nemohli písať do poľa (U1, U2) –
 * v implementácii je to skutočné <textarea>, ktoré na mobile otvorí natívnu klávesnicu.
 */
export function TextArea({
  label,
  value,
  onChange,
  placeholder,
  maxLength = 140,
  suggestions = [],
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  maxLength?: number;
  suggestions?: string[];
}) {
  const id = useId();
  const hintId = `${id}-hint`;
  return (
    <div className="field">
      <label htmlFor={id} className="section-title">
        {label}
      </label>
      <textarea
        id={id}
        className="input"
        rows={2}
        value={value}
        maxLength={maxLength}
        placeholder={placeholder}
        aria-describedby={hintId}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="field__meta">
        <span id={hintId} className="muted">
          Voliteľné • {value.length}/{maxLength} znakov
        </span>
      </div>
      {suggestions.length > 0 && (
        <div className="row" aria-label="Rýchle frázy">
          {suggestions.map((s) => (
            <button key={s} type="button" className="chip chip--sm" onClick={() => onChange(s)}>
              {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
