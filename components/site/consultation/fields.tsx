/** A wrapping group of checkboxes or radio buttons. */
export function Choices({
  name,
  type,
  options,
  selected,
  onToggle,
  children,
}: {
  name: string;
  type: "checkbox" | "radio";
  options: (string | { value: string; label: string })[];
  selected: string[];
  onToggle: (value: string) => void;
  children?: React.ReactNode;
}) {
  return (
    <>
      {options.map((option) => {
        const { value, label } = typeof option === "string" ? { value: option, label: option } : option;
        return (
          <label key={value}>
            <input
              type={type}
              name={name}
              value={value}
              checked={selected.includes(value)}
              onChange={() => onToggle(value)}
            />
            {label}
          </label>
        );
      })}
      {children}
    </>
  );
}

/** A slider that starts at "Not sure". The top of the range reads as "or more". */
export function Estimate({
  id,
  label,
  value,
  max,
  unit,
  per,
  onChange,
}: {
  id: string;
  label: string;
  value: number;
  max: number;
  unit: [one: string, many: string];
  per?: string;
  onChange: (value: number) => void;
}) {
  const text = estimateText(value, max, unit);
  return (
    <div className="mp-estimate">
      <label htmlFor={id}>{label}</label>
      <output htmlFor={id}>{text}</output>
      <input
        id={id}
        type="range"
        min={0}
        max={max}
        value={value}
        aria-valuetext={value && per ? `${text} per ${per}` : text}
        style={{ "--amount": `${(100 * value) / max}%` } as React.CSSProperties}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <div aria-hidden="true">
        <span>Not sure</span>
        <span>
          {max}+ {unit[1]}
        </span>
      </div>
    </div>
  );
}

export function estimateText(value: number, max: number, unit: [one: string, many: string]) {
  if (!value) return "Not sure";
  return `${value}${value === max ? "+" : ""} ${unit[value === 1 ? 0 : 1]}`;
}
