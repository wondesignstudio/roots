import { useState, useEffect, useRef, useId, type ReactNode } from "react";
import { ChevronDown, ChevronLeft, ChevronRight, Menu, X } from "lucide-react";
import { Button } from "./atoms.js";
import { IconButton } from "./collections.js";
import { PageCounter } from "./navigation.js";

export function VisuallyHidden({ children }: { children: string }) {
  return <span className="roots-visually-hidden">{children}</span>;
}

export type NavigationGroup = {
  title: string;
  links: { label: string; href: string }[];
  icon?: ReactNode;
};
type NavProps = {
  label: string;
  groups: NavigationGroup[];
  current?: string;
  onNavigate?: (href: string) => void;
};
export function SideNavigation({
  label,
  groups,
  current,
  onNavigate,
  embedded = false,
}: NavProps & { embedded?: boolean }) {
  const [hidden, hide] = useState<string[]>([]);
  const id = useId();
  const section = groups.find((g) =>
    g.links.some((link) => link.href === current),
  )?.title;
  useEffect(() => {
    if (section)
      hide((h) =>
        h.includes(section) ? h.filter((key) => key !== section) : h,
      );
  }, [section, current]);
  return (
    <div
      className="roots-side"
      role={embedded ? "group" : "navigation"}
      aria-label={label}
    >
      {groups.map(({ title, links, icon }, k) => {
        const open = !hidden.includes(title);
        return (
          <section key={title}>
            <Button
              variant="ghost"
              aria-controls={id + k}
              aria-expanded={open}
              onClick={() =>
                hide((h) =>
                  open ? [...h, title] : h.filter((x) => x !== title),
                )
              }
            >
              {icon}
              {title}
              <ChevronDown size={16} aria-hidden />
            </Button>
            <div id={id + k} hidden={!open}>
              {links.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  aria-current={href === current ? "page" : undefined}
                  onClick={() => onNavigate?.(href)}
                >
                  {label}
                </a>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}

export function WebHeader({
  brand,
  homeHref = "/",
  label,
  groups,
  current,
  onNavigate,
}: NavProps & { brand: string; homeHref?: string }) {
  const [expanded, set] = useState(false),
    [active, choose] = useState(-1);
  const burger = useRef<HTMLButtonElement>(null),
    toggles = useRef<(HTMLButtonElement | null)[]>([]),
    id = useId();
  function close() {
    set(false);
    choose(-1);
  }
  return (
    <div
      className="roots-web"
      onKeyDown={(e) => {
        if (e.key !== "Escape") return;
        if (active >= 0) {
          toggles.current[active]?.focus();
          choose(-1);
          e.stopPropagation();
        } else if (expanded) {
          burger.current?.focus();
          close();
          e.stopPropagation();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }}
    >
      <div>
        <a href={homeHref} onClick={close}>
          {brand}
        </a>
        <Button
          ref={burger}
          iconOnly
          variant="ghost"
          aria-label={expanded ? "메뉴 닫기" : "메뉴 열기"}
          aria-expanded={expanded}
          aria-controls={id}
          onClick={() => {
            choose(-1);
            set(!expanded);
          }}
        >
          {expanded ? <X size={20} /> : <Menu size={20} />}
        </Button>
        <nav aria-label={label} id={id} data-open={expanded}>
          {groups.map(({ title, links }, i) => (
            <div key={title}>
              <Button
                size="medium"
                ref={(el) => {
                  toggles.current[i] = el;
                }}
                variant="ghost"
                aria-expanded={i === active}
                aria-controls={id + i}
                onClick={() => choose(i === active ? -1 : i)}
              >
                {title}
                <ChevronDown size={16} aria-hidden />
              </Button>
              <div hidden={i !== active} id={id + i}>
                {links.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    aria-current={l.href === current ? "page" : undefined}
                    onClick={() => {
                      close();
                      onNavigate?.(l.href);
                    }}
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </nav>
      </div>
    </div>
  );
}

export function InPageNavigation({
  label,
  items,
  ids,
  icons,
  hrefPrefix = "#",
  offset = 96,
  onNavigate,
  embedded = false,
}: {
  label: string;
  items: string[];
  ids: string[];
  icons?: ReactNode[];
  hrefPrefix?: string;
  offset?: number;
  onNavigate?: (id: string) => void;
  embedded?: boolean;
}) {
  const [active, set] = useState(0);
  const requested = useRef<number | null>(null);
  useEffect(() => {
    const update = () => {
      const sections = ids.map((id) => document.getElementById(id));
      const last = sections.reduce(
        (best, el, i) =>
          el && el.getBoundingClientRect().top <= offset + 8 ? i : best,
        0,
      );
      if (
        requested.current !== null &&
        Math.abs(scrollY - requested.current) <= 1
      )
        return;
      requested.current = null;
      const focused = sections.findIndex(
        (el) =>
          el &&
          document.activeElement === el &&
          el.getBoundingClientRect().top >= offset - 1 &&
          el.getBoundingClientRect().top < innerHeight,
      );
      if (sections.some(Boolean))
        set(
          scrollY + innerHeight >= document.documentElement.scrollHeight - 1
            ? focused >= 0
              ? focused
              : ids.length - 1
            : last,
        );
    };
    update();
    document.addEventListener("focusin", update);
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      document.removeEventListener("focusin", update);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [ids, offset]);
  return (
    <div
      className="roots-inpage"
      role={embedded ? "group" : "navigation"}
      aria-label={label}
    >
      {items.map((item, i) => (
        <a
          key={ids[i]}
          aria-current={i === active ? "location" : undefined}
          href={hrefPrefix + ids[i]}
          onClick={(e) => {
            if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
            const el = document.getElementById(ids[i]);
            onNavigate?.(ids[i]);
            if (
              (hrefPrefix === "#" || location.hash === hrefPrefix + ids[i]) &&
              (el || onNavigate)
            ) {
              e.preventDefault();
              const jump = () => {
                const target = document.getElementById(ids[i]);
                if (!target) return;
                target.focus({ preventScroll: true });
                const y = Math.max(
                  0,
                  Math.round(
                    target.getBoundingClientRect().top + scrollY - offset,
                  ),
                );
                requested.current = Math.min(
                  y,
                  document.documentElement.scrollHeight - innerHeight,
                );
                window.scrollTo({ top: y, behavior: "instant" });
                set(i);
              };
              if (el) jump();
              else requestAnimationFrame(jump);
            }
          }}
        >
          {icons?.[i]}
          {item}
        </a>
      ))}
    </div>
  );
}

type CarouselProps = {
  label: string;
  items: ReactNode[];
  loop?: boolean;
  index?: number;
  onIndexChange?: (i: number) => void;
};
export function Carousel({
  label,
  items,
  loop = false,
  index,
  onIndexChange,
}: CarouselProps) {
  const [local, set] = useState(0);
  const start = useRef<{ x: number; y: number } | null>(null);
  const total = items.length,
    current = Math.max(0, Math.min(index ?? local, total - 1));
  const go = (n: number) => {
    const next = loop
      ? (n + total) % total
      : Math.max(0, Math.min(total - 1, n));
    if (next !== current) {
      set(next);
      onIndexChange?.(next);
    }
  };
  if (!total) return null;
  return (
    <section
      className="roots-carousel"
      aria-label={label}
      aria-roledescription="캐러셀"
      tabIndex={0}
      onKeyDown={(e) => {
        if (
          e.target !== e.currentTarget &&
          !(e.target as Element).closest(".roots-carousel-tools")
        )
          return;
        const target = (
          {
            ArrowLeft: current - 1,
            ArrowRight: current + 1,
            Home: 0,
            End: total - 1,
          } as Record<string, number>
        )[e.key];
        if (target !== undefined) {
          e.preventDefault();
          go(target);
        }
      }}
    >
      <div
        className="roots-slides"
        onTouchStart={(e) => {
          const t = e.touches[0];
          start.current =
            e.touches.length === 1 ? { x: t.clientX, y: t.clientY } : null;
        }}
        onTouchCancel={() => (start.current = null)}
        onTouchEnd={(e) => {
          const a = start.current;
          start.current = null;
          if (!a) return;
          const t = e.changedTouches[0],
            dx = t.clientX - a.x;
          if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(t.clientY - a.y))
            go(current + (dx < 0 ? 1 : -1));
        }}
      >
        <div
          key={current}
          role="group"
          aria-label={String(current + 1) + " / " + total}
        >
          {items[current]}
        </div>
      </div>
      <div className="roots-carousel-tools">
        <IconButton
          label="이전 슬라이드"
          disabled={!loop && current === 0}
          onAction={() => go(current - 1)}
        >
          <ChevronLeft size={20} />
        </IconButton>
        <PageCounter page={current + 1} total={total} />
        <IconButton
          label="다음 슬라이드"
          disabled={!loop && current === total - 1}
          onAction={() => go(current + 1)}
        >
          <ChevronRight size={20} />
        </IconButton>
      </div>
    </section>
  );
}

export function CoachMark({
  items,
  descriptions,
  targets,
  defaultOpen = false,
  onFinish,
}: {
  items: string[];
  descriptions: string[];
  targets?: ReactNode[];
  defaultOpen?: boolean;
  onFinish?: (completed: boolean) => void;
}) {
  const [index, set] = useState(defaultOpen ? 0 : -1),
    launcher = useRef<HTMLButtonElement>(null);
  const id = useId(),
    current = Math.min(index, items.length - 1),
    active = current >= 0;
  const close = (completed: boolean) => {
    set(-1);
    onFinish?.(completed);
    requestAnimationFrame(() => launcher.current?.focus());
  };
  return (
    <div
      className="roots-coach"
      onKeyDown={(e) => {
        if (active && e.key === "Escape") {
          e.stopPropagation();
          close(false);
        }
      }}
    >
      <div className="roots-highlights">
        {items.map((title, i) => (
          <div
            key={i}
            data-highlight={current === i}
            aria-current={i === current ? "step" : undefined}
          >
            {targets?.[i] ?? title}
          </div>
        ))}
      </div>
      {active ? (
        <div className="roots-hint" role="group" aria-labelledby={id}>
          <div aria-live="polite" aria-atomic="true">
            <strong id={id}>
              {current + 1} / {items.length} · {items[current]}
            </strong>
            <p>{descriptions[current]}</p>
          </div>
          <div>
            <Button size="small" variant="ghost" onClick={() => close(false)}>
              건너뛰기
            </Button>
            {current > 0 && (
              <Button
                size="small"
                variant="soft"
                onClick={() => set(current - 1)}
              >
                이전
              </Button>
            )}
            <Button
              size="small"
              onClick={() =>
                current + 1 === items.length ? close(true) : set(current + 1)
              }
            >
              {current + 1 === items.length ? "완료" : "다음"}
            </Button>
          </div>
        </div>
      ) : (
        <Button
          ref={launcher}
          size="medium"
          onClick={() => {
            set(0);
            requestAnimationFrame(() =>
              document
                .getElementById(id)
                ?.closest(".roots-hint")
                ?.querySelector("button")
                ?.focus(),
            );
          }}
        >
          안내 시작
        </Button>
      )}
    </div>
  );
}
