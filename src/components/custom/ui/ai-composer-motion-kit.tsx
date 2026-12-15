"use client";

import { cn } from "@/lib/utils";
import { AnimatePresence, motion, useReducedMotion, type TargetAndTransition, type Transition } from "motion/react";
import {
  CheckIcon as Check,
  CrownIcon as Crown,
  FileTextIcon as FileText,
  ImageIcon,
  RocketIcon as Rocket,
  XIcon as X,
  ZapIcon as Zap,
} from "@/components/custom/ui/animated-icons";
import {
} from "react";
import { useSurface } from "@/components/custom/blocks/glass-panel-context";
import {
  ComposerEffort,
  ModelTier,
  PendingAttachment,
  SURFACE_SHADOW,
  Theme,
  UploadStatus,
  WELL,
  formatBytes,
} from "@/components/custom/ui/ai-composer-base";


/**
 * The upload indicator: a rocket that launches from the left, rides the
 * progress along the track with a flickering exhaust, then blasts off the end
 * and hands over to a check when the file has landed.
 */
export function RocketProgress({
  progress,
  status,
  theme,
}: {
  progress: number;
  status: UploadStatus;
  theme: Theme;
}) {
  const done = status === "done";
  const failed = status === "error";
  // Position and fill are CSS transitions: they keep gliding between progress
  // events even when the page's JS frame budget is tight.
  const glide = "left 450ms cubic-bezier(0.22, 1, 0.36, 1)";

  return (
    <div className="relative h-5 w-full">
      {/* Track */}
      <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-[3px] rounded-full bg-foreground/10 overflow-hidden">
        <div
          style={{
            width: `${done ? 100 : progress}%`,
            transition: "width 450ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
          className={cn(
            "h-full rounded-full",
            failed
              ? "bg-rose-500"
              : done
                ? "bg-emerald-500"
                : cn("bg-current opacity-70", theme.primaryText),
          )}
        />
      </div>

      {/* Rocket */}
      <AnimatePresence>
        {!done && !failed && (
          <motion.div
            key="rocket"
            className={cn("absolute top-1/2 z-10", theme.primaryText)}
            style={{ left: `${progress}%`, transition: glide }}
            exit={{ left: "100%", transition: { duration: 0.2 } }}
          >
            <motion.div
              className="relative -translate-x-1/2 -translate-y-1/2"
              initial={{ scale: 0, y: 8, opacity: 0, rotate: 60 }}
              animate={{ scale: 1, y: 0, opacity: 1, rotate: 45 }}
              exit={{
                x: 14,
                y: -18,
                scale: 0.4,
                opacity: 0,
                rotate: 20,
                transition: { duration: 0.35, ease: "easeIn" },
              }}
              transition={{ type: "spring", stiffness: 260, damping: 16 }}
            >
              {/* Bob while in flight */}
              <motion.div
                animate={{ y: [0, -1.5, 0, 1.5, 0] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative"
              >
                {/* Exhaust: sits behind the tail (bottom-left of the rotated icon) */}
                <motion.span
                  className="absolute left-[-9px] top-[9px] h-[3px] w-3 rounded-full bg-gradient-to-l from-orange-400 via-amber-300 to-transparent origin-right"
                  style={{ rotate: -45 }}
                  animate={{
                    scaleX: [0.6, 1.3, 0.8, 1.1, 0.6],
                    opacity: [0.7, 1, 0.8, 1, 0.7],
                  }}
                  transition={{
                    duration: 0.35,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <Rocket className="w-3.5 h-3.5 drop-shadow-sm" />
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Landing */}
      <AnimatePresence>
        {done && (
          <motion.span
            key="landed"
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 flex items-center justify-center"
          >
            <motion.span
              className="absolute size-4 rounded-full bg-emerald-500/40"
              initial={{ scale: 0.4, opacity: 0.9 }}
              animate={{ scale: 2.6, opacity: 0 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
            <motion.span
              className="relative size-4 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-sm"
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 380,
                damping: 14,
                delay: 0.15,
              }}
            >
              <Check className="w-2.5 h-2.5" strokeWidth={3.5} />
            </motion.span>
          </motion.span>
        )}
        {failed && (
          <motion.span
            key="failed"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 size-4 rounded-full bg-rose-500 text-white flex items-center justify-center"
          >
            <X className="w-2.5 h-2.5" strokeWidth={3.5} />
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}

export function AttachmentChip({
  attachment,
  theme,
  onRemove,
}: {
  attachment: PendingAttachment;
  theme: Theme;
  onRemove: () => void;
}) {
  const isImage = attachment.type.startsWith("image/");
  const statusText =
    attachment.status === "done"
      ? "Uploaded"
      : attachment.status === "error"
        ? "Failed"
        : `${attachment.progress}%`;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.85, y: 6 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.85, y: 6 }}
      transition={{ type: "spring", stiffness: 320, damping: 24 }}
      className={cn(
        "group relative flex items-center gap-2.5 rounded-[1.25rem] bg-card pl-2 pr-3 py-2 w-[232px] max-w-full",
        SURFACE_SHADOW,
      )}
    >
      <div
        className={cn(
          "size-9 shrink-0 rounded-xl overflow-hidden flex items-center justify-center",
          theme.lightBg,
        )}
      >
        {isImage && attachment.previewUrl ? (
          <img
            src={attachment.previewUrl}
            alt=""
            className="size-full object-cover"
          />
        ) : isImage ? (
          <ImageIcon className="w-4 h-4" />
        ) : (
          <FileText className="w-4 h-4" />
        )}
      </div>

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2 leading-tight">
          <span className="text-xs font-semibold text-foreground truncate">
            {attachment.name}
          </span>
          <span
            className={cn(
              "text-[10px] font-semibold tabular-nums shrink-0",
              attachment.status === "done"
                ? "text-emerald-600 dark:text-emerald-400"
                : attachment.status === "error"
                  ? "text-rose-500"
                  : "text-muted-foreground",
            )}
          >
            {statusText}
          </span>
        </div>
        <RocketProgress
          progress={attachment.progress}
          status={attachment.status}
          theme={theme}
        />
        <p className="text-[10px] text-muted-foreground leading-none -mt-0.5">
          {formatBytes(attachment.size)}
        </p>
      </div>

      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${attachment.name}`}
        className="absolute -top-1.5 -right-1.5 size-5 rounded-full bg-foreground text-background flex items-center justify-center shadow opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
      >
        <X className="w-3 h-3" strokeWidth={3} />
      </button>
    </motion.div>
  );
}

export const THUMB_WIDTH = 14;
export const TRACK_INSET = 3;

/**
 * Faster ↔ Smarter slider with one stop per effort option. A transparent
 * native range input sits on top for pointer, touch and keyboard handling;
 * the visuals underneath follow its value.
 */
export function EffortSlider({
  efforts,
  value,
  onChange,
  theme,
}: {
  efforts: readonly ComposerEffort[];
  value: number;
  onChange: (index: number) => void;
  theme: Theme;
}) {
  const surface = useSurface();
  const isLiquid = surface === "liquid-glass";

  const last = Math.max(efforts.length - 1, 1);
  const index = Math.min(Math.max(0, value), last);
  // Stop centres run from half a thumb in from each end, inside the track inset.
  const stopLeft = (i: number) => {
    const p = i / last;
    const edge = TRACK_INSET + THUMB_WIDTH / 2;
    return `calc(${edge}px + ${p} * (100% - ${edge * 2}px))`;
  };
  const thumbLeft = stopLeft(index);
  const spring = { type: "spring" as const, stiffness: 400, damping: 30 };

  return (
    <div
      className={cn(
        "relative h-7 sm:h-8 w-full select-none",
        isLiquid ? "text-white" : theme.primaryText,
      )}
    >
      <div
        className={cn(
          "absolute inset-0 rounded-full",
          isLiquid ? "bg-white/15" : WELL,
        )}
      />
      {/* Fill runs from the track's start to the thumb's trailing edge */}
      <motion.div
        className={cn(
          "absolute rounded-full",
          isLiquid ? "bg-white/40" : "bg-current opacity-40",
        )}
        style={{ top: TRACK_INSET, bottom: TRACK_INSET, left: TRACK_INSET }}
        initial={false}
        animate={{
          width: `calc(${thumbLeft} + ${THUMB_WIDTH / 2 - TRACK_INSET}px)`,
        }}
        transition={spring}
      />
      {efforts.map((effort, i) => (
        <span
          key={effort.id}
          className={cn(
            "absolute top-1/2 size-[5px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-colors duration-300",
            i <= index
              ? isLiquid
                ? "bg-white"
                : "bg-background/80"
              : isLiquid
                ? "bg-white/30"
                : "bg-foreground/20",
          )}
          style={{ left: stopLeft(i) }}
        />
      ))}
      <motion.div
        className={cn(
          "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-sm",
          isLiquid ? "bg-white" : "bg-current",
        )}
        style={{
          width: THUMB_WIDTH,
          height: `calc(100% - ${TRACK_INSET * 2}px)`,
        }}
        initial={false}
        animate={{ left: thumbLeft }}
        transition={spring}
      />
      <input
        type="range"
        min={0}
        max={last}
        step={1}
        value={index}
        onChange={(e) => onChange(Number(e.target.value))}
        aria-label="Effort"
        aria-valuetext={efforts[index]?.label}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer m-0"
      />
    </div>
  );
}

export const PARTICLE_COUNT = 26;

/** Deterministic 0–1 noise so server and client render the same sky. */
export const noise = (i: number, salt: number) => {
  const x = Math.sin(i * 12.9898 + salt * 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/**
 * The "Max" sky: a soft glow rising from the bottom of the prompt bar and a
 * scatter of twinkling specks, denser near the floor. Pure decoration — it
 * never intercepts the pointer.
 */
export function MaxEffortGlow({
  active,
  className,
}: {
  active: boolean;
  className?: string;
}) {
  return (
    <AnimatePresence>
      {active && (
        <motion.div
          key="max-glow"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 overflow-hidden rounded-2xl",
            className,
          )}
        >
          <div className="absolute inset-x-0 bottom-0 h-3/4 bg-[radial-gradient(ellipse_at_bottom,currentColor,transparent_65%)] opacity-15" />
          <motion.div
            className="absolute inset-x-6 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_bottom,currentColor,transparent_60%)] opacity-20 blur-xl"
            animate={{ opacity: [0.12, 0.26, 0.12] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
          />
          {Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
            const x = noise(i, 1) * 100;
            // Square the vertical noise so most specks sit low, like the reference.
            const y = 100 - Math.pow(noise(i, 2), 2) * 95;
            const size = 1.5 + noise(i, 3) * 2;
            const duration = 1.8 + noise(i, 4) * 2.4;
            const delay = noise(i, 5) * 3;
            return (
              <motion.span
                key={i}
                className="absolute rounded-full bg-current"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: size,
                  height: size,
                  boxShadow: "0 0 6px 1px currentColor",
                }}
                animate={{
                  opacity: [0, 0.9, 0],
                  scale: [0.4, 1.3, 0.4],
                  y: [0, -6, -12],
                }}
                transition={{
                  duration,
                  delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            );
          })}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Paid tiers wear their own colour whatever the accent — gold for Premium,
 * electric blue for Pro — so choosing one reads apart from the accent-tinted
 * Max-effort glow, and the two tiers read apart from each other.
 */
export const PREMIUM = {
  badge:
    "bg-gradient-to-r from-amber-300 to-yellow-200 text-amber-900 dark:from-amber-400/25 dark:to-yellow-300/15 dark:text-amber-200",
  pill: "bg-amber-500/10 text-amber-600 dark:text-amber-300",
  /** `currentColor` for the flourishes. */
  ink: "text-amber-400",
};

export const PRO = {
  badge:
    "bg-gradient-to-r from-sky-200 to-cyan-100 text-sky-900 dark:from-sky-400/25 dark:to-cyan-300/15 dark:text-sky-200",
  pill: "bg-sky-500/10 text-sky-600 dark:text-sky-300",
  ink: "text-sky-400",
};

export const TIERS: Record<
  ModelTier,
  {
    label: string;
    Icon: typeof Crown;
    badge: string;
    pill: string;
    /** Entrance for the pill's icon when the tier is picked. */
    iconPop: {
      initial: TargetAndTransition;
      animate: TargetAndTransition;
      transition: Transition;
    };
    Sweep: (props: { onDone: () => void }) => React.ReactNode;
    PillFlash: () => React.ReactNode;
  }
> = {
  premium: {
    label: "Premium",
    Icon: Crown,
    badge: PREMIUM.badge,
    pill: PREMIUM.pill,
    iconPop: {
      initial: { scale: 0, rotate: -45 },
      animate: { scale: [0, 1.3, 1], rotate: [-45, 12, 0] },
      transition: { duration: 0.55, times: [0, 0.6, 1], ease: "easeOut" },
    },
    Sweep: PremiumSweep,
    PillFlash: PremiumPillFlash,
  },
  pro: {
    label: "Pro",
    Icon: Zap,
    badge: PRO.badge,
    pill: PRO.pill,
    // Strikes down, overshoots and flickers once before it settles.
    iconPop: {
      initial: { opacity: 0, y: -8, scale: 0.6 },
      animate: {
        opacity: [0, 1, 0.35, 1, 1],
        y: [-8, 0, 0, 0, 0],
        scale: [0.6, 1.3, 1.15, 1, 1],
      },
      transition: {
        duration: 0.5,
        times: [0, 0.35, 0.5, 0.65, 1],
        ease: "easeOut",
      },
    },
    Sweep: ProSurge,
    PillFlash: ProPillFlash,
  },
};

/** The premium flourish on the prompt bar: one lap of the edge beam. */
export const PREMIUM_SWEEP_S = 1.6;

/** Shows only a 2px ring at the padding edge — the track the beam runs in. */
export const RING_MASK: React.CSSProperties = {
  WebkitMask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  WebkitMaskComposite: "xor",
  mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
  maskComposite: "exclude",
};

/** Two gold comets on opposite sides of the lap. */
export const BEAM_GRADIENT =
  "conic-gradient(from 0deg, transparent 0deg, currentColor 50deg, transparent 90deg, transparent 180deg, currentColor 230deg, transparent 270deg)";

export function TierBadge({ tier }: { tier: ModelTier }) {
  const { label, Icon, badge } = TIERS[tier];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 shrink-0 text-[9px] font-semibold uppercase tracking-wide px-1.5 py-px rounded-full",
        badge,
      )}
    >
      <Icon className="w-2.5 h-2.5" strokeWidth={2.5} />
      {label}
    </span>
  );
}

/**
 * The prompt bar's premium hand-off, played once per pick: two gold beams run
 * one lap of the edge, a sheen crosses the bar and a halo blooms out behind
 * it. Calls `onDone` when the lap ends so the caller can unmount it.
 */
export function PremiumSweep({ onDone }: { onDone: () => void }) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{
        duration: PREMIUM_SWEEP_S,
        times: [0, 0.1, 0.7, 1],
        ease: "linear",
      }}
      onAnimationComplete={onDone}
      className={cn(
        "pointer-events-none absolute inset-0 rounded-2xl",
        PREMIUM.ink,
      )}
    >
      <motion.span
        className="absolute inset-0 rounded-2xl shadow-[0_0_24px_6px_currentColor]"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: [0, 0.6, 0], scale: 1.03 }}
        transition={{
          duration: 1.1,
          delay: 0.1,
          ease: "easeOut",
          opacity: {
            duration: 1.1,
            delay: 0.1,
            times: [0, 0.35, 1],
            ease: "easeOut",
          },
        }}
      />
      <span className="absolute inset-0 overflow-hidden rounded-2xl">
        <motion.span
          className="absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-current to-transparent opacity-25"
          initial={{ x: "-120%", skewX: -20 }}
          animate={{ x: "420%" }}
          transition={{ duration: 1, delay: 0.15, ease: "easeInOut" }}
        />
      </span>
      <span
        className="absolute inset-0 overflow-hidden rounded-2xl p-[2px]"
        style={RING_MASK}
      >
        <motion.span
          className="absolute left-1/2 top-1/2 aspect-square w-[150%]"
          style={{ x: "-50%", y: "-50%", background: BEAM_GRADIENT }}
          initial={{ rotate: 0 }}
          animate={{ rotate: 360 }}
          transition={{ duration: PREMIUM_SWEEP_S, ease: [0.45, 0, 0.2, 1] }}
        />
      </span>
    </motion.div>
  );
}

/** The model pill's side of the flourish: a gold ring pings out and a glint crosses it. */
export function PremiumPillFlash() {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", PREMIUM.ink)}
    >
      <motion.span
        className="absolute inset-0 rounded-lg border-2 border-current"
        initial={{ opacity: 0.8, scaleX: 1, scaleY: 1 }}
        animate={{ opacity: 0, scaleX: 1.12, scaleY: 1.45 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      />
      <span className="absolute inset-0 overflow-hidden rounded-lg">
        <motion.span
          className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-white/40"
          initial={{ x: "-100%", skewX: -20 }}
          animate={{ x: "320%" }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeInOut" }}
        />
      </span>
    </span>
  );
}

/** The Pro flourish on the prompt bar: trace, flicker and fade. */
export const PRO_SURGE_S = 1.3;

/**
 * The prompt bar's Pro hand-off, played once per pick — a charge rather than
 * Premium's orbit: the edge draws itself out from the centre, flickers like a
 * live wire, a scan line rises through the bar and it glows from within. Calls
 * `onDone` when it ends so the caller can unmount it.
 */
export function ProSurge({ onDone }: { onDone: () => void }) {
  return (
    <motion.div
      aria-hidden
      initial={{ opacity: 0 }}
      animate={{ opacity: [0, 1, 1, 0] }}
      transition={{
        duration: PRO_SURGE_S,
        times: [0, 0.06, 0.72, 1],
        ease: "linear",
      }}
      onAnimationComplete={onDone}
      className={cn(
        "pointer-events-none absolute inset-0 rounded-2xl",
        PRO.ink,
      )}
    >
      <motion.span
        className="absolute inset-0 rounded-2xl shadow-[inset_0_0_20px_2px_currentColor]"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.55, 0] }}
        transition={{
          duration: 0.7,
          delay: 0.45,
          times: [0, 0.4, 1],
          ease: "easeOut",
        }}
      />
      <span className="absolute inset-0 overflow-hidden rounded-2xl">
        <motion.span
          className="absolute inset-0 bg-gradient-to-t from-transparent via-current to-transparent opacity-20"
          initial={{ y: "100%" }}
          animate={{ y: "-100%" }}
          transition={{ duration: 0.9, delay: 0.2, ease: "easeInOut" }}
        />
      </span>
      <span
        className="absolute inset-0 overflow-hidden rounded-2xl p-[2px]"
        style={RING_MASK}
      >
        <motion.span
          className="absolute inset-0 bg-current"
          initial={{ clipPath: "inset(0% 50%)", opacity: 1 }}
          animate={{
            clipPath: "inset(0% 0%)",
            opacity: [1, 1, 0.25, 1, 0.45, 1],
          }}
          transition={{
            clipPath: { duration: 0.5, ease: "easeOut" },
            opacity: {
              duration: 0.95,
              times: [0, 0.53, 0.62, 0.72, 0.81, 1],
              ease: "linear",
            },
          }}
        />
      </span>
    </motion.div>
  );
}

/** Where the Pro sparks fly, in px from the pill's icon. */
export const PRO_SPARKS = [
  [14, 0],
  [7, -12],
  [-7, -12],
  [-14, 0],
  [-7, 12],
  [7, 12],
];

/** The model pill's side of the Pro flourish: the pill flickers and sparks burst off the bolt. */
export function ProPillFlash() {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", PRO.ink)}
    >
      <motion.span
        className="absolute inset-0 rounded-lg bg-current"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.3, 0.05, 0.25, 0] }}
        transition={{
          duration: 0.6,
          times: [0, 0.15, 0.3, 0.45, 1],
          ease: "linear",
        }}
      />
      {PRO_SPARKS.map(([x, y]) => (
        <motion.span
          key={`${x},${y}`}
          className="absolute left-[13px] sm:left-[15px] top-1/2 size-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current"
          initial={{ opacity: 0, x: 0, y: 0, scale: 1 }}
          animate={{ opacity: [0, 1, 0], x, y, scale: 0.3 }}
          transition={{
            duration: 0.5,
            delay: 0.15,
            ease: "easeOut",
            opacity: { duration: 0.5, delay: 0.15, times: [0, 0.1, 1] },
          }}
        />
      ))}
    </span>
  );
}

export const BAR_COUNT = 22;

/**
 * The waveform shown while dictating. With a live microphone the bars follow
 * the analyser through refs (no re-render per frame); without one they run a
 * soft idle animation so the state still reads as "listening".
 */
export function ListeningWave({
  barsRef,
  live,
  className,
}: {
  barsRef: React.MutableRefObject<(HTMLSpanElement | null)[]>;
  live: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn("flex items-center gap-[3px] h-8 shrink-0", className)}
      aria-hidden
    >
      {Array.from({ length: BAR_COUNT }).map((_, i) => {
        // Taller in the middle so the idle shape reads as a voice, not noise.
        const envelope =
          0.35 + 0.65 * Math.sin((i / (BAR_COUNT - 1)) * Math.PI);
        return live ? (
          <span
            key={i}
            ref={(el) => {
              barsRef.current[i] = el;
            }}
            className="w-[3px] h-full rounded-full bg-current origin-center will-change-transform"
            style={{ transform: "scaleY(0.15)" }}
          />
        ) : (
          <motion.span
            key={i}
            className="w-[3px] h-full rounded-full bg-current origin-center"
            animate={{
              scaleY: [0.15, envelope, 0.3, envelope * 0.8, 0.15],
            }}
            transition={{
              duration: 0.9 + (i % 5) * 0.12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: (i % 7) * 0.07,
            }}
          />
        );
      })}
    </div>
  );
}
