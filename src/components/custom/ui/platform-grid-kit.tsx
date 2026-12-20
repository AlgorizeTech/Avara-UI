"use client";

import React, {
  forwardRef,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { RadarIcon, RadioIcon, TargetIcon, CompassIcon, type IconProps } from "@/components/custom/ui/animated-icons";

/**
 * Shared parts of the Platform Grid showcase sections: a dependency-free entrance
 * layer on the Web Animations API (so no section needs GSAP or Motion), a dark-mode
 * flag read from the theme, and the small looping counters and icons the cards use.
 */

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// ------------------------------------------
// Reduced motion and dark mode
// ------------------------------------------
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useIsoLayoutEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const on = () => setReduced(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return reduced;
}

/** True while the section sits inside a `.dark` ancestor (the shadcn dark-mode switch). */
export function useIsDark(): [React.RefObject<HTMLDivElement | null>, boolean] {
  const ref = useRef<HTMLDivElement>(null);
  const [dark, setDark] = useState(false);
  useIsoLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const read = () => setDark(Boolean(el.closest(".dark")));
    read();
    const mo = new MutationObserver(read);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["class"], subtree: true });
    return () => mo.disconnect();
  }, []);
  return [ref, dark];
}

// ------------------------------------------
// Entrance layer: `m.div` takes the same initial / animate / whileInView /
// transition props the sections were drawn with, and plays them with WAAPI.
// ------------------------------------------
type Value = number | string | Array<number | string>;
type Frame = Record<string, Value>;
type Transition = {
  duration?: number;
  delay?: number;
  ease?: string | number[];
  repeat?: number;
  times?: number[];
  type?: string;
} & Record<string, unknown>;

interface MotionProps {
  initial?: Frame | false;
  animate?: Frame;
  whileInView?: Frame;
  whileTap?: Frame;
  viewport?: { once?: boolean; amount?: number };
  transition?: Transition;
}

const EASES: Record<string, string> = {
  linear: "linear",
  easeIn: "ease-in",
  easeOut: "ease-out",
  easeInOut: "ease-in-out",
};
const toEase = (e: Transition["ease"]) =>
  Array.isArray(e) ? `cubic-bezier(${e.join(",")})` : (e && EASES[e]) || "cubic-bezier(0.22, 1, 0.36, 1)";

const px = (v: number | string) => (typeof v === "number" ? `${v}px` : v);
const at = (v: Value | undefined, i: number): number | string | undefined =>
  Array.isArray(v) ? v[Math.min(i, v.length - 1)] : v;
const count = (f: Frame) => Math.max(1, ...Object.values(f).map((v) => (Array.isArray(v) ? v.length : 1)));

/** One keyframe, with the transform properties folded into one `transform`. */
function frameAt(f: Frame, i: number, split: boolean): Keyframe {
  const k: Keyframe = {};
  const t: string[] = [];
  for (const [key, raw] of Object.entries(f)) {
    const v = at(raw, i);
    if (v === undefined) continue;
    if (key === "x" || key === "y") continue;
    if (key === "scale") (split ? (k.scale = String(v)) : t.push(`scale(${v})`));
    else if (key === "rotate") (split ? (k.rotate = `${v}deg`) : t.push(`rotate(${v}deg)`));
    else if (key === "rotateX") t.push(`rotateX(${v}deg)`);
    else k[key] = v as string | number;
  }
  const x = at(f.x, i);
  const y = at(f.y, i);
  if (x !== undefined || y !== undefined) t.unshift(`translate(${px(x ?? 0)}, ${px(y ?? 0)})`);
  if (t.length) k.transform = t.join(" ");
  return k;
}

const styleOf = (f: Frame | false | undefined): React.CSSProperties => {
  if (!f) return {};
  const k = frameAt(f, 0, false);
  return k as React.CSSProperties;
};

function play(el: Element, from: Frame | undefined, to: Frame, tr: Transition = {}) {
  const base = (tr.duration ?? 0.3) * 1000;
  const keys = Object.keys(to);
  const perProp = keys.some((k) => typeof tr[k] === "object");
  const run = (target: Frame, t: Transition, start?: Frame) => {
    const n = Math.max(count(target), start ? 2 : 1);
    const frames: Keyframe[] = [];
    for (let i = 0; i < n; i++) {
      if (start && n === 2 && i === 0) frames.push(frameAt(start, 0, perProp));
      else frames.push(frameAt(target, start && n === 2 ? 0 : i, perProp));
    }
    if (start && n === 2) frames[1] = frameAt(target, count(target) - 1, perProp);
    if (t.times) frames.forEach((f, i) => (f.offset = t.times![i]));
    const loop = t.repeat === Infinity;
    return el.animate(frames, {
      duration: ((t.duration ?? tr.duration ?? 0.3) * 1000) || base,
      delay: (t.delay ?? tr.delay ?? 0) * 1000,
      easing: toEase(t.ease ?? tr.ease),
      iterations: loop ? Infinity : 1,
      fill: loop ? "none" : "both",
    });
  };
  if (perProp) {
    return keys.map((k) => run({ [k]: to[k] }, (tr[k] as Transition) ?? tr, from && k in from ? { [k]: from[k] } : undefined));
  }
  return [run(to, tr, from)];
}

function make<T extends ElementType>(tag: T) {
  // Any attribute of the tag passes through; only the motion props are typed here.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const Comp = forwardRef<Element, any>(function Motion(props, fwd) {
    const { initial, animate, whileInView, whileTap, viewport, transition, style, onPointerDown, ...rest } = props as MotionProps & {
      style?: React.CSSProperties;
      onPointerDown?: (e: React.PointerEvent<Element>) => void;
      [attr: string]: unknown;
    };
    const local = useRef<Element | null>(null);
    const target = whileInView ?? animate;

    useEffect(() => {
      const el = local.current;
      if (!el || !target) return;
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let anims: Animation[] = [];
      const go = () => {
        anims = play(el, initial || undefined, target, transition);
        if (reduced) anims.forEach((a) => a.finish());
      };
      if (!whileInView) {
        go();
        return () => anims.forEach((a) => a.cancel());
      }
      const io = new IntersectionObserver(
        ([e]) => {
          if (!e.isIntersecting) return;
          go();
          if (viewport?.once !== false) io.disconnect();
        },
        { threshold: viewport?.amount ?? 0.2 },
      );
      io.observe(el);
      return () => {
        io.disconnect();
        anims.forEach((a) => a.cancel());
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const Tag = tag as ElementType;
    return (
      <Tag
        {...rest}
        ref={(n: Element | null) => {
          local.current = n;
          if (typeof fwd === "function") fwd(n);
          else if (fwd) fwd.current = n;
        }}
        style={{ ...styleOf(initial), ...(style as React.CSSProperties) }}
        onPointerDown={(e: React.PointerEvent<Element>) => {
          if (whileTap && local.current) {
            (local.current as HTMLElement).animate?.(
              [{ transform: "scale(1)" }, { transform: `scale(${whileTap.scale ?? 0.95})` }, { transform: "scale(1)" }],
              { duration: 220, easing: "ease-out" },
            );
          }
          onPointerDown?.(e);
        }}
      />
    );
  });
  return Comp;
}

export const m = {
  div: make("div"),
  span: make("span"),
  p: make("p"),
  h3: make("h3"),
  button: make("button"),
  img: make("img"),
  svg: make("svg"),
  path: make("path"),
  circle: make("circle"),
};

// ------------------------------------------
// Counters and looping icons
// ------------------------------------------

/** Counts up to `target` once it scrolls into view. */
export function AnimatedCounter({
  target,
  prefix = "",
  suffix = "",
  decimals = 0,
  useLocale = false,
  prefersReducedMotion,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  useLocale?: boolean;
  prefersReducedMotion: boolean | null;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [inView, setInView] = useState(false);
  const [value, setValue] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setInView(true), io.disconnect()), { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return setValue(target);
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const step = (now: number) => {
      const p = Math.min((now - start) / 1100, 1);
      setValue(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, target, prefersReducedMotion]);

  const text =
    decimals > 0
      ? value.toFixed(decimals)
      : useLocale
        ? Math.round(value).toLocaleString("en-US")
        : Math.round(value).toString();
  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {text}
      {suffix}
    </span>
  );
}

/** Replays an animated icon every few seconds by remounting it with `animateOnMount`. */
export function LoopingIcon({
  every = 3400,
  delay = 0,
  prefersReducedMotion,
  children,
}: {
  every?: number;
  delay?: number;
  prefersReducedMotion: boolean | null;
  children: (replay: number) => ReactNode;
}) {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    if (prefersReducedMotion) return;
    let id: ReturnType<typeof setInterval> | undefined;
    const start = setTimeout(() => {
      setTick((t) => t + 1);
      id = setInterval(() => setTick((t) => t + 1), every);
    }, Math.round(delay));
    return () => {
      clearTimeout(start);
      if (id) clearInterval(id);
    };
  }, [prefersReducedMotion, every, delay]);
  return <span className="inline-flex items-center justify-center">{children(tick)}</span>;
}

const FLIP_CSS = `
@keyframes pg-flip-in { from { transform: translateY(100%) rotateX(-55deg); opacity: 0; } }
@keyframes pg-flip-out { to { transform: translateY(-100%) rotateX(55deg); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { [data-pg-flip] { animation: none !important; } }
`;

function FlipDigit({ char }: { char: string }) {
  const [prev, setPrev] = useState<string | null>(null);
  const last = useRef(char);
  useEffect(() => {
    if (last.current === char) return;
    setPrev(last.current);
    last.current = char;
    const t = setTimeout(() => setPrev(null), 760);
    return () => clearTimeout(t);
  }, [char]);
  const base = "absolute inset-0 flex items-center justify-center will-change-transform";
  return (
    <span className="relative inline-flex overflow-hidden leading-[1.15]" style={{ perspective: "220px" }}>
      <span aria-hidden="true" className="invisible select-none">
        {char}
      </span>
      {prev !== null && (
        <span
          data-pg-flip=""
          key={`out-${prev}`}
          className={base}
          style={{ animation: "pg-flip-out 0.75s cubic-bezier(0.22,1,0.36,1) forwards" }}
        >
          {prev}
        </span>
      )}
      <span
        data-pg-flip=""
        key={`in-${char}`}
        className={base}
        style={prev !== null ? { animation: "pg-flip-in 0.75s cubic-bezier(0.22,1,0.36,1) backwards" } : undefined}
      >
        {char}
      </span>
    </span>
  );
}

/** A number whose digits flip when `value` changes. */
export function FlipCounter({ value, className }: { value: string; className?: string }) {
  const chars = value.split("");
  return (
    <span className={cn("inline-flex items-center tabular-nums", className)}>
      <style>{FLIP_CSS}</style>
      {chars.map((char, idx) => {
        const fromRight = chars.length - 1 - idx;
        return /\d/.test(char) ? (
          <FlipDigit key={`pos-${fromRight}`} char={char} />
        ) : (
          <span key={`sep-${fromRight}`} className="inline-block">
            {char}
          </span>
        );
      })}
    </span>
  );
}

type AnimatedIcon = React.ComponentType<IconProps>;

/** An animated icon that replays on a timer, the way the cards loop their icons. */
export function LoopingAnimatedIcon({
  icon: Icon,
  size = 20,
  delay = 0,
  color = "var(--primary)",
  prefersReducedMotion,
  className,
}: {
  icon: AnimatedIcon;
  size?: number;
  /** Kept for the sections' call sites; every icon runs at its own pace. */
  duration?: number;
  /** Seconds before the first play. */
  delay?: number;
  color?: string;
  prefersReducedMotion: boolean | null;
  className?: string;
}) {
  return (
    <LoopingIcon delay={delay * 1000} prefersReducedMotion={prefersReducedMotion}>
      {(tick) => <Icon key={tick} size={size} color={color} animateOnMount className={className} />}
    </LoopingIcon>
  );
}

const BADGE_ICONS = { radar: RadarIcon, radio: RadioIcon, target: TargetIcon, compass: CompassIcon };

/** A white tile with a looping radar, radio, target or compass icon on it. */
export function RadarIconBadge({
  isDark,
  prefersReducedMotion,
  delay = 0,
  variant = "radar",
}: {
  isDark: boolean;
  prefersReducedMotion: boolean | null;
  delay?: number;
  variant?: keyof typeof BADGE_ICONS;
}) {
  return (
    <div
      className={cn(
        "flex size-10 items-center justify-center rounded-xl",
        isDark ? "bg-[#151821] shadow-lg" : "bg-white shadow-[0_4px_14px_rgb(0_0_0/0.05)]",
      )}
    >
      <LoopingAnimatedIcon icon={BADGE_ICONS[variant]} delay={delay} prefersReducedMotion={prefersReducedMotion} />
    </div>
  );
}

const DRAW_CSS = `
@keyframes pg-draw { 0% { stroke-dashoffset: 1; opacity: .4; } 55% { stroke-dashoffset: 0; opacity: 1; } 100% { stroke-dashoffset: 1; opacity: .25; } }
@media (prefers-reduced-motion: reduce) { [data-pg-draw] { animation: none !important; stroke-dashoffset: 0 !important; } }
`;
const draw = (delay = 0): React.CSSProperties => ({
  strokeDasharray: 1,
  animation: `pg-draw 2.15s ease-in-out ${delay}s infinite`,
});

/** A lightning bolt that fills in outline first, then draws itself on a loop. */
export function AnimatedTransactionalIcon({ size = 15, className = "text-emerald-500" }: { size?: number; className?: string }) {
  const d =
    "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z";
  return (
    <span className={cn("inline-flex items-center justify-center", className)}>
      <style>{DRAW_CSS}</style>
      <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <g stroke="currentColor" opacity={0.4}>
          <path d={d} fill="currentColor" fillOpacity={0.18} />
        </g>
        <path data-pg-draw="" d={d} stroke="currentColor" pathLength={1} style={draw()} />
      </svg>
    </span>
  );
}

/** An eye that draws itself on a loop. */
export function AnimatedEyeIcon({ size = 14, className }: { size?: number; className?: string }) {
  const d = "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0";
  return (
    <span className={cn("inline-flex items-center justify-center", className)}>
      <style>{DRAW_CSS}</style>
      <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <g stroke="currentColor" opacity={0.4}>
          <path d={d} fill="currentColor" fillOpacity={0.14} />
          <circle cx="12" cy="12" r="3" />
        </g>
        <g stroke="currentColor">
          <path data-pg-draw="" d={d} pathLength={1} style={draw()} />
          <circle data-pg-draw="" cx="12" cy="12" r="3" pathLength={1} style={draw(0.2)} />
        </g>
      </svg>
    </span>
  );
}

/** A visitor count that ticks up every few seconds, its digits flipping. */
export function RollingOpensCounter({ start = 2450, prefersReducedMotion }: { start?: number; prefersReducedMotion: boolean | null }) {
  const [count, setCount] = useState(start);
  useEffect(() => {
    if (prefersReducedMotion) return;
    const id = setInterval(() => setCount((c) => c + 1), 3500);
    return () => clearInterval(id);
  }, [prefersReducedMotion]);
  return <FlipCounter value={count.toLocaleString("en-US")} />;
}
