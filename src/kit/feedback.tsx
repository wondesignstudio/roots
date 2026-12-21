import { useInlineExample } from "./preview.js";
import { useEffect, useState, type ReactNode } from "react";
import { Bell, Inbox, LoaderCircle, X } from "lucide-react";
import { Button } from "./atoms.js";
import { IconButton, TextButton } from "./collections.js";

export function FallbackView({
  title,
  description,
  actionLabel,
  onAction,
  children,
}: {
  title: string;
  description?: string;
  actionLabel?: string;
  onAction?: () => void;
  children?: ReactNode;
}) {
  return (
    <div className="roots-empty">
      {children ?? <Inbox size={32} aria-hidden />}
      <strong>{title}</strong>
      {description && <small>{description}</small>}
      {actionLabel && (
        <Button size="medium" variant="soft" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
export function PushBadge({
  count,
  dot = false,
  children,
}: {
  count: number;
  dot?: boolean;
  children?: ReactNode;
}) {
  return (
    <span className="roots-push">
      {children ?? <Bell size={24} aria-label="알림" />}
      {count > 0 && (
        <span
          role="status"
          data-dot={dot}
          aria-label={"새 알림 " + count + "개"}
        >
          {!dot && (count > 99 ? "99+" : count)}
        </span>
      )}
    </span>
  );
}
export function Loading({
  label = "불러오는 중",
  size = 24,
  showLabel = true,
}: {
  label?: string;
  size?: 16 | 24 | 32 | 40;
  showLabel?: boolean;
}) {
  return (
    <span className="roots-loading" role="status" aria-label={label}>
      <LoaderCircle size={size} className="roots-spin" aria-hidden />
      {showLabel && label}
    </span>
  );
}
export function Skeleton({
  lines = 2,
  avatar,
  label = "불러오는 중",
}: {
  lines?: number;
  avatar?: boolean;
  label?: string;
}) {
  return (
    <div className="roots-skeleton" role="status" aria-label={label}>
      {avatar && <b />}
      <div>
        {Array.from(
          { length: Math.max(1, Math.min(8, Math.floor(lines))) },
          (_, i) => (
            <i key={i} />
          ),
        )}
      </div>
    </div>
  );
}
type Message = {
  message: string;
  open?: boolean;
  duration?: number;
  onClose?: () => void;
};
function FloatingMessage({
  message,
  open = true,
  duration = 4000,
  onClose,
  actionLabel,
  onAction,
}: Message & { actionLabel?: string; onAction?: () => void }) {
  const inline = useInlineExample();
  const [paused, pause] = useState(false),
    [dismissed, dismiss] = useState(false);
  useEffect(() => {
    dismiss(false);
  }, [message, open]);
  useEffect(() => {
    if (inline || !open || paused || dismissed || duration <= 0) return;
    const id = setTimeout(() => {
      dismiss(true);
      onClose?.();
    }, duration);
    return () => clearTimeout(id);
  }, [inline, open, paused, dismissed, message, duration, onClose]);
  function close() {
    if (!inline) dismiss(true);
    onClose?.();
  }
  if (!open || dismissed) return null;
  return (
    <div
      className="roots-floating"
      data-snackbar={!!actionLabel || undefined}
      onMouseEnter={() => pause(true)}
      onMouseLeave={() => pause(false)}
      onFocus={() => pause(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) pause(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") close();
      }}
    >
      <span role="status">{message}</span>
      {actionLabel && (
        <div className="roots-snackbar-actions">
          <TextButton
            label={actionLabel}
            onAction={() => {
              onAction?.();
              if (!inline) close();
            }}
          />
          <IconButton label="알림 닫기" onAction={close}>
            <X size={16} aria-hidden />
          </IconButton>
        </div>
      )}
    </div>
  );
}
export function Toast(props: Message) {
  return <FloatingMessage {...props} />;
}
export function Snackbar(
  props: Message & { actionLabel: string; onAction?: () => void },
) {
  return <FloatingMessage duration={0} {...props} />;
}
