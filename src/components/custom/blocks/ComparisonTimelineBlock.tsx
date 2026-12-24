"use client";

import { FlagIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Minus, X } from "lucide-react";
import React, {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type CSSProperties,
  type ReactNode,
} from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** One piece of work a lane has to do before it can launch. */
export interface ComparisonStep {
  id: string;
  /** Full name, shown on the hover card. */
  label: string;
  /** A name that fits a small block on the timeline. Defaults to `label`. */
  short?: string;
  /** One line on what it is, shown on the hover card. */
  description?: string;
  /** What this lane gives you of it, shown on the hover card: "Not included", "Only user and admin roles". */
  note?: string;
  icon?: ComponentType<{ className?: string }>;
  /** How long it takes, in hours. */
  duration: number;
  /** In the phone table: nothing of it is provided, or only part of it. Default `"missing"`. */
  coverage?: "missing" | "partial";
}

/** One competitor: the steps it leaves for you to build, in order, before you can launch. */
export interface ComparisonLane {
  id: string;
  name: string;
  /** The lane's logo or mark. Defaults to the name's initials. */
  mark?: ReactNode;
  /** Any CSS colour that tints the lane's blocks. Defaults to a chart colour. */
  color?: string;
  steps: ComparisonStep[];
}

/** The lane that launches on day one, then keeps going with your own product. */
export interface ComparisonOurs {
  name: string;
  mark?: ReactNode;
  /** The label on the long bar. */
  label?: string;
  /** Moments along the bar, `at` as a share (0–1) of the whole timeline. */
  milestones?: { at: number; label: string }[];
}

/** Every word the section prints. `{task}`, `{weeks}`, `{time}` and `{week}` are filled in. */
export interface ComparisonTimelineLabels {
  day: string;
  dayCaption: string;
  start: string;
  week: string;
  launch: string;
  /** "Still on the {task}." */
  building: string;
  /** "Launched after about {weeks} weeks." */
  launched: string;
  oursStart: string;
  /** "Live with users for {time}." */
  oursLive: string;
  /** On a finished lane: "Launched at week {week}". */
  live: string;
  tableCaption: string;
  tableFeature: string;
  tableTotal: string;
  tableOursTotal: string;
  missing: string;
  partial: string;
  included: string;
}

const DEFAULT_LABELS: ComparisonTimelineLabels = {
  day: "Day",
  dayCaption: "of full-time building",
  start: "Start",
  week: "wk",
  launch: "Launch",
  building: "Still building the {task}.",
  launched: "Launched after about {weeks} weeks.",
  oursStart: "Launched on day one.",
  oursLive: "Live with users for {time}.",
  live: "Launched at week {week}",
  tableCaption: "What each option leaves for you to build, and the time until launch",
  tableFeature: "Still to build",
  tableTotal: "Until launch",
  tableOursTotal: "Day 1",
  missing: "Not included",
  partial: "Part of it",
  included: "Included",
};

export interface ComparisonTimelineProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "title"> {
  lanes: ComparisonLane[];
  ours: ComparisonOurs;
  eyebrow?: ReactNode;
  title?: ReactNode;
  /** A second line under the title, in the brand colour. */
  highlight?: ReactNode;
  description?: ReactNode;
  /** Under the chart: a footnote, a call-to-action button. */
  footer?: ReactNode;
  /** Hours in one ruler division (a working week). Default 40. */
  weekHours?: number;
  /** Hours in one counted day. Default 8. */
  dayHours?: number;
  /** How far the reader scrolls while the section is pinned: any CSS length. Default `"180svh"`. */
  runway?: string;
  /** Height of the pinned stage: set it to the height of the scrolling viewport. Default `"100svh"`. */
  stageHeight?: string;
  /** Override any of the printed words. */
  labels?: Partial<ComparisonTimelineLabels>;
}

/* ───────────────────────── maths ───────────────────────── */

type Placed = { step: ComparisonStep; from: number };
type PlacedLane = ComparisonLane & { placed: Placed[]; hours: number };

type LaneReadout = { id: string; name: string; text: string; active: number };
type Readout = { lanes: LaneReadout[]; ours: string };

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const SURFACE =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const TRAY =
  "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** "Admin dashboard" → "admin dashboard", leaving acronyms such as 2FA alone. */
const lowerFirst = (text: string) =>
  /^[A-Z][a-z]/.test(text) ? text.charAt(0).toLowerCase() + text.slice(1) : text;

const toneOf = (lane: ComparisonLane, index: number): CSSProperties =>
  ({ "--tone": lane.color ?? `var(--chart-${(index % 5) + 1})` }) as CSSProperties;

function place(lanes: ComparisonLane[]): PlacedLane[] {
  return lanes.map((lane) => {
    let hours = 0;
    const placed = lane.steps.map((step) => {
      const entry = { step, from: hours };
      hours += step.duration;
      return entry;
    });
    return { ...lane, placed, hours };
  });
}

function readoutFor(
  lanes: PlacedLane[],
  hours: number,
  weekHours: number,
  dayHours: number,
  labels: ComparisonTimelineLabels,
): Readout {
  const out = lanes.map((lane) => {
    const active = lane.placed.findIndex(
      (p) => hours < p.from + p.step.duration,
    );
    const text =
      active === -1
        ? labels.launched.replace("{weeks}", String(Math.round(lane.hours / weekHours)))
        : labels.building.replace("{task}", lowerFirst(lane.placed[active]!.step.label));
    return { id: lane.id, name: lane.name, text, active };
  });

  let ours = labels.oursStart;
  if (hours >= dayHours) {
    const w = Math.floor(hours / weekHours);
    const d = Math.floor(hours / dayHours);
    const time =
      w >= 1 ? `${w} week${w === 1 ? "" : "s"}` : `${d} day${d === 1 ? "" : "s"}`;
    ours = labels.oursLive.replace("{time}", time);
  }
  return { lanes: out, ours };
}

const sameReadout = (a: Readout, b: Readout) =>
  a.ours === b.ours &&
  a.lanes.every((l, i) => l.text === b.lanes[i]?.text && l.active === b.lanes[i]?.active);

const blockState = (index: number, active: number) =>
  index < active || active === -1 ? "done" : index === active ? "active" : "todo";

/** The nearest ancestor that scrolls, or `undefined` for the window. */
function findScroller(el: HTMLElement): HTMLElement | undefined {
  let node = el.parentElement;
  while (node && node !== document.body) {
    const { overflowY } = getComputedStyle(node);
    if (/(auto|scroll|overlay)/.test(overflowY) && node.scrollHeight > node.clientHeight) {
      return node;
    }
    node = node.parentElement;
  }
  return undefined;
}

/* ───────────────────────── component ───────────────────────── */

/**
 * Several options launched side by side on one time axis, driven by scroll. The section pins while the reader scrolls
 * through it: a playhead crosses a ruler of weeks, each competitor's lane fills block by block with the work it leaves
 * out, and your own lane, launched on day zero, fills with the product you ship. Phones get a comparison table instead,
 * and reduced motion shows the finished timeline without pinning.
 */
export const ComparisonTimeline = React.forwardRef<
  HTMLDivElement,
  ComparisonTimelineProps
>(function ComparisonTimeline(
  {
    lanes: lanesProp,
    ours,
    eyebrow,
    title,
    highlight,
    description,
    footer,
    weekHours = 40,
    dayHours = 8,
    runway = "180svh",
    stageHeight = "100svh",
    labels: labelsProp,
    className,
    ...props
  },
  ref,
) {
  const labels = useMemo(() => ({ ...DEFAULT_LABELS, ...labelsProp }), [labelsProp]);
  const lanes = useMemo(() => place(lanesProp), [lanesProp]);
  const total = Math.max(1, ...lanes.map((l) => l.hours));
  const weeksOf = (hours: number) => Math.round(hours / weekHours);
  const ticks = Array.from({ length: Math.floor(total / weekHours) + 1 }, (_, week) => ({
    week,
    at: ((week * weekHours) / total) * 100,
  }));

  const outerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const spacerRef = useRef<HTMLDivElement>(null);
  const [readout, setReadout] = useState<Readout>(() =>
    readoutFor(lanes, 0, weekHours, dayHours, labels),
  );

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const stage = stageRef.current;
    const spacer = spacerRef.current;
    if (!outer || !stage || !spacer) return;

    const el = <T extends Element>(sel: string) =>
      Array.from(stage.querySelectorAll<T & HTMLElement>(sel));
    const clips = el("[data-ct-clip]");
    const pops = el("[data-ct-pop]");
    const head = stage.querySelector<HTMLElement>("[data-ct-head]");
    const weeksText = stage.querySelector<HTMLElement>("[data-ct-weeks]");
    const dayText = stage.querySelector<HTMLElement>("[data-ct-day]");
    const num = (node: HTMLElement, key: string) => Number(node.dataset[key]);

    const apply = (progress: number) => {
      // A short hold at both ends, so the start and the finished timeline each get a moment.
      const t = clamp01((progress - 0.08) / 0.8);
      const hours = t * total;

      if (head) head.style.left = `${t * 100}%`;
      if (weeksText) weeksText.textContent = `${(hours / weekHours).toFixed(1)} ${labels.week}`;
      if (dayText) dayText.textContent = String(Math.round(hours / dayHours));

      for (const node of clips) {
        const part = clamp01((hours - num(node, "from")) / num(node, "len"));
        node.style.clipPath = `inset(0 ${(1 - part) * 100}% 0 0)`;
      }
      for (const node of pops) {
        const part = clamp01((hours - num(node, "from")) / num(node, "len"));
        node.style.opacity = String(part);
        if (node.dataset.scale) node.style.scale = String(0.6 + 0.4 * part);
      }

      const next = readoutFor(lanes, hours, weekHours, dayHours, labels);
      setReadout((prev) => (sameReadout(prev, next) ? prev : next));
    };

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      apply(1 / 0.88 + 0.08); // finished
      return;
    }
    apply(0);

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: outer,
        scroller: findScroller(outer),
        start: "top top",
        end: "bottom bottom",
        invalidateOnRefresh: true,
        onUpdate: (self) => apply(self.progress),
        onRefresh: (self) => apply(self.progress),
      });
    }, outer);
    return () => ctx.revert();
  }, [lanes, labels, total, weekHours, dayHours]);

  const active = readout.lanes.map((l) => l.active);

  return (
    <div
      ref={ref}
      className={cn("relative w-full text-foreground", className)}
      {...props}
    >
      {(eyebrow || title || highlight || description) && (
        <header className="mx-auto mb-2 flex max-w-3xl flex-col items-center gap-4 px-4 pt-10 text-center md:pt-16">
          {eyebrow && (
            <span className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary">
              {eyebrow}
            </span>
          )}
          {(title || highlight) && (
            <h2 className="text-balance text-3xl font-semibold tracking-tight md:text-5xl">
              {title}
              {highlight && (
                <>
                  {title && " "}
                  <span className="text-primary">{highlight}</span>
                </>
              )}
            </h2>
          )}
          {description && (
            <p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground md:text-base">
              {description}
            </p>
          )}
        </header>
      )}

      {/* Phones: no scrubbing, no pinned scroll. */}
      <div className="px-4 md:hidden">
        <Table lanes={lanes} ours={ours} labels={labels} weeksOf={weeksOf} />
        {footer && <div className="mt-6 flex flex-col items-center gap-5 text-center">{footer}</div>}
      </div>

      {/* Tablets and up: the pinned, scroll-driven chart. */}
      <div
        ref={outerRef}
        className="relative px-4 max-md:hidden md:px-8"
        style={{ "--ct-runway": runway, "--ct-stage": stageHeight } as CSSProperties}
      >
        <div
          ref={stageRef}
          className="flex flex-col justify-center gap-8 pt-12 pb-10 motion-safe:sticky motion-safe:top-0 motion-safe:min-h-(--ct-stage) md:gap-10"
        >
          <Summary lanes={lanes} ours={ours} labels={labels} weeksOf={weeksOf} />

          {/* Readout: the day count, and one line per lane on what it is doing now. */}
          <div aria-hidden className="grid items-end gap-x-12 gap-y-5 md:grid-cols-[auto_minmax(0,1fr)]">
            <p className="flex items-baseline gap-3">
              <span className="text-[clamp(1.25rem,1rem+1vw,1.75rem)] font-medium text-muted-foreground">
                {labels.day}
              </span>
              <span
                data-ct-day
                className="min-w-[2ch] text-[clamp(4.5rem,2.6rem+7vw,9rem)] font-medium leading-[0.8] tracking-[-0.05em] tabular-nums"
              >
                0
              </span>
              <span className="hidden max-w-[9ch] text-sm leading-snug text-muted-foreground sm:block">
                {labels.dayCaption}
              </span>
            </p>
            <div className="flex flex-col gap-2.5 md:border-l md:border-border md:pb-3 md:pl-10">
              {readout.lanes.map((l, i) => (
                <LaneLine key={l.id} lane={lanes[i]!} index={i} text={l.text} />
              ))}
              <LaneLine ours={ours} text={readout.ours} />
            </div>
          </div>

          {/* Chart */}
          <div
            aria-hidden
            className="grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 gap-y-3 lg:grid-cols-[9rem_minmax(0,1fr)]"
            style={{
              gridTemplateRows: `1.75rem repeat(${lanes.length + 1}, 4.5rem)`,
            }}
          >
            {lanes.map((lane, i) => (
              <LaneName key={lane.id} name={lane.name} mark={lane.mark} style={{ gridColumn: 1, gridRow: i + 2 }} />
            ))}
            <LaneName
              ours
              name={ours.name}
              mark={ours.mark}
              style={{ gridColumn: 1, gridRow: lanes.length + 2 }}
            />

            {/* Ruler */}
            <div className="relative col-start-2 row-start-1">
              {ticks.map((t) => (
                <span
                  key={t.week}
                  className="absolute bottom-0 -translate-x-1/2 whitespace-nowrap text-xs tabular-nums text-muted-foreground first:translate-x-0"
                  style={{ left: `${t.at}%` }}
                >
                  {t.week === 0 ? labels.start : `${t.week} ${labels.week}`}
                </span>
              ))}
            </div>

            {/* Track: every lane, the week lines, the elapsed wash and the playhead. */}
            <div
              className="relative col-start-2"
              style={{ gridRow: `2 / span ${lanes.length + 1}` }}
            >
              <div
                className="absolute inset-0 grid gap-y-3"
                style={{ gridTemplateRows: `repeat(${lanes.length + 1}, minmax(0,1fr))` }}
              >
                {lanes.map((lane, i) => (
                  <Track
                    key={lane.id}
                    lane={lane}
                    index={i}
                    total={total}
                    active={active[i] ?? 0}
                    labels={labels}
                    weeksOf={weeksOf}
                  />
                ))}
                <OursTrack ours={ours} total={total} labels={labels} />
              </div>

              {ticks.slice(1).map((t) => (
                <span
                  key={t.week}
                  className="pointer-events-none absolute inset-y-0 w-px bg-foreground/[0.07]"
                  style={{ left: `${t.at}%` }}
                />
              ))}

              <span
                data-ct-head
                className="pointer-events-none absolute -inset-y-3 z-20 w-0"
                style={{ left: 0 }}
              >
                <span className="absolute inset-y-0 -left-px w-0.5 rounded-full bg-primary" />
                <span
                  className={cn(
                    "absolute -top-6 left-0 -translate-x-1/2 whitespace-nowrap rounded-full bg-primary px-2 py-0.5 text-[11px] font-medium tabular-nums text-primary-foreground",
                    SURFACE,
                  )}
                >
                  <span data-ct-weeks>{`0.0 ${labels.week}`}</span>
                </span>
              </span>
            </div>
          </div>

          {footer && (
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:justify-between">
              {footer}
            </div>
          )}
        </div>
        <div
          ref={spacerRef}
          aria-hidden
          className="h-0 motion-safe:h-(--ct-runway)"
        />
      </div>
    </div>
  );
});

ComparisonTimeline.displayName = "ComparisonTimeline";

/* ───────────────────────── parts ───────────────────────── */

/** A lane's mark: the supplied logo or the name's initials. */
function Chip({
  mark,
  name,
  ours,
  className,
}: {
  mark?: ReactNode;
  name: string;
  ours?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid size-7 shrink-0 place-items-center overflow-hidden rounded-[0.65rem] text-[11px] font-semibold tracking-tight",
        ours
          ? "bg-primary text-primary-foreground"
          : "bg-card p-1 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_6px_14px_-8px_rgba(0,0,0,0.2)]",
        className,
      )}
    >
      {mark ?? name.slice(0, 2).toUpperCase()}
    </span>
  );
}

/** One lane's line in the readout; the text slides in when it changes. */
function LaneLine({
  lane,
  index = 0,
  ours,
  text,
}: {
  lane?: PlacedLane;
  index?: number;
  ours?: ComparisonOurs;
  text: string;
}) {
  const name = ours ? ours.name : lane!.name;
  const mark = ours ? ours.mark : lane!.mark;
  const textRef = useRef<HTMLSpanElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const node = textRef.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const tween = gsap.fromTo(
      node,
      { opacity: 0, y: 10, filter: "blur(4px)" },
      { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.35, ease: "power3.out", clearProps: "filter,transform" },
    );
    return () => {
      tween.kill();
    };
  }, [text]);

  return (
    <p className="flex items-start gap-3 text-[clamp(1rem,0.9rem+0.45vw,1.3rem)] leading-snug" style={lane ? toneOf(lane, index) : undefined}>
      <Chip mark={mark} name={name} ours={!!ours} className="mt-[-0.1em] size-6 rounded-lg p-[3px]" />
      <span className="min-w-0">
        <span className={cn("font-medium", ours ? "text-primary" : "text-foreground")}>{name}</span>
        <span ref={textRef} className="ml-2 inline-block align-top text-muted-foreground">
          {text}
        </span>
      </span>
    </p>
  );
}

function LaneName({
  name,
  mark,
  ours,
  style,
}: {
  name: string;
  mark?: ReactNode;
  ours?: boolean;
  style: CSSProperties;
}) {
  return (
    <span
      className={cn(
        "flex items-center gap-2.5 text-sm font-medium",
        ours ? "text-primary" : "text-foreground",
      )}
      style={style}
    >
      <Chip mark={mark} name={name} ours={ours} className="hidden md:grid" />
      <span className="truncate max-md:block md:max-lg:sr-only">{name}</span>
    </span>
  );
}

/** One competitor's lane: the work it leaves out, its launch flag, and the stretch it is live afterwards. */
function Track({
  lane,
  index,
  total,
  active,
  labels,
  weeksOf,
}: {
  lane: PlacedLane;
  index: number;
  total: number;
  active: number;
  labels: ComparisonTimelineLabels;
  weeksOf: (hours: number) => number;
}) {
  const end = (lane.hours / total) * 100;
  const popFrom = lane.hours - total * 0.02;

  return (
    <div className="relative rounded-2xl bg-muted/60" style={toneOf(lane, index)}>
      {lane.placed.map((p, i) => (
        <Block
          key={p.step.id}
          placed={p}
          total={total}
          state={blockState(i, active)}
        />
      ))}

      {end < 100 && (
        <div
          data-ct-pop
          data-from={popFrom}
          data-len={total * 0.02}
          className="absolute inset-y-0 flex items-center justify-center px-3 opacity-0"
          style={{ left: `${end}%`, width: `${100 - end}%` }}
        >
          <span className="flex items-center gap-1.5 text-center text-xs font-medium text-foreground">
            <span className="size-1.5 shrink-0 rounded-full bg-chart-2" />
            {labels.live.replace("{week}", String(weeksOf(lane.hours)))}
          </span>
        </div>
      )}

      {/* Raised when the playhead reaches the end of the lane's work. */}
      <span
        aria-hidden
        data-ct-pop
        data-scale="1"
        data-from={popFrom}
        data-len={total * 0.02}
        className={cn(
          "absolute top-0 z-10 grid size-6 -translate-y-1/2 place-items-center rounded-full bg-card text-chart-2 opacity-0 ring-2 ring-background",
          SURFACE,
          end >= 97 ? "-translate-x-full" : "-translate-x-1/2",
        )}
        style={{ left: `${end}%` }}
      >
        <FlagIcon className="size-3" />
      </span>
    </div>
  );
}

/** One piece of work: a tile that fills with its lane's tone as the playhead crosses it. */
function Block({
  placed,
  total,
  state,
}: {
  placed: Placed;
  total: number;
  state: "todo" | "active" | "done";
}) {
  const { step, from } = placed;
  const start = (from / total) * 100;
  const len = (step.duration / total) * 100;
  const Icon = step.icon;
  // The narrowest tiles keep only their icon; the name is on the hover card.
  const roomy = len >= 13;
  const align = start + len > 80 ? "end" : start < 12 ? "start" : "center";

  return (
    <div
      className="group absolute inset-y-0 p-1 hover:z-30"
      style={{ left: `${start}%`, width: `${len}%` }}
    >
      <Card step={step} align={align} />
      <div
        className={cn(
          "relative flex h-full items-center gap-2 overflow-hidden rounded-xl px-2 transition-[background-color,box-shadow] duration-500",
          SOFT,
          !roomy && "justify-center px-0",
          state === "todo" ? "bg-card/60" : cn("bg-card", SURFACE),
        )}
      >
        <span
          data-ct-clip
          data-from={from}
          data-len={step.duration}
          className="absolute inset-0 bg-[color-mix(in_oklab,var(--tone)_8%,transparent)]"
        />
        {Icon && (
          <span
            className={cn(
              "relative grid size-6 shrink-0 place-items-center rounded-lg transition-colors duration-500",
              SOFT,
              state === "todo"
                ? "bg-muted text-muted-foreground"
                : "bg-[color-mix(in_oklab,var(--tone)_22%,transparent)] text-foreground",
            )}
          >
            <Icon className="size-3.5" />
          </span>
        )}
        {roomy && (
          <span className="relative flex min-w-0 flex-col gap-0.5">
            <span
              className={cn(
                "min-w-0 truncate text-[13px] font-medium leading-tight transition-colors duration-500",
                SOFT,
                state === "todo" ? "text-muted-foreground" : "text-foreground",
              )}
            >
              {step.short ?? step.label}
            </span>
            <span className="text-xs leading-none tabular-nums text-muted-foreground">
              {step.duration}h
            </span>
          </span>
        )}
      </div>
    </div>
  );
}

/** On hover: the full name, a line on what it does, and what the lane gives you of it. */
function Card({
  step,
  align,
}: {
  step: ComparisonStep;
  align: "start" | "center" | "end";
}) {
  const Icon = step.icon;
  return (
    <span
      className={cn(
        "pointer-events-none absolute bottom-full mb-2 w-64 translate-y-2 rounded-[1.25rem] bg-popover p-3.5 text-popover-foreground opacity-0 blur-[6px] transition-[opacity,transform,filter] duration-500 motion-reduce:transition-none",
        SOFT,
        TRAY,
        "group-hover:translate-y-0 group-hover:opacity-100 group-hover:blur-none",
        align === "start" ? "left-0" : align === "end" ? "right-0" : "left-1/2 -translate-x-1/2",
      )}
    >
      <span className="flex items-center justify-between gap-3">
        <span className="flex items-center gap-2 text-sm font-medium text-foreground">
          {Icon && (
            <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-[color-mix(in_oklab,var(--tone)_22%,transparent)]">
              <Icon className="size-3.5" />
            </span>
          )}
          {step.label}
        </span>
        <span className="text-xs tabular-nums text-muted-foreground">~{step.duration}h</span>
      </span>
      {step.description && (
        <span className="mt-1.5 block text-xs leading-relaxed text-muted-foreground">
          {step.description}
        </span>
      )}
      {step.note && (
        <span className="mt-2.5 block rounded-xl bg-muted/50 px-2.5 py-2 text-[11px] leading-snug text-muted-foreground">
          {step.note}
        </span>
      )}
    </span>
  );
}

/** Your lane: launched at zero, then one long run of your own product, filling with the playhead. */
function OursTrack({
  ours,
  total,
  labels,
}: {
  ours: ComparisonOurs;
  total: number;
  labels: ComparisonTimelineLabels;
}) {
  return (
    <div className="relative">
      <div className="absolute inset-0 overflow-hidden rounded-2xl bg-primary/10 shadow-[0_18px_40px_-24px_color-mix(in_oklab,var(--primary)_65%,transparent)]">
        <span
          data-ct-clip
          data-from={0}
          data-len={total}
          className="absolute inset-0 bg-primary"
        />
        <span className="absolute bottom-3 left-3 flex items-center gap-2 text-[13px] font-medium text-primary-foreground">
          <span className="flex items-center gap-1 rounded-full bg-card/95 px-2 py-0.5 text-[11px] font-medium text-primary">
            <FlagIcon className="size-3" />
            {labels.launch}
          </span>
          {ours.label && (
            <span
              data-ct-pop
              data-from={total * 0.06 * 1.0}
              data-len={total * 0.1}
              className="opacity-0"
            >
              {ours.label}
            </span>
          )}
        </span>
      </div>

      {ours.milestones?.map((m) => (
        <span
          key={m.label}
          data-ct-pop
          data-scale="1"
          data-from={m.at * total}
          data-len={6}
          className={cn(
            "absolute top-2.5 z-10 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-card/95 px-2.5 py-1 text-foreground opacity-0",
            SURFACE,
          )}
          style={{ left: `${m.at * 100}%` }}
        >
          <span className="size-1.5 shrink-0 rounded-full bg-primary" />
          <span className="whitespace-nowrap text-xs font-medium">{m.label}</span>
        </span>
      ))}
    </div>
  );
}

/** The whole story in words, for screen readers (the chart itself is hidden from them). */
function Summary({
  lanes,
  ours,
  labels,
  weeksOf,
}: {
  lanes: PlacedLane[];
  ours: ComparisonOurs;
  labels: ComparisonTimelineLabels;
  weeksOf: (hours: number) => number;
}) {
  return (
    <p className="sr-only">
      {lanes.map((lane) => (
        <span key={lane.id}>
          {lane.name}: about {lane.hours} hours ({weeksOf(lane.hours)} weeks) before launch:{" "}
          {lane.steps
            .map((s) => `${s.label}${s.note ? ` (${s.note})` : ""}, about ${s.duration} hours`)
            .join("; ")}
          .{" "}
        </span>
      ))}
      {ours.name}: {labels.oursStart}
    </p>
  );
}

/* ───────────────────────── phone table ───────────────────────── */

const MARK = {
  missing: { icon: X, className: "bg-muted text-muted-foreground" },
  partial: { icon: Minus, className: "bg-chart-4/20 text-foreground" },
  included: { icon: Check, className: "bg-chart-2/20 text-foreground" },
} as const;

/** One row per piece of work, one column per option, the hours it would cost you, and the time to launch at the foot. */
function Table({
  lanes,
  ours,
  labels,
  weeksOf,
}: {
  lanes: PlacedLane[];
  ours: ComparisonOurs;
  labels: ComparisonTimelineLabels;
  weeksOf: (hours: number) => number;
}) {
  const rows = useMemo(() => {
    const seen = new Map<string, ComparisonStep>();
    for (const lane of lanes)
      for (const step of lane.steps) if (!seen.has(step.id)) seen.set(step.id, step);
    return Array.from(seen.values());
  }, [lanes]);

  const head = (name: string, mark: ReactNode, isOurs?: boolean) => (
    <span className="flex flex-col items-center gap-1.5">
      <Chip mark={mark} name={name} ours={isOurs} className="size-8" />
      <span
        className={cn(
          "w-full truncate text-center text-[10px] font-medium leading-none tracking-tight",
          isOurs ? "text-primary" : "text-foreground",
        )}
      >
        {name}
      </span>
    </span>
  );

  const cell = (kind: keyof typeof MARK, note?: string, hours?: number) => {
    const { icon: Icon, className } = MARK[kind];
    return (
      <span className="flex flex-col items-center gap-1">
        <span aria-hidden className={cn("grid size-6 place-items-center rounded-full", className)}>
          <Icon className="size-3.5" strokeWidth={2.5} />
        </span>
        <span className="sr-only">
          {note ?? labels[kind]}
          {hours ? `, about ${hours} hours to build` : ""}
        </span>
        {hours ? (
          <span aria-hidden className="text-[11px] leading-none tabular-nums text-muted-foreground">
            {hours}h
          </span>
        ) : null}
      </span>
    );
  };

  const colWidth = "w-[3.75rem]";

  return (
    <div className="flex flex-col gap-6 pt-10 pb-4">
      <div className={cn("overflow-hidden rounded-3xl bg-card", SURFACE)}>
        <table className="w-full table-fixed border-collapse text-left">
          <caption className="sr-only">{labels.tableCaption}</caption>
          <colgroup>
            <col />
            {lanes.map((l) => (
              <col key={l.id} className={colWidth} />
            ))}
            <col className={colWidth} />
          </colgroup>
          <thead>
            <tr>
              <th scope="col" className="px-4 pt-5 pb-3 align-bottom text-xs font-medium text-muted-foreground">
                {labels.tableFeature}
              </th>
              {lanes.map((l) => (
                <th key={l.id} scope="col" className="px-0.5 pt-5 pb-3 align-bottom">
                  {head(l.name, l.mark)}
                </th>
              ))}
              <th scope="col" className="bg-primary/[0.06] px-0.5 pt-5 pb-3 align-bottom">
                {head(ours.name, ours.mark, true)}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const Icon = row.icon;
              return (
                <tr key={row.id} className="border-t border-border/70">
                  <th scope="row" className="py-3 pr-1 pl-4 align-middle font-normal">
                    <span className="flex items-center gap-2.5">
                      {Icon && (
                        <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-muted text-muted-foreground">
                          <Icon className="size-3.5" />
                        </span>
                      )}
                      <span className="min-w-0 text-pretty text-[13px] font-medium leading-tight text-foreground">
                        {row.short ?? row.label}
                      </span>
                    </span>
                  </th>
                  {lanes.map((l) => {
                    const step = l.steps.find((s) => s.id === row.id);
                    return (
                      <td key={l.id} className="px-0.5 py-3 text-center align-middle">
                        {step
                          ? cell(step.coverage ?? "missing", step.note, step.duration)
                          : cell("included")}
                      </td>
                    );
                  })}
                  <td className="bg-primary/[0.06] px-0.5 py-3 text-center align-middle">
                    {cell("included")}
                  </td>
                </tr>
              );
            })}
          </tbody>
          <tfoot>
            <tr className="border-t border-border">
              <th scope="row" className="px-4 py-4 text-left align-middle">
                <span className="block text-[13px] font-medium leading-tight text-foreground">
                  {labels.tableTotal}
                </span>
                <span className="mt-0.5 block text-[11px] leading-tight text-muted-foreground">
                  {labels.dayCaption}
                </span>
              </th>
              {lanes.map((l) => (
                <td key={l.id} className="px-0.5 py-4 text-center align-middle">
                  <span className="block text-[1.375rem] font-medium leading-none tracking-[-0.03em] tabular-nums text-foreground">
                    {weeksOf(l.hours)}
                  </span>
                  <span className="mt-1 block text-[11px] leading-none text-muted-foreground">
                    {labels.week}
                  </span>
                </td>
              ))}
              <td className="bg-primary/[0.06] px-0.5 py-4 text-center align-middle">
                <span className="block text-[1.375rem] font-medium leading-none tracking-[-0.03em] text-primary">
                  {labels.tableOursTotal}
                </span>
                <span className="mt-1 block text-[11px] leading-none text-primary/80">
                  {labels.launch}
                </span>
              </td>
            </tr>
          </tfoot>
        </table>
      </div>

      <ul aria-hidden className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
        {(["missing", "partial", "included"] as const).map((kind) => {
          const { icon: Icon, className } = MARK[kind];
          return (
            <li key={kind} className="flex items-center gap-1.5">
              <span className={cn("grid size-4 place-items-center rounded-full", className)}>
                <Icon className="size-2.5" strokeWidth={3} />
              </span>
              {labels[kind]}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
