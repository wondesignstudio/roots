import { useId, useEffect, useRef, useState } from "react";
import { ChevronRight, Eye, EyeOff, Paperclip, X } from "lucide-react";
import { Radio, TextField, type TextProps } from "./atoms.js";
import { IconButton } from "./collections.js";

export function Breadcrumb({
  items,
  hrefs = [],
  label = "현재 경로",
}: {
  items: string[];
  hrefs?: string[];
  label?: string;
}) {
  if (!items.length) return null;
  return (
    <nav className="roots-breadcrumb" aria-label={label}>
      <ol>
        {items.map((item, i) => (
          <li key={i}>
            {i > 0 && <ChevronRight size={16} aria-hidden />}
            {i === items.length - 1 ? (
              <span aria-current="page">{item}</span>
            ) : hrefs[i] ? (
              <a href={hrefs[i]}>{item}</a>
            ) : (
              <span>{item}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Divider({
  children,
  decorative = false,
}: {
  children?: string;
  decorative?: boolean;
}) {
  return (
    <div
      className="roots-divider"
      role={decorative ? "presentation" : "separator"}
      aria-label={decorative ? undefined : children || undefined}
    >
      {children && <span>{children}</span>}
    </div>
  );
}

export function RadioGroup({
  label,
  items,
  values,
  name,
  index,
  defaultIndex,
  onIndexChange,
  disabled,
  vertical = false,
  required = false,
}: {
  label: string;
  items: string[];
  values?: string[];
  name?: string;
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (index: number) => void;
  disabled?: boolean;
  vertical?: boolean;
  required?: boolean;
}) {
  const id = useId();
  return (
    <div
      role="radiogroup"
      className="roots-radio-group"
      aria-labelledby={id}
      aria-required={required}
    >
      <strong id={id}>{label}</strong>
      <div data-vertical={vertical}>
        {items.map((item, i) => (
          <Radio
            key={i}
            label={item}
            name={name || id}
            value={values?.[i] ?? item}
            disabled={disabled}
            required={required}
            {...(index === undefined
              ? { defaultChecked: i === defaultIndex }
              : { checked: i === index })}
            onChange={(e) => {
              if (e.target.checked) onIndexChange?.(i);
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function PasswordField({
  autoComplete = "current-password",
  disabled,
  ...props
}: Omit<TextProps, "type" | "compact">) {
  const [visible, show] = useState(false);
  const revealed = visible && !disabled;
  return (
    <div
      className="roots-password"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) show(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && revealed) {
          show(false);
          e.stopPropagation();
        }
      }}
    >
      <TextField
        {...props}
        autoComplete={autoComplete}
        disabled={disabled}
        type={revealed ? "text" : "password"}
      />
      <IconButton
        label={revealed ? "비밀번호 숨기기" : "비밀번호 표시"}
        disabled={disabled}
        onAction={() => show((v) => !v)}
      >
        {revealed ? (
          <EyeOff size={20} aria-hidden />
        ) : (
          <Eye size={20} aria-hidden />
        )}
      </IconButton>
    </div>
  );
}

export function FilePicker({
  label = "파일 선택",
  accept,
  multiple = false,
  name,
  disabled,
  required,
  onFilesChange,
}: {
  label?: string;
  accept?: string;
  multiple?: boolean;
  name?: string;
  disabled?: boolean;
  required?: boolean;
  onFilesChange?: (files: File[]) => void;
}) {
  const input = useRef<HTMLInputElement>(null);
  const [names, setNames] = useState<string[]>([]);
  const id = useId();
  useEffect(() => {
    const form = input.current?.form;
    function reset() {
      setNames([]);
    }
    form?.addEventListener("reset", reset);
    return () => form?.removeEventListener("reset", reset);
  }, []);
  function update(files: File[]) {
    setNames(files.map((f) => f.name));
    onFilesChange?.(files);
  }
  return (
    <div className="roots-files">
      <label>
        <Paperclip size={20} aria-hidden />
        <span>{label}</span>
        <input
          ref={input}
          type="file"
          aria-describedby={id}
          accept={accept}
          multiple={multiple}
          name={name}
          required={required}
          disabled={disabled}
          onChange={(e) => update(Array.from(e.currentTarget.files ?? []))}
        />
      </label>
      <div>
        <span id={id} role="status">
          {names.length ? names.join(", ") : "선택한 파일이 없습니다."}
        </span>
        {!!names.length && (
          <IconButton
            label="파일 선택 취소"
            disabled={disabled}
            onAction={() => {
              const el = input.current;
              if (!el) return;
              el.value = "";
              el.focus();
              update([]);
            }}
          >
            <X size={16} aria-hidden />
          </IconButton>
        )}
      </div>
    </div>
  );
}
