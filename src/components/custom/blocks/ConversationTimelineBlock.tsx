"use client";

import { useHoverPill } from "@/lib/animate";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";
const subscribeReducedMotion = (onChange: () => void) => {
  const mq = window.matchMedia(REDUCED_MOTION);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
/** The visitor's reduced-motion preference; false while server-rendering. */
const useReducedMotion = () =>
  useSyncExternalStore(
    subscribeReducedMotion,
    () => window.matchMedia(REDUCED_MOTION).matches,
    () => false,
  );

const NO_HOVER = "(hover: none)";
const subscribeNoHover = (onChange: () => void) => {
  const mq = window.matchMedia(NO_HOVER);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
/** True on touch-only devices, which have no hover; false while server-rendering. */
const useNoHover = () =>
  useSyncExternalStore(
    subscribeNoHover,
    () => window.matchMedia(NO_HOVER).matches,
    () => false,
  );

const TRANSITION_MS = 500;
// Soft settle: slow to start, slow to settle.
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const MARK_WIDTH = 28;
const GAP = 12;
// Inner padding of a row, so the hover pill has room around the mark and label.
const ROW_PAD = 10;
// Mark length by role: a quick visual rhythm of who said what.
const MARK_LENGTH = { user: 28, assistant: 18, system: 10 } as const;

export interface TimelineCheckpoint {
  id: string;
  label: string;
  sublabel?: string;
  role?: "user" | "assistant" | "system";
}

export interface ConversationTimelineProps {
  /** Read-only, so an `as const` list is accepted as written. */
  checkpoints: readonly TimelineCheckpoint[];
  activeId?: string;
  onSelect?: (id: string) => void;
  /** Which side the text sits — "right" (default) or "left". */
  side?: "left" | "right";
  /** Per-row height once expanded (hovering / focusing the rail), in px. Default 24. */
  rowHeight?: number;
  /** Per-row height at rest — just the marks, tightly packed. Default 10. */
  collapsedRowHeight?: number;
  /** Rows visible before scrolling. Height = visibleCount * rowHeight. Default 10. */
  visibleCount?: number;
  /** Fixed label column width (px) — labels truncate past this. Default 240. */
  labelWidth?: number;
  /**
   * Render the label column. Turn it off where width is tight — beside a chat
   * on a phone — and the rail becomes a marks-only minimap: the messages it
   * points at already carry the text. Marks keep their `aria-label`. Default true.
   */
  showLabels?: boolean;
  /** Accent colour for the active row's line. Defaults to the theme's primary. */
  accent?: string;
  className?: string;
}

/**
 * A dense rail of thin marks, one per message. Hover or focus expands it into
 * the full labelled list: rows grow to `rowHeight` and labels fade in. The row
 * under the cursor gets extra emphasis on top of that. `visibleCount` rows are
 * shown at once and the rest scroll.
 */
export function ConversationTimeline({
  checkpoints,
  activeId,
  onSelect,
  side = "right",
  rowHeight = 24,
  collapsedRowHeight = 10,
  visibleCount = 10,
  labelWidth = 240,
  showLabels = true,
  accent = "var(--primary)",
  className,
}: ConversationTimelineProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  // Touch has no hover, so stay expanded and keep the labels reachable. The
  // rail starts expanded there and follows the media query whenever it flips;
  // adjusted while rendering rather than in an effect.
  const noHover = useNoHover();
  const [expanded, setExpanded] = useState(noHover);
  const [prevNoHover, setPrevNoHover] = useState(noHover);
  if (noHover !== prevNoHover) {
    setPrevNoHover(noHover);
    setExpanded(noHover);
  }
  const reduce = useReducedMotion();
  const isRight = side === "right";

  // Rows resize from 10px to 24px while scrolled, so the same scrollTop would
  // point at a different row. Anchor to the row element at the top and read
  // its live `offsetTop` instead of computing one from an assumed row height,
  // which would fight the in-progress transition.
  const containerRef = useRef<HTMLDivElement>(null);
  const rowRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const anchorIndexRef = useRef(0);
  const captureScrollAnchor = () => {
    const el = containerRef.current;
    if (!el) return;
    const idx = rowRefs.current.findIndex(
      (row) => row && row.offsetTop + row.offsetHeight > el.scrollTop,
    );
    anchorIndexRef.current = idx < 0 ? 0 : idx;
  };
  useEffect(() => {
    const el = containerRef.current;
    const anchor = rowRefs.current[anchorIndexRef.current];
    if (!el || !anchor) return;
    const apply = () => {
      el.scrollTop = anchor.offsetTop;
    };
    apply();
    if (reduce) return;
    // Re-applied every frame for the transition's duration. The anchor's
    // offsetTop moves a little each frame, so re-reading it keeps the view
    // tracking rather than jumping once at the end.
    let raf = 0;
    const deadline = performance.now() + TRANSITION_MS + 50;
    const tick = () => {
      apply();
      if (performance.now() < deadline) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [expanded]);

  // One hover pill slides to the row under the pointer. Rows grow while the
  // rail opens, so the pill waits for the rail to settle, then picks up the row
  // already under the pointer.
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
  const settled = useRef(expanded);
  useEffect(() => {
    settled.current = false;
    if (!expanded) {
      hide();
      return;
    }
    const t = window.setTimeout(() => {
      settled.current = true;
      rowRefs.current
        .find((row) => row?.matches(":hover"))
        ?.dispatchEvent(new PointerEvent("pointerover", { bubbles: true }));
    }, reduce ? 0 : TRANSITION_MS + 30);
    return () => window.clearTimeout(t);
  }, [expanded, reduce, hide]);

  const rowH = expanded ? rowHeight : collapsedRowHeight;
  const activeIndex = checkpoints.findIndex((cp) => cp.id === activeId);
  const hoveredIndex = checkpoints.findIndex((cp) => cp.id === hoveredId);

  // Height is the only animated dimension. Gap and width stay fixed so the
  // rail never resizes horizontally and only one property drives layout.
  const transition = reduce
    ? "none"
    : `height ${TRANSITION_MS}ms ${EASE}`;
  // +4px absorbs the hover nudge's translateX so it never clips against the
  // rail's own overflow-x boundary.
  const railWidth = ROW_PAD * 2 + MARK_WIDTH + 4 + (showLabels ? GAP + labelWidth : 0);
  // With the scrollbar hidden there's no native cue that a taller list
  // continues past view — fade the top/bottom edges as the affordance, but
  // only when there's actually more to scroll to.
  const isScrollable = checkpoints.length > visibleCount;
  const edgeFade = isScrollable
    ? "linear-gradient(to bottom, transparent, black 12px, black calc(100% - 12px), transparent)"
    : undefined;

  return (
    <>
      <div
        ref={containerRef}
        {...containerProps}
        className={cn(
          "[scrollbar-width:none] [&::-webkit-scrollbar]:hidden [&::-webkit-scrollbar]:w-0 [&::-webkit-scrollbar]:h-0 relative flex flex-col overflow-y-auto overflow-x-hidden",
          className,
        )}
        style={{
          width: railWidth,
          maxHeight: visibleCount * (expanded ? rowHeight : collapsedRowHeight),
          transition,
          // Native scroll anchoring doesn't handle this case (every row resizes
          // at once) and otherwise fights our own re-anchoring above.
          overflowAnchor: "none",
          WebkitMaskImage: edgeFade,
          maskImage: edgeFade,
        }}
        onPointerOver={(e) => {
          if (settled.current) containerProps.onPointerOver(e);
        }}
        onMouseEnter={() => {
          captureScrollAnchor();
          setExpanded(true);
        }}
        onMouseLeave={() => {
          captureScrollAnchor();
          setExpanded(false);
          setHoveredId(null);
        }}
        onFocus={(e) => {
          containerProps.onFocus(e);
          captureScrollAnchor();
          setExpanded(true);
        }}
        onBlur={(e) => {
          containerProps.onBlur(e);
          if (!e.currentTarget.contains(e.relatedTarget)) {
            captureScrollAnchor();
            setExpanded(false);
          }
        }}
      >
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
        />
        {/* The selection: one pill that glides to the active row. Rows are all
            one height, so its offset is index * rowHeight and it rides the same
            transition as the rows, with no measuring. Hidden at rest, where the
            glowing mark already says which one is active. */}
        <span
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 w-full rounded-full"
          style={{
            height: rowH,
            transform: `translateY(${Math.max(activeIndex, 0) * rowH}px)`,
            background: `color-mix(in oklab, ${accent} 12%, transparent)`,
            opacity: expanded && activeIndex >= 0 ? 1 : 0,
            transition: reduce
              ? "none"
              : `transform ${TRANSITION_MS}ms ${EASE}, height ${TRANSITION_MS}ms ${EASE}, opacity ${TRANSITION_MS}ms ${EASE}`,
          }}
        />
        {checkpoints.map((cp, i) => {
          const isActive = cp.id === activeId;
          const isHovered = i === hoveredIndex;

          return (
            <button
              key={cp.id}
              ref={(el) => {
                rowRefs.current[i] = el;
              }}
              type="button"
              data-pill
              onMouseEnter={() => setHoveredId(cp.id)}
              onMouseLeave={() => setHoveredId(null)}
              onClick={() => onSelect?.(cp.id)}
              aria-label={cp.label}
              aria-current={isActive || undefined}
              className={cn(
                "group relative z-10 flex shrink-0 cursor-pointer items-center rounded-full outline-none active:scale-[0.98]",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                isRight ? "flex-row" : "flex-row-reverse",
              )}
              style={{
                height: expanded ? rowHeight : collapsedRowHeight,
                gap: GAP,
                paddingInline: ROW_PAD,
                transition: reduce ? "none" : `${transition}, transform 200ms ${EASE}`,
              }}
            >
              {/* the mark: its slot is fixed, so only its length (by role) and
                  colour change. The active one carries a soft glow. */}
              <span
                className={cn("flex shrink-0 items-center", isRight ? "justify-start" : "justify-end")}
                style={{ width: MARK_WIDTH }}
              >
                <span
                  className="rounded-full transition-[opacity,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  style={{
                    height: 2,
                    width: MARK_LENGTH[cp.role ?? "assistant"],
                    background: isActive ? accent : "currentColor",
                    opacity: isActive
                      ? 1
                      : hoveredIndex < 0
                        ? 0.28
                        : [0.8, 0.5, 0.38][Math.abs(i - hoveredIndex)] ?? 0.28,
                    boxShadow: isActive
                      ? `0 0 10px color-mix(in oklab, ${accent} 55%, transparent)`
                      : "none",
                  }}
                />
              </span>

              {/* the label blurs in from the mark's side, rows cascading 20 ms
                  apart, and blurs out on collapse. Weight stays constant so it
                  never changes layout width. */}
              {showLabels && (
                <span
                  className={cn(
                    "min-w-0 truncate whitespace-nowrap tracking-[-0.01em]",
                    isRight ? "text-left" : "text-right",
                    isActive ? "font-medium" : "font-normal",
                    isHovered
                      ? "text-foreground"
                      : isActive
                        ? "text-foreground/90"
                        : "text-muted-foreground",
                  )}
                  style={{
                    width: labelWidth,
                    fontSize: 13,
                    opacity: expanded ? 1 : 0,
                    filter: expanded ? "none" : "blur(6px)",
                    transform: `translateX(${expanded ? 0 : isRight ? -10 : 10}px)`,
                    transition: reduce
                      ? "none"
                      : `opacity ${TRANSITION_MS}ms ${EASE}, filter ${TRANSITION_MS}ms ${EASE}, transform ${TRANSITION_MS}ms ${EASE}, color 300ms ${EASE}`,
                    transitionDelay: reduce || !expanded ? "0ms" : `${Math.min(i, 8) * 20}ms`,
                  }}
                >
                  {cp.label}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
}
