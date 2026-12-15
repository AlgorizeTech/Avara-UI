"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { accentForeground, isDefaultAccent, resolveAccent } from "@/lib/accent";
import { prefersReducedMotion } from "@/lib/animate";
import {
  LockIcon,
  RotateCwIcon,
} from "@/components/custom/ui/animated-icons";

export type EnvelopeInteractionMode = "auto-flip" | "step-flip";
export type SecureEnvelopeInteractionMode = EnvelopeInteractionMode;

export interface EnvelopeMetric {
  label: string;
  value: string;
}
export type CouponMetric = EnvelopeMetric;

export interface EnvelopeSleeveTint {
  flap: number;
  plate: number;
}

export interface EnvelopeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "color" | "children"> {
  /** `EnvelopeSleeve` and `EnvelopeCard`, in any order. */
  children: React.ReactNode;
  /** Accent: a preset name (`emerald`, `indigo`, `rose`, `lavender`, `zinc`) or any CSS colour. Defaults to the theme primary. */
  color?: string;
  /** Colour of filled card faces (`tone="fill"`). Defaults to `color`. */
  fill?: string;
  /** How strongly the accent tints the sleeve. Defaults to `{ flap: 8, plate: 16 }`. */
  sleeveTint?: EnvelopeSleeveTint;
  /** `step-flip`: open, flip and close take one click each. `auto-flip`: open and flip on the first click. */
  interactionMode?: EnvelopeInteractionMode;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Pixels the card shows past the sleeve edge at rest. Capped at 14% of the sleeve width. */
  initialPeek?: number;
  /** Pixels it slides out on hover. Capped at 30% of the sleeve width. */
  hoverPeek?: number;
  /** `adaptive` follows the theme; `ivory` is warm cardstock in both modes. */
  cardVariant?: "adaptive" | "ivory";
  /** Accessible name; the caption ("Tap to open") is appended. */
  label?: string;
  sleeveClassName?: string;
}

// ============================================================================
// LOOKUP TABLES: motion, colour, sample copy
// ============================================================================
const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";

const SHADOW = {
  surface: "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
  tray: "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
  raised: "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]",
};

export const WELL = "bg-[#F7F7F6] dark:bg-background/50";

/** Warm cardstock in both modes: the faces read these tokens. */
const IVORY =
  "[--card:#FBF8F1] [--foreground:#1c1917] [--muted-foreground:#78716c] [--background:#EFE9DA] [--border:#E4DCCB]";

const FILL: React.CSSProperties = {
  background:
    "linear-gradient(155deg, var(--se-fill), color-mix(in oklab, var(--se-fill) 74%, black))",
};

const DARK_FILL: React.CSSProperties = {
  background:
    "linear-gradient(160deg, color-mix(in oklab, var(--se-accent) 26%, oklch(0.24 0 0)), oklch(0.15 0 0))",
};

/** Face surfaces: paper follows the theme, fill takes the accent, dark is the smart-card black. */
const FACE_TONES = {
  paper: { className: "bg-card text-foreground", style: undefined },
  fill: { className: "text-white", style: FILL },
  dark: { className: "text-white", style: DARK_FILL },
} satisfies Record<string, { className: string; style?: React.CSSProperties }>;

export type EnvelopeTone = keyof typeof FACE_TONES;

/** The emblem on every sleeve: a seal in the sleeve ink. */
export const SEAL = "size-[11em] text-[var(--se-ink)] opacity-50";

// ============================================================================
// MOTION: one stage per resting or moving position of the card
// ============================================================================
export type EnvelopeStage = "inside" | "out-under" | "front" | "back" | "out-top" | "in-under";
type Stage = EnvelopeStage;

/** x is a share of the card's own width; the card is centred on the sleeve at 0. */
const CARD_REST = "9.5%";
const STAGES: Record<
  Stage,
  { out?: boolean; top?: boolean; flip?: boolean; ms: number; ease: string }
> = {
  inside: { ms: 600, ease: SOFT },
  "out-under": { out: true, ms: 380, ease: "cubic-bezier(0.25, 1, 0.5, 1)" },
  front: { top: true, ms: 520, ease: SOFT },
  back: { top: true, flip: true, ms: 580, ease: "cubic-bezier(0.4, 0, 0.2, 1)" },
  "out-top": { out: true, ms: 380, ease: "cubic-bezier(0.25, 1, 0.5, 1)" },
  "in-under": { ms: 450, ease: SOFT },
};

type Step = [stage: Stage, wait: number];

const OPEN_STEPS: Step[] = [
  ["out-under", 380],
  ["front", 520],
];
const FLIP_STEPS: Step[] = [["back", 580]];
const CLOSE_FROM_BACK: Step[] = [
  ["front", 540],
  ["out-top", 380],
  ["in-under", 450],
  ["inside", 0],
];
const CLOSE_FROM_FRONT: Step[] = [
  ["out-top", 380],
  ["in-under", 450],
  ["inside", 0],
];

const CAPTIONS = {
  closed: "Tap to open",
  opening: "Opening…",
  flip: "Tap to flip",
  close: "Tap to close",
  closing: "Closing…",
};

// ============================================================================
// ENVELOPE: state machine, keyboard, caption, accent variables, context
// ============================================================================
export interface EnvelopeState {
  stage: Stage;
  /** True while the card is out of the sleeve (including while it slides). */
  open: boolean;
  /** True while the pointer rests on the envelope (never for touch). */
  hovered: boolean;
  interactionMode: EnvelopeInteractionMode;
  cardVariant: "adaptive" | "ivory";
  /** Skips the movement when the visitor asked for reduced motion. */
  reduceMotion: boolean;
  /** One click: open, flip or close, depending on the stage and mode. */
  toggle: () => void;
}

const EnvelopeContext = React.createContext<EnvelopeState | null>(null);

/** The envelope's state, for parts you write yourself. Only works inside `<Envelope>`. */
export function useEnvelope(): EnvelopeState {
  const ctx = React.useContext(EnvelopeContext);
  if (!ctx) throw new Error("Envelope parts must be rendered inside <Envelope>.");
  return ctx;
}

const DEFAULT_TINT: EnvelopeSleeveTint = { flap: 8, plate: 16 };

export function Envelope({
  children,
  color,
  fill,
  sleeveTint = DEFAULT_TINT,
  interactionMode = "step-flip",
  defaultOpen = false,
  onOpenChange,
  initialPeek = 38,
  hoverPeek = 88,
  cardVariant = "adaptive",
  label = "Envelope",
  className,
  sleeveClassName,
  style,
  ...rest
}: EnvelopeProps) {
  const custom = isDefaultAccent(color) ? null : (resolveAccent(color) ?? color ?? null);
  const accent = custom ?? "var(--primary)";
  const accentFg = custom ? accentForeground(custom) : "var(--primary-foreground)";
  const fillColor = fill ? (resolveAccent(fill) ?? fill) : (custom ?? "var(--primary)");

  // ---- state machine -------------------------------------------------------
  const [stage, setStage] = useState<Stage>(
    defaultOpen ? (interactionMode === "step-flip" ? "front" : "back") : "inside",
  );
  const [hovered, setHovered] = useState(false);
  const busy = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const open = stage !== "inside" && stage !== "in-under";
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => setReduceMotion(prefersReducedMotion()), []);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const play = (steps: Step[], index = 0) => {
    const step = steps[index];
    if (!step) {
      busy.current = false;
      return;
    }
    busy.current = true;
    setStage(step[0]);
    const wait = reduceMotion ? 0 : step[1];
    timer.current = setTimeout(() => play(steps, index + 1), wait);
  };

  const toggle = () => {
    if (busy.current) return;
    if (stage === "inside") {
      onOpenChange?.(true);
      play(interactionMode === "auto-flip" ? [...OPEN_STEPS, ...FLIP_STEPS] : OPEN_STEPS);
    } else if (stage === "front" && interactionMode === "step-flip") {
      play(FLIP_STEPS);
    } else if (stage === "front" || stage === "back") {
      onOpenChange?.(false);
      play(stage === "back" ? CLOSE_FROM_BACK : CLOSE_FROM_FRONT);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    } else if (e.key === "Escape" && (stage === "front" || stage === "back") && !busy.current) {
      e.preventDefault();
      onOpenChange?.(false);
      play(stage === "back" ? CLOSE_FROM_BACK : CLOSE_FROM_FRONT);
    }
  };

  // ---- first load: the sleeve and its caption blur in once -----------------
  const stageRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    [stageRef.current, captionRef.current].forEach((el, i) => {
      el?.animate(
        [
          { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
          { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
        ],
        { duration: 520, delay: i * 140, easing: SOFT, fill: "backwards" },
      );
    });
  }, []);

  // ---- caption --------------------------------------------------------------
  const caption =
    stage === "inside"
      ? CAPTIONS.closed
      : stage === "front"
        ? interactionMode === "step-flip"
          ? CAPTIONS.flip
          : CAPTIONS.opening
        : stage === "back"
          ? CAPTIONS.close
          : stage === "out-under"
            ? CAPTIONS.opening
            : CAPTIONS.closing;
  const captionIcon =
    stage === "front" && interactionMode === "step-flip" ? (
      <RotateCwIcon className="size-4" />
    ) : (
      <LockIcon className="size-4" />
    );
  const captionTextRef = useRef<HTMLSpanElement>(null);
  const firstCaption = useRef(true);
  useEffect(() => {
    if (firstCaption.current) {
      firstCaption.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    captionTextRef.current?.animate(
      [
        { opacity: 0, transform: "translateY(6px)", filter: "blur(4px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
      ],
      { duration: 360, easing: SOFT },
    );
  }, [caption]);

  const sleeveShifted = stage === "out-under" || stage === "out-top";

  return (
    <EnvelopeContext.Provider
      value={{ stage, open, hovered, interactionMode, cardVariant, reduceMotion, toggle }}
    >
      <div
        {...rest}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-label={`${label}. ${caption}`}
        onKeyDown={onKeyDown}
        onClick={toggle}
        onPointerEnter={(e) => e.pointerType !== "touch" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        className={cn(
          "group relative mx-auto w-full max-w-[44rem] cursor-pointer select-none rounded-[1.75rem] py-3 outline-none [container-type:inline-size] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ring",
          "[--se-well:#F7F7F6] dark:[--se-well:color-mix(in_oklab,var(--background)_60%,var(--card))]",
          className,
        )}
        style={
          {
            "--se-accent": accent,
            "--se-accent-fg": accentFg,
            "--se-fill": fillColor,
            "--se-plate": `color-mix(in oklab, var(--se-accent) ${sleeveTint.plate}%, var(--se-well))`,
            "--se-flap": `color-mix(in oklab, var(--se-accent) ${sleeveTint.flap}%, var(--card))`,
            "--se-ink": "color-mix(in oklab, var(--se-accent) 55%, var(--foreground))",
            "--se-ink-muted":
              "color-mix(in oklab, var(--se-ink) 82%, color-mix(in oklab, var(--se-accent) 8%, var(--card)))",
            ...style,
          } as React.CSSProperties
        }
      >
        {/* Narrow screens: the sleeve fills the width and the card's slide-out is clipped at the edge. */}
        <div className="overflow-x-clip">
        {/* STAGE: sleeve and card */}
        <div
          ref={stageRef}
          className={cn(
            "relative mx-auto [--se-w:min(23rem,calc((100cqw-1.5rem)/1.84))] @max-[30rem]:[--se-w:min(23rem,calc(100cqw-5rem))]",
            sleeveClassName,
          )}
          style={
            {
              "--se-peek": `min(${initialPeek}px, calc(var(--se-w) * 0.14))`,
              "--se-hover": `min(${hoverPeek}px, calc(var(--se-w) * 0.3))`,
              width: "var(--se-w)",
              aspectRatio: "4 / 5",
              fontSize: "max(8px, calc(var(--se-w) / 24))",
              perspective: 1400,
              transform: sleeveShifted ? "translateX(calc(-42% - 6px))" : "translateX(0)",
              transition: `transform 400ms ${SOFT}`,
            } as React.CSSProperties
          }
        >
          {children}
        </div>
        </div>

        {/* caption */}
        <div ref={captionRef} className="mt-6 flex justify-center">
          <span
            aria-live="polite"
            className={cn(
              WELL,
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-muted-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-foreground",
            )}
          >
            {captionIcon}
            <span ref={captionTextRef}>{caption}</span>
          </span>
        </div>
      </div>
    </EnvelopeContext.Provider>
  );
}

// ============================================================================
// SLEEVE: plate, flap with the thumb scoop, and the text and emblem on it
// ============================================================================
export interface EnvelopeSleeveProps {
  /** A label on a tab above the sleeve, like a folder's. */
  tab?: React.ReactNode;
  /** `EnvelopeBadge`, `EnvelopeEmblem` and `EnvelopeTitle`, in any order. */
  children?: React.ReactNode;
}

export function EnvelopeSleeve({ tab, children }: EnvelopeSleeveProps) {
  return (
    <>
      {/* back plate */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[1.75rem] bg-[var(--se-plate)] ring-1 ring-[#F7F7F6] dark:ring-border/60",
          SHADOW.tray,
        )}
      />
      {tab ? (
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[1.5em] left-[1.8em] flex h-[2em] w-[6.5em] items-center justify-center rounded-t-[0.8em] bg-[var(--se-plate)] text-[0.68em] font-semibold uppercase tracking-[0.18em] text-[var(--se-ink)]"
        >
          {tab}
        </div>
      ) : null}

      {/* front flap, with the thumb scoop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 rounded-[1.75rem] bg-[var(--se-flap)] shadow-[inset_0_1px_0_rgb(255_255_255/0.45)]"
        style={{
          maskImage: "radial-gradient(circle 1.9em at 100% 50%, #0000 97%, #000)",
          WebkitMaskImage: "radial-gradient(circle 1.9em at 100% 50%, #0000 97%, #000)",
        }}
      />
      {/* Three fixed rows (badge, emblem, title): each part names its own row, so child order does not matter. */}
      <div className="pointer-events-none absolute inset-0 z-[22] grid grid-cols-1 grid-rows-[2em_1fr_auto] p-[1.6em]">
        {children}
      </div>
    </>
  );
}

/** A pill at the top left of the sleeve. Renders nothing without children. */
export function EnvelopeBadge({ children }: { children?: React.ReactNode }) {
  if (!children) return null;
  return (
    <div className="h-[2em] [grid-row:1]">
      <span className="inline-flex max-w-full items-center gap-[0.6em] rounded-full bg-card/80 px-[0.95em] py-[0.5em] text-[0.7em] font-semibold uppercase tracking-[0.12em] text-[var(--se-ink)]">
        <span className="size-[0.6em] shrink-0 rounded-full bg-[var(--se-accent)]" />
        <span className="truncate">{children}</span>
      </span>
    </div>
  );
}

/** Centred on the sleeve: a seal, a stamp or any icon. */
export function EnvelopeEmblem({ children }: { children?: React.ReactNode }) {
  return <div className="flex min-w-0 items-center justify-center [grid-row:2]">{children}</div>;
}

/** The sleeve's title and subtitle, bottom left (clear of the thumb scoop). */
export function EnvelopeTitle({
  children,
  subtitle,
}: {
  children: React.ReactNode;
  subtitle?: React.ReactNode;
}) {
  return (
    <div className="min-w-0 pr-[2em] [grid-row:3]">
      <h2 className="truncate text-[1.5em] font-semibold leading-tight tracking-tight text-[var(--se-ink)]">
        {children}
      </h2>
      {subtitle ? (
        <p className="mt-[0.3em] line-clamp-2 text-[0.84em] leading-snug text-[var(--se-ink-muted)]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

// ============================================================================
// CARD: the moving container and its two faces
// ============================================================================
export function EnvelopeCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const { stage, hovered, reduceMotion, cardVariant } = useEnvelope();
  const spec = STAGES[stage];
  const restX =
    stage === "inside"
      ? `calc(${CARD_REST} + ${hovered ? "var(--se-hover)" : "var(--se-peek)"})`
      : stage === "in-under"
        ? `calc(${CARD_REST} + var(--se-peek))`
        : null;
  const x = spec.out ? "calc(109.5% + 12px)" : (restX ?? "0px");
  const tilt = spec.top ? "-2deg" : "0deg";
  const zIndex = stage === "inside" || stage === "out-under" || stage === "in-under" ? 10 : 30;

  return (
    <div
      className={cn("absolute", className, cardVariant === "ivory" && IVORY)}
      style={{
        left: "8%",
        top: "4%",
        width: "84%",
        height: "92%",
        zIndex,
        transform: `translate3d(${x}, 0, 0) rotate(${tilt}) rotateY(${spec.flip ? 180 : 0}deg)`,
        transition: `transform ${reduceMotion ? 0 : spec.ms}ms ${spec.ease}`,
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </div>
  );
}

function Face({
  back,
  tone = "paper",
  className,
  children,
}: {
  back?: boolean;
  tone?: EnvelopeTone;
  className?: string;
  children: React.ReactNode;
}) {
  const { open } = useEnvelope();
  const t = FACE_TONES[tone];
  return (
    <div
      className={cn(
        "absolute inset-0 flex flex-col overflow-hidden rounded-[1.25rem] p-[1.4em] dark:ring-1 dark:ring-white/[0.07] [backface-visibility:hidden] transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        open ? SHADOW.raised : SHADOW.surface,
        back && "[transform:rotateY(180deg)]",
        t.className,
        className,
      )}
      style={{ WebkitBackfaceVisibility: "hidden", ...t.style }}
    >
      {children}
    </div>
  );
}

export interface EnvelopeFaceProps {
  /** `paper` follows the theme, `fill` takes the envelope's fill colour, `dark` is the smart-card black. */
  tone?: EnvelopeTone;
  className?: string;
  children: React.ReactNode;
}

export function EnvelopeFront(props: EnvelopeFaceProps) {
  return <Face {...props} />;
}

export function EnvelopeBack(props: EnvelopeFaceProps) {
  return <Face back {...props} />;
}

// ============================================================================
// CONTENT PARTS: use inside EnvelopeFront / EnvelopeBack
// ============================================================================
const BAR_WIDTHS = [2, 1, 3, 1, 2, 4, 1, 2, 3, 1, 4, 2, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 3, 2, 1, 2, 3];

/** Bars in the current text colour, with an optional code line under them. */
export function EnvelopeBarcode({ code, className }: { code?: string; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-[0.5em]", className)}>
      <div aria-hidden className="flex h-[1.6em] w-full items-stretch">
        {BAR_WIDTHS.map((w, i) => (
          <span key={i} className={i % 2 === 0 ? "bg-current" : ""} style={{ flex: w }} />
        ))}
      </div>
      {code ? (
        <span className="font-mono text-[0.7em] tracking-[0.2em] opacity-70">{code}</span>
      ) : null}
    </div>
  );
}

/** A small uppercase caption. */
export function EnvelopeLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "block whitespace-nowrap text-[0.7em] font-medium uppercase tracking-[0.14em] opacity-60",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** One label over one value. Give it a background through `className`. */
export function EnvelopeStat({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={cn("rounded-[0.9em] px-[0.8em] py-[0.6em]", className)}>
      <EnvelopeLabel>{label}</EnvelopeLabel>
      <span className="mt-[0.15em] block truncate text-[0.88em] font-semibold">{value}</span>
    </div>
  );
}

/** Label and value rows in one well. Reads better than three cramped tiles. */
export function EnvelopeStatList({
  items,
  className,
}: {
  items: EnvelopeMetric[];
  className?: string;
}) {
  return (
    <dl className={cn("rounded-[1em] px-[1em] py-[0.4em]", className)}>
      {items.map((m) => (
        <div key={m.label} className="flex items-center justify-between gap-[1em] py-[0.3em]">
          <dt className="text-[0.7em] font-medium uppercase tracking-[0.12em] opacity-60">{m.label}</dt>
          <dd className="truncate text-[0.88em] font-semibold">{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A rubber stamp, tilted. Meant for the sleeve emblem. */
export function EnvelopeStamp({
  children,
  note,
}: {
  children: React.ReactNode;
  note?: React.ReactNode;
}) {
  return (
    <div className="-rotate-6 rounded-[0.5em] bg-rose-500/10 px-[1.2em] py-[0.7em] text-center text-rose-600 ring-2 ring-inset ring-rose-600/70 dark:text-rose-400 dark:ring-rose-400/70">
      <span className="block text-[1.7em] font-black uppercase leading-none tracking-[0.2em]">
        {children}
      </span>
      {note ? (
        <span className="mt-[0.5em] block text-[0.68em] font-bold uppercase tracking-[0.3em] opacity-80">
          {note}
        </span>
      ) : null}
    </div>
  );
}

/** The accent header across the top of a ticket face. Bleeds over the face padding, so put it first. */
export function EnvelopeBand({
  icon,
  children,
  aside,
}: {
  icon?: React.ReactNode;
  children: React.ReactNode;
  aside?: string;
}) {
  return (
    <div className="-mx-[1.4em] -mt-[1.4em] mb-[0.9em] flex items-center justify-between gap-[0.8em] bg-[var(--se-accent)] px-[1.4em] py-[0.95em] text-[var(--se-accent-fg)]">
      <span className="flex min-w-0 items-center gap-[0.7em] text-[0.74em] font-semibold uppercase tracking-[0.14em]">
        {icon}
        <span className="truncate">{children}</span>
      </span>
      {aside ? (
        <span className="shrink-0 rounded-full bg-white/20 px-[0.8em] py-[0.3em] text-[0.66em] font-semibold uppercase tracking-[0.1em]">
          {aside}
        </span>
      ) : null}
    </div>
  );
}

const PERFORATION =
  "h-px bg-[repeating-linear-gradient(90deg,currentColor_0_0.45em,transparent_0.45em_0.9em)] opacity-25";

/** A tear line with a notch cut out of each edge. */
export function EnvelopePerforation() {
  return (
    <div className="relative -mx-[1.4em] my-[0.7em]">
      <div className={PERFORATION} />
      <span className="absolute left-0 top-1/2 size-[1.2em] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--se-flap)]" />
      <span className="absolute right-0 top-1/2 size-[1.2em] translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--se-flap)]" />
    </div>
  );
}

export function EnvelopeLiveDot({ className }: { className?: string }) {
  return (
    <span className={cn("relative flex size-[0.7em] shrink-0", className)}>
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/30 motion-reduce:animate-none" />
      <span className="relative size-full rounded-full bg-emerald-500" />
    </span>
  );
}

export function splitRoute(text: string): [string, string] {
  const [from, ...rest] = text.split(/\s*(?:➔|→|->)\s*|\s+[-–—>]\s+/);
  return [from ?? text, rest.join(" ") || ""];
}

// ============================================================================
// READY-MADE DESIGNS: built only from the parts above
// ============================================================================
export type Fields<D> = { [K in keyof D]?: string };

export type PresetProps<D> = Fields<D> &
  Omit<EnvelopeProps, "children"> & {
    /** Rows of label and value on the card back. */
    metrics?: EnvelopeMetric[];
    /** Replaces the emblem on the sleeve. */
    centerIcon?: React.ReactNode;
    cardClassName?: string;
  };

/** Fills every field of a design from its props or its sample copy; the rest goes on to <Envelope>. */
export function splitFields<D extends Record<string, string>, P extends object>(
  defaults: D,
  props: P,
): [{ [K in keyof D]: string }, Omit<P, keyof D>] {
  const fields: Record<string, string> = {};
  const rest: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(props)) if (!(k in defaults)) rest[k] = v;
  for (const key of Object.keys(defaults)) {
    const v = (props as Record<string, unknown>)[key];
    fields[key] = typeof v === "string" && v !== "" ? v : defaults[key];
  }
  return [fields as { [K in keyof D]: string }, rest as Omit<P, keyof D>];
}

export default Envelope;
