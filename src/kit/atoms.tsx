import {
  type ComponentPropsWithoutRef as Native,
  type ReactNode,
  forwardRef,
} from "react";
import {
  Plus,
  ArrowRight,
  LoaderCircle,
  Check,
  Minus,
  CircleCheck,
  CircleAlert,
  Info,
  Clock3,
  ChevronDown,
} from "lucide-react";
import { stackSpace } from "./space.js";
import { Reflow } from "./reflow.js";
type Props<T extends "input" | "button" | "select"> = Omit<
  Native<T>,
  "style" | "className" | "size" | "color" | "children" | "type"
>;
type ButtonProps = Props<"button"> & {
  children: ReactNode;
  variant?: "fill" | "soft" | "outline" | "ghost";
  iconOnly?: boolean;
  tone?: "primary" | "neutral" | "danger";
  size?: "small" | "medium" | "large" | "xlarge";
  loading?: boolean;
  block?: boolean;
  icon?: "plus" | "arrow" | "none";
  type?: "submit" | "button" | "reset";
};
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      children,
      variant = "fill",
      iconOnly = false,
      tone = "primary",
      size = "large",
      loading = false,
      block = false,
      icon = "none",
      type = "button",
      disabled,
      ...p
    },
    ref,
  ) {
    return (
      <Reflow trigger={String(block)}>
        {(node) => (
          <button
            {...p}
            ref={(element) => {
              node(element);
              if (typeof ref === "function") return ref(element);
              else if (ref) ref.current = element;
            }}
            type={type}
            disabled={disabled || loading}
            aria-busy={loading}
            className="roots-btn"
            data-size={size}
            data-tone={tone}
            data-variant={variant}
            data-block={block}
            data-icon-only={iconOnly}
          >
            {variant !== "ghost" ? (
              <>
                <span
                  data-slot="leading"
                  data-visible={loading || icon === "plus"}
                  aria-hidden
                >
                  {loading ? (
                    <LoaderCircle className="roots-spin" size={20} />
                  ) : (
                    <Plus size={20} />
                  )}
                </span>
                <span>{children}</span>
                <span
                  data-slot="trailing"
                  data-visible={!loading && icon === "arrow"}
                  aria-hidden
                >
                  <ArrowRight size={20} />
                </span>
              </>
            ) : (
              <>
                {loading ? (
                  <LoaderCircle className="roots-spin" size={20} aria-hidden />
                ) : icon === "plus" ? (
                  <Plus size={20} aria-hidden />
                ) : null}
                {children}
                {icon === "arrow" && !loading && (
                  <ArrowRight size={20} aria-hidden />
                )}
              </>
            )}
          </button>
        )}
      </Reflow>
    );
  },
);
type ChoiceProps = Props<"input"> & { label: string };
export function Switch({ label, ...p }: ChoiceProps) {
  return (
    <label className="roots-switch">
      <input {...p} type="checkbox" role="switch" aria-label={label} />
      <span />
    </label>
  );
}
type ChoiceOptions = {
  scale?: "small" | "medium";
  bold?: boolean;
  stretch?: boolean;
};
function Choice({
  label,
  kind,
  scale = "medium",
  bold = false,
  stretch = false,
  indeterminate = false,
  ...p
}: ChoiceProps &
  ChoiceOptions & { kind: "checkbox" | "radio"; indeterminate?: boolean }) {
  return (
    <label
      className="roots-choice"
      data-scale={scale}
      data-bold={bold}
      data-stretch={stretch}
    >
      <input
        {...p}
        type={kind}
        ref={(el) => {
          if (el && kind === "checkbox") el.indeterminate = indeterminate;
        }}
      />
      <span>
        {kind === "checkbox" &&
          (indeterminate ? (
            <Minus size={16} aria-hidden strokeWidth={3} />
          ) : (
            <Check size={16} aria-hidden strokeWidth={3} />
          ))}
      </span>
      <span>{label}</span>
    </label>
  );
}
export function Checkbox(
  p: ChoiceProps & ChoiceOptions & { indeterminate?: boolean },
) {
  return <Choice {...p} kind="checkbox" />;
}
export function Radio(p: ChoiceProps & ChoiceOptions & { name: string }) {
  return <Choice {...p} kind="radio" />;
}
export type TextProps = Props<"input"> & {
  label: string;
  type?: "text" | "password" | "email" | "tel" | "url" | "search";
  invalid?: boolean;
  compact?: boolean;
};
export const TextField = forwardRef<HTMLInputElement, TextProps>(
  function TextField(
    { label, invalid = false, type = "text", compact = false, ...p },
    ref,
  ) {
    return (
      <input
        {...p}
        ref={ref}
        aria-label={label}
        aria-invalid={invalid}
        className="roots-text"
        data-compact={compact}
        type={type}
      />
    );
  },
);
export function Select({
  label,
  options,
  compact = false,
  ...p
}: Props<"select"> & {
  label: string;
  options: (string | { label: string; value: string })[];
  compact?: boolean;
}) {
  return (
    <div className="roots-select" data-compact={compact}>
      <select
        {...p}
        className="roots-text"
        data-compact={compact}
        aria-label={label}
      >
        {options.map((v) =>
          typeof v === "string" ? (
            <option key={v}>{v}</option>
          ) : (
            <option key={v.value} value={v.value}>
              {v.label}
            </option>
          ),
        )}
      </select>
      <ChevronDown size={20} aria-hidden />
    </div>
  );
}
export type Tone = "info" | "success" | "danger" | "warning" | "neutral";
export function Badge({
  children,
  tone = "info",
  dot = false,
}: {
  children: ReactNode;
  tone?: Tone;
  dot?: boolean;
}) {
  return (
    <span className="roots-badge" data-tone={tone}>
      <i data-visible={dot} aria-hidden />
      {children}
    </span>
  );
}
export function Progress({ value, label }: { value: number; label: string }) {
  const percent = Math.min(100, Math.max(0, value));
  return (
    <svg
      className="roots-progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={percent}
    >
      <rect width={percent + "%"} height="100%" rx="4" />
    </svg>
  );
}
export function Slider({ label, ...p }: Props<"input"> & { label: string }) {
  return (
    <input
      className="roots-slider"
      aria-label={label}
      type="range"
      min={0}
      max={100}
      {...p}
    />
  );
}
export function Avatar({ name, tone = "info" }: { name: string; tone?: Tone }) {
  return (
    <span
      role="img"
      aria-label={name}
      className="roots-avatar"
      data-tone={tone}
    >
      {Array.from(name.trim())[0]?.toUpperCase() || "?"}
    </span>
  );
}
export const statusIcons = {
  info: Info,
  success: CircleCheck,
  danger: CircleAlert,
  warning: Clock3,
  neutral: Minus,
};

export type StackSpace = (typeof stackSpace)[number];
export function Stack({
  children,
  direction = "row",
  gap = 8,
  padding = 0,
}: {
  children: ReactNode;
  direction?: "row" | "column";
  gap?: StackSpace;
  padding?: StackSpace;
}) {
  // JS consumers may pass values that bypass TypeScript. Fall back to safe defaults.
  return (
    <Reflow trigger={direction} moveChildren>
      {(node) => (
        <div
          ref={node}
          className="roots-flow"
          data-direction={direction === "column" ? "column" : "row"}
          data-gap={stackSpace.includes(gap) ? gap : 8}
          data-padding={stackSpace.includes(padding) ? padding : 0}
        >
          {children}
        </div>
      )}
    </Reflow>
  );
}
