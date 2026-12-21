import { useId, type ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { Checkbox } from "./atoms.js";
import { DatePicker } from "./inputs.js";

export function Link({
  href,
  children,
  newTab = false,
}: {
  href: string;
  children: ReactNode;
  newTab?: boolean;
}) {
  return (
    <a
      className="roots-link"
      href={href}
      target={newTab ? "_blank" : undefined}
      rel={newTab ? "noopener noreferrer" : undefined}
    >
      {children}
      {newTab && (
        <ArrowUpRight size={16} role="img" aria-label="새 탭에서 열기" />
      )}
    </a>
  );
}

export function SkipLink({
  targetId,
  children = "본문 바로가기",
}: {
  targetId: string;
  children?: ReactNode;
}) {
  return (
    <a
      className="roots-skip"
      href={"#" + targetId}
      onClick={(event) => {
        const dest = document.getElementById(targetId);
        if (!dest) return;
        event.preventDefault();
        dest.focus({ preventScroll: true });
        dest.scrollIntoView({ block: "start" });
      }}
    >
      {children}
    </a>
  );
}

type Checks = {
  label: string;
  items: string[];
  name?: string;
  checkedValues: string[];
  onCheckedChange: (values: string[]) => void;
  disabled?: boolean;
  vertical?: boolean;
};
export function CheckboxGroup({
  label,
  items,
  name,
  checkedValues,
  onCheckedChange,
  disabled = false,
  vertical = false,
}: Checks) {
  const id = useId();
  return (
    <div className="roots-check-group" role="group" aria-labelledby={id}>
      <strong id={id}>{label}</strong>
      <div data-vertical={vertical}>
        {items.map((item) => (
          <Checkbox
            key={item}
            name={name || id}
            label={item}
            value={item}
            disabled={disabled}
            checked={checkedValues.includes(item)}
            onChange={(event) => {
              const checked = event.target.checked;
              onCheckedChange(
                items.filter((option) =>
                  option === item ? checked : checkedValues.includes(option),
                ),
              );
            }}
          />
        ))}
      </div>
    </div>
  );
}

type RangeProps = {
  label: string;
  dates: string[];
  onDatesChange: (dates: string[]) => void;
  startName?: string;
  endName?: string;
  disabled?: boolean;
  required?: boolean;
};
export function DateRangePicker({
  label,
  dates,
  onDatesChange,
  startName,
  endName,
  disabled = false,
  required = false,
}: RangeProps) {
  const [start = "", end = ""] = dates;
  const id = useId(),
    invalid = !!(start && end && end < start);
  return (
    <div className="roots-date-range" role="group" aria-labelledby={id}>
      <strong id={id}>{label}</strong>
      <div>
        <label>
          시작일
          <DatePicker
            label="시작일"
            name={startName}
            value={start}
            required={required}
            disabled={disabled}
            onChange={(e) => onDatesChange([e.target.value, end])}
          />
        </label>
        <label>
          종료일
          <DatePicker
            label="종료일"
            name={endName}
            min={start || undefined}
            value={end}
            disabled={disabled}
            required={required}
            onChange={(e) => onDatesChange([start, e.target.value])}
            aria-invalid={invalid}
            aria-describedby={invalid ? id + "-error" : undefined}
          />
        </label>
      </div>
      {invalid && (
        <span role="alert" id={id + "-error"}>
          종료일은 시작일과 같거나 이후여야 합니다.
        </span>
      )}
    </div>
  );
}
