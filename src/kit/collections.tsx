import { useState, useId, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronsUpDown,
  Heart,
  Bookmark,
  MoreHorizontal,
  Play,
  Plus,
  Search,
  SlidersHorizontal,
  ArrowDown,
  ArrowUp,
  Image as ImageIcon,
} from "lucide-react";
import { Reflow } from "./reflow.js";
import { Avatar, Badge, Button } from "./atoms.js";

type Action = { onAction?: () => void; disabled?: boolean };
type Toggle = {
  selected?: boolean;
  defaultSelected?: boolean;
  onSelectedChange?: (next: boolean) => void;
  disabled?: boolean;
};
function useToggle({
  selected,
  defaultSelected = false,
  onSelectedChange,
}: Toggle) {
  const [local, set] = useState(defaultSelected);
  const active = selected ?? local;
  return [
    active,
    () => {
      set(!active);
      onSelectedChange?.(!active);
    },
  ] as const;
}

export function ActionArea({
  primary,
  secondary,
  vertical = false,
  disabled,
  onAction,
  onCancel,
  loading,
}: Action & {
  primary: string;
  secondary?: string;
  vertical?: boolean;
  loading?: boolean;
  onCancel?: () => void;
}) {
  return (
    <Reflow trigger={String(vertical)} moveChildren>
      {(node) => (
        <div ref={node} className="roots-actions" data-vertical={vertical}>
          {secondary && (
            <Button variant="soft" disabled={loading} onClick={onCancel}>
              {secondary}
            </Button>
          )}
          <Button disabled={disabled} loading={loading} onClick={onAction}>
            {primary}
          </Button>
        </div>
      )}
    </Reflow>
  );
}
export function Chip({ label, ...props }: Toggle & { label: string }) {
  const [active, toggle] = useToggle(props);
  return (
    <Reflow trigger={String(active)}>
      {(node) => (
        <button
          ref={node}
          type="button"
          className="roots-chip"
          disabled={props.disabled}
          aria-pressed={active}
          onClick={toggle}
        >
          {active && <Check size={16} aria-hidden />}
          {label}
        </button>
      )}
    </Reflow>
  );
}
const icons = {
  heart: Heart,
  bookmark: Bookmark,
  more: MoreHorizontal,
  plus: Plus,
  search: Search,
};
export function IconButton({
  label,
  icon,
  variant = "ghost",
  disabled,
  onAction,
  children,
}: Action & {
  label: string;
  icon?: keyof typeof icons;
  variant?: "ghost" | "fill" | "soft" | "outline";
  children?: ReactNode;
}) {
  const Icon = icons[icon ?? "more"];
  return (
    <Button
      iconOnly
      aria-label={label}
      disabled={disabled}
      variant={variant}
      onClick={onAction}
    >
      {children ?? <Icon size={20} aria-hidden />}
    </Button>
  );
}
export function TextButton({
  label,
  arrow,
  disabled,
  onAction,
}: Action & { label: string; arrow?: boolean }) {
  return (
    <Button variant="ghost" size="small" disabled={disabled} onClick={onAction}>
      {label}
      {arrow && <ArrowRight size={16} aria-hidden />}
    </Button>
  );
}
export function FilterButton({
  label,
  count = 0,
  onAction,
  disabled,
  expanded,
}: Action & { label: string; count?: number; expanded?: boolean }) {
  return (
    <button
      type="button"
      className="roots-chip"
      data-applied={count > 0}
      aria-expanded={expanded}
      onClick={onAction}
      disabled={disabled}
    >
      <SlidersHorizontal size={16} aria-hidden />
      <span>{label}</span>
      {count > 0 && <b>{count}</b>}
      <ChevronDown size={16} aria-hidden />
    </button>
  );
}
export function FramedStyle({
  title,
  description,
  children,
  ...props
}: Toggle & { title: string; description?: string; children?: ReactNode }) {
  const [active, toggle] = useToggle(props);
  return (
    <button
      type="button"
      className="roots-frame"
      aria-pressed={active}
      disabled={props.disabled}
      onClick={toggle}
    >
      <span>
        <strong>{title}</strong>
        {description && <small>{description}</small>}
        {children}
      </span>
      <Check size={20} aria-hidden />
    </button>
  );
}
export function Accordion({
  title,
  children,
  open,
  defaultOpen = false,
  disabled,
  onOpenChange,
}: {
  title: string;
  children: ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  disabled?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const id = useId();
  const [active, toggle] = useToggle({
    selected: open,
    defaultSelected: defaultOpen,
    onSelectedChange: onOpenChange,
  });
  return (
    <div className="roots-accordion">
      <button
        type="button"
        disabled={disabled}
        aria-controls={id}
        aria-expanded={active}
        onClick={toggle}
      >
        {title}
        <ChevronDown size={20} aria-hidden />
      </button>
      <div id={id} inert={!active} aria-hidden={!active}>
        <div>
          <div>{children}</div>
        </div>
      </div>
    </div>
  );
}
export function AvatarGroup({
  names,
  limit = 3,
}: {
  names: string[];
  limit?: number;
}) {
  const max = Math.max(1, Math.floor(limit));
  return (
    <div className="roots-people" role="group" aria-label={names.join(", ")}>
      {names.slice(0, max).map((name, i) => (
        <Avatar key={i} name={name} tone={i % 2 ? "neutral" : "info"} />
      ))}
      {names.length > max && (
        <span aria-label={"외 " + (names.length - max) + "명"}>
          +{names.length - max}
        </span>
      )}
    </div>
  );
}
export function PlayBadge({
  duration,
  label = "동영상",
}: {
  duration?: string;
  label?: string;
}) {
  return (
    <span className="roots-play">
      <Play size={12} fill="currentColor" aria-label={label} />
      {duration || label}
    </span>
  );
}
type Media = {
  src?: string;
  alt?: string;
  ratio?: "square" | "wide" | "landscape";
  duration?: string;
};
function Placeholder({ alt }: { alt: string }) {
  return (
    <ImageIcon
      className="roots-thumb-icon"
      aria-hidden={!alt}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      strokeWidth={2}
    />
  );
}
// A new source gets its own loading and error state, including a retry after removing a failed source.
function ThumbnailImage({ src, alt }: { src: string; alt: string }) {
  const [failed, fail] = useState(false);
  return failed ? (
    <Placeholder alt={alt} />
  ) : (
    <img loading="lazy" alt={alt} src={src} onError={() => fail(true)} />
  );
}
export function Thumbnail({ src, alt = "", ratio = "wide", duration }: Media) {
  const url = src?.trim();
  return (
    <span className="roots-thumb" data-ratio={ratio}>
      {url ? (
        <ThumbnailImage key={url} src={url} alt={alt} />
      ) : (
        <Placeholder alt={alt} />
      )}
      {duration && <PlayBadge duration={duration} />}
    </span>
  );
}
type CardProps = Media & {
  title: string;
  description?: string;
  badge?: string;
  children?: ReactNode;
  href?: string;
  onAction?: () => void;
};
function CardBody({
  horizontal,
  title,
  description,
  badge,
  children,
  href,
  onAction,
  ...media
}: CardProps & { horizontal: boolean }) {
  const content = (
    <>
      <Thumbnail {...media} ratio={horizontal ? "square" : media.ratio} />
      <span className="roots-card-copy">
        {badge && <Badge tone="neutral">{badge}</Badge>}
        <strong>{title}</strong>
        {description && <small>{description}</small>}
        {children}
      </span>
    </>
  );
  const props = { className: "roots-card", "data-row": horizontal };
  if (href)
    return (
      <a {...props} href={href}>
        {content}
      </a>
    );
  if (onAction)
    return (
      <button type="button" {...props} onClick={onAction}>
        {content}
      </button>
    );
  return <div {...props}>{content}</div>;
}
export function Card(props: CardProps) {
  return <CardBody {...props} horizontal={false} />;
}
export function ListCard(props: CardProps) {
  return <CardBody {...props} horizontal />;
}
export function ListCell({
  title,
  description,
  icon,
  children,
  onAction,
  disabled,
}: Action & {
  title: string;
  description?: string;
  icon?: keyof typeof icons | "image" | "none";
  children?: ReactNode;
}) {
  const Icon =
    icon === "image" ? ImageIcon : icon && icon !== "none" ? icons[icon] : null;
  const content = (
    <>
      {Icon && <Icon aria-hidden size={20} />}
      <span>
        <strong>{title}</strong>
        {description && <small>{description}</small>}
      </span>
      {children}
    </>
  );
  return onAction ? (
    <button
      type="button"
      disabled={disabled}
      onClick={onAction}
      className="roots-cell"
    >
      {content}
      <ChevronRight size={20} aria-hidden />
    </button>
  ) : (
    <div className="roots-cell">{content}</div>
  );
}
export function SectionHeader({
  title,
  description,
  actionLabel,
  onAction,
  level = 2,
}: {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  level?: 2 | 3 | 4;
}) {
  const Heading = level === 4 ? "h4" : level === 3 ? "h3" : "h2";
  return (
    <div className="roots-section">
      <div>
        <Heading>{title}</Heading>
        {description && <small>{description}</small>}
      </div>
      {actionLabel && (
        <TextButton label={actionLabel} arrow onAction={onAction} />
      )}
    </div>
  );
}
export function Table({
  caption,
  headers,
  rows,
  sortable = false,
}: {
  caption: string;
  headers: string[];
  rows: string[][];
  sortable?: boolean;
}) {
  const [sort, set] = useState({ column: -1, asc: true });
  const arranged =
    sortable && sort.column >= 0
      ? [...rows].sort(
          (a, b) =>
            (a[sort.column] ?? "").localeCompare(b[sort.column] ?? "", "ko", {
              numeric: true,
            }) * (sort.asc ? 1 : -1),
        )
      : rows;
  return (
    <table className="roots-data">
      <caption>{caption}</caption>
      <thead>
        <tr>
          {headers.map((h, i) => {
            const active = sort.column === i && sortable;
            const Icon = !active
              ? ChevronsUpDown
              : sort.asc
                ? ArrowUp
                : ArrowDown;
            return (
              <th
                key={i}
                scope="col"
                aria-sort={
                  active ? (sort.asc ? "ascending" : "descending") : undefined
                }
              >
                {sortable ? (
                  <button
                    type="button"
                    onClick={() =>
                      set({ column: i, asc: !active || !sort.asc })
                    }
                  >
                    {h}
                    <Icon size={16} aria-hidden />
                  </button>
                ) : (
                  h
                )}
              </th>
            );
          })}
        </tr>
      </thead>
      <tbody>
        {arranged.length ? (
          arranged.map((row, i) => (
            <tr key={i}>
              {headers.map((_, j) => (
                <td key={j}>{row[j] ?? ""}</td>
              ))}
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan={headers.length}>표시할 항목이 없습니다.</td>
          </tr>
        )}
      </tbody>
    </table>
  );
}
