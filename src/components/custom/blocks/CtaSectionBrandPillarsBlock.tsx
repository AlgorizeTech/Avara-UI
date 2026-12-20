"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, springTiming, useBlurReveal, usePrefersReducedMotion } from "@/lib/animate";
import {
  useIsomorphicLayoutEffect,
  AnimatedNumber,
  resolveThemeColor,
  DEFAULT_PILLARS,
  type CtaSectionProps,
} from "@/components/custom/ui/cta-section-kit";

/** How a card travels: quick into a slot, slow and weighty back to the deck. */
const TO_SLOT = springTiming({ stiffness: 240, damping: 25 });
const TO_DECK = springTiming({ stiffness: 75, damping: 16, mass: 1.1 });

/** A card's centre, size and tilt as drawn right now, even part-way through a flight. */
function measureCard(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const matrix = new DOMMatrixReadOnly(getComputedStyle(el).transform);
  return {
    x: rect.left + rect.width / 2,
    y: rect.top + rect.height / 2,
    width: el.offsetWidth,
    height: el.offsetHeight,
    rotate: (Math.atan2(matrix.b, matrix.a) * 180) / Math.PI,
  };
}

/** The "drag the cards" pill drops in after the cards have landed. */
function enterPill(el: HTMLDivElement | null) {
  if (!el || prefersReducedMotion()) return;
  el.animate(
    [
      { opacity: 0, transform: "translateY(-10px)" },
      { opacity: 1, transform: "none" },
    ],
    { duration: 500, delay: 1500, easing: "ease-in-out", fill: "backwards" },
  );
}

/** Rises in when `show` turns true, and stays mounted until it has fallen back out. */
function RisePresence({
  show,
  className,
  children,
}: {
  show: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const [present, setPresent] = useState(show);
  if (show && !present) setPresent(true);
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      if (!show) setPresent(false);
      return;
    }
    const shown = { opacity: 1, transform: "none" };
    const animation = el.animate(
      show
        ? [{ opacity: 0, transform: "translateY(18px) scale(0.95)" }, shown]
        : [shown, { opacity: 0, transform: "translateY(12px) scale(0.95)" }],
      { duration: 350, easing: "ease-out", fill: "both" },
    );
    if (!show) animation.onfinish = () => setPresent(false);
    return () => animation.cancel();
  }, [show, present]);

  if (!present) return null;
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}


// Deck card placement & rotation offsets:
// 1 line absolute at bottom, spanning across the component
// Alternate rotation & translation (-5 to +5) as requested by user
// Deck card placement & rotation offsets:
// Perfectly distributed across the component from left edge (0%) to right edge
// Responsive offsets based on container width
const DECK_CONFIG: Record<
  string,
  {
    rotate: number;
    pctOffset: number;
    mobilePctOffset: number;
    offsetY: number;
    zIndex: number;
    alignRight?: boolean;
    isOrange?: boolean;
  }
> = {
  branding: { rotate: -5, pctOffset: 0, mobilePctOffset: 0, offsetY: 5, zIndex: 40 },
  website: { rotate: 5, pctOffset: 21.7, mobilePctOffset: 12, offsetY: -5, zIndex: 30 },
  social: { rotate: -5, pctOffset: 43.3, mobilePctOffset: 24, offsetY: 5, zIndex: 20 },
  data: { rotate: 3, pctOffset: 65, mobilePctOffset: 36, offsetY: -4, zIndex: 10, isOrange: true, alignRight: true },
};

// Alternating rotations on mobile (-5, +5, -5, +5)
const MOBILE_ROTATIONS: Record<string, number> = {
  branding: -5,
  website: 5,
  social: -5,
  data: 5,
};

// Initial cascade / rain drop entrance delays (right-to-left: Data -> Social -> Website -> Branding)
const RAIN_DELAYS: Record<string, number> = {
  data: 0.15,
  social: 0.45,
  website: 0.75,
  branding: 1.05,
};

// ==========================================
// BRAND PILLARS CTA VARIANT (PIXEL-PERFECT FRAMER REPLICA)
// ==========================================
export type CtaSectionBrandPillarsProps = Omit<CtaSectionProps, "variant">;

/** Brand pillars: an interconnected call to action with service cards that deal in from a deck and a synchronised scorecard. */
export function CtaSectionBrandPillars({
  color,
  heading,
  subheading,
  statement = "A strong brand isn't built from a single element. Branding, website, social, and data reinforce each other — together creating a brand that's recognizable, consistent, and effective.",
  pillars = DEFAULT_PILLARS,
  summaryText = 'One complete, consistent brand" — 100%',
  summaryScore,
  ctaText = "Boek a demo",
  ctaHref = "#",
  onCtaClick,
  activePillarId: _controlledActiveId,
  onPillarChange,
  rounded,
  className,
  style,
  ...props
}: CtaSectionBrandPillarsProps) {
  // Starts with 0 cards placed (initial state matching the user's screenshot)
  const [placedCardIds, setPlacedCardIds] = useState<string[]>([]);

  // Use CSS theme variable var(--primary) by default so theme switcher changes it across the entire component
  const activeAccent = resolveThemeColor(color, "var(--primary)");
  // Dynamic radius bound to global --radius token from the theme customizer sidebar
  const dynamicRadius =
    rounded !== undefined
      ? typeof rounded === "number"
        ? `${rounded}px`
        : rounded
      : "var(--radius, 0.625rem)";
  const containerRadius =
    rounded !== undefined
      ? dynamicRadius
      : "calc(var(--radius, 0.625rem) * 1.6)";
  const iconRadius =
    rounded !== undefined
      ? dynamicRadius
      : "calc(var(--radius, 0.625rem) * 0.75)";

  // Track responsive screen size for mobile deck spacing
  const [isMobile, setIsMobile] = useState(false);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  const reduceMotion = usePrefersReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  useBlurReveal(sectionRef);
  const flightFrom = useRef<({ id: string } & ReturnType<typeof measureCard>) | null>(null);
  const findCard = (id: string) =>
    Array.from(sectionRef.current?.querySelectorAll<HTMLElement>("[data-pillar-card]") ?? []).find(
      (el) => el.dataset.pillarCard === id,
    );

  // Cards rain into the deck on load, right to left.
  useIsomorphicLayoutEffect(() => {
    if (!hasMounted || prefersReducedMotion()) return;
    sectionRef.current?.querySelectorAll<HTMLElement>("[data-pillar-card]").forEach((el) => {
      const y = Number(el.dataset.restY);
      const rotate = Number(el.dataset.restRotate);
      el.animate(
        [
          { opacity: 0, transform: `translateY(-750px) rotate(${rotate * 2}deg) scale(0.9)` },
          { opacity: 1, transform: `translateY(${y}px) rotate(${rotate}deg) scale(1)` },
        ],
        { ...TO_DECK, delay: (RAIN_DELAYS[el.dataset.pillarCard ?? ""] ?? 0) * 1000, fill: "backwards" },
      );
    });
  }, [hasMounted]);

  // A placed or returned card is a new element in a new spot. It starts at the
  // old one's position and size and flies to its own. Width and height animate
  // rather than scale, so the text on the card never stretches.
  useIsomorphicLayoutEffect(() => {
    const from = flightFrom.current;
    flightFrom.current = null;
    if (!from || prefersReducedMotion()) return;
    const el = findCard(from.id);
    if (!el) return;
    const to = measureCard(el);
    const restY = Number(el.dataset.restY);
    const left = el.offsetLeft;
    const dx = from.x - (to.x - to.width / 2) - from.width / 2;
    const dy = from.y - (to.y - restY - to.height / 2) - from.height / 2;
    el.animate(
      [
        {
          left: `${left}px`,
          right: "auto",
          width: `${from.width}px`,
          height: `${from.height}px`,
          transform: `translate(${dx}px, ${dy}px) rotate(${from.rotate}deg)`,
        },
        {
          left: `${left}px`,
          right: "auto",
          width: `${to.width}px`,
          height: `${to.height}px`,
          transform: `translate(0px, ${restY}px) rotate(${to.rotate}deg)`,
        },
      ],
      el.dataset.restSlot ? TO_SLOT : TO_DECK,
    );
  }, [placedCardIds]);

  // Active flying animations to ensure moving cards are always on top of EVERYTHING
  const [activeFlyingCards, setActiveFlyingCards] = useState<Record<string, "toSlot" | "toDeck">>({});
  const flyingTimersRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});
  useEffect(() => {
    const timers = flyingTimersRef.current;
    return () => {
      Object.values(timers).forEach(clearTimeout);
    };
  }, []);

  // Toggle or place card
  const handlePlaceCard = (id: string) => {
    const isCurrentlyPlaced = placedCardIds.includes(id);
    const direction: "toSlot" | "toDeck" = isCurrentlyPlaced ? "toDeck" : "toSlot";

    const card = findCard(id);
    if (card) flightFrom.current = { id, ...measureCard(card) };

    // Elevate moving card above all other elements
    setActiveFlyingCards((prev) => ({ ...prev, [id]: direction }));

    if (flyingTimersRef.current[id]) {
      clearTimeout(flyingTimersRef.current[id]);
    }
    flyingTimersRef.current[id] = setTimeout(() => {
      setActiveFlyingCards((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
    }, 700);

    setPlacedCardIds((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      return [...prev, id];
    });
    onPillarChange?.(id);
  };


  const isAllPlaced = placedCardIds.length === pillars.length;
  const progressPercent = Math.round((placedCardIds.length / pillars.length) * 100);

  // Unplaced cards remaining in the floating deck
  const unplacedPillars = pillars.filter((p) => !placedCardIds.includes(p.id));

  return (
    <section
      ref={sectionRef}
      data-reveal-root
      className={cn(
        "relative w-full overflow-x-clip overflow-y-visible bg-muted/40 dark:bg-muted/20 pt-8 sm:pt-12 pb-24 sm:pb-32 text-foreground transition-colors",
        className
      )}
      style={{ ...style }}
      {...props}
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 overflow-visible">
        {/* Optional Header (hidden if not passed, as in standard Framer component) */}
        {(heading || subheading) && (
          <div className="mb-8 text-center sm:mb-12">
            {subheading && (
              <span
                data-reveal
                className="inline-block text-xs font-bold uppercase tracking-widest"
                style={{ color: activeAccent }}
              >
                {subheading}
              </span>
            )}
            {heading && (
              <h2 data-reveal className="mt-2 text-2xl font-black tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-4xl">
                {heading}
              </h2>
            )}
          </div>
        )}

        {/* Relative wrapper holding both columns and the overlapping floating deck */}
        <div className="relative overflow-visible pb-12 sm:pb-16">
          {/* Main 2-Column Split Layout */}
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-7 items-stretch overflow-visible">
            {/* ======================================================== */}
            {/* LEFT COLUMN: 4 Vertical Card Slots */}
            {/* ======================================================== */}
            <div
              className="lg:col-span-5 flex flex-col justify-between space-y-3 sm:space-y-3.5 relative overflow-visible z-10"
            >
              {pillars.map((pillar) => {
                const isPlaced = placedCardIds.includes(pillar.id);
                const isDataSlot = pillar.id === "data";
                const isCardFlying = Boolean(activeFlyingCards[pillar.id]);

                return (
                  <div
                    key={pillar.id}
                    className={cn(
                      "relative overflow-visible",
                      isCardFlying ? "z-50" : "z-10"
                    )}
                    style={{ minHeight: "96px" }}
                  >
                    {/* Permanent Background Placeholder Slot - Always visible ("agula harai jabe na") */}
                    <div
                      onClick={() => !isPlaced && handlePlaceCard(pillar.id)}
                      className={cn(
                        "p-5 sm:p-5.5 select-none w-full h-full ring-1 ring-inset ring-border/70 transition-[background-color,box-shadow] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                        isPlaced ? "cursor-default" : "cursor-pointer hover:bg-card hover:ring-border",
                        "bg-muted text-foreground"
                      )}
                      style={{
                        borderRadius: dynamicRadius,
                        backgroundColor: isDataSlot
                          ? `color-mix(in srgb, ${activeAccent} 16%, var(--muted))`
                          : undefined,
                      }}
                      title={!isPlaced ? "Click to place card in slot" : undefined}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={cn(
                            "size-11 shrink-0 flex items-center justify-center",
                            "bg-background/70 text-muted-foreground"
                          )}
                          style={{ borderRadius: iconRadius, color: isDataSlot ? activeAccent : undefined }}
                        >
                          {pillar.icon}
                        </div>
                        <div className="min-w-0 flex-1">
                          <span
                            className={cn(
                              "block text-[10px] sm:text-[11px] font-bold tracking-widest uppercase text-muted-foreground"
                            )}
                          >
                            {pillar.eyebrow}
                          </span>
                          <h3
                            className={cn(
                              "mt-0.5 text-base sm:text-lg font-bold tracking-tight text-foreground"
                            )}
                          >
                            {pillar.title}
                          </h3>
                          <p
                            className={cn(
                              "mt-0.5 text-xs sm:text-[13px] leading-relaxed text-muted-foreground"
                            )}
                          >
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Shared Layout Card when placed - Sits directly ON TOP ("agular uporer jaiya boshbe") */}
                    {isPlaced && (
                      <div
                        data-pillar-card={pillar.id}
                        data-rest-y={0}
                        data-rest-slot=""
                        onClick={() => handlePlaceCard(pillar.id)}
                        className={cn(
                          "absolute inset-0 cursor-pointer p-5 sm:p-5.5 select-none w-full h-full",
                          isDataSlot
                            ? "text-white"
                            : "bg-card text-card-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
                        )}
                        style={{
                          backgroundColor: isDataSlot ? activeAccent : undefined,
                          borderRadius: dynamicRadius,
                          zIndex: isCardFlying ? 9999 : 20,
                        }}
                        title="Click to return card to deck"
                      >
                        <div className="flex items-start gap-4">
                          <div
                            className={cn(
                              "size-11 shrink-0 flex items-center justify-center",
                              isDataSlot
                                ? "bg-white/20 text-white"
                                : "bg-primary/10 text-primary"
                            )}
                            style={{
                              borderRadius: iconRadius,
                              color: !isDataSlot ? activeAccent : undefined,
                              backgroundColor: !isDataSlot ? `color-mix(in srgb, ${activeAccent} 12%, transparent)` : undefined,
                            }}
                          >
                            {pillar.icon}
                          </div>
                          <div className="min-w-0 flex-1">
                            <span
                              className="block text-[10px] sm:text-[11px] font-bold tracking-widest uppercase"
                              style={{ color: isDataSlot ? "rgba(255,255,255,0.9)" : activeAccent }}
                            >
                              {pillar.eyebrow}
                            </span>
                            <h3
                              className={cn(
                                "mt-0.5 text-base sm:text-lg font-bold tracking-tight",
                                isDataSlot ? "text-white" : "text-foreground"
                              )}
                            >
                              {pillar.title}
                            </h3>
                            <p
                              className={cn(
                                "mt-0.5 text-xs sm:text-[13px] leading-relaxed",
                                isDataSlot ? "text-white/90" : "text-muted-foreground"
                              )}
                            >
                              {pillar.description}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* ======================================================== */}
            {/* RIGHT COLUMN: White Scorecard Panel */}
            {/* ======================================================== */}
            <div className="lg:col-span-7 flex flex-col relative z-10">
              <div
                className="relative flex flex-col justify-between overflow-hidden bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] p-6 sm:p-8 lg:p-9 h-full"
                style={{
                  borderRadius: containerRadius,
                }}
              >
                {/* Top Philosophy Statement */}
                <div>
                  <p
                    className="text-[16px] sm:text-[18px] font-semibold leading-snug text-foreground tracking-tight transition-all duration-500"
                    style={{
                      filter: isAllPlaced ? "grayscale(0)" : "grayscale(0.7)",
                      opacity: isAllPlaced ? 1 : 0.8,
                    }}
                  >
                    {statement}
                  </p>

                  {/* 4 Scorecards (2x2 on mobile matching screenshot, 4 across on desktop) */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3.5 my-7 sm:my-8">
                    {pillars.map((pillar) => {
                      const isPlaced = placedCardIds.includes(pillar.id);
                      const isDataSlot = pillar.id === "data";
                      const targetScore = isPlaced
                        ? (pillar.score ?? 100)
                        : (pillar.baselineScore ?? 25);

                      return (
                        <div
                          key={pillar.id}
                          onClick={() => handlePlaceCard(pillar.id)}
                          className={cn(
                            "cursor-pointer flex flex-col justify-between items-center p-3 sm:p-4.5 h-44 sm:h-52 transition-[filter,opacity,transform,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] select-none",
                            isPlaced && isDataSlot ? "text-white" : "bg-muted text-foreground"
                          )}
                          style={{
                            borderRadius: dynamicRadius,
                            backgroundColor: isPlaced && isDataSlot ? activeAccent : undefined,
                            filter: isPlaced ? "grayscale(0)" : "grayscale(0.7)",
                            opacity: isPlaced ? 1 : 0.88,
                            transform: isPlaced ? "scale(1)" : "scale(0.98)",
                          }}
                        >
                          {/* Short Label */}
                          <span
                            className={cn(
                              "text-xs sm:text-sm font-semibold tracking-tight transition-colors",
                              isPlaced && isDataSlot ? "text-white" : "text-muted-foreground"
                            )}
                          >
                            {pillar.eyebrow.split(" ")[0]}
                          </span>

                          {/* Large Score with dynamic count-up */}
                          <div className="my-auto">
                            <span
                              className={cn(
                                "text-3xl sm:text-4xl lg:text-5xl font-black tabular-nums tracking-tight transition-colors",
                                isPlaced && isDataSlot ? "text-white" : "text-foreground"
                              )}
                            >
                              <AnimatedNumber value={targetScore} duration={0.8} />
                            </span>
                          </div>

                          {/* Bottom Full-Width Progress Track (Framer exact) */}
                          <div
                            className="w-full h-1.5 rounded-full overflow-hidden"
                            style={{
                              backgroundColor:
                                isDataSlot && isPlaced
                                  ? "rgba(255, 255, 255, 0.25)"
                                  : "color-mix(in srgb, var(--foreground) 12%, transparent)",
                            }}
                          >
                            <div
                              className="h-full rounded-full transition-[width] duration-[800ms] ease-out motion-reduce:transition-none"
                              style={{
                                width: isPlaced ? "100%" : `${pillar.baselineScore ?? 25}%`,
                                backgroundColor: isDataSlot && isPlaced ? "#FFFFFF" : activeAccent,
                              }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Bottom Summary Bar */}
                <div
                  className="relative z-10 flex flex-wrap items-center justify-between gap-4 p-4 sm:p-4.5 transition-all duration-500"
                  style={{
                    borderRadius: dynamicRadius,
                    backgroundColor: activeAccent,
                    filter: isAllPlaced ? "grayscale(0)" : "grayscale(0.7)",
                    opacity: isAllPlaced ? 1 : 0.85,
                  }}
                >
                  <span className="text-xs sm:text-sm font-bold tracking-tight text-white">
                    {summaryText}
                  </span>

                  <span className="text-sm sm:text-base font-extrabold text-white tabular-nums">
                    {summaryScore !== undefined ? (
                      summaryScore
                    ) : (
                      <AnimatedNumber value={isAllPlaced ? 100 : progressPercent} suffix="%" duration={0.8} />
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ======================================================== */}
          {/* ABSOLUTE CARDS DECK AT COMPONENT BOTTOM (Matches user screenshot 1:1) */}
          {/* ======================================================== */}
          {unplacedPillars.length > 0 && (
            <div
              className="absolute -bottom-8 sm:-bottom-10 left-0 right-0 w-full flex flex-col items-center overflow-visible z-30 pointer-events-none"
            >
              {/* Floating Orange Instruction Pill with Down Arrow - disappears once any card is picked */}
              {placedCardIds.length === 0 && (
                <div
                  ref={enterPill}
                  style={hasMounted ? undefined : { opacity: 0 }}
                  className="flex flex-col items-center mb-1 select-none pointer-events-auto transition-opacity duration-300"
                >
                  <div
                    className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-white text-[11px] font-bold tracking-wide select-none"
                    style={{ backgroundColor: activeAccent }}
                  >
                    <span className="text-xs">✋</span>
                    <span>Drag the cards into place</span>
                  </div>
                  <span
                    className="text-xs font-black -mt-0.5 leading-none"
                    style={{ color: activeAccent }}
                  >
                    ↓
                  </span>
                </div>
              )}

              {/* Cards Container: Stacked According to Index (Desktop: Horizontal line, Mobile: Stacked underneath each other) */}
              <div className="relative w-full h-[115px] sm:h-[110px] overflow-visible pointer-events-auto">
                {unplacedPillars.map((pillar, index) => {
                  const cfg = DECK_CONFIG[pillar.id] || {
                    rotate: 0,
                    pctOffset: 0,
                    mobilePctOffset: 0,
                    offsetY: 0,
                    zIndex: 1,
                  };
                  const isOrangeCard = pillar.id === "data";
                  const isCardFlying = Boolean(activeFlyingCards[pillar.id]);
                  const pct = cfg.pctOffset;
                  const currentRotate = isMobile
                    ? (MOBILE_ROTATIONS[pillar.id] ?? (index % 2 === 0 ? -5 : 5))
                    : cfg.rotate;
                  // On mobile, slight vertical offset (index * 5) so cards peek out according to index
                  const currentY = isMobile ? (index * 5) : cfg.offsetY;

                  return (
                    <div
                      key={pillar.id}
                      data-pillar-card={pillar.id}
                      data-rest-y={currentY}
                      data-rest-rotate={currentRotate}
                      onClick={() => handlePlaceCard(pillar.id)}
                      className={cn(
                        "absolute top-0 cursor-pointer select-none",
                        "w-[calc(100%-16px)] sm:w-[35%] p-4 sm:p-5 select-none min-h-[96px] sm:min-h-[104px] flex items-center",
                        isOrangeCard
                          ? "text-white"
                          : "bg-card text-card-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
                      )}
                      style={{
                        left: isMobile ? "8px" : (cfg.alignRight ? undefined : `${pct}%`),
                        right: isMobile ? "8px" : (cfg.alignRight ? 0 : undefined),
                        backgroundColor: isOrangeCard ? activeAccent : undefined,
                        borderRadius: dynamicRadius,
                        zIndex: isCardFlying ? 9999 : cfg.zIndex,
                        opacity: hasMounted ? 1 : 0,
                        transform: hasMounted
                          ? `translateY(${currentY}px) rotate(${currentRotate}deg)`
                          : `translateY(-750px) rotate(${currentRotate * 2}deg) scale(0.9)`,
                        transition: reduceMotion ? undefined : `transform ${TO_DECK.duration}ms ${TO_DECK.easing}`,
                      }}
                      title="Click to place card in slot"
                    >
                      <div className="flex items-start gap-3.5 sm:gap-4 w-full">
                        <div
                          className={cn(
                            "size-10 sm:size-11 shrink-0 flex items-center justify-center",
                            isOrangeCard
                              ? "bg-white/20 text-white"
                              : "bg-primary/10 text-primary"
                          )}
                          style={{
                            borderRadius: iconRadius,
                            color: !isOrangeCard ? activeAccent : undefined,
                            backgroundColor: !isOrangeCard ? `color-mix(in srgb, ${activeAccent} 12%, transparent)` : undefined,
                          }}
                        >
                          {pillar.icon}
                        </div>
                        <div className="min-w-0 flex-1 overflow-hidden">
                          <span
                            className="block text-[10px] sm:text-[11px] font-bold tracking-wider uppercase truncate"
                            style={{ color: isOrangeCard ? "rgba(255,255,255,0.9)" : activeAccent }}
                          >
                            {pillar.eyebrow}
                          </span>
                          <h4
                            className={cn(
                              "mt-0.5 text-sm sm:text-base font-extrabold tracking-tight leading-snug truncate",
                              isOrangeCard ? "text-white" : "text-foreground"
                            )}
                          >
                            {pillar.title}
                          </h4>
                          <p
                            className={cn(
                              "mt-0.5 text-[11px] sm:text-xs leading-snug truncate",
                              isOrangeCard ? "text-white/90" : "text-muted-foreground"
                            )}
                          >
                            {pillar.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* ======================================================== */}
        {/* BOTTOM CTA BUTTON (Matches Framer when 100% complete) */}
        {/* ======================================================== */}
        <RisePresence show={isAllPlaced} className="mt-8 flex justify-center">
            <a
              href={ctaHref}
              onClick={(e) => {
                if (ctaHref === "#") e.preventDefault();
                onCtaClick?.();
              }}
              className="inline-flex items-center gap-3 pl-6 pr-2.5 py-2.5 rounded-full text-white font-semibold text-sm sm:text-base shadow-[0_1px_2px_rgba(0,0,0,0.12),0_14px_28px_-12px_rgba(0,0,0,0.38)] hover:shadow-[0_1px_2px_rgba(0,0,0,0.12),0_20px_34px_-14px_rgba(0,0,0,0.42)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 active:scale-[0.98] active:translate-y-0"
              style={{ backgroundColor: activeAccent }}
            >
              <span>{ctaText}</span>
              <span className="size-8 rounded-full bg-white flex items-center justify-center shrink-0">
                <ArrowRight className="size-4 stroke-[2.5]" style={{ color: activeAccent }} />
              </span>
            </a>
        </RisePresence>
      </div>
    </section>
  );
}


export default CtaSectionBrandPillars;
