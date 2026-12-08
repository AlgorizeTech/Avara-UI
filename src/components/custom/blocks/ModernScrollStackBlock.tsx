"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  BotIcon,
  CloudIcon,
  CompassIcon,
  GaugeIcon,
  RocketIcon,
  SparklesIcon,
  StarIcon,
  ClockIcon,
} from "@/components/custom/ui/animated-icons";

// ==========================================
// TYPES
// ==========================================

/** How the cards arrange themselves once they lock into the stack. */
export type ModernScrollStackLayout = "fan" | "pile" | "deck" | "ledger";

export interface ModernScrollStackItem {
  id: string;
  title: string;
  description: string;
  /** Optional large figure shown above the title (e.g. "48h", "99.9%"). */
  stat?: string;
  /** Optional label pill at the top left of the card (e.g. "01 · VELOCITY"). */
  badge?: string;
  /** Card background (any CSS colour). Leave out to use the theme's card surface. */
  bgColor?: string;
  /** Card text colour (any CSS colour). Leave out to use the theme's text. */
  textColor?: string;
  /** Icon node shown in the glowing round chip at the top right. */
  icon?: React.ReactNode;
  /** Image URL shown in the round chip instead of `icon`. */
  image?: string;
  /** Resting tilt in degrees. Only the `fan` and `pile` layouts tilt. */
  rotation?: number;
}

export interface ModernScrollStackProps {
  /** Arrangement of the locked stack: spread sideways, piled, depth deck or title ledger. */
  layout?: ModernScrollStackLayout;
  /** `default` keeps each card's own colours (theme card if it has none); `vivid` also colours cards that have none. */
  variant?: "default" | "vivid" | "fan" | "stacked";
  /** Cards to stack on scroll. Defaults depend on `layout`. */
  items?: ModernScrollStackItem[];
  /** Main section heading. */
  heading?: string;
  /** Section description text below the heading. */
  subheading?: string;
  /** Show or hide the section header block. */
  showHeader?: boolean;
  /** `fan` only: horizontal step (px) between consecutive cards. */
  cardOffsetX?: number;
  /** `ledger` only: how much of each buried card (px) stays visible above the next (its label pill and icon). */
  cardPeek?: number;
  /** Vertical scroll distance (px) between cards before they stack. */
  cardGap?: number;
  /** Sticky top position (px) where the first card locks. */
  stickyTop?: number;
  /** Card width (px) on desktop. Defaults depend on `layout`. */
  cardWidth?: number;
  /** Card height (px) on desktop. Defaults depend on `layout`. */
  cardHeight?: number;
  /** Scroll container ref when the stack sits inside a scrollable box. */
  scrollerRef?: React.RefObject<HTMLElement | null>;
  /** Additional classes for the root section. */
  className?: string;
}

// ==========================================
// DEFAULT CARDS
// ==========================================

export const DEFAULT_MODERN_SCROLL_STACK_ITEMS: ModernScrollStackItem[] = [
  {
    id: "ai-automation",
    badge: "01 · AUTOMATION",
    title: "AI Automation",
    description:
      "Autonomous workflows that remove repetitive tasks and let operations scale without extra hands.",
    icon: <BotIcon className="size-[18px]" />,
    bgColor: "#1E1B4B",
    textColor: "#EEF2FF",
  },
  {
    id: "product-strategy",
    badge: "02 · STRATEGY",
    title: "Product Strategy",
    description:
      "Data-backed roadmaps that turn ambitious ideas into products the market pulls toward.",
    icon: <CompassIcon className="size-[18px]" />,
    bgColor: "#065F46",
    textColor: "#ECFDF5",
  },
  {
    id: "cloud-architecture",
    badge: "03 · CLOUD",
    title: "Cloud Architecture",
    description:
      "Resilient, low-latency infrastructure built for global scale and zero-downtime deploys.",
    icon: <CloudIcon className="size-[18px]" />,
    bgColor: "#C2410C",
    textColor: "#FFF7ED",
  },
  {
    id: "interactive-motion",
    badge: "04 · MOTION",
    title: "Interactive Motion",
    description:
      "Physics-driven micro-interactions and fluid transitions that make interfaces feel alive.",
    icon: <SparklesIcon className="size-[18px]" />,
    bgColor: "#581C87",
    textColor: "#FAF5FF",
  },
];

export const DEFAULT_STACKED_SCROLL_STACK_ITEMS: ModernScrollStackItem[] = [
  {
    id: "velocity",
    badge: "01 · VELOCITY",
    stat: "10x",
    title: "Faster Execution",
    description: "Automated workflows from initial brief to production deploy",
    icon: <RocketIcon className="size-[18px]" />,
    bgColor: "#1E1B4B",
    textColor: "#EEF2FF",
  },
  {
    id: "uptime",
    badge: "02 · RELIABILITY",
    stat: "99.9%",
    title: "Uptime SLA",
    description: "Multi-region edge clusters with zero-downtime failover",
    icon: <GaugeIcon className="size-[18px]" />,
    bgColor: "#065F46",
    textColor: "#ECFDF5",
  },
  {
    id: "turnaround",
    badge: "03 · DELIVERY",
    stat: "48h",
    title: "Turnaround Time",
    description: "From brief to first interactive concept and prototype",
    icon: <ClockIcon className="size-[18px]" />,
    bgColor: "#C2410C",
    textColor: "#FFF7ED",
  },
  {
    id: "satisfaction",
    badge: "04 · IMPACT",
    stat: "4.9★",
    title: "Partner Rating",
    description: "Trusted by high-velocity product teams worldwide",
    icon: <StarIcon className="size-[18px]" />,
    bgColor: "#581C87",
    textColor: "#FAF5FF",
  },
];

// ==========================================
// LOOKUP TABLES
// ==========================================

const TRAY_SHADOW =
  "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

/** Per-layout defaults: card size, resting tilts, and which items it shows by default. */
const LAYOUTS: Record<
  ModernScrollStackLayout,
  { width: number; height: number; rotations: number[]; stats: boolean }
> = {
  fan: { width: 340, height: 360, rotations: [0, 3.5, -4.5, 3.5], stats: false },
  pile: { width: 430, height: 308, rotations: [0, -6.5, -2.5, 6.5], stats: true },
  deck: { width: 480, height: 320, rotations: [], stats: true },
  ledger: { width: 500, height: 320, rotations: [], stats: false },
};

/** Card surface: the theme's card, or just the shadow when the card brings its own colour. */
const SURFACES = {
  theme: {
    card: `bg-card text-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 ${TRAY_SHADOW}`,
    veil: "bg-background",
  },
  colored: { card: TRAY_SHADOW, veil: "bg-black" },
} as const;

const VIVID_COLORS = [
  { bg: "#1E1B4B", text: "#EEF2FF" },
  { bg: "#065F46", text: "#ECFDF5" },
  { bg: "#C2410C", text: "#FFF7ED" },
  { bg: "#581C87", text: "#FAF5FF" },
];

/** Each layout's pose for one card, from its own progress `p` (0 to 1) and the stack `depth` above it. */
const POSES: Record<
  ModernScrollStackLayout,
  (p: number, depth: number, finalX: number, rotation: number) => Pose
> = {
  fan: (p, d, finalX, rotation) => ({ x: p * finalX, y: 0, rotate: p * rotation, scale: 1, blur: 0, veil: Math.min(0.3, d * 0.1) }),
  pile: (p, _d, _x, rotation) => ({ x: 0, y: 0, rotate: p * rotation, scale: 1, blur: 0, veil: 0 }),
  deck: (_p, d) => ({ x: 0, y: -11 * d, rotate: 0, scale: 1 - 0.045 * d, blur: Math.min(d, 3) * 0.9, veil: Math.min(0.5, d * 0.14) }),
  ledger: (_p, d) => ({ x: 0, y: 0, rotate: 0, scale: 1 - 0.02 * d, blur: 0, veil: Math.min(0.3, d * 0.08) }),
};

interface Pose {
  x: number;
  y: number;
  rotate: number;
  scale: number;
  blur: number;
  veil: number;
}

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

// ==========================================
// COMPONENT
// ==========================================

export function ModernScrollStack({
  layout: layoutProp,
  variant = "default",
  items,
  heading,
  subheading,
  showHeader = false,
  cardOffsetX = 78,
  cardPeek = 64,
  cardGap = 48,
  stickyTop = 72,
  cardWidth,
  cardHeight,
  scrollerRef,
  className,
}: ModernScrollStackProps) {
  // `variant="fan" | "stacked"` was the old way to pick the arrangement (deprecated).
  const layout: ModernScrollStackLayout =
    layoutProp ?? (variant === "fan" ? "fan" : variant === "stacked" ? "pile" : "deck");
  // `vivid` (and both old values) colours every card that has no colour of its own.
  const skin = variant === "default" ? "default" : "vivid";
  const config = LAYOUTS[layout];

  const resolvedItems =
    items ?? (config.stats ? DEFAULT_STACKED_SCROLL_STACK_ITEMS : DEFAULT_MODERN_SCROLL_STACK_ITEMS);
  const resolvedCardWidth = cardWidth ?? config.width;
  const resolvedCardHeight = cardHeight ?? config.height;

  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerCardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const veilRefs = useRef<(HTMLDivElement | null)[]>([]);
  const smoothRef = useRef<number[]>([]);
  const [containerWidth, setContainerWidth] = useState<number>(1024);
  const [viewportHeight, setViewportHeight] = useState<number>(640);
  const [revealed, setRevealed] = useState(false);

  const count = resolvedItems.length;

  // The scroll effect only needs each item's rotation. Key it on that content so an inline
  // `items={[...]}` array (new identity every parent render) does not re-register listeners.
  const rotationsKey = resolvedItems.map((item) => String(item.rotation)).join(",");
  const itemsKey = resolvedItems.map((item) => item.id).join("|");
  const itemRotations = useMemo(
    () => resolvedItems.map((item) => item.rotation),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [rotationsKey],
  );

  useEffect(() => {
    const frame = requestAnimationFrame(() => setRevealed(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  // Measure available container width & viewport height so the fan offset, card
  // size and the scroll end adapt on every screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const scroller = scrollerRef?.current ?? null;
    const updateSize = () => {
      setContainerWidth(el.clientWidth || 1024);
      const vh = scroller
        ? scroller.clientHeight
        : typeof window !== "undefined"
          ? window.innerHeight
          : 640;
      setViewportHeight(vh || 640);
    };
    updateSize();
    const ro = new ResizeObserver(updateSize);
    ro.observe(el);
    if (scroller) ro.observe(scroller);
    window.addEventListener("resize", updateSize, { passive: true });
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateSize);
    };
  }, [scrollerRef]);

  const isMobile = containerWidth < 480;
  const isSmallScreen = containerWidth < 640;

  const widthCap =
    layout === "fan"
      ? isMobile
        ? Math.max(176, Math.round(containerWidth * 0.6))
        : isSmallScreen
          ? Math.max(210, Math.round(containerWidth * 0.58))
          : Math.max(240, containerWidth - 64)
      : isMobile
        ? Math.max(216, containerWidth - 44)
        : isSmallScreen
          ? Math.max(260, containerWidth - 56)
          : Math.max(240, containerWidth - 64);
  const effectiveCardWidth = Math.min(resolvedCardWidth, widthCap);

  const scaledCardHeight =
    effectiveCardWidth < resolvedCardWidth
      ? Math.max(
          isSmallScreen ? 250 : 236,
          Math.round(resolvedCardHeight * (effectiveCardWidth / resolvedCardWidth)),
        )
      : resolvedCardHeight;

  const horizontalMargin = isMobile ? 24 : 32;
  const maxTotalSpread = Math.max(0, containerWidth - effectiveCardWidth - horizontalMargin);
  const effectiveOffsetX =
    layout === "fan" && count > 1
      ? Math.min(cardOffsetX, Math.floor(maxTotalSpread / (count - 1)))
      : 0;
  const effectivePeek = layout === "ledger" ? (isMobile ? Math.min(cardPeek, 60) : cardPeek) : 0;

  const effectiveStickyTop = isMobile
    ? Math.min(stickyTop, 44)
    : isSmallScreen
      ? Math.min(stickyTop, 56)
      : stickyTop;

  // A ledger's last card pins lowest, so the whole ledger has to fit in the viewport.
  const effectiveCardHeight =
    layout === "ledger"
      ? Math.min(
          scaledCardHeight,
          Math.max(220, viewportHeight - effectiveStickyTop - (count - 1) * effectivePeek - 24),
        )
      : scaledCardHeight;

  const effectiveCardGap = isMobile
    ? Math.min(cardGap, 32)
    : isSmallScreen
      ? Math.min(cardGap, 40)
      : cardGap;

  // Distance the first card travels from the bottom of the viewport up to its pin.
  const card0TravelDistance = Math.min(
    effectiveCardHeight + effectiveCardGap,
    Math.max(
      isMobile ? 160 : 220,
      viewportHeight - effectiveStickyTop - (isMobile ? 110 : 160),
    ),
  );
  const topSpacerHeight = effectiveStickyTop + card0TravelDistance;

  // Spacer inside the sticky track so scrolling ends the moment the last card pins.
  const endSpacerHeight = Math.max(
    0,
    viewportHeight - (effectiveStickyTop + (count - 1) * effectivePeek) - effectiveCardHeight,
  );

  // One damped progress value per card drives everything: its slide, tilt, content
  // reveal and, through the cards above it, its depth. The wheel is smoothed too when
  // the stack sits in its own scroller.
  useEffect(() => {
    const scroller = scrollerRef?.current ?? null;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const damping = reduced ? 1 : 0.16;
    let transformRafId = 0;
    let wheelRafId = 0;
    let isWheelAnimating = false;
    let targetScrollTop = scroller ? scroller.scrollTop : 0;
    let currentScrollTop = targetScrollTop;

    if (smoothRef.current.length !== count) {
      smoothRef.current = new Array(count).fill(0);
    }
    const cells = innerCardRefs.current.map((el) =>
      el ? Array.from(el.querySelectorAll<HTMLElement>("[data-cell]")) : [],
    );

    const getCardProgress = (index: number, scrollerTop: number, startDistance: number) => {
      const wrapperEl = cardRefs.current[index];
      if (!wrapperEl) return 0;
      const rect = wrapperEl.getBoundingClientRect();
      const pinTop = effectiveStickyTop + index * effectivePeek;
      const distanceFromSticky = rect.top - scrollerTop - pinTop;
      const raw =
        startDistance > 0 ? 1 - Math.min(1, Math.max(0, distanceFromSticky / startDistance)) : 1;
      return raw < 0.5 ? 4 * raw * raw * raw : 1 - Math.pow(-2 * raw + 2, 3) / 2;
    };

    const computeAndApplyTransforms = () => {
      const scrollerTop = scroller ? scroller.getBoundingClientRect().top : 0;
      const startDistance = effectiveCardHeight + effectiveCardGap;
      const smooth = smoothRef.current;
      let needsMoreFrames = false;

      for (let i = 0; i < count; i++) {
        const target = getCardProgress(i, scrollerTop, i === 0 ? card0TravelDistance : startDistance);
        const next = smooth[i] + (target - smooth[i]) * damping;
        if (Math.abs(target - next) > 0.0005) {
          smooth[i] = next;
          needsMoreFrames = true;
        } else {
          smooth[i] = target;
        }
      }

      // Depth of a card = how far the cards above it have risen over it.
      let depth = 0;
      for (let i = count - 1; i >= 0; i--) {
        const innerEl = innerCardRefs.current[i];
        const p = smooth[i];
        if (innerEl) {
          const rotation = itemRotations[i] ??
            LAYOUTS[layout].rotations[i % (LAYOUTS[layout].rotations.length || 1)] ??
            0;
          const finalX = (i - (count - 1) / 2) * effectiveOffsetX;
          const pose = POSES[layout](p, depth, finalX, rotation);

          innerEl.style.transform = `translate3d(${pose.x.toFixed(2)}px, ${pose.y.toFixed(2)}px, 0px) rotate(${pose.rotate.toFixed(3)}deg) scale(${pose.scale.toFixed(4)})`;
          // A resting filter would keep a layer alive, so clear it at rest.
          innerEl.style.filter = pose.blur > 0.05 && !reduced ? `blur(${pose.blur.toFixed(2)}px)` : "";
          const veilEl = veilRefs.current[i];
          if (veilEl) veilEl.style.opacity = pose.veil.toFixed(3);

          // Cells arrive top to bottom, left to right, as the card rises into place.
          cells[i].forEach((cell, k) => {
            const t = reduced ? 1 : clamp01((p - 0.3 - 0.07 * k) / 0.4);
            if (t >= 1) {
              cell.style.opacity = "";
              cell.style.transform = "";
              cell.style.filter = "";
            } else {
              const e = 1 - Math.pow(1 - t, 3);
              cell.style.opacity = e.toFixed(3);
              cell.style.transform = `translate3d(0, ${((1 - e) * 14).toFixed(2)}px, 0)`;
              cell.style.filter = `blur(${((1 - e) * 10).toFixed(2)}px)`;
            }
          });
        }
        depth += p;
      }

      transformRafId = needsMoreFrames ? requestAnimationFrame(computeAndApplyTransforms) : 0;
    };

    const scheduleTransformUpdate = () => {
      if (!transformRafId) {
        transformRafId = requestAnimationFrame(computeAndApplyTransforms);
      }
    };

    const stepWheelScroll = () => {
      if (!scroller) return;
      const diff = targetScrollTop - currentScrollTop;
      if (Math.abs(diff) > 0.4) {
        currentScrollTop += diff * 0.11;
        scroller.scrollTop = currentScrollTop;
        scheduleTransformUpdate();
        wheelRafId = requestAnimationFrame(stepWheelScroll);
      } else {
        currentScrollTop = targetScrollTop;
        scroller.scrollTop = targetScrollTop;
        isWheelAnimating = false;
        wheelRafId = 0;
        scheduleTransformUpdate();
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (!scroller || reduced) return;
      const maxScroll = scroller.scrollHeight - scroller.clientHeight;
      if (maxScroll <= 0) return;

      const delta =
        e.deltaMode === 1
          ? e.deltaY * 32
          : e.deltaMode === 2
            ? e.deltaY * scroller.clientHeight
            : e.deltaY;

      const atTop = scroller.scrollTop <= 0 && delta < 0;
      const atBottom = scroller.scrollTop >= maxScroll - 1 && delta > 0;
      if (atTop || atBottom) return;

      e.preventDefault();
      if (!isWheelAnimating) {
        currentScrollTop = scroller.scrollTop;
        targetScrollTop = currentScrollTop;
      }

      targetScrollTop = Math.max(0, Math.min(maxScroll, targetScrollTop + delta * 0.8));

      if (!isWheelAnimating) {
        isWheelAnimating = true;
        wheelRafId = requestAnimationFrame(stepWheelScroll);
      }
    };

    const onScroll = () => {
      if (scroller && !isWheelAnimating) {
        currentScrollTop = scroller.scrollTop;
        targetScrollTop = currentScrollTop;
      }
      scheduleTransformUpdate();
    };

    computeAndApplyTransforms();

    const target: EventTarget = scroller ?? window;
    target.addEventListener("scroll", onScroll, { passive: true });
    if (scroller) {
      scroller.addEventListener("wheel", onWheel, { passive: false });
    }
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (transformRafId) cancelAnimationFrame(transformRafId);
      if (wheelRafId) cancelAnimationFrame(wheelRafId);
      target.removeEventListener("scroll", onScroll);
      if (scroller) {
        scroller.removeEventListener("wheel", onWheel);
      }
      window.removeEventListener("resize", onScroll);
    };
  }, [
    card0TravelDistance,
    count,
    effectiveCardGap,
    effectiveCardHeight,
    effectiveOffsetX,
    effectivePeek,
    effectiveStickyTop,
    itemRotations,
    itemsKey,
    layout,
    scrollerRef,
  ]);

  // Header lines blur in from 14 px below, 55 ms apart. No filter class once revealed.
  const headerCell = cn(
    "transition-[opacity,transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
    !revealed && "translate-y-3.5 opacity-0 blur-[10px]",
  );

  return (
    <section
      ref={sectionRef}
      className={cn("relative w-full px-3 pb-0 pt-0 sm:px-8", className)}
    >
      {showHeader && (heading || subheading) && (
        <div className="mx-auto mb-6 flex max-w-2xl flex-col items-center gap-2 pt-8 text-center sm:mb-10 sm:pt-12">
          {heading && (
            <h2
              className={cn(
                "text-balance text-xl font-semibold leading-tight tracking-[-0.02em] text-foreground sm:text-[28px]",
                headerCell,
              )}
            >
              {heading}
            </h2>
          )}
          {subheading && (
            <p
              style={{ transitionDelay: revealed ? "55ms" : undefined }}
              className={cn(
                "max-w-xl text-pretty text-[13px] leading-relaxed text-muted-foreground sm:text-sm",
                headerCell,
              )}
            >
              {subheading}
            </p>
          )}
        </div>
      )}

      {/* Tall sticky stacking track */}
      <div role="list" className="relative mx-auto flex flex-col items-center">
        <div
          aria-hidden="true"
          className="pointer-events-none w-full shrink-0"
          style={{ height: `${topSpacerHeight}px` }}
        />
        {resolvedItems.map((item, index) => {
          const vivid = skin === "vivid";
          const palette = VIVID_COLORS[index % VIVID_COLORS.length];
          const bgColor = item.bgColor ?? (vivid ? palette.bg : undefined);
          const textColor = item.textColor ?? (vivid ? palette.text : undefined);
          // Tinted text means no theme token to lean on: mute with opacity and tint chips from the text.
          const custom = Boolean(textColor);
          const surface = SURFACES[custom ? "colored" : "theme"];
          const muted = custom ? "opacity-85" : "text-muted-foreground";

          return (
            <div
              key={item.id}
              role="listitem"
              ref={(el) => {
                cardRefs.current[index] = el;
              }}
              className="pointer-events-none sticky flex w-full justify-center"
              style={{
                top: `${effectiveStickyTop + index * effectivePeek}px`,
                marginTop: index === 0 ? "0px" : `${effectiveCardGap}px`,
                zIndex: index + 1,
              }}
            >
              <div
                ref={(el) => {
                  innerCardRefs.current[index] = el;
                }}
                className={cn(
                  "pointer-events-auto relative flex origin-top flex-col justify-between overflow-hidden rounded-[1.75rem] p-4 will-change-transform sm:p-8",
                  surface.card,
                )}
                style={{
                  width: `${effectiveCardWidth}px`,
                  height: `${effectiveCardHeight}px`,
                  backgroundColor: bgColor,
                  color: textColor,
                  transform: "translate3d(0px, 0px, 0px) rotate(0deg) scale(1)",
                }}
              >
                {/* Soft corner glow, tinted from the card's text colour. */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -right-20 -top-20 size-48 rounded-full bg-current opacity-20 blur-2xl"
                />

                {/* Top bar: label pill and icon. This is the strip a ledger card keeps showing once buried. */}
                <div className="relative flex items-center justify-between gap-3">
                  {item.badge ? (
                    <span
                      data-cell
                      className="inline-flex min-w-0 items-center gap-2 rounded-full bg-current/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ring-1 ring-current/15 sm:text-[11px]"
                    >
                      <span className="size-1.5 shrink-0 rounded-full bg-current" />
                      <span className="truncate">{item.badge}</span>
                    </span>
                  ) : (
                    <span />
                  )}
                  <span
                    data-cell
                    className="flex size-9 shrink-0 items-center justify-center overflow-hidden rounded-full ring-1 ring-current/15 sm:size-10"
                    style={{
                      background:
                        "linear-gradient(135deg, color-mix(in oklab, currentColor 30%, transparent), color-mix(in oklab, currentColor 6%, transparent))",
                      boxShadow: "0 0 22px color-mix(in oklab, currentColor 28%, transparent)",
                    }}
                  >
                    {item.image ? (
                      <img src={item.image} alt="" className="size-full object-cover" loading="lazy" />
                    ) : (
                      item.icon
                    )}
                  </span>
                </div>

                {/* Centre: the figure, or the title when there is none. */}
                <div className="relative my-auto flex flex-col items-center py-1 text-center sm:py-2">
                  {item.stat && (
                    <span
                      data-cell
                      className="text-[40px] font-extrabold leading-none tracking-[-0.04em] tabular-nums sm:text-[62px]"
                    >
                      {item.stat}
                    </span>
                  )}
                  <h3
                    data-cell
                    className={cn(
                      "text-balance font-semibold leading-tight tracking-[-0.02em]",
                      item.stat ? "mt-1 text-base sm:mt-2 sm:text-[22px]" : "text-2xl sm:text-[32px]",
                    )}
                  >
                    {item.title}
                  </h3>
                </div>

                {/* Footer: one divider and the description. */}
                <p
                  data-cell
                  className={cn(
                    "relative line-clamp-2 border-t border-current/15 pt-3 text-center text-[12px] leading-snug sm:pt-3.5 sm:text-[13.5px]",
                    muted,
                  )}
                >
                  {item.description}
                </p>

                {/* Dims a card as the ones above it settle over it. */}
                <div
                  aria-hidden="true"
                  ref={(el) => {
                    veilRefs.current[index] = el;
                  }}
                  className={cn("pointer-events-none absolute inset-0 opacity-0", surface.veil)}
                />
              </div>
            </div>
          );
        })}
        <div
          aria-hidden="true"
          className="pointer-events-none w-full shrink-0"
          style={{ height: `${endSpacerHeight}px` }}
        />
      </div>
    </section>
  );
}

export default ModernScrollStack;
