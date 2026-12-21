import { useState, useId, type ReactNode } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Home,
  Search,
  UserRound,
  Heart,
  Bell,
  Check,
  Menu,
} from "lucide-react";
import { Button } from "./atoms.js";
import { IconButton } from "./collections.js";

type Selection = {
  label: string;
  items: string[];
  index?: number;
  defaultIndex?: number;
  onIndexChange?: (i: number) => void;
};
function useIndex({
  index,
  defaultIndex = 0,
  onIndexChange,
  items,
}: Selection) {
  const [local, set] = useState(defaultIndex);
  return [
    Math.min(Math.max(0, index ?? local), items.length - 1),
    (n: number) => {
      set(n);
      onIndexChange?.(n);
    },
  ] as const;
}
export function SegmentedControl(props: Selection & { disabled?: boolean }) {
  const [index, choose] = useIndex(props),
    name = useId();
  return (
    <div className="roots-segments" role="radiogroup" aria-label={props.label}>
      {props.items.map((label, i) => (
        <label key={i}>
          <input
            type="radio"
            name={name}
            checked={i === index}
            disabled={props.disabled}
            onChange={() => choose(i)}
          />
          <span>{label}</span>
        </label>
      ))}
    </div>
  );
}
export function Category(props: Selection) {
  const [index, choose] = useIndex(props);
  return (
    <nav className="roots-category" aria-label={props.label}>
      {props.items.map((s, i) => (
        <Button
          key={i}
          size="small"
          variant={index === i ? "fill" : "ghost"}
          onClick={() => choose(i)}
          aria-pressed={i === index}
        >
          {s}
        </Button>
      ))}
    </nav>
  );
}
const navIcons = {
  home: Home,
  search: Search,
  profile: UserRound,
  heart: Heart,
  notifications: Bell,
  menu: Menu,
};
export function BottomNavigation(
  props: Selection & { icons?: (keyof typeof navIcons)[] },
) {
  const [index, choose] = useIndex(props);
  return (
    <nav className="roots-bottom" aria-label={props.label}>
      {props.items.map((s, i) => {
        const Icon = navIcons[props.icons?.[i] ?? "menu"];
        return (
          <button
            type="button"
            key={i}
            aria-current={index === i ? "page" : undefined}
            onClick={() => choose(i)}
          >
            <Icon size={20} aria-hidden />
            {s}
          </button>
        );
      })}
    </nav>
  );
}
export function TopNavigation({
  title,
  back = true,
  onBack,
  actionLabel,
  onAction,
  children,
}: {
  title: string;
  back?: boolean;
  onBack?: () => void;
  actionLabel?: string;
  onAction?: () => void;
  children?: ReactNode;
}) {
  return (
    <div className="roots-top">
      {back && (
        <IconButton label="뒤로 가기" onAction={onBack}>
          <ChevronLeft size={24} aria-hidden />
        </IconButton>
      )}
      <strong>{title}</strong>
      {children}
      {actionLabel && <IconButton label={actionLabel} onAction={onAction} />}
    </div>
  );
}
type Pages = {
  total: number;
  page?: number;
  defaultPage?: number;
  onPageChange?: (n: number) => void;
};
const bound = (n: number, max: number) =>
  Math.max(1, Math.min(max, Math.floor(n) || 1));
function usePage({ total, page, defaultPage = 1, onPageChange }: Pages) {
  const [local, set] = useState(defaultPage);
  const max = Math.max(1, Math.floor(total) || 1);
  return {
    current: bound(page ?? local, max),
    max,
    go(n: number) {
      set(bound(n, max));
      onPageChange?.(bound(n, max));
    },
  };
}
export function PageCounter({ total, page }: { total: number; page: number }) {
  const max = Math.max(1, Math.floor(total) || 1);
  return (
    <span role="status" className="roots-counter">
      {bound(page, max)} / {max}
    </span>
  );
}
export function Pagination(props: Pages) {
  const { current, max, go } = usePage(props);
  const start = Math.max(1, Math.min(current - 1, max - 2));
  return (
    <nav className="roots-paging" aria-label="페이지 이동">
      <IconButton
        label="이전 페이지"
        disabled={current === 1}
        onAction={() => go(current - 1)}
      >
        <ChevronLeft size={20} aria-hidden />
      </IconButton>
      {Array.from({ length: Math.min(3, max) }, (_, i) => i + start).map(
        (n) => (
          <Button
            key={n}
            aria-label={n + "페이지"}
            aria-current={current === n ? "page" : undefined}
            size="small"
            iconOnly
            variant={current === n ? "fill" : "ghost"}
            onClick={() => go(n)}
          >
            {n}
          </Button>
        ),
      )}
      <IconButton
        label="다음 페이지"
        disabled={current === max}
        onAction={() => go(current + 1)}
      >
        <ChevronRight size={20} aria-hidden />
      </IconButton>
    </nav>
  );
}
export function PaginationDots(props: Pages) {
  const { current, max, go } = usePage(props);
  const start = Math.max(1, Math.min(current - 2, max - 4));
  return (
    <nav aria-label="슬라이드 이동" className="roots-dots">
      {Array.from({ length: Math.min(5, max) }, (_, i) => start + i).map(
        (n) => (
          <button
            type="button"
            key={n}
            aria-label={max + "개 중 " + n + "번째"}
            aria-current={n === current ? "step" : undefined}
            onClick={() => go(n)}
          />
        ),
      )}
    </nav>
  );
}
export function ProgressTracker({
  items,
  step,
  label = "진행 단계",
}: {
  items: string[];
  step: number;
  label?: string;
}) {
  const current = bound(step, items.length);
  return (
    <ol className="roots-steps" aria-label={label}>
      {items.map((s, i) => (
        <li
          key={i}
          aria-current={current === i + 1 ? "step" : undefined}
          data-done={i + 1 < current}
        >
          <span>
            {i + 1 < current ? <Check aria-label="완료" size={16} /> : i + 1}
          </span>
          {s}
        </li>
      ))}
    </ol>
  );
}
