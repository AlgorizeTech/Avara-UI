"use client";

/** Shared by ribbon-drift and ribbon-logos: the accent colour map, the corner radius helper and the ribbon keyframes. */
export type RibbonDriftColor =
  | "primary"
  | "indigo"
  | "rose"
  | "emerald"
  | "lavender"
  | "amber"
  | "violet"
  | "zinc"
  | (string & {});

export function formatRadius(radius?: string | number): string | undefined {
  if (radius === undefined || radius === null) return undefined;
  if (typeof radius === "number") return `${radius}px`;
  if (/^\d+(\.\d+)?$/.test(radius)) return `${radius}px`;
  if (/^[0-9]+(px|rem|em|%|vh|vw)$/.test(radius)) return radius;
  if (radius.startsWith("var(")) return radius;
  return undefined;
}

export const colorMap: Record<string, { primary: string; secondary: string }> = {
  primary: {
    primary: "var(--primary, #6366f1)",
    secondary: "color-mix(in oklab, var(--primary, #6366f1) 70%, white)",
  },
  default: {
    primary: "var(--primary, #6366f1)",
    secondary: "color-mix(in oklab, var(--primary, #6366f1) 70%, white)",
  },
  indigo: { primary: "#6366f1", secondary: "#a855f7" },
  rose: { primary: "#f43f5e", secondary: "#fb7185" },
  emerald: { primary: "#10b981", secondary: "#34d399" },
  lavender: { primary: "#9b8afb", secondary: "#c4b5fd" },
  amber: { primary: "#f59e0b", secondary: "#fbbf24" },
  violet: { primary: "#8b5cf6", secondary: "#c084fc" },
  zinc: { primary: "#71717a", secondary: "#a1a1aa" },
};

export const ribbonKeyframes = `
@keyframes ribbon-drift-bg {
  from { background-position: 0% 0%; }
  to { background-position: 100% 100%; }
}
@keyframes ribbon-drift-marquee {
  from { transform: translateX(0); }
  to { transform: translateX(-50%); }
}
@keyframes rd-rise {
  from { opacity: 0; translate: 0 14px; filter: blur(10px); }
  to { opacity: 1; translate: 0 0; filter: blur(0px); }
}
@keyframes rd-cell {
  from { opacity: 0; translate: -14px 0; filter: blur(10px); }
  to { opacity: 1; translate: 0 0; filter: blur(0px); }
}
@keyframes rd-slide-r {
  from { opacity: 0; translate: -7% 0; filter: blur(10px); }
  to { opacity: 1; translate: 0 0; filter: blur(0px); }
}
@keyframes rd-slide-l {
  from { opacity: 0; translate: 7% 0; filter: blur(10px); }
  to { opacity: 1; translate: 0 0; filter: blur(0px); }
}
@keyframes rd-float {
  0%, 100% { translate: 0 0; }
  50% { translate: 0 -8px; }
}
@keyframes rd-draw {
  from { stroke-dashoffset: 320; opacity: 0; }
  to { stroke-dashoffset: 0; opacity: 1; }
}
.rd-rise { animation: rd-rise 0.5s cubic-bezier(0.22, 1, 0.36, 1) var(--rd-delay, 0s) backwards; }
.rd-cell { animation: rd-cell 0.5s cubic-bezier(0.22, 1, 0.36, 1) var(--rd-delay, 0s) backwards; }
.rd-slide-r { animation: rd-slide-r 0.6s cubic-bezier(0.22, 1, 0.36, 1) var(--rd-delay, 0s) backwards; }
.rd-slide-l { animation: rd-slide-l 0.6s cubic-bezier(0.22, 1, 0.36, 1) var(--rd-delay, 0s) backwards; }
.rd-float { animation: rd-float 9s ease-in-out 1s infinite; }
.rd-draw { stroke-dasharray: 320; animation: rd-draw 1.1s cubic-bezier(0.22, 1, 0.36, 1) var(--rd-delay, 0s) backwards; }
@media (prefers-reduced-motion: reduce) {
  .rd-rise, .rd-cell, .rd-slide-r, .rd-slide-l, .rd-float, .rd-draw { animation: none; }
}
`;
