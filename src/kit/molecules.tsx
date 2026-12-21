import { useState, useId, useRef, type ReactNode } from "react";
import { Search, X } from "lucide-react";
import {
  Button,
  TextField,
  Switch,
  statusIcons,
  type TextProps,
  type Tone,
} from "./atoms.js";
export function FormField({
  hint,
  error,
  label,
  id,
  renderControl,
  ...p
}: Omit<TextProps, "invalid"> & {
  hint?: string;
  error?: string;
  renderControl?: (props: {
    id: string;
    label: string;
    "aria-describedby"?: string;
    "aria-invalid": boolean;
    disabled?: boolean;
    required?: boolean;
  }) => ReactNode;
}) {
  const uid = useId(),
    fid = id || uid;
  return (
    <div className="roots-field">
      <label htmlFor={fid}>{label}</label>
      {renderControl ? (
        renderControl({
          id: fid,
          label,
          disabled: p.disabled,
          required: p.required,
          "aria-invalid": !!error,
          "aria-describedby": error || hint ? fid + "-detail" : undefined,
        })
      ) : (
        <TextField
          {...p}
          id={fid}
          label={label}
          invalid={!!error}
          aria-describedby={error || hint ? fid + "-detail" : undefined}
        />
      )}
      {(hint || error) && (
        <small id={fid + "-detail"} role={error ? "alert" : undefined}>
          {error ? "오류 · " + error : hint}
        </small>
      )}
    </div>
  );
}
export function SearchField({
  label = "검색",
  placeholder = "검색어를 입력하세요",
  defaultValue = "",
  value,
  onKeyDown,
  onSearch,
}: {
  label?: string;
  placeholder?: string;
  defaultValue?: string;
  value?: string;
  onKeyDown?: React.KeyboardEventHandler<HTMLInputElement>;
  onSearch?: (query: string) => void;
}) {
  const [local, set] = useState(defaultValue),
    q = value ?? local,
    ref = useRef<HTMLInputElement>(null);
  function change(v: string) {
    set(v);
    onSearch?.(v);
  }
  return (
    <div className="roots-search">
      <Search aria-hidden size={20} />
      <TextField
        ref={ref}
        label={label}
        placeholder={placeholder}
        value={q}
        onKeyDown={onKeyDown}
        onChange={(e) => change(e.target.value)}
      />
      {q && (
        <button
          type="button"
          aria-label="검색어 지우기"
          onClick={() => {
            change("");
            ref.current?.focus();
          }}
        >
          <X size={16} aria-hidden />
        </button>
      )}
    </div>
  );
}
export function Notice({
  tone = "info",
  title,
  actionLabel,
  onAction,
  onClose,
  children,
}: {
  tone?: Tone;
  title?: string;
  actionLabel?: string;
  onAction?: () => void;
  onClose?: () => void;
  children: ReactNode;
}) {
  const Icon = statusIcons[tone];
  return (
    <div className="roots-notice" data-tone={tone}>
      <Icon aria-hidden size={20} />
      <div className="roots-notice-body">
        <div role={tone === "danger" ? "alert" : "status"}>
          {title && <strong>{title}</strong>}
          <div>{children}</div>
        </div>
        {actionLabel && onAction && (
          <Button size="medium" variant="outline" onClick={onAction}>
            {actionLabel}
          </Button>
        )}
      </div>
      {onClose && (
        <Button
          iconOnly
          aria-label="안내 닫기"
          variant="ghost"
          onClick={onClose}
        >
          <X size={20} aria-hidden />
        </Button>
      )}
    </div>
  );
}
export function SettingRow({
  label,
  description,
  ...props
}: React.ComponentProps<typeof Switch> & { description?: string }) {
  const id = useId();
  return (
    <div className="roots-row">
      <div>
        <strong>{label}</strong>
        {description && <small id={id}>{description}</small>}
      </div>
      <Switch
        {...props}
        label={label}
        aria-describedby={description ? id : undefined}
      />
    </div>
  );
}
export function Tabs({
  label,
  items,
  panels,
  initial = 0,
  activeIndex,
  children,
  align = "stretch",
  onSelect,
}: {
  label: string;
  items: string[];
  panels: ReactNode[];
  initial?: number;
  activeIndex?: number;
  children?: ReactNode;
  align?: "stretch" | "start";
  onSelect?: (index: number) => void;
}) {
  const [local, set] = useState(initial),
    index = activeIndex ?? local,
    id = useId(),
    refs = useRef<(HTMLButtonElement | null)[]>([]);
  const active = index >= 0 && index < items.length ? index : 0;
  function choose(n: number) {
    set(n);
    onSelect?.(n);
    refs.current[n]?.focus();
  }
  return (
    <div className="roots-tabs" data-align={align}>
      <div role="tablist" aria-label={label}>
        {items.map((v, i) => (
          <button
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            key={i}
            role="tab"
            id={id + "t" + i}
            aria-controls={id + "p" + i}
            aria-selected={i === active}
            tabIndex={i === active ? 0 : -1}
            onClick={() => choose(i)}
            onKeyDown={(e) => {
              const n = (
                {
                  ArrowLeft: (i + items.length - 1) % items.length,
                  ArrowRight: (i + 1) % items.length,
                  Home: 0,
                  End: items.length - 1,
                } as Record<string, number>
              )[e.key];
              if (n !== undefined) {
                e.preventDefault();
                choose(n);
              }
            }}
          >
            {v}
          </button>
        ))}
      </div>
      {children}
      {items.map((_, i) => (
        <div
          hidden={i !== active}
          key={i}
          id={id + "p" + i}
          role="tabpanel"
          tabIndex={0}
          aria-labelledby={id + "t" + i}
        >
          {panels[i]}
        </div>
      ))}
    </div>
  );
}
