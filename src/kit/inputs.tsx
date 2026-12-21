import { useInlineExample } from "./preview.js";
import { usePopupPosition } from "./position.js";
import {
  useState,
  useId,
  useRef,
  type ComponentPropsWithoutRef,
  type ReactNode,
  useEffect,
} from "react";
import { Check } from "lucide-react";
import { TextField } from "./atoms.js";
type Field = Omit<
  ComponentPropsWithoutRef<"input">,
  "style" | "className" | "type" | "children" | "size"
> & { label: string };
export function CheckMark({ label, ...rest }: Field) {
  return (
    <label className="roots-mark">
      <input {...rest} type="checkbox" />
      <Check size={20} aria-hidden />
      {label}
    </label>
  );
}
export function DatePicker({ label, ...rest }: Field) {
  return (
    <input
      {...rest}
      type="date"
      aria-label={label}
      className="roots-text roots-picker"
    />
  );
}
export function TimePicker({ label, ...rest }: Field) {
  return (
    <input
      {...rest}
      type="time"
      aria-label={label}
      className="roots-text roots-picker"
    />
  );
}
export function TextArea({
  label,
  value,
  defaultValue = "",
  onChange,
  maxLength,
  rows = 3,
  invalid,
  ...rest
}: Omit<
  ComponentPropsWithoutRef<"textarea">,
  "style" | "className" | "children" | "value" | "defaultValue"
> & {
  label: string;
  invalid?: boolean;
  value?: string;
  defaultValue?: string;
}) {
  const [local, set] = useState(defaultValue);
  const content = value ?? local;
  return (
    <div className="roots-area">
      <textarea
        aria-label={label}
        aria-invalid={invalid}
        {...rest}
        className="roots-text"
        rows={rows}
        value={content}
        maxLength={maxLength}
        onChange={(e) => {
          set(e.target.value);
          onChange?.(e);
        }}
      />
      {maxLength !== undefined && (
        <small>
          {content.length} / {maxLength}
        </small>
      )}
    </div>
  );
}
export function Autocomplete({
  options,
  label,
  placeholder,
  disabled,
  empty = "일치하는 항목이 없어요.",
  value,
  onValueChange,
  onSelect,
}: {
  options: string[];
  label: string;
  placeholder?: string;
  disabled?: boolean;
  empty?: ReactNode;
  value?: string;
  onValueChange?: (s: string) => void;
  onSelect?: (s: string) => void;
}) {
  const id = useId(),
    ref = useRef<HTMLInputElement>(null);
  const inline = useInlineExample();
  const [local, set] = useState(""),
    [open, show] = useState(inline),
    [active, choose] = useState(-1);
  const q = value ?? local,
    list = options.filter((o) =>
      o.toLowerCase().includes(q.trim().toLowerCase()),
    );
  const expanded = open && !disabled;
  const popup = usePopupPosition<HTMLDivElement>(expanded && !inline);
  useEffect(() => {
    if (active >= 0)
      document
        .getElementById(id + "-" + active)
        ?.scrollIntoView({ block: "nearest" });
  }, [id, active]);
  function change(s: string) {
    set(s);
    onValueChange?.(s);
    choose(-1);
  }
  function pick(s: string) {
    change(s);
    onSelect?.(s);
    ref.current?.focus();
    show(false);
  }
  return (
    <div className="roots-auto">
      <TextField
        ref={ref}
        label={label}
        placeholder={placeholder}
        value={q}
        disabled={disabled}
        role="combobox"
        aria-expanded={expanded}
        aria-controls={id}
        aria-autocomplete="list"
        aria-activedescendant={
          expanded && list[active] !== undefined ? id + "-" + active : undefined
        }
        onChange={(e) => {
          change(e.target.value);
          show(true);
        }}
        onFocus={() => show(true)}
        onClick={() => show(true)}
        onBlur={() => {
          if (!inline) show(false);
          choose(-1);
        }}
        onKeyDown={(e) => {
          if (e.nativeEvent.isComposing) return;
          if (e.key === "Escape") {
            show(false);
            choose(-1);
          }
          if (e.key === "Enter" && expanded && list[active] !== undefined) {
            e.preventDefault();
            pick(list[active]);
          }
          if ((e.key === "ArrowDown" || e.key === "ArrowUp") && list.length) {
            e.preventDefault();
            show(true);
            choose(
              e.key === "ArrowDown"
                ? (active + 1) % list.length
                : active <= 0
                  ? list.length - 1
                  : active - 1,
            );
          }
        }}
      />
      <div hidden={!expanded} ref={popup} className="roots-fly">
        <div id={id} role="listbox" aria-label={label}>
          {list.map((s, i) => (
            <div
              id={id + "-" + i}
              key={i}
              role="option"
              aria-selected={i === active}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => pick(s)}
            >
              {s}
            </div>
          ))}
        </div>
        {!list.length && <div role="status">{empty}</div>}
      </div>
    </div>
  );
}
