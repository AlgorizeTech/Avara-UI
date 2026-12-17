"use client";

import React, { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import { AppleSelect } from "./AppleSelectBlock";
import { FlowCanvas, Flowchart, FlowConnection } from "./FlowchartBlock";

// ==========================================
// DATA FLOW
// A "sources → core → outputs" section: cards on the left feed one node in
// the middle, which fans out to cards on the right. The connectors are real
// curves measured from the cards, so they hold at any width. The section
// introduces itself once when it scrolls into view (every part blurs in, top
// to bottom, left to right), after which a soft glow travels along each line.
// Every card is a named part, so the content is entirely yours.
// ==========================================

type Point = { x: number; y: number };

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
  if (typeof window === "undefined" || !window.matchMedia) return () => {};
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener?.("change", onChange);
  return () => mq.removeEventListener?.("change", onChange);
};
/** The visitor's reduced-motion setting; false while server-rendering. */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    () => typeof window !== "undefined" && window.matchMedia?.(REDUCED_MOTION).matches === true,
    () => false,
  );
}

/** Layout effects must run before paint, but warn when server-rendered. */
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// GSAP's power3.out (sampled) for Web Animations: how content arrives.
const POWER3_OUT =
  "linear(0, .1945, .3591, .4971, .6115, .7052, .7808, .8409, .8877, .9233, .9497, .9686, .9816, .9901, .9952, .998, .9994, .9999, 1, 1)";

// ==========================================
// SKINS: every colour and class that makes the parts look the way they do
// ==========================================

/** Soft settle, the house curve for anything that glides or hovers. */
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Cards: the Tray surface with its near-invisible ring; the shadow deepens on hover. */
const cardSurface = cn(
  "rounded-[1.75rem] bg-card text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60",
  "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
  "transition-shadow duration-[600ms] hover:shadow-[0_1px_2px_rgb(0_0_0/0.05),0_24px_48px_-24px_rgb(0_0_0/0.28)]",
  SOFT,
);

/** A soft gray well: chips, rows and tags that sit inside a card. */
const well = "bg-[#F7F7F6] dark:bg-background/50";

/** The sliding hover pill's tint; it travels over the wells under the pointer. */
const hoverPill =
  "pointer-events-none absolute left-0 top-0 z-20 bg-foreground/[0.06] opacity-0 motion-reduce:transition-none";

const KEYFRAMES = `
@keyframes dataflow-breathe { 0%, 100% { opacity: .5; transform: scale(1); } 50% { opacity: 1; transform: scale(1.1); } }
@keyframes dataflow-spine { 0% { top: -6px; opacity: 0; } 25%, 70% { opacity: 1; } 100% { top: calc(100% - 2px); opacity: 0; } }
@media (prefers-reduced-motion: reduce) { [data-dataflow] [class*="dataflow-"] { animation: none !important; } }
`;

// ------------------------------------------
// One hover pill for a run of items
// ------------------------------------------

/** Items marked `data-pill` share one highlight that slides to the one under the pointer. */
function PillGroup({
  as: Tag = "div",
  pillClassName,
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLElement> & { as?: "div" | "ul"; /** Radius of the highlight: match the items. */ pillClassName: string }) {
  const { containerProps, pillRef } = useHoverPill<HTMLElement>();
  const Root = Tag as React.ElementType;
  return (
    <Root {...containerProps} className={cn("relative", className)} {...props}>
      <span ref={pillRef} aria-hidden className={cn(hoverPill, "transition-[transform,width,height,opacity]", pillClassName)} />
      {children}
    </Root>
  );
}

// ------------------------------------------
// Small pieces the cards are made of
// ------------------------------------------

/** A soft chip in the theme tint: counts and scores. */
function Pill({ className, children, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex shrink-0 items-center rounded-full bg-primary/10 px-2.5 py-1 text-[10.5px] font-semibold leading-none tracking-tight text-primary tabular-nums",
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

/** A well chip: attributes and facets. */
function Tag({ className, children, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-[10px] font-medium leading-none text-foreground/70",
        well,
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}

/** A quiet well row inside an output card. Hovering slides the card's highlight onto it. */
function Row({ className, children, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-pill=""
      className={cn(
        "flex items-center justify-between gap-3 rounded-2xl px-3 py-2 text-[11px] font-medium text-foreground transition-colors duration-300",
        well,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// ------------------------------------------
// Source — a group of platforms feeding the core
// ------------------------------------------
export interface DataFlowSourceItem {
  label: string;
  icon?: React.ReactNode;
}

export interface DataFlowSourceProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  /** e.g. "2 sources" */
  count?: string;
  items: DataFlowSourceItem[];
}

function Source({ title, count, items, className, ...props }: DataFlowSourceProps) {
  return (
    <div data-flow="source" className={cn(cardSurface, "p-4 sm:p-5", className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <p data-arrive className="text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
          {title}
        </p>
        {count && <Pill data-arrive>{count}</Pill>}
      </div>
      <PillGroup as="ul" pillClassName="rounded-full" className="mt-3 flex flex-wrap gap-2">
        {items.map((item) => (
          <li
            key={item.label}
            data-pill=""
            data-arrive
            className={cn(
              "inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3.5 text-[12px] font-medium text-foreground sm:text-[13px]",
              well,
            )}
          >
            {item.icon && (
              <span className="grid size-5 shrink-0 place-items-center sm:size-6 [&>svg]:h-full [&>svg]:w-full">{item.icon}</span>
            )}
            {item.label}
          </li>
        ))}
      </PillGroup>
    </div>
  );
}

// ------------------------------------------
// Core — the node in the middle
// ------------------------------------------
export interface DataFlowCoreProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  subtitle?: string;
}

function Core({ title, subtitle, className, ...props }: DataFlowCoreProps) {
  return (
    <div
      data-flow="core"
      className={cn("relative flex flex-col items-center justify-center px-6 py-8 text-center sm:py-9", cardSurface, className)}
      {...props}
    >
      {/* A soft halo behind the node: the data is alive. */}
      <span
        aria-hidden
        className="dataflow-halo pointer-events-none absolute inset-x-6 -inset-y-3 -z-10 rounded-full bg-primary/10 blur-2xl animate-[dataflow-breathe_6s_ease-in-out_infinite]"
      />
      <span aria-hidden className="relative mb-3 flex size-2">
        <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/30 motion-reduce:animate-none" />
        <span className="relative size-2 rounded-full bg-emerald-500" />
      </span>
      <p data-arrive className="text-[1.25rem] font-semibold leading-none tracking-tight text-foreground sm:text-[1.5rem]">
        {title}
      </p>
      {subtitle && (
        <p data-arrive className="mt-2.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
          {subtitle}
        </p>
      )}
    </div>
  );
}

// ------------------------------------------
// Output — a result card on the right
// ------------------------------------------
export interface DataFlowOutputProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  /** e.g. "3,432 niches" */
  badge?: string;
  children?: React.ReactNode;
}

function Output({ title, badge, className, children, ...props }: DataFlowOutputProps) {
  return (
    <div data-flow="output" className={cn(cardSurface, "p-4 sm:p-5", className)} {...props}>
      <div className="flex items-center justify-between gap-3">
        <p data-arrive className="text-[13px] font-semibold tracking-tight text-foreground sm:text-sm">
          {title}
        </p>
        {badge && <Pill data-arrive>{badge}</Pill>}
      </div>
      {children && (
        <PillGroup data-flow-body pillClassName="rounded-2xl" className="mt-3 space-y-2">
          {children}
        </PillGroup>
      )}
    </div>
  );
}

// ------------------------------------------
// Root
// ------------------------------------------
export interface DataFlowProps extends React.HTMLAttributes<HTMLElement> {
  /** Small line over the heading. */
  eyebrow?: React.ReactNode;
  heading: React.ReactNode;
  /** Paragraph under the heading. Phrases listed in `highlights` are selected in it, iOS-style. */
  intro?: string;
  /** Phrases from `intro` to select — each is matched once, in order of appearance. */
  highlights?: string[];
  /** Colour of the travelling glow and any accent inside; defaults to the theme's primary. */
  accent?: string;
  /** Play the reveal when the section enters the viewport (default) or immediately. */
  reveal?: "in-view" | "immediate";
  children: React.ReactNode;
}

const isPart = (child: React.ReactNode, type: React.ElementType) =>
  React.isValidElement(child) && child.type === type;

function curve(from: Point, to: Point, vertical: boolean) {
  if (vertical) {
    const k = (to.y - from.y) / 2;
    return `M ${from.x} ${from.y} C ${from.x} ${from.y + k}, ${to.x} ${to.y - k}, ${to.x} ${to.y}`;
  }
  const k = (to.x - from.x) / 2;
  return `M ${from.x} ${from.y} C ${from.x + k} ${from.y}, ${to.x - k} ${to.y}, ${to.x} ${to.y}`;
}

/** A short line between stacked cards, with a soft dot drifting down it (below lg, where curves are hidden). */
function Spine({ active }: { active: boolean }) {
  return (
    <span aria-hidden className="relative block h-8 w-px bg-gradient-to-b from-transparent via-foreground/15 to-transparent lg:hidden">
      {active && (
        <span className="dataflow-spine absolute left-1/2 size-1.5 -translate-x-1/2 rounded-full bg-primary/70 blur-[1.5px] animate-[dataflow-spine_2.4s_cubic-bezier(0.22,1,0.36,1)_infinite]" />
      )}
    </span>
  );
}

export function DataFlow({
  eyebrow,
  heading,
  intro,
  highlights = [],
  accent,
  reveal = "in-view",
  className,
  style,
  children,
  ...props
}: DataFlowProps) {
  const all = React.Children.toArray(children);
  const sources = all.filter((c) => isPart(c, Source));
  const core = all.find((c) => isPart(c, Core));
  const outputs = all.filter((c) => isPart(c, Output));

  const sectionRef = useRef<HTMLElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(reveal === "immediate");
  const [linesReady, setLinesReady] = useState(false);
  // True once the client has mounted with motion allowed: parts then wait, hidden, for their turn.
  const [armed, setArmed] = useState(false);
  const reducedMotion = usePrefersReducedMotion();
  // With reduced motion the lines are simply there once the section is in view.
  const showLines = linesReady || (inView && reducedMotion);
  const [paths, setPaths] = useState<string[]>([]);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 0, h: 0 });

  // Hold the parts back until the section is on screen, before the first paint.
  useIsoLayoutEffect(() => {
    if (!reducedMotion) setArmed(true);
  }, [reducedMotion]);

  // Wait for the section before anything moves.
  useEffect(() => {
    if (inView) return;
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView]);

  // Measure the cards and lay curves between them. Runs again whenever the
  // board changes size, so the lines follow the layout. Declared before the
  // reveal so the first read sees the cards at rest, not mid-arrival.
  useIsoLayoutEffect(() => {
    const board = boardRef.current;
    if (!board) return;

    const measure = () => {
      const b = board.getBoundingClientRect();
      const coreEl = board.querySelector<HTMLElement>('[data-flow="core"]');
      if (!coreEl) return;
      const c = coreEl.getBoundingClientRect();
      const rel = (r: DOMRect) => ({
        left: r.left - b.left,
        right: r.right - b.left,
        top: r.top - b.top,
        bottom: r.bottom - b.top,
        cx: r.left - b.left + r.width / 2,
        cy: r.top - b.top + r.height / 2,
      });
      const cr = rel(c);
      const next: string[] = [];
      const GAP = 6;

      board.querySelectorAll<HTMLElement>('[data-flow="source"]').forEach((el) => {
        const r = rel(el.getBoundingClientRect());
        // Side by side: leave the card's right edge for the core's left. Stacked: drop from its bottom.
        const vertical = r.right > cr.left;
        next.push(
          vertical
            ? curve({ x: r.cx, y: r.bottom + GAP }, { x: cr.cx, y: cr.top - GAP }, true)
            : curve({ x: r.right + GAP, y: r.cy }, { x: cr.left - GAP, y: cr.cy }, false),
        );
      });
      board.querySelectorAll<HTMLElement>('[data-flow="output"]').forEach((el) => {
        const r = rel(el.getBoundingClientRect());
        const vertical = r.left < cr.right;
        next.push(
          vertical
            ? curve({ x: cr.cx, y: cr.bottom + GAP }, { x: r.cx, y: r.top - GAP }, true)
            : curve({ x: cr.right + GAP, y: cr.cy }, { x: r.left - GAP, y: r.cy }, false),
        );
      });
      setPaths(next);
      setSize({ w: b.width, h: b.height });
    };

    measure();
    if (typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(measure);
    ro.observe(board);
    return () => ro.disconnect();
  }, [sources.length, outputs.length]);

  // The one orchestrated moment: the heading, then sources, lines to the core,
  // the core, lines on, outputs. Each part blurs in, then its own cells follow
  // top to bottom. Holds still for reduced motion.
  useIsoLayoutEffect(() => {
    if (!inView) return;
    const section = sectionRef.current;
    const board = boardRef.current;
    if (!section || !board) return;
    if (window.matchMedia?.(REDUCED_MOTION).matches) return;

    // One timeline, as Web Animations sharing a start: each part waits out its
    // delay already at its starting pose (`backwards`), then eases home. Nothing
    // keeps a filter afterwards, so no layer is left behind.
    const animations: Animation[] = [];
    const play = (el: Element | null, from: Keyframe, delay: number, duration = 0.5) => {
      if (!el || typeof (el as HTMLElement).animate !== "function") return;
      animations.push(
        (el as HTMLElement).animate([{ opacity: 0, filter: "blur(10px)", ...from }, { opacity: 1, filter: "blur(0px)", transform: "none" }], {
          delay: delay * 1000,
          duration: duration * 1000,
          easing: POWER3_OUT,
          fill: "backwards",
        }),
      );
    };
    // A card, then its cells (title, count, chips, rows) 40 ms apart.
    const card = (el: HTMLElement, x: number, start: number) => {
      play(el, { transform: `translateX(${x}px)` }, start, 0.55);
      const cells = [
        ...Array.from(el.querySelectorAll("[data-arrive]")),
        ...Array.from(el.querySelectorAll(":scope > [data-flow-body] > :not([aria-hidden])")),
      ];
      cells.forEach((cell, k) => play(cell, { transform: "translateY(10px)" }, start + 0.16 + k * 0.04, 0.45));
    };

    section.querySelectorAll("[data-head] > *").forEach((el, i) => play(el, { transform: "translateY(14px)" }, i * 0.06));
    board.querySelectorAll<HTMLElement>('[data-flow="source"]').forEach((el, i) => card(el, -18, 0.3 + i * 0.06));
    const coreEl = board.querySelector<HTMLElement>('[data-flow="core"]');
    if (coreEl) card(coreEl, 0, 0.8);
    board.querySelectorAll<HTMLElement>('[data-flow="output"]').forEach((el, i) => card(el, 18, 1.15 + i * 0.06));
    // The core scales in from slightly small, on top of the blur.
    if (coreEl) {
      animations.push(
        coreEl.animate({ transform: ["scale(0.94)", "none"] }, { delay: 800, duration: 600, easing: POWER3_OUT, fill: "backwards" }),
      );
    }

    const lines = window.setTimeout(() => setLinesReady(true), 450);
    return () => {
      window.clearTimeout(lines);
      animations.forEach((a) => a.cancel());
    };
  }, [inView]);

  const sourceCount = sources.length;

  // Turn the highlight phrases into character ranges; a phrase that is not in
  // the text is skipped rather than throwing.
  const ranges: [number, number][] = [];
  if (intro) {
    let from = 0;
    for (const phrase of highlights) {
      const at = intro.indexOf(phrase, from);
      if (at === -1) continue;
      ranges.push([at, at + phrase.length]);
      from = at + phrase.length;
    }
  }

  const waiting = armed && !inView;
  const spinesRun = inView && !reducedMotion;

  return (
    <section
      ref={sectionRef}
      data-dataflow=""
      className={cn("w-full text-foreground", className)}
      style={accent ? ({ ...style, "--primary": accent } as React.CSSProperties) : style}
      {...props}
    >
      <style>{KEYFRAMES}</style>

      {(eyebrow || heading || intro) && (
        <header data-head className="mx-auto max-w-2xl px-4 pb-8 pt-10 text-center sm:px-6 sm:pb-12 sm:pt-14">
          {eyebrow && (
            <p className={cn("text-[11px] font-medium uppercase tracking-[0.12em] text-muted-foreground sm:text-[13px]", waiting && "opacity-0")}>
              {eyebrow}
            </p>
          )}
          <h2
            className={cn(
              "mt-3 font-sans text-[1.75rem] font-medium leading-[1.08] tracking-[-0.03em] sm:text-[2.25rem] lg:text-[2.75rem]",
              waiting && "opacity-0",
            )}
          >
            {heading}
          </h2>
          {intro && (
            <div className={waiting ? "opacity-0" : undefined}>
              <AppleSelect
                text={intro}
                selection={ranges}
                animate={inView}
                className="mx-auto mt-4 max-w-[38rem] text-[14.5px] leading-[1.75] text-foreground/65 sm:mt-5 sm:text-[17px] sm:leading-[1.85] [&_mark]:font-semibold [&_mark]:text-foreground"
              />
            </div>
          )}
        </header>
      )}

      <div className="mx-auto max-w-7xl px-4 pb-10 pt-4 sm:px-8 sm:pb-16 sm:pt-8">
        <Flowchart layout="fluid" initialActivePath="flow" color="primary">
          <div
            ref={boardRef}
            className={cn(
              "relative grid grid-cols-1 gap-y-3 lg:grid-cols-[minmax(0,1fr)_13rem_minmax(0,1fr)] lg:gap-x-12 lg:gap-y-0 xl:grid-cols-[minmax(0,1fr)_15.5rem_minmax(0,1fr)] xl:gap-x-24 2xl:gap-x-28",
              // Parts wait, hidden, until their turn in the reveal.
              waiting && "[&_[data-flow]]:opacity-0",
            )}
          >
            {size.w > 0 && showLines && (
              <FlowCanvas
                width={size.w}
                height={size.h}
                viewBox={`0 0 ${size.w} ${size.h}`}
                preserveAspectRatio="none"
                // Under the cards: if a curve ever crosses one it disappears behind it.
                className="z-0 hidden overflow-visible lg:block"
              >
                {paths.map((d, i) => (
                  <FlowConnection
                    key={i}
                    id="flow"
                    path={d}
                    flowDash="22 120"
                    drawDuration={i < sourceCount ? 0.7 : 0.8}
                    className="text-foreground/10"
                  />
                ))}
              </FlowCanvas>
            )}

            <div className="relative z-10 flex flex-col justify-center gap-3 sm:gap-4">{sources}</div>

            {/* Below lg the columns stack; short spines stand in for the curves. */}
            <div className="relative z-10 flex flex-col items-center justify-center gap-1 lg:gap-0">
              <Spine active={spinesRun} />
              <div className="w-full max-w-[15.5rem]">{core}</div>
              <Spine active={spinesRun} />
            </div>

            <div className="relative z-10 flex flex-col justify-center gap-3 sm:gap-4">{outputs}</div>
          </div>
        </Flowchart>
      </div>
    </section>
  );
}

DataFlow.Source = Source;
DataFlow.Core = Core;
DataFlow.Output = Output;
DataFlow.Pill = Pill;
DataFlow.Tag = Tag;
DataFlow.Row = Row;

export default DataFlow;
