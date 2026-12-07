import { useEffect, useRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { usePrototype } from "./PrototypeContext";

export function Icon({
  name,
}: {
  name:
    | "back"
    | "pin"
    | "fuel"
    | "shield"
    | "camera"
    | "lock"
    | "check"
    | "bluetooth"
    | "warning"
    | "mail"
    | "trash";
}) {
  const paths: Record<string, ReactNode> = {
    back: <path d="m15 18-6-6 6-6M9 12h11" />,
    pin: <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M12 10h.01" />,
    fuel: <path d="M6 22V4h9v18M4 22h13M7 8h7M15 7h2l3 3v7a2 2 0 0 0 2 2" />,
    shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z M9 12l2 2 4-4" />,
    camera: (
      <path d="M14.5 5 13 3h-2L9.5 5H4a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-5.5ZM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" />
    ),
    lock: <path d="M6 10h12v11H6zM8 10V7a4 4 0 0 1 8 0v3M12 14v3" />,
    check: <path d="m5 12 4 4L19 6" />,
    bluetooth: <path d="m12 2 5 5-5 5 5 5-5 5V2ZM7 7l10 10M7 17 17 7" />,
    warning: <path d="M12 3 2 21h20L12 3ZM12 9v5M12 18h.01" />,
    mail: <path d="M3 5h18v14H3zM3 7l9 7 9-7" />,
    trash: <path d="M4 7h16M9 7V4h6v3M7 7l1 14h8l1-14M10 11v6M14 11v6" />,
  };
  return (
    <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
      {paths[name]}
    </svg>
  );
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "neutral" | "danger" | "subtle";
}) {
  return <button className={`button button-${variant} ${className}`} {...props} />;
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`card ${className}`}>{children}</section>;
}

export function Tag({
  children,
  tone = "info",
}: {
  children: ReactNode;
  tone?: "info" | "success" | "warning" | "danger" | "neutral";
}) {
  return <span className={`tag tag-${tone}`}>{children}</span>;
}

export function ScreenHeader({
  title,
  step,
  back = true,
}: {
  title: string;
  step?: string;
  back?: boolean;
}) {
  const { state, dispatch } = usePrototype();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => heading.current?.focus(), [state.screen]);
  function goBack() {
    if (
      ["damage", "camera", "preview"].includes(state.screen) &&
      (state.zone || state.damageType || state.photos)
    ) {
      dispatch({ type: "SET", key: "leaveDialog", value: true });
    } else dispatch({ type: "BACK" });
  }
  return (
    <>
      <div className="network-bar">
        <strong>21:14</strong>
        <Tag tone={state.online ? "neutral" : "warning"}>
          {state.online ? "5G · 94 %" : "Bez signálu · BLE"}
        </Tag>
      </div>
      <header className="screen-header">
        {back ? (
          <Button variant="subtle" className="icon-button" onClick={goBack} aria-label="Späť">
            <Icon name="back" />
          </Button>
        ) : (
          <span className="header-spacer" />
        )}
        <h1 ref={heading} tabIndex={-1}>
          {title}
        </h1>
        {step ? <Tag>{step}</Tag> : <span className="header-spacer" />}
      </header>
      {step && (
        <div className="progress" aria-label={step}>
          <span style={{ width: `${Number(step.match(/\d/)?.[0] ?? 1) * 25}%` }} />
        </div>
      )}
    </>
  );
}

export function ScreenBody({ children, footer }: { children: ReactNode; footer?: ReactNode }) {
  return (
    <>
      <div className="screen-body">{children}</div>
      {footer && <footer className="screen-footer">{footer}</footer>}
    </>
  );
}

export function StatusBanner({
  icon,
  title,
  children,
  tone = "info",
}: {
  icon: Parameters<typeof Icon>[0]["name"];
  title: string;
  children?: ReactNode;
  tone?: "info" | "success" | "warning" | "danger";
}) {
  return (
    <div className={`status status-${tone}`}>
      <Icon name={icon} />
      <div>
        <strong>{title}</strong>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}

export function Tabs({ value, onChange }: { value: string; onChange: (value: string) => void }) {
  const tabs = ["Zhora", "Zboku", "Spredu", "Zozadu"];
  return (
    <div className="tabs" role="tablist" aria-label="Pohľad na vozidlo">
      {tabs.map((tab) => (
        <button key={tab} role="tab" aria-selected={value === tab} onClick={() => onChange(tab)}>
          {value === tab ? "✓ " : ""}
          {tab}
        </button>
      ))}
    </div>
  );
}

export function RadioField({
  checked,
  title,
  description,
  danger,
  onClick,
}: {
  checked: boolean;
  title: string;
  description?: string;
  danger?: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      onClick={onClick}
      className={`radio-field ${checked ? "selected" : ""} ${danger ? "danger" : ""}`}
    >
      <span className="radio-dot" />
      <span>
        <strong>{title}</strong>
        {description && <small>{description}</small>}
      </span>
    </button>
  );
}

export function Dialog({
  open,
  title,
  children,
  onStay,
  onLeave,
}: {
  open: boolean;
  title: string;
  children: ReactNode;
  onStay: () => void;
  onLeave: () => void;
}) {
  if (!open) return null;
  return (
    <div className="dialog-backdrop" role="presentation">
      <div className="dialog" role="alertdialog" aria-modal="true" aria-labelledby="dialog-title">
        <h2 id="dialog-title">{title}</h2>
        <p>{children}</p>
        <div className="dialog-actions">
          <Button variant="neutral" onClick={onStay}>
            Pokračovať v hlásení
          </Button>
          <Button variant="danger" onClick={onLeave}>
            Odísť a zahodiť
          </Button>
        </div>
      </div>
    </div>
  );
}
