"use client";

import { useEffect, useRef } from "react";
import type React from "react";
import type { RefObject } from "react";
import gsap from "gsap";
import { prefersReducedMotion } from "@/lib/animate";
import {
  ArrowLayer,
  CursorStage,
  watchPointer,
  type LayerProps,
  type Point,
} from "@/components/custom/ui/cursor-stage";


export interface PixelTrailCursorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Square cells across the frame. Rows follow the aspect ratio. */
  columns?: number;
}

/** Past this many live cells the grid coarsens (fewer columns). */
const MAX_CELLS = 4200;
/** Seconds a struck cell holds at full brightness, then seconds it takes to fade out. */
const HOLD = 0.3;
const FADE = 0.45;

function PixelLayer({ root, content, columns }: LayerProps & { content: RefObject<HTMLDivElement | null>; columns: number }) {
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    const g = grid.current;
    if (!host || !g) return;
    const reduce = prefersReducedMotion();
    let cells: HTMLElement[] = [];
    let cols = 1;
    let rows = 1;
    let size = 1;
    let last: Point | null = null;

    const build = () => {
      const w = host.offsetWidth;
      const h = host.offsetHeight;
      if (!w || !h) return;
      cols = Math.max(1, Math.round(columns));
      while (cols > 1 && cols * Math.ceil(h / (w / cols)) > MAX_CELLS) cols--;
      size = w / cols;
      rows = Math.ceil(h / size);
      gsap.killTweensOf(cells);
      g.replaceChildren();
      g.style.gridTemplateColumns = `repeat(${cols}, ${size}px)`;
      g.style.gridAutoRows = `${size}px`;
      cells = Array.from({ length: cols * rows }, () => {
        const cell = document.createElement("span");
        cell.className = "relative block overflow-hidden bg-primary opacity-0";
        g.appendChild(cell);
        return cell;
      });
    };

    // A struck cell paints its own copy of the content in the on-primary colour, shifted so it
    // lines up with the original, so text stays readable inside the pixel. Built on first strike.
    const inkCell = (cell: HTMLElement, c: number, r: number) => {
      const src = content.current;
      if (!src || cell.firstChild) return;
      const ink = document.createElement("div");
      ink.setAttribute("aria-hidden", "true");
      ink.className =
        "pointer-events-none absolute flex items-center justify-center text-primary-foreground [container-type:inline-size] [&_*]:!text-primary-foreground";
      ink.style.cssText = `width:${host.offsetWidth}px;height:${host.offsetHeight}px;left:${-c * size}px;top:${-r * size}px`;
      for (const node of Array.from(src.childNodes)) ink.appendChild(node.cloneNode(true));
      cell.appendChild(ink);
    };

    // Only the cell under the pointer lights: it snaps to full colour, holds, then
    // fades behind the pointer, blurring as it goes.
    const strike = (px: number, py: number) => {
      const c = Math.floor(px / size);
      const r = Math.floor(py / size);
      if (r < 0 || c < 0 || r >= rows || c >= cols) return;
      inkCell(cells[r * cols + c], c, r);
      gsap.fromTo(
        cells[r * cols + c],
        { opacity: 1, filter: "blur(0px)" },
        {
          opacity: 0,
          filter: reduce ? "blur(0px)" : "blur(8px)",
          delay: HOLD,
          duration: FADE,
          ease: "power2.out",
          overwrite: true,
        },
      );
    };

    build();
    const resize = new ResizeObserver(build);
    resize.observe(host);

    const stop = watchPointer(
      host,
      (pt) => {
        const from = last ?? pt;
        const steps = Math.max(1, Math.ceil(Math.hypot(pt.x - from.x, pt.y - from.y) / (size / 2)));
        for (let i = 1; i <= steps; i++) {
          strike(from.x + ((pt.x - from.x) * i) / steps, from.y + ((pt.y - from.y) * i) / steps);
        }
        last = pt;
      },
      () => {
        last = null;
      },
    );

    return () => {
      stop();
      resize.disconnect();
      gsap.killTweensOf(cells);
      g.replaceChildren();
    };
  }, [root, columns]);

  return <div ref={grid} aria-hidden className="pointer-events-none absolute inset-0 z-20 grid content-start" />;
}

function DefaultContent() {
  return (
    <p className="pointer-events-none relative z-10 max-w-[90%] text-center text-[6.333cqw] font-bold uppercase leading-[1.1] text-foreground">
      Watch the pixels come alive
    </p>
  );
}

/**
 * Hard squares strike under the pointer and dissolve behind it. Soft and blurred in and out, mouse and pen only (touch does nothing
 * here), with plain fades or the system cursor under reduced motion.
 */
export function PixelTrailCursor({
  columns = 20,
  children,
  className,
  ...props
}: PixelTrailCursorProps) {
  const root = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);

  return (
    <CursorStage ref={root} containerQuery className={className} {...props}>
      <PixelLayer root={root} content={content} columns={columns} />
      <div ref={content} className="contents">
        {children ?? <DefaultContent />}
      </div>
      <ArrowLayer root={root} />
    </CursorStage>
  );
}

export default PixelTrailCursor;
