import * as React from "react";

export const EASE_OUT_FAST = [0.23, 1, 0.32, 1] as const;
export const EASE_OUT = [0.16, 1, 0.3, 1] as const;
export const TRAVEL = [0.65, 0, 0.35, 1] as const;
export const CREEP_EASE = [0.25, 0.6, 0.35, 1] as const;

export function useElementRadius(
  ref: React.RefObject<HTMLElement | null>,
  fallback = 10,
) {
  const [radius, setRadius] = React.useState(fallback);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => {
      const parsed = parseFloat(getComputedStyle(el).borderTopLeftRadius);
      if (!Number.isNaN(parsed)) setRadius(parsed);
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["style", "data-radius-zero", "class"],
    });
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, [ref]);
  return radius;
}
