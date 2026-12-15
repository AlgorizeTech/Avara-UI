"use client";

import { cn } from "@/lib/utils";
import gsap from "gsap";
import {
  CheckIcon as Check,
  CrownIcon as Crown,
  FileTextIcon as FileText,
  ImageIcon,
  MicIcon as Mic,
  RocketIcon as Rocket,
  XIcon as X,
  ZapIcon as Zap,
} from "@/components/custom/ui/animated-icons";
import {
  createContext,
  createRef,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useInsertionEffect,
  useRef,
  useState,
} from "react";
import { bezierEase } from "@/components/custom/blocks/gsap-motion";
import { useSurface } from "@/components/custom/blocks/glass-panel-context";
import { MOTION_EASE, springEase, springLinear } from "@/components/custom/blocks/motion-curves";

import {
  ComposerEffort,
  ComposerLookContext,
  ModelTier,
  PendingAttachment,
  SURFACE_SHADOW,
  Theme,
  UploadStatus,
  WELL,
  formatBytes,
} from "@/components/custom/ui/ai-composer-base";

// ==========================================
// MOTION
// ==========================================
/** Motion's named eases, for the tweens below. */
export const EASE_OUT = bezierEase(MOTION_EASE.easeOut);
export const EASE_IN = bezierEase(MOTION_EASE.easeIn);
/** Motion's default fade: 0.3s on cubic-bezier(0.25, 0.1, 0.35, 1). */
export const FADE = { duration: 0.3, ease: bezierEase([0.25, 0.1, 0.35, 1]) };
/** The rocket's launch. */
export const ROCKET_SPRING = springEase({ stiffness: 260, damping: 16 });
/** Attachment chips: in, out, and the glide of the others into a gap. */
export const CHIP_SPRING = springEase({ stiffness: 320, damping: 24 });
/**
 * When a removed chip is taken out of the tray: the moment its fade-out
 * spring counts as settled (Motion rests an opacity spring once it is within
 * 0.005 and slower than 0.01/s), a little after the motion itself ends.
 */
export const CHIP_EXIT_SETTLE = 0.65;
/** The effort slider's thumb and fill. */
export const SLIDER_SPRING = springEase({ stiffness: 400, damping: 30 });

export const CHECK_SPRING = springLinear({ stiffness: 380, damping: 14 });
export const FAIL_SPRING = springLinear({ stiffness: 550, damping: 30 });
export const EASE_IN_OUT_CSS = "cubic-bezier(0.42, 0, 0.58, 1)";
export const EASE_OUT_CSS = "cubic-bezier(0, 0, 0.58, 1)";
/** Soft settle: arrivals, loops and transitions all land on this curve. */
export const EASE_SOFT_CSS = "cubic-bezier(0.22, 1, 0.36, 1)";
/** The premium flourish on the prompt bar: one lap of the edge beam. */
export const PREMIUM_SWEEP_S = 1.6;
export const PREMIUM_ORBIT_CSS = "cubic-bezier(0.45, 0, 0.2, 1)";
/** The Pro flourish on the prompt bar: trace, flicker and fade. */
export const PRO_SURGE_S = 1.3;

/**
 * The fixed, self-running animations — entrances that play once on mount and
 * the loops — as plain CSS. Rendered once by AIChat.
 */
export const MOTION_CSS = `
/* Arrival: blur in from 14px down (or 14px left, for a cell in a row). Fill is
   "backwards" so no filter is left on the element once it has landed. */
@keyframes aichat-in { from { opacity: 0; transform: translateY(14px) scale(0.985); filter: blur(12px); } to { opacity: 1; transform: none; filter: blur(0px); } }
@keyframes aichat-in-x { from { opacity: 0; transform: translateX(-14px); filter: blur(10px); } to { opacity: 1; transform: none; filter: blur(0px); } }
.aichat-in { animation: aichat-in 0.75s ${EASE_SOFT_CSS} backwards; }
.aichat-in-x { animation: aichat-in-x 0.65s ${EASE_SOFT_CSS} backwards; }

@keyframes aichat-dot { 0%, 100% { transform: translateY(0); opacity: 0.45; } 40% { transform: translateY(-3px); opacity: 1; } }
.aichat-dot { animation: aichat-dot 1.1s ${EASE_SOFT_CSS} infinite backwards; }
@keyframes aichat-fade { from { opacity: 0; } to { opacity: 1; } }
.aichat-fade { animation: aichat-fade 0.4s ${EASE_SOFT_CSS} backwards; }

@keyframes aichat-rocket-bob {
  0%, 50%, 100% { transform: translateY(0); }
  25% { transform: translateY(-1.5px); }
  75% { transform: translateY(1.5px); }
}
.aichat-rocket-bob { animation: aichat-rocket-bob 1.4s ${EASE_IN_OUT_CSS} infinite; }
@keyframes aichat-exhaust {
  0%, 100% { transform: scaleX(0.6) rotate(-45deg); opacity: 0.7; }
  25% { transform: scaleX(1.3) rotate(-45deg); opacity: 1; }
  50% { transform: scaleX(0.8) rotate(-45deg); opacity: 0.8; }
  75% { transform: scaleX(1.1) rotate(-45deg); opacity: 1; }
}
.aichat-exhaust { animation: aichat-exhaust 0.35s ${EASE_IN_OUT_CSS} infinite; }

@keyframes aichat-ring { from { transform: scale(0.4); opacity: 0.9; } to { transform: scale(2.6); opacity: 0; } }
.aichat-ring { animation: aichat-ring 0.6s ${EASE_OUT_CSS} both; }
@keyframes aichat-check { from { transform: scale(0) rotate(-90deg); } to { transform: scale(1) rotate(0deg); } }
.aichat-check { animation: aichat-check ${CHECK_SPRING.duration}ms ${CHECK_SPRING.easing} 0.15s both; }
@keyframes aichat-pop { from { transform: scale(0); } to { transform: scale(1); } }
.aichat-pop { animation: aichat-pop ${FAIL_SPRING.duration}ms ${FAIL_SPRING.easing} both; }

@keyframes aichat-glow-pulse { 0%, 100% { opacity: 0.12; } 50% { opacity: 0.26; } }
.aichat-glow-pulse { animation: aichat-glow-pulse 3.2s ${EASE_IN_OUT_CSS} infinite; }
@keyframes aichat-speck {
  0% { opacity: 0; transform: translateY(0) scale(0.4); }
  50% { opacity: 0.9; transform: translateY(-6px) scale(1.3); }
  100% { opacity: 0; transform: translateY(-12px) scale(0.4); }
}
.aichat-speck { animation: aichat-speck 1s ${EASE_IN_OUT_CSS} infinite backwards; }

@keyframes aichat-premium-life { 0% { opacity: 0; } 10%, 70% { opacity: 1; } 100% { opacity: 0; } }
.aichat-premium-life { animation: aichat-premium-life ${PREMIUM_SWEEP_S}s linear both; }
@keyframes aichat-premium-orbit {
  from { transform: translate(-50%, -50%) rotate(0deg); }
  to { transform: translate(-50%, -50%) rotate(360deg); }
}
.aichat-premium-orbit { animation: aichat-premium-orbit ${PREMIUM_SWEEP_S}s ${PREMIUM_ORBIT_CSS} both; }
@keyframes aichat-premium-sheen {
  from { transform: translateX(-120%) skewX(-20deg); }
  to { transform: translateX(420%) skewX(-20deg); }
}
.aichat-premium-sheen { animation: aichat-premium-sheen 1s ${EASE_IN_OUT_CSS} 0.15s both; }
@keyframes aichat-premium-bloom {
  0% { opacity: 0; transform: scale(0.98); }
  35% { opacity: 0.6; }
  100% { opacity: 0; transform: scale(1.03); }
}
.aichat-premium-bloom { animation: aichat-premium-bloom 1.1s ${EASE_OUT_CSS} 0.1s both; }
@keyframes aichat-premium-ping { from { opacity: 0.8; transform: none; } to { opacity: 0; transform: scale(1.12, 1.45); } }
.aichat-premium-ping { animation: aichat-premium-ping 0.6s ${EASE_OUT_CSS} both; }
@keyframes aichat-premium-shine { from { transform: translateX(-100%) skewX(-20deg); } to { transform: translateX(320%) skewX(-20deg); } }
.aichat-premium-shine { animation: aichat-premium-shine 0.7s ${EASE_IN_OUT_CSS} 0.1s both; }
@keyframes aichat-crown-pop {
  0% { transform: scale(0) rotate(-45deg); }
  60% { transform: scale(1.3) rotate(12deg); }
  100% { transform: none; }
}
.aichat-crown-pop { animation: aichat-crown-pop 0.55s ${EASE_OUT_CSS} both; }

@keyframes aichat-pro-life { 0% { opacity: 0; } 6%, 72% { opacity: 1; } 100% { opacity: 0; } }
.aichat-pro-life { animation: aichat-pro-life ${PRO_SURGE_S}s linear both; }
@keyframes aichat-pro-trace { from { clip-path: inset(0 50%); } to { clip-path: inset(0); } }
@keyframes aichat-pro-flicker {
  0%, 40%, 80%, 100% { opacity: 1; }
  20% { opacity: 0.25; }
  60% { opacity: 0.45; }
}
.aichat-pro-trace {
  animation: aichat-pro-trace 0.5s ${EASE_OUT_CSS} both,
    aichat-pro-flicker 0.45s linear 0.5s both;
}
@keyframes aichat-pro-scan { from { transform: translateY(100%); } to { transform: translateY(-100%); } }
.aichat-pro-scan { animation: aichat-pro-scan 0.9s ${EASE_IN_OUT_CSS} 0.2s both; }
@keyframes aichat-pro-charge { 0% { opacity: 0; } 40% { opacity: 0.55; } 100% { opacity: 0; } }
.aichat-pro-charge { animation: aichat-pro-charge 0.7s ${EASE_OUT_CSS} 0.45s both; }
@keyframes aichat-pro-flash { 0% { opacity: 0; } 15% { opacity: 0.3; } 30% { opacity: 0.05; } 45% { opacity: 0.25; } 100% { opacity: 0; } }
.aichat-pro-flash { animation: aichat-pro-flash 0.6s linear both; }
@keyframes aichat-pro-spark {
  0% { opacity: 0; transform: translate(-50%, -50%); }
  10% { opacity: 1; }
  100% { opacity: 0; transform: translate(calc(-50% + var(--aichat-spark-x)), calc(-50% + var(--aichat-spark-y))) scale(0.3); }
}
.aichat-pro-spark { animation: aichat-pro-spark 0.5s ${EASE_OUT_CSS} 0.15s both; }
@keyframes aichat-zap-strike {
  0% { opacity: 0; transform: translateY(-8px) scale(0.6); }
  35% { opacity: 1; transform: translateY(0) scale(1.3); }
  50% { opacity: 0.35; }
  65% { opacity: 1; transform: scale(1); }
  100% { opacity: 1; transform: none; }
}
.aichat-zap-strike { animation: aichat-zap-strike 0.5s ${EASE_OUT_CSS} both; }

@keyframes aichat-wave {
  0%, 100% { transform: scaleY(0.15); }
  25% { transform: scaleY(var(--aichat-wave-peak)); }
  50% { transform: scaleY(0.3); }
  75% { transform: scaleY(var(--aichat-wave-echo)); }
}
.aichat-wave { animation: aichat-wave 1s ${EASE_IN_OUT_CSS} infinite backwards; }

@media (prefers-reduced-motion: reduce) {
  .aichat-in, .aichat-in-x, .aichat-dot, .aichat-fade, .aichat-rocket-bob, .aichat-exhaust,
  .aichat-glow-pulse, .aichat-speck, .aichat-wave { animation: none; }
}
`;

export type PresencePose = {
  opacity?: number;
  y?: number;
  scale?: number;
  height?: number | "auto";
  /** Blur radius in px; the filter is dropped once the pose is reached. */
  blur?: number;
};

/** A pose as inline style, for the first frame before any tween runs. */
export const poseStyle = ({ opacity, y, scale, height, blur }: PresencePose): React.CSSProperties => ({
  opacity,
  height,
  transform: y !== undefined || scale !== undefined ? `translateY(${y ?? 0}px) scale(${scale ?? 1})` : undefined,
  filter: blur !== undefined ? `blur(${blur}px)` : undefined,
});

/** A pose as tween values: `blur` becomes a `filter`. */
export const poseVars = ({ blur, ...rest }: PresencePose) =>
  blur === undefined ? rest : { ...rest, filter: `blur(${blur}px)` };

/**
 * Mounts its child while `show` is on, and keeps it mounted — frozen as it
 * last rendered — while it animates out: in from `hidden` to `shown`, back to
 * `hidden` on the way out. Turning `show` back on mid-exit reverses from
 * wherever the child is. With `appear={false}`, a child present on the first
 * render starts shown.
 */
export function Presence({
  show,
  appear = true,
  hidden,
  shown,
  duration,
  ease,
  children,
}: {
  show: boolean;
  appear?: boolean;
  hidden: PresencePose;
  shown: PresencePose;
  duration: number;
  ease: (progress: number) => number;
  children: (
    ref: React.RefObject<HTMLDivElement | null>,
    style: React.CSSProperties | undefined,
  ) => React.ReactNode;
}) {
  // A stable box for the child element, handed to the render function below
  // (and read only in effects); a state-held RefObject so render can pass it on.
  const [box] = useState(() => createRef<HTMLDivElement>());
  const [mounted, setMounted] = useState(show);
  if (show && !mounted) setMounted(true);
  // Server render and first frame: the entry pose, when the child enters.
  const [mountStyle] = useState(() => (show && appear ? poseStyle(hidden) : undefined));
  const firstRun = useRef(true);
  const seen = useRef<HTMLDivElement | null>(null);
  useLayoutEffect(() => {
    const first = firstRun.current;
    firstRun.current = false;
    const el = box.current;
    if (!el) return;
    const fresh = el !== seen.current;
    seen.current = el;
    gsap.killTweensOf(el);
    if (show) {
      // A blurred pose clears its `filter` on arrival: a resting blur(0px) still costs a layer.
      const settle = shown.blur !== undefined ? { clearProps: "filter" } : {};
      if (!fresh) gsap.to(el, { ...poseVars(shown), duration, ease, ...settle });
      else if (!first || appear) gsap.fromTo(el, poseVars(hidden), { ...poseVars(shown), duration, ease, ...settle });
      return;
    }
    gsap.to(el, { ...poseVars(hidden), duration, ease, onComplete: () => setMounted(false) });
    // The poses are fixed per call site.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [show, mounted]);
  useEffect(
    () => () => {
      if (seen.current) gsap.killTweensOf(seen.current);
    },
    [],
  );

  // While leaving, it keeps rendering what it showed last: the render function
  // from the last render where it was shown (its closure holds that render's
  // values).
  const [lastChildren, setLastChildren] = useState(() => children);
  if (show && lastChildren !== children) setLastChildren(() => children);
  const render = show ? children : lastChildren;
  return mounted ? render(box, mountStyle) : null;
}

/** A chip's motion: its entry/exit pose and any glide towards its new slot. */
export interface ChipMotion {
  el: HTMLDivElement;
  opacity: number;
  scale: number;
  y: number;
  glideX: number;
  glideY: number;
}

export function paintChip(m: ChipMotion) {
  const x = m.glideX;
  const y = m.glideY + m.y;
  m.el.style.transform = x || y || m.scale !== 1 ? `translate(${x}px, ${y}px) scale(${m.scale})` : "none";
  m.el.style.opacity = String(m.opacity);
}

/**
 * The attachment chips. A new chip springs in; a removed one springs out in
 * place, and once it has gone the chips after it glide into the gap on the
 * same spring. Chips already there when the tray opens don't animate.
 */
export function AttachmentChips({
  attachments,
  theme,
  onRemove,
}: {
  attachments: PendingAttachment[];
  theme: Theme;
  onRemove: (id: string) => void;
}) {
  const chips = useRef(new Map<string, ChipMotion>());
  const [firstIds] = useState(() => new Set(attachments.map((a) => a.id)));
  // Chips that have finished leaving, and what was on screen last render.
  const [gone, setGone] = useState<ReadonlySet<string>>(() => new Set());
  const [onScreen, setOnScreen] = useState<PendingAttachment[]>(attachments);

  // Removed chips stay where they were, in their old slot, until they're out.
  const present = new Set(attachments.map((a) => a.id));
  const rendered = [...attachments];
  onScreen.forEach((att, i) => {
    if (!present.has(att.id) && !gone.has(att.id)) rendered.splice(i, 0, att);
  });
  if (rendered.length !== onScreen.length || rendered.some((att, i) => att !== onScreen[i])) {
    setOnScreen(rendered);
  }
  // A finished chip only needs remembering while it is still in `onScreen`.
  if ([...gone].some((id) => !rendered.some((att) => att.id === id))) {
    setGone(new Set([...gone].filter((id) => rendered.some((att) => att.id === id))));
  }

  // Where each chip's layout box sat before this commit touched the DOM —
  // measured by <ChipLayoutSnapshot> just ahead of the tray's DOM updates.
  const beforeRef = useRef(new Map<string, { x: number; y: number }>());

  const leaving = useRef(new Map<string, gsap.core.Tween>());
  useLayoutEffect(() => {
    const before = beforeRef.current;
    chips.current.forEach((m, id) => {
      // Out: fade and shrink in place, then drop it.
      if (!present.has(id) && !leaving.current.has(id)) {
        gsap.killTweensOf(m, "opacity,scale,y");
        gsap.to(m, { opacity: 0, scale: 0.85, y: 6, ...CHIP_SPRING, onUpdate: () => paintChip(m) });
        leaving.current.set(
          id,
          gsap.delayedCall(CHIP_EXIT_SETTLE, () => {
            leaving.current.delete(id);
            setGone((current) => new Set(current).add(id));
          }),
        );
        return;
      }
      // Glide: the chips after a removed one move up from where they were.
      const was = before.get(id);
      if (!was) return;
      const dx = was.x - m.el.offsetLeft;
      const dy = was.y - m.el.offsetTop;
      if (!dx && !dy) return;
      gsap.killTweensOf(m, "glideX,glideY");
      m.glideX += dx;
      m.glideY += dy;
      paintChip(m);
      gsap.to(m, { glideX: 0, glideY: 0, ...CHIP_SPRING, onUpdate: () => paintChip(m) });
    });
  });

  const register = useCallback((id: string, el: HTMLDivElement | null) => {
    const old = chips.current.get(id);
    if (old && old.el === el) return;
    if (old) {
      gsap.killTweensOf(old);
      leaving.current.get(id)?.kill();
      leaving.current.delete(id);
      chips.current.delete(id);
    }
    if (!el) return;
    const m: ChipMotion = { el, opacity: 1, scale: 1, y: 0, glideX: 0, glideY: 0 };
    chips.current.set(id, m);
    if (firstIds.has(id)) return;
    // In: springs up from slightly below, small and transparent.
    m.opacity = 0;
    m.scale = 0.85;
    m.y = 6;
    paintChip(m);
    gsap.to(m, { opacity: 1, scale: 1, y: 0, ...CHIP_SPRING, onUpdate: () => paintChip(m) });
  }, [firstIds]);

  return (
    <>
      <ChipLayoutSnapshot chipsRef={chips} beforeRef={beforeRef} />
      <div className="flex flex-wrap gap-2 px-1 pt-1.5 pb-1">
        {rendered.map((att) => (
          <AttachmentChip
            key={att.id}
            register={register}
            attachment={att}
            theme={theme}
            onRemove={() => onRemove(att.id)}
          />
        ))}
      </div>
    </>
  );
}

/**
 * Records where each chip's layout box sits just before a commit changes the
 * tray. Rendered ahead of the tray, so its insertion effect runs before the
 * tray's own DOM updates in the same commit; renders nothing.
 */
export function ChipLayoutSnapshot({
  chipsRef,
  beforeRef,
}: {
  chipsRef: React.RefObject<Map<string, ChipMotion>>;
  beforeRef: React.RefObject<Map<string, { x: number; y: number }>>;
}) {
  useInsertionEffect(() => {
    beforeRef.current = new Map(
      Array.from(chipsRef.current, ([id, m]) => [id, { x: m.el.offsetLeft, y: m.el.offsetTop }] as const),
    );
  });
  return null;
}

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
  const look = useContext(ComposerLookContext);
  const done = status === "done";
  const failed = status === "error";
  // Position and fill are CSS transitions: they keep gliding between progress
  // events even when the page's JS frame budget is tight.
  const glide = "left 450ms cubic-bezier(0.22, 1, 0.36, 1)";

  // The rocket stays mounted after the upload ends, long enough to blast off.
  const flying = !done && !failed;
  const [rocketMounted, setRocketMounted] = useState(flying);
  if (flying && !rocketMounted) setRocketMounted(true);
  // While it leaves, it keeps the position it launched from.
  const [launchedFrom, setLaunchedFrom] = useState(progress);
  if (flying && launchedFrom !== progress) setLaunchedFrom(progress);
  const rocketRef = useRef<HTMLDivElement>(null);
  const craftRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const rocket = rocketRef.current;
    const craft = craftRef.current;
    if (!rocket || !craft) return;
    gsap.killTweensOf([rocket, craft]);
    if (flying) {
      // Launch: pops up from below, tilting from 60deg to its 45deg cruise.
      // The -50%/-50% is the element's own Tailwind centring, which GSAP's
      // transform would otherwise replace.
      gsap.fromTo(
        craft,
        { xPercent: -50, yPercent: -50, x: 0, y: 8, scale: 0, rotation: 60, opacity: 0 },
        { y: 0, scale: 1, rotation: 45, opacity: 1, ...ROCKET_SPRING },
      );
      return;
    }
    // Blast-off: the rocket shoots to the end of the track while the craft
    // climbs away and fades; it unmounts once both are done.
    gsap.to(rocket, { left: "100%", duration: 0.2, ease: EASE_OUT });
    gsap.to(craft, {
      x: 14,
      y: -18,
      scale: 0.4,
      opacity: 0,
      rotation: 20,
      duration: 0.35,
      ease: EASE_IN,
      onComplete: () => setRocketMounted(false),
    });
  }, [flying, rocketMounted]);
  useEffect(() => {
    const rocket = rocketRef;
    const craft = craftRef;
    return () => {
      const targets = [rocket.current, craft.current].filter(Boolean);
      if (targets.length) gsap.killTweensOf(targets);
    };
  }, []);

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
      {rocketMounted && (
        <div
          ref={rocketRef}
          className={cn("absolute top-1/2 z-10", theme.primaryText)}
          style={{ left: `${flying ? progress : launchedFrom}%`, transition: glide }}
        >
          <div ref={craftRef} className="relative -translate-x-1/2 -translate-y-1/2">
            {/* Bob while in flight */}
            <div className="aichat-rocket-bob relative">
              {/* Exhaust: sits behind the tail (bottom-left of the rotated icon) */}
              <span className="aichat-exhaust absolute left-[-9px] top-[9px] h-[3px] w-3 rounded-full bg-gradient-to-l from-orange-400 via-amber-300 to-transparent origin-right" />
              <Rocket className="w-3.5 h-3.5 drop-shadow-sm" />
            </div>
          </div>
        </div>
      )}

      {/* Landing */}
      {done && (
        <span className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 flex items-center justify-center">
          <span className="aichat-ring absolute size-4 rounded-full bg-emerald-500/40" />
          <span className={cn(
            "aichat-check relative size-4 rounded-full bg-emerald-500 text-white flex items-center justify-center",
            look === "outlined" ? "shadow-[0_1px_2px_rgb(0_0_0/0.04)]" : "shadow-sm",
          )}>
            <Check className="w-2.5 h-2.5" strokeWidth={3.5} />
          </span>
        </span>
      )}
      {failed && (
        <span className="aichat-pop absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 z-10 size-4 rounded-full bg-rose-500 text-white flex items-center justify-center">
          <X className="w-2.5 h-2.5" strokeWidth={3.5} />
        </span>
      )}
    </div>
  );
}

export function AttachmentChip({
  attachment,
  theme,
  onRemove,
  register,
}: {
  attachment: PendingAttachment;
  theme: Theme;
  onRemove: () => void;
  /** Hands the chip's root element to the tray, for it to animate. */
  register?: (id: string, el: HTMLDivElement | null) => void;
}) {
  const look = useContext(ComposerLookContext);
  // One stable callback per chip, so React attaches it once, not every render.
  const id = attachment.id;
  const chipRef = useCallback(
    (el: HTMLDivElement | null) => {
      register?.(id, el);
    },
    [register, id],
  );
  const isImage = attachment.type.startsWith("image/");
  const statusText =
    attachment.status === "done"
      ? "Uploaded"
      : attachment.status === "error"
        ? "Failed"
        : `${attachment.progress}%`;

  return (
    <div
      ref={chipRef}
      className={cn(
        "group relative flex items-center gap-2.5 bg-card pl-2 pr-3 py-2 w-[232px] max-w-full",
        look === "outlined"
          ? "rounded-xl border border-border bg-card/90 shadow-[0_1px_2px_rgb(0_0_0/0.04)]"
          : cn("rounded-[1.25rem]", SURFACE_SHADOW),
      )}
    >
      <div
        className={cn(
          "size-9 shrink-0 overflow-hidden flex items-center justify-center",
          look === "outlined" ? "rounded-lg" : "rounded-xl",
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
    </div>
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
  const look = useContext(ComposerLookContext);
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
  const fillWidth = (left: string) => `calc(${left} + ${THUMB_WIDTH / 2 - TRACK_INSET}px)`;

  // Thumb and fill share one spring on the stop position, from wherever they
  // are when the value changes; they mount in place.
  const thumbRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const [mounted] = useState(() => ({ left: thumbLeft, width: fillWidth(thumbLeft) }));
  const shown = useRef({ stop: index / last });
  useLayoutEffect(() => {
    const thumb = thumbRef.current;
    const fill = fillRef.current;
    if (!thumb || !fill) return;
    const at = shown.current;
    const paint = () => {
      const left = stopLeft(at.stop * last);
      thumb.style.left = left;
      fill.style.width = fillWidth(left);
    };
    const to = index / last;
    if (at.stop === to) {
      paint();
      return;
    }
    gsap.to(at, { stop: to, ...SLIDER_SPRING, overwrite: true, onUpdate: paint });
    // stopLeft is rebuilt each render from `last`; the tween only needs the fraction.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, last]);
  useEffect(() => {
    const at = shown.current;
    return () => {
      gsap.killTweensOf(at);
    };
  }, []);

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
          isLiquid ? "bg-white/15" : look === "outlined" ? "bg-muted" : WELL,
        )}
      />
      {/* Fill runs from the track's start to the thumb's trailing edge */}
      <div
        ref={fillRef}
        className={cn(
          "absolute rounded-full",
          isLiquid ? "bg-white/40" : "bg-current opacity-40",
        )}
        style={{ top: TRACK_INSET, bottom: TRACK_INSET, left: TRACK_INSET, width: mounted.width }}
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
      <div
        ref={thumbRef}
        className={cn(
          "absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full",
          look === "outlined" ? "shadow-[0_1px_2px_rgb(0_0_0/0.04)]" : "shadow-sm",
          isLiquid ? "bg-white" : "bg-current",
        )}
        style={{
          width: THUMB_WIDTH,
          height: `calc(100% - ${TRACK_INSET * 2}px)`,
          left: mounted.left,
        }}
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
    <Presence
      show={active}
      hidden={{ opacity: 0 }}
      shown={{ opacity: 1 }}
      duration={0.5}
      ease={EASE_OUT}
    >
      {(ref, style) => (
        <div
          ref={ref}
          style={style}
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 overflow-hidden rounded-2xl",
            className,
          )}
        >
          <div className="absolute inset-x-0 bottom-0 h-3/4 bg-[radial-gradient(ellipse_at_bottom,currentColor,transparent_65%)] opacity-15" />
          <div className="aichat-glow-pulse absolute inset-x-6 bottom-0 h-1/2 bg-[radial-gradient(ellipse_at_bottom,currentColor,transparent_60%)] opacity-20 blur-xl" />
          {Array.from({ length: PARTICLE_COUNT }).map((_, i) => {
            const x = noise(i, 1) * 100;
            // Square the vertical noise so most specks sit low, like the reference.
            const y = 100 - Math.pow(noise(i, 2), 2) * 95;
            const size = 1.5 + noise(i, 3) * 2;
            const duration = 1.8 + noise(i, 4) * 2.4;
            const delay = noise(i, 5) * 3;
            return (
              <span
                key={i}
                className="aichat-speck absolute rounded-full bg-current"
                style={{
                  left: `${x}%`,
                  top: `${y}%`,
                  width: size,
                  height: size,
                  boxShadow: "0 0 6px 1px currentColor",
                  animationDuration: `${duration}s`,
                  animationDelay: `${delay}s`,
                }}
              />
            );
          })}
        </div>
      )}
    </Presence>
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
    iconPop: string;
    Sweep: (props: { onDone: () => void }) => React.ReactNode;
    PillFlash: () => React.ReactNode;
  }
> = {
  premium: {
    label: "Premium",
    Icon: Crown,
    badge: PREMIUM.badge,
    pill: PREMIUM.pill,
    iconPop: "aichat-crown-pop",
    Sweep: PremiumSweep,
    PillFlash: PremiumPillFlash,
  },
  pro: {
    label: "Pro",
    Icon: Zap,
    badge: PRO.badge,
    pill: PRO.pill,
    iconPop: "aichat-zap-strike",
    Sweep: ProSurge,
    PillFlash: ProPillFlash,
  },
};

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
    <div
      aria-hidden
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) onDone();
      }}
      className={cn(
        "aichat-premium-life pointer-events-none absolute inset-0 rounded-2xl",
        PREMIUM.ink,
      )}
    >
      <span className="aichat-premium-bloom absolute inset-0 rounded-2xl shadow-[0_0_24px_6px_currentColor]" />
      <span className="absolute inset-0 overflow-hidden rounded-2xl">
        <span className="aichat-premium-sheen absolute inset-y-0 left-0 w-1/4 bg-gradient-to-r from-transparent via-current to-transparent opacity-25" />
      </span>
      <span
        className="absolute inset-0 overflow-hidden rounded-2xl p-[2px]"
        style={RING_MASK}
      >
        <span
          className="aichat-premium-orbit absolute left-1/2 top-1/2 aspect-square w-[150%]"
          style={{ background: BEAM_GRADIENT }}
        />
      </span>
    </div>
  );
}

/** The model pill's side of the flourish: a gold ring pings out and a glint crosses it. */
export function PremiumPillFlash() {
  return (
    <span
      aria-hidden
      className={cn("pointer-events-none absolute inset-0", PREMIUM.ink)}
    >
      <span className="aichat-premium-ping absolute inset-0 rounded-lg border-2 border-current" />
      <span className="absolute inset-0 overflow-hidden rounded-lg">
        <span className="aichat-premium-shine absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent dark:via-white/40" />
      </span>
    </span>
  );
}

/**
 * The prompt bar's Pro hand-off, played once per pick — a charge rather than
 * Premium's orbit: the edge draws itself out from the centre, flickers like a
 * live wire, a scan line rises through the bar and it glows from within. Calls
 * `onDone` when it ends so the caller can unmount it.
 */
export function ProSurge({ onDone }: { onDone: () => void }) {
  return (
    <div
      aria-hidden
      onAnimationEnd={(e) => {
        if (e.target === e.currentTarget) onDone();
      }}
      className={cn(
        "aichat-pro-life pointer-events-none absolute inset-0 rounded-2xl",
        PRO.ink,
      )}
    >
      <span className="aichat-pro-charge absolute inset-0 rounded-2xl shadow-[inset_0_0_20px_2px_currentColor]" />
      <span className="absolute inset-0 overflow-hidden rounded-2xl">
        <span className="aichat-pro-scan absolute inset-0 bg-gradient-to-t from-transparent via-current to-transparent opacity-20" />
      </span>
      <span
        className="absolute inset-0 overflow-hidden rounded-2xl p-[2px]"
        style={RING_MASK}
      >
        <span className="aichat-pro-trace absolute inset-0 bg-current" />
      </span>
    </div>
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
      <span className="aichat-pro-flash absolute inset-0 rounded-lg bg-current" />
      {PRO_SPARKS.map(([x, y]) => (
        <span
          key={`${x},${y}`}
          className="aichat-pro-spark absolute left-[13px] sm:left-[15px] top-1/2 size-[3px] rounded-full bg-current"
          style={
            {
              "--aichat-spark-x": `${x}px`,
              "--aichat-spark-y": `${y}px`,
            } as React.CSSProperties
          }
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
          <span
            key={i}
            className="aichat-wave w-[3px] h-full rounded-full bg-current origin-center"
            style={
              {
                "--aichat-wave-peak": envelope,
                "--aichat-wave-echo": envelope * 0.8,
                animationDuration: `${0.9 + (i % 5) * 0.12}s`,
                animationDelay: `${(i % 7) * 0.07}s`,
              } as React.CSSProperties
            }
          />
        );
      })}
    </div>
  );
}

