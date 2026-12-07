import type { ReactNode } from 'react';

interface Option<T extends string> {
  value: T;
  label: ReactNode;
  description?: string;
  tone?: 'danger';
}

/** SDS „Radio Field“. */
export function RadioGroup<T extends string>({
  name,
  legend,
  options,
  value,
  onChange,
}: {
  name: string;
  legend: string;
  options: Option<T>[];
  value: T;
  onChange: (v: T) => void;
}) {
  return (
    <fieldset className="radio-group">
      <legend className="section-title">{legend}</legend>
      {options.map((o) => (
        <label key={o.value} className={`radio ${o.tone === 'danger' ? 'radio--danger' : ''} ${value === o.value ? 'is-checked' : ''}`}>
          <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} />
          <span>
            <span className="radio__label">{o.label}</span>
            {o.description && <span className="radio__desc">{o.description}</span>}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
