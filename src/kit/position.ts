import { useRef, useLayoutEffect, useEffect } from "react";

const usePositionEffect =
  typeof window === "undefined" ? useEffect : useLayoutEffect;

// Keep the trigger and its popup together when scrolling or opening a soft keyboard.
export function usePopupPosition<T extends HTMLElement>(
  open: boolean,
  preferred: "top" | "bottom" = "bottom",
) {
  const ref = useRef<T>(null);
  usePositionEffect(() => {
    const popup = ref.current;
    const anchor = popup?.parentElement;
    if (!open || !popup || !anchor) return;
    const viewport = window.visualViewport;
    const gap =
      parseInt(
        getComputedStyle(popup).getPropertyValue("--roots-space-8"),
        10,
      ) || 0;
    const reposition = () => {
      const r = anchor.getBoundingClientRect();
      const top = viewport?.offsetTop ?? 0;
      const left = viewport?.offsetLeft ?? 0;
      const right =
        left + (viewport?.width ?? document.documentElement.clientWidth);
      const bottom = top + (viewport?.height ?? window.innerHeight);
      const above = r.top - top,
        below = bottom - r.bottom;
      const need = popup.offsetHeight + gap;
      const center = (r.left + r.right) / 2,
        half = popup.offsetWidth / 2;
      const side =
        preferred === "top"
          ? above < need && below > above
            ? "bottom"
            : "top"
          : below < need && above > below
            ? "top"
            : "bottom";
      const align =
        center - half < left
          ? "start"
          : center + half > right
            ? "end"
            : "center";
      if (popup.dataset.side !== side) popup.dataset.side = side;
      if (popup.dataset.align !== align) popup.dataset.align = align;
    };
    reposition();
    const resize = new ResizeObserver(reposition);
    resize.observe(popup);
    resize.observe(anchor);
    window.addEventListener("resize", reposition);
    window.addEventListener("scroll", reposition, true);
    viewport?.addEventListener("resize", reposition);
    viewport?.addEventListener("scroll", reposition);
    return () => {
      resize.disconnect();
      window.removeEventListener("resize", reposition);
      window.removeEventListener("scroll", reposition, true);
      viewport?.removeEventListener("resize", reposition);
      viewport?.removeEventListener("scroll", reposition);
    };
  }, [open, preferred]);
  return ref;
}
