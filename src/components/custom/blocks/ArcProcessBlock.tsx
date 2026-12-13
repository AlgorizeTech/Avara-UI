"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  CompassIcon,
  CpuIcon,
  PaletteIcon,
  RocketIcon,
  ShieldCheckIcon,
} from "@/components/custom/ui/animated-icons";
import {
  PROCESS_COLOR_PRESETS,
  PROCESS_SURFACE,
  PROCESS_WELL,
  ProcessHeading,
  processAccentVars,
  resolveProcessColor,
  useInView,
  usePrefersReducedMotion,
  type ProcessHighlightShape,
  type ProcessStep,
} from "@/components/custom/ui/process-kit";
import { cn } from "@/lib/utils";

// ==========================================
// 1. TYPES & DATA
// ==========================================

export type ArcProcessStep = ProcessStep;
export type ArcProcessHighlightShape = ProcessHighlightShape;
/** Kept for older call sites; the arc is the only layout in this item. */
export type ArcProcessVariant =
  | "arc-dock"
  | "default"
  | "semicircle"
  | (string & {});

/** Swatch names (lavender, indigo, rose, emerald …) resolve to real colours. */
export const ARC_COLOR_PRESETS = PROCESS_COLOR_PRESETS;

export interface ArcProcessProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Kept for older call sites. Every value renders the arc dock. */
  variant?: ArcProcessVariant;
  /** Animated underline under the highlighted word. Defaults to "ribbon". */
  highlightShape?: ArcProcessHighlightShape;
  /** Optional badge pill text above the heading */
  badgeText?: string;
  /** Main heading */
  title?: string;
  /** Word inside the heading that gets the animated underline */
  highlightWord?: string;
  /** Muted line under the heading */
  subtitle?: string;
  /** Milestones around the arc */
  steps?: ArcProcessStep[];
  /** Accent for the progress stroke, nodes and step numbers. Defaults to the theme's primary. */
  themeColor?: string;
  /** Show the previous and next buttons and the step dots under the ring. Default true. */
  showControls?: boolean;
  /** Advance one step at a time while the section is on screen. Default false. */
  autoPlay?: boolean;
  /** Auto-play interval in milliseconds. Default 5000. */
  autoPlayInterval?: number;
}

export const DEFAULT_ARC_STEPS: ArcProcessStep[] = [
  {
    id: "step-1",
    stepNumber: "01",
    title: "Discovery & Strategic Roadmap",
    description:
      "We map your technical roadmap, dissect core user journeys, and align architecture goals before writing a single line of code.",
    icon: CompassIcon,
    meta: "Week 1",
  },
  {
    id: "step-2",
    stepNumber: "02",
    title: "Rapid Prototyping & Iteration",
    description:
      "Interactive wireframes and tangible prototypes let you test assumptions early and refine user interactions with direct feedback.",
    icon: PaletteIcon,
    meta: "Weeks 2 to 3",
  },
  {
    id: "step-3",
    stepNumber: "03",
    title: "Full-Stack Agile Engineering",
    description:
      "Clean, type-safe implementation using modular components, robust state management, and enterprise-grade performance best practices.",
    icon: CpuIcon,
    meta: "Weeks 4 to 8",
  },
  {
    id: "step-4",
    stepNumber: "04",
    title: "Automated QA & Security Audit",
    description:
      "Comprehensive end-to-end testing, accessibility compliance checks, and performance benchmarks to guarantee zero regression.",
    icon: ShieldCheckIcon,
    meta: "Week 9",
  },
  {
    id: "step-5",
    stepNumber: "05",
    title: "Global Scale & Continuous Delivery",
    description:
      "Zero-downtime automated deployment pipelines with real-time telemetry, auto-scaling infrastructure, and continuous monitoring.",
    icon: RocketIcon,
    meta: "Week 10",
  },
];

// ==========================================
// 2. GEOMETRY
// ==========================================

/** Degrees between two neighbouring milestones. */
const STEP_ANGLE = 55;
/** The apex of the ring is at 12 o'clock. */
const APEX_ANGLE = -90;
/** Space above the apex for the icon badge. */
const RING_TOP = 76;
const EASE_TO_STEP = "650ms cubic-bezier(0.2, 0.8, 0.2, 1)";
const EASE_SETTLE = "320ms cubic-bezier(0.16, 1, 0.3, 1)";
const WELL_BUTTON = `${PROCESS_WELL} hover:bg-[#EFEFED] dark:hover:bg-background/70`;

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

// ==========================================
// 3. COMPONENT
// ==========================================

export const ArcProcess = React.forwardRef<HTMLDivElement, ArcProcessProps>(
  (
    {
      // `variant` is accepted for older call sites and intentionally unused.
      variant: _variant,
      highlightShape = "ribbon",
      badgeText = "ENGINEERING LIFECYCLE",
      title = "A streamlined workflow built for",
      highlightWord = "workflow",
      subtitle = "teams shipping high-standard products",
      steps = DEFAULT_ARC_STEPS,
      themeColor,
      showControls = true,
      autoPlay = false,
      autoPlayInterval = 5000,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const reducedMotion = usePrefersReducedMotion();
    const containerRef = useRef<HTMLDivElement | null>(null);
    const inView = useInView(containerRef);

    const [rotation, setRotation] = useState(0);
    const [containerWidth, setContainerWidth] = useState(1200);
    const [snapping, setSnapping] = useState(false);
    const [dragging, setDragging] = useState(false);

    const snapTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const dragStartX = useRef(0);
    const dragStartRotation = useRef(0);
    const moved = useRef(false);
    const paused = useRef(false);

    const stepCount = steps.length;
    const maxRotation = Math.max(0, (stepCount - 1) * STEP_ANGLE);
    const accent = resolveProcessColor(themeColor);

    // A phone gets a wider ring than its screen, so the card under the apex has room.
    const ringDiameter =
      containerWidth < 640
        ? 460
        : Math.min(1150, Math.max(360, containerWidth * 0.92));
    const ringRadius = ringDiameter / 2;
    const domeHeight = RING_TOP + ringRadius;
    const lineMax = clamp(ringRadius * 0.24, 38, 110);

    const progress = rotation / STEP_ANGLE;
    const activeIndex = clamp(
      Math.round(progress),
      0,
      Math.max(0, stepCount - 1),
    );
    const activeRef = useRef(activeIndex);
    activeRef.current = activeIndex;
    const active = steps[activeIndex];

    useEffect(() => {
      const node = containerRef.current;
      if (!node) return;
      const measure = () => setContainerWidth(node.clientWidth || 1200);
      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(node);
      return () => ro.disconnect();
    }, []);

    useEffect(
      () => () => {
        if (snapTimer.current) clearTimeout(snapTimer.current);
      },
      [],
    );

    const goToStep = useCallback(
      (index: number) => {
        const target = clamp(index, 0, Math.max(0, stepCount - 1));
        setSnapping(true);
        setRotation(target * STEP_ANGLE);
        if (snapTimer.current) clearTimeout(snapTimer.current);
        snapTimer.current = setTimeout(() => setSnapping(false), 700);
      },
      [stepCount],
    );

    // Auto-advance while the section is on screen and nobody is touching it.
    useEffect(() => {
      if (!autoPlay || reducedMotion || !inView || stepCount < 2) return;
      const timer = setInterval(() => {
        if (paused.current) return;
        goToStep((activeRef.current + 1) % stepCount);
      }, autoPlayInterval);
      return () => clearInterval(timer);
    }, [
      autoPlay,
      autoPlayInterval,
      goToStep,
      inView,
      reducedMotion,
      stepCount,
    ]);

    // Page scroll scrubs the ring: slow travel so each milestone lingers.
    useEffect(() => {
      const onScroll = () => {
        const node = containerRef.current;
        if (!node) return;
        const rect = node.getBoundingClientRect();
        const viewport = window.innerHeight;
        if (rect.top > viewport || rect.bottom < 0) return;
        const travel = (viewport + rect.height) * 3.2;
        setSnapping(false);
        setRotation(clamp((viewport - rect.top) / travel, 0, 1) * maxRotation);
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
    }, [maxRotation]);

    // The wheel scrubs the ring while it can still move, and only then keeps the page
    // from scrolling. At either end the wheel goes back to the page. A native listener,
    // because React's onWheel is passive and cannot cancel the scroll.
    const domeRef = useRef<HTMLDivElement | null>(null);
    const rotationRef = useRef(0);
    rotationRef.current = rotation;
    useEffect(() => {
      const dome = domeRef.current;
      if (!dome) return;
      const onWheel = (event: WheelEvent) => {
        if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
        const next = clamp(
          rotationRef.current + (event.deltaY / 120) * (STEP_ANGLE * 0.12),
          0,
          maxRotation,
        );
        if (next === rotationRef.current) return;
        event.preventDefault();
        setSnapping(false);
        setRotation(next);
      };
      dome.addEventListener("wheel", onWheel, { passive: false });
      return () => dome.removeEventListener("wheel", onWheel);
    }, [maxRotation]);

    const onPointerDown = (event: React.PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      setDragging(true);
      setSnapping(false);
      moved.current = false;
      dragStartX.current = event.clientX;
      dragStartRotation.current = rotation;
    };

    const onPointerMove = (event: React.PointerEvent) => {
      if (!dragging) return;
      const dx = event.clientX - dragStartX.current;
      if (Math.abs(dx) > 4) moved.current = true;
      // Roughly one pixel of drag per pixel of ring, so the ring follows the finger.
      const delta = -(dx / ringRadius) * (180 / Math.PI) * 0.75;
      setRotation(clamp(dragStartRotation.current + delta, 0, maxRotation));
    };

    const endDrag = () => {
      if (!dragging) return;
      setDragging(false);
      if (moved.current) goToStep(Math.round(rotation / STEP_ANGLE));
    };

    const onKeyDown = (event: React.KeyboardEvent) => {
      const keys: Record<string, number> = {
        ArrowRight: activeIndex + 1,
        ArrowDown: activeIndex + 1,
        ArrowLeft: activeIndex - 1,
        ArrowUp: activeIndex - 1,
        Home: 0,
        End: stepCount - 1,
      };
      if (!(event.key in keys)) return;
      event.preventDefault();
      goToStep(keys[event.key]);
    };

    const polar = (deg: number) => {
      const rad = (deg * Math.PI) / 180;
      return {
        x: ringRadius + ringRadius * Math.cos(rad),
        y: ringRadius + ringRadius * Math.sin(rad),
      };
    };

    const stepAngles = useMemo(
      () => steps.map((_, i) => APEX_ANGLE - i * STEP_ANGLE),
      [steps],
    );
    const segmentLength = (STEP_ANGLE / 360) * (2 * Math.PI * ringRadius);

    const ringTransition =
      reducedMotion || dragging
        ? "none"
        : snapping
          ? `transform ${EASE_TO_STEP}`
          : `transform ${EASE_SETTLE}`;
    const dashTransition =
      reducedMotion || dragging
        ? "none"
        : snapping
          ? `stroke-dashoffset ${EASE_TO_STEP}`
          : `stroke-dashoffset ${EASE_SETTLE}`;

    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref)
            (ref as React.MutableRefObject<HTMLDivElement | null>).current =
              node;
        }}
        role="group"
        aria-roledescription="process"
        aria-label={title}
        onPointerEnter={() => (paused.current = true)}
        onPointerLeave={() => (paused.current = false)}
        onFocusCapture={() => (paused.current = true)}
        onBlurCapture={() => (paused.current = false)}
        style={{ ...processAccentVars(themeColor), ...style }}
        className={cn(
          "relative m-0 flex w-full select-none flex-col items-center overflow-hidden p-0 pt-8 sm:pt-12",
          className,
        )}
        {...props}
      >
        {/* Soft accent wash behind the apex. On the root, so nothing crops it, and it fades to nothing well inside the edges. */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(48% 42% at 50% 36%, color-mix(in oklab, var(--process-accent) 9%, transparent), transparent 100%)",
          }}
        />
        <p className="sr-only" aria-live="polite">
          {active
            ? `Step ${activeIndex + 1} of ${stepCount}: ${active.title}`
            : ""}
        </p>

        <ProcessHeading
          badgeText={badgeText}
          title={title}
          highlightWord={highlightWord}
          highlightShape={highlightShape}
          subtitle={subtitle}
        />

        {/* The dome: only the upper half of the ring is visible. */}
        <div
          ref={domeRef}
          tabIndex={0}
          aria-label="Process steps. Use the arrow keys to move between steps."
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={endDrag}
          style={{
            height: `${domeHeight}px`,
            maskImage: "linear-gradient(to bottom, #000 82%, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, #000 82%, transparent)",
          }}
          className="relative mt-4 w-full shrink-0 cursor-grab touch-pan-y overflow-hidden outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring/60 active:cursor-grabbing"
        >
          <div
            style={{
              width: ringDiameter,
              height: ringDiameter,
              top: RING_TOP,
              left: "50%",
              transform: `translate(-50%, 0) rotate(${rotation}deg)`,
              transformOrigin: `${ringRadius}px ${ringRadius}px`,
              transition: ringTransition,
            }}
            className="absolute will-change-transform"
          >
            <svg
              viewBox={`0 0 ${ringDiameter} ${ringDiameter}`}
              className="pointer-events-none h-full w-full overflow-visible"
              aria-hidden
            >
              <circle
                cx={ringRadius}
                cy={ringRadius}
                r={ringRadius}
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                className="text-foreground/10"
              />
              {steps.slice(0, stepCount - 1).map((_, segment) => {
                const done = clamp(progress - segment, 0, 1);
                if (done <= 0.001) return null;
                const from = polar(stepAngles[segment]);
                const to = polar(stepAngles[segment + 1]);
                const d = `M ${from.x} ${from.y} A ${ringRadius} ${ringRadius} 0 0 0 ${to.x} ${to.y}`;
                const dash = {
                  strokeDasharray: `${segmentLength} ${segmentLength * 2}`,
                  strokeDashoffset: (1 - done) * segmentLength,
                  transition: dashTransition,
                };
                return (
                  <g key={`segment-${segment}`}>
                    <path
                      d={d}
                      fill="none"
                      stroke={accent}
                      strokeWidth="9"
                      strokeLinecap="round"
                      opacity="0.12"
                      style={dash}
                    />
                    <path
                      d={d}
                      fill="none"
                      stroke={accent}
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      style={dash}
                    />
                  </g>
                );
              })}
            </svg>

            {steps.map((step, index) => {
              const point = polar(stepAngles[index] ?? APEX_ANGLE);
              const Icon = step.icon;
              const reached = index <= activeIndex;
              const distance = Math.abs(progress - index);
              const isCurrent = distance < 0.25;
              // The card and its line emerge as the milestone nears the apex.
              const reveal = clamp((0.45 - distance) / 0.22, 0, 1);
              const lineHeight = reveal * lineMax;
              const easing = reducedMotion || dragging ? "none" : undefined;
              const select = () => {
                if (!moved.current) goToStep(index);
              };

              return (
                <div
                  key={step.id}
                  style={{
                    left: point.x,
                    top: point.y,
                    transform: `translate(-50%, -50%) rotate(${(stepAngles[index] ?? APEX_ANGLE) + 90}deg)`,
                  }}
                  className="group absolute z-20 h-0 w-0"
                >
                  <div
                    aria-hidden
                    onClick={select}
                    style={reached ? { backgroundColor: accent } : undefined}
                    className={cn(
                      "absolute left-0 top-0 z-20 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full ring-4 ring-card transition-[width,height,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                      isCurrent
                        ? "size-3.5 shadow-[0_0_0_6px_color-mix(in_oklab,var(--process-accent)_18%,transparent)]"
                        : "size-2.5",
                      !reached &&
                        "bg-foreground/20 group-hover:bg-foreground/40",
                    )}
                  />

                  <div className="pointer-events-auto absolute left-0 top-[-14px] z-20 -translate-x-1/2 -translate-y-full">
                    <button
                      type="button"
                      onClick={select}
                      aria-label={`${step.stepNumber} ${step.title}`}
                      aria-current={index === activeIndex ? "step" : undefined}
                      style={reached ? { backgroundColor: accent } : undefined}
                      className={cn(
                        "flex size-10 items-center justify-center rounded-2xl outline-none transition-[transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none sm:size-12",
                        reached
                          ? "text-[var(--process-accent-fg)] shadow-[0_10px_24px_-10px_var(--process-accent)]"
                          : cn(
                              PROCESS_SURFACE,
                              "text-muted-foreground hover:scale-105 hover:text-foreground",
                            ),
                        isCurrent && "scale-110",
                      )}
                    >
                      <Icon className="size-4 shrink-0 sm:size-5" />
                    </button>
                  </div>

                  {reveal > 0.01 && (
                    <>
                      <div
                        aria-hidden
                        style={{
                          height: lineHeight,
                          opacity: reveal,
                          backgroundColor: accent,
                          transition:
                            easing ??
                            (snapping
                              ? "height 350ms cubic-bezier(0.2,0.8,0.2,1)"
                              : "height 250ms ease-out"),
                        }}
                        className="pointer-events-none absolute left-0 top-0 z-10 w-0.5 -translate-x-1/2 rounded-full"
                      />
                      <div
                        style={{
                          top: lineHeight + 8,
                          opacity: reveal,
                          filter:
                            reveal < 0.99
                              ? `blur(${(1 - reveal) * 8}px)`
                              : undefined,
                        }}
                        className={cn(
                          "pointer-events-none absolute left-0 z-30 flex w-[min(264px,calc(100vw-2rem))] -translate-x-1/2 flex-col items-center rounded-[1.25rem] px-4 py-3 text-center sm:w-[340px] sm:px-5 sm:py-4 md:w-[380px]",
                          PROCESS_SURFACE,
                        )}
                      >
                        <div className="mb-1.5 flex items-center gap-2">
                          <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--process-accent)] sm:text-xs">
                            {step.stepNumber}
                          </span>
                          {step.meta && (
                            <span
                              className={cn(
                                "rounded-full px-2 py-0.5 text-[10px] text-muted-foreground sm:text-[11px]",
                                PROCESS_WELL,
                              )}
                            >
                              {step.meta}
                            </span>
                          )}
                        </div>
                        <h3 className="text-balance text-sm font-semibold leading-snug tracking-tight text-foreground sm:text-base md:text-lg">
                          {step.title}
                        </h3>
                        <p className="mt-1 line-clamp-3 text-[11px] leading-relaxed text-muted-foreground sm:line-clamp-none sm:text-xs">
                          {step.description}
                        </p>
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>

        </div>

        {/* Step controls: previous, progress dots, next. Hidden with showControls={false}. */}
        {showControls ? (
          <div className="relative z-30 flex items-center gap-3 pb-6 pt-1 sm:pb-8">
            <button
              type="button"
              onClick={() => goToStep(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous step"
              className={cn(
                "flex size-9 items-center justify-center rounded-full text-foreground outline-none transition-[background-color,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-55",
                WELL_BUTTON,
              )}
            >
              <ArrowLeftIcon className="size-4" />
            </button>
            <div className="flex items-center">
              {steps.map((step, index) => (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => goToStep(index)}
                  aria-label={`Go to step ${index + 1}: ${step.title}`}
                  aria-current={index === activeIndex ? "step" : undefined}
                  className="group/dot flex h-6 items-center px-1 outline-none"
                >
                  <span
                    style={
                      index <= activeIndex
                        ? { backgroundColor: accent }
                        : undefined
                    }
                    className={cn(
                      "h-1.5 rounded-full transition-[width,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-focus-visible/dot:ring-2 group-focus-visible/dot:ring-ring/40 motion-reduce:transition-none",
                      index === activeIndex ? "w-6" : "w-1.5",
                      index > activeIndex &&
                        "bg-foreground/15 group-hover/dot:bg-foreground/30",
                    )}
                  />
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => goToStep(activeIndex + 1)}
              disabled={activeIndex === stepCount - 1}
              aria-label="Next step"
              className={cn(
                "flex size-9 items-center justify-center rounded-full text-foreground outline-none transition-[background-color,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:opacity-55",
                WELL_BUTTON,
              )}
            >
              <ArrowRightIcon className="size-4" />
            </button>
          </div>
        ) : (
          <div className="pb-6 sm:pb-8" />
        )}
      </div>
    );
  },
);

ArcProcess.displayName = "ArcProcess";

export default ArcProcess;
