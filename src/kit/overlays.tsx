import { useInlineExample } from "./preview.js";
import { usePopupPosition } from "./position.js";
import { useRef, useState, useEffect, useId, type ReactNode } from "react";
import { X, ChevronDown } from "lucide-react";
import { Button } from "./atoms.js";
import { IconButton, ActionArea } from "./collections.js";

type ModalProps = {
  title: string;
  children?: ReactNode;
  open: boolean;
  onClose: () => void;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm?: () => void;
};
function Modal({
  kind,
  title,
  children,
  open,
  onClose,
  confirmLabel,
  cancelLabel,
  onConfirm,
}: ModalProps & { kind: "alert" | "popup" | "sheet" }) {
  const inline = useInlineExample();
  const id = useId(),
    ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!open || !el) return;
    el.showModal();
    return () => el.close();
  }, [open, inline]);
  const content = (
    <div className="roots-modal-body">
      <div className="roots-top">
        <strong id={id}>{title}</strong>
        {kind !== "alert" && (
          <IconButton label="닫기" onAction={onClose}>
            <X size={20} aria-hidden />
          </IconButton>
        )}
      </div>
      <div id={id + "-body"}>{children}</div>
      {confirmLabel && (
        <ActionArea
          primary={confirmLabel}
          secondary={cancelLabel}
          onCancel={onClose}
          onAction={() => {
            onConfirm?.();
            if (!inline) onClose();
          }}
        />
      )}
    </div>
  );
  if (inline)
    return (
      <section className="roots-dialog" data-kind={kind} aria-labelledby={id}>
        {content}
      </section>
    );
  return (
    <dialog
      ref={ref}
      className="roots-dialog"
      data-kind={kind}
      aria-labelledby={id}
      aria-describedby={kind === "alert" ? id + "-body" : undefined}
      role={kind === "alert" ? "alertdialog" : "dialog"}
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (kind === "alert" || e.target !== ref.current) return;
        const r = e.currentTarget.getBoundingClientRect();
        if (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        )
          onClose();
      }}
    >
      {content}
    </dialog>
  );
}
export function Popup(props: ModalProps) {
  return <Modal kind="popup" {...props} />;
}
export function BottomSheet(props: ModalProps) {
  return <Modal kind="sheet" {...props} />;
}
export function Alert(props: ModalProps) {
  return <Modal kind="alert" confirmLabel="확인" {...props} />;
}

function useLayer() {
  const inline = useInlineExample();
  const id = useId(),
    root = useRef<HTMLDivElement>(null),
    anchor = useRef<HTMLButtonElement>(null);
  const [open, show] = useState(inline);
  function close() {
    show(false);
    anchor.current?.focus();
  }
  useEffect(() => {
    if (!open || inline) return;
    function outside(e: Event) {
      if (!root.current?.contains(e.target as Node)) show(false);
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
    };
  }, [open, inline]);
  return { id, root, anchor, open, show, close, inline };
}
export function Menu({
  label,
  items,
  disabled,
  onSelect,
}: {
  label: string;
  items: string[];
  disabled?: boolean;
  onSelect?: (item: string, index: number) => void;
}) {
  const { id, root, anchor, open, show, close, inline } = useLayer();
  const menu = usePopupPosition<HTMLDivElement>(open && !inline);
  const refs = useRef<(HTMLButtonElement | null)[]>([]),
    start = useRef(0);
  useEffect(() => {
    if (open && (!inline || document.activeElement === anchor.current))
      refs.current[start.current]?.focus();
  }, [open]);
  useEffect(() => {
    if (disabled) show(false);
    else if (inline) show(true);
  }, [disabled, inline]);
  return (
    <div
      className="roots-anchor"
      ref={root}
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.preventDefault();
          close();
        }
        if (!items.length) return;
        const current = refs.current.indexOf(
          document.activeElement as HTMLButtonElement,
        );
        const next = (
          {
            ArrowDown: (current + 1) % items.length,
            ArrowUp: current <= 0 ? items.length - 1 : current - 1,
            Home: 0,
            End: items.length - 1,
          } as Record<string, number>
        )[e.key];
        if (next !== undefined) {
          e.preventDefault();
          start.current = next;
          if (open) refs.current[next]?.focus();
          else show(true);
        }
      }}
    >
      <Button
        ref={anchor}
        variant="soft"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        disabled={disabled || !items.length}
        onClick={() => {
          start.current = 0;
          show(!open);
        }}
      >
        <span className="roots-menu-label">
          <span>{label}</span>
          <ChevronDown size={16} aria-hidden />
        </span>
      </Button>
      <div
        id={id}
        ref={menu}
        role="menu"
        aria-label={label}
        hidden={!open}
        className="roots-fly"
      >
        {items.map((s, i) => (
          <button
            key={i}
            ref={(n) => {
              refs.current[i] = n;
            }}
            role="menuitem"
            type="button"
            tabIndex={-1}
            onClick={() => {
              close();
              onSelect?.(s, i);
            }}
          >
            {s}
          </button>
        ))}
      </div>
    </div>
  );
}
export function Popover({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  const { id, root, anchor, open, show, close, inline } = useLayer();
  const panel = usePopupPosition<HTMLDivElement>(open && !inline);
  useEffect(() => {
    if (open && (!inline || document.activeElement === anchor.current))
      panel.current?.focus({ preventScroll: true });
  }, [open]);
  return (
    <div
      className="roots-anchor"
      ref={root}
      onKeyDown={(e) => {
        if (open && e.key === "Escape") {
          e.stopPropagation();
          close();
        }
      }}
    >
      <Button
        ref={anchor}
        variant="outline"
        aria-expanded={open}
        aria-controls={id}
        aria-haspopup="dialog"
        onClick={() => show(!open)}
      >
        {label}
      </Button>
      <div
        id={id}
        hidden={!open}
        tabIndex={-1}
        ref={panel}
        className="roots-fly"
        role="dialog"
        aria-labelledby={id + "-title"}
      >
        <div className="roots-top">
          <strong id={id + "-title"}>{title}</strong>
          <IconButton label="닫기" onAction={close}>
            <X size={16} aria-hidden />
          </IconButton>
        </div>
        {children}
      </div>
    </div>
  );
}
export function Tooltip({
  label,
  children,
  placement = "top",
  onAction,
}: {
  label: string;
  children: string;
  placement?: "top" | "bottom";
  onAction?: () => void;
}) {
  const inline = useInlineExample();
  const id = useId(),
    [open, show] = useState(inline);
  const tip = usePopupPosition<HTMLSpanElement>(open && !inline, placement);
  return (
    <div
      className="roots-anchor"
      onMouseEnter={() => show(true)}
      onMouseLeave={() => !inline && show(false)}
      onFocus={() => show(true)}
      onBlur={() => !inline && show(false)}
      onKeyDown={(e) => {
        if (e.key === "Escape") show(false);
      }}
    >
      <Button
        variant="soft"
        aria-describedby={id}
        onClick={() => {
          show(true);
          onAction?.();
        }}
      >
        {label}
      </Button>
      <span
        id={id}
        role="tooltip"
        hidden={!open}
        className="roots-tip"
        data-placement={placement}
        ref={tip}
      >
        {children}
      </span>
    </div>
  );
}
