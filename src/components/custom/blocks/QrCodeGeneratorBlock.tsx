"use client";

import React, { useEffect, useMemo, useRef } from "react";
import { encode } from "uqr";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/animate";

export type QrCodeShape = "square" | "rounded" | "dots";
export type QrCodeLevel = "L" | "M" | "Q" | "H";

export interface QrCodeGeneratorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The string to encode. An empty string shows a quiet placeholder. */
  value: string;
  /** Width and height in pixels. */
  size?: number;
  bgColor?: string;
  /** Any CSS colour, including `currentColor`. */
  fgColor?: string;
  /** Error correction. A `logo` raises `L` and `M` to `Q` so the centre can be cut out safely. */
  level?: QrCodeLevel;
  /** Adds the 4-module quiet zone around the pattern. */
  includeMargin?: boolean;
  /** Module style. */
  shape?: QrCodeShape;
  /** Image URL or data URL drawn in the centre. Its area is cut out of the pattern. */
  logo?: string;
  /** Blur the code in, row by row, on mount and whenever the pattern changes. */
  animate?: boolean;
}

// Corner radius of each module and of the three finder squares, in module units.
const SHAPES: Record<QrCodeShape, { module: number; finder: number }> = {
  square: { module: 0, finder: 0 },
  rounded: { module: 0.32, finder: 2 },
  dots: { module: 0.5, finder: 3.5 },
};

const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";

const r2 = (n: number) => Math.round(n * 100) / 100;

/** A rounded rectangle as one path. A radius of 0 gives a plain rectangle. */
function box(x: number, y: number, w: number, h: number, r: number) {
  if (r <= 0) return `M${x} ${y}h${w}v${h}h${-w}z`;
  const k = Math.min(r, w / 2, h / 2);
  return (
    `M${r2(x + k)} ${y}h${r2(w - 2 * k)}a${k} ${k} 0 0 1 ${k} ${k}v${r2(h - 2 * k)}` +
    `a${k} ${k} 0 0 1 ${-k} ${k}h${r2(-(w - 2 * k))}a${k} ${k} 0 0 1 ${-k} ${-k}v${r2(-(h - 2 * k))}` +
    `a${k} ${k} 0 0 1 ${k} ${-k}z`
  );
}

const isFinder = (x: number, y: number, n: number) =>
  (x < 7 && y < 7) || (x >= n - 7 && y < 7) || (x < 7 && y >= n - 7);

interface Built {
  /** Width of the matrix in modules. */
  n: number;
  /** One path per matrix row, so rows can arrive one after another. */
  rows: string[];
  finders: string;
  /** Logo box in module units, or null. */
  hole: { x: number; y: number; s: number } | null;
}

function build(value: string, level: QrCodeLevel, shape: QrCodeShape, hasLogo: boolean): Built | null {
  let data: boolean[][];
  try {
    data = encode(value, {
      ecc: hasLogo && (level === "L" || level === "M") ? "Q" : level,
      border: 0,
      boostEcc: false,
    }).data;
  } catch {
    return null; // more data than a QR code can hold
  }
  const n = data.length;
  const { module: mr, finder: fr } = SHAPES[shape];

  // Cut a square out of the middle for the logo: about 22 % of the width.
  let hole: Built["hole"] = null;
  if (hasLogo) {
    const s = Math.max(5, Math.round(n * 0.22) | 1);
    const o = Math.floor((n - s) / 2);
    hole = { x: o, y: o, s };
  }

  const rows = data.map((line, y) => {
    let d = "";
    for (let x = 0; x < n; x++) {
      if (!line[x] || isFinder(x, y, n)) continue;
      if (hole && x >= hole.x && x < hole.x + hole.s && y >= hole.y && y < hole.y + hole.s) continue;
      if (mr === 0.5) {
        d += `M${x + 0.06} ${y + 0.5}a.44 .44 0 1 0 .88 0a.44 .44 0 1 0 -.88 0z`;
      } else if (mr === 0) {
        // Join horizontal runs so a square code stays a few hundred path commands.
        let end = x;
        while (end + 1 < n && line[end + 1] && !isFinder(end + 1, y, n)) end++;
        d += `M${x} ${y}h${end - x + 1}v1h${-(end - x + 1)}z`;
        x = end;
      } else {
        d += box(x, y, 1, 1, mr);
      }
    }
    return d;
  });

  // Each finder is a ring plus a centre block, drawn evenodd so the ring has a hole.
  let finders = "";
  for (const [fx, fy] of [[0, 0], [n - 7, 0], [0, n - 7]]) {
    finders += box(fx, fy, 7, 7, fr) + box(fx + 1, fy + 1, 5, 5, Math.max(0, fr - 1));
    finders += box(fx + 2, fy + 2, 3, 3, Math.max(0, fr - 2) || (fr ? 0.6 : 0));
  }
  return { n, rows, finders, hole };
}

export const QrCodeGenerator = React.forwardRef<HTMLDivElement, QrCodeGeneratorProps>(
  (
    {
      value,
      size = 128,
      bgColor = "#FFFFFF",
      fgColor = "#000000",
      level = "M",
      includeMargin = false,
      shape = "square",
      logo,
      animate = true,
      className,
      ...props
    },
    ref
  ) => {
    const svgRef = useRef<SVGSVGElement>(null);
    const built = useMemo(
      () => (value ? build(value, level, shape, Boolean(logo)) : null),
      [value, level, shape, logo]
    );

    // Blur the pattern in, a row at a time from the top. Cleared when it ends, so no
    // resting filter is left on the SVG.
    useEffect(() => {
      const svg = svgRef.current;
      if (!animate || !svg || !built || prefersReducedMotion()) return;
      const rows = Array.from(svg.querySelectorAll<SVGElement>("[data-qr-row]"));
      const gap = Math.min(14, 360 / Math.max(rows.length, 1));
      const anims = [
        svg.animate(
          [{ filter: "blur(8px)", opacity: 0.4 }, { filter: "blur(0px)", opacity: 1 }],
          { duration: 600, easing: SOFT }
        ),
        ...rows.map((row, i) =>
          row.animate([{ opacity: 0 }, { opacity: 1 }], {
            duration: 420,
            delay: 60 + i * gap,
            easing: SOFT,
            fill: "backwards",
          })
        ),
        ...Array.from(svg.querySelectorAll<SVGElement>("[data-qr-finder],[data-qr-logo]")).map((el) =>
          el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: SOFT, fill: "backwards" })
        ),
      ];
      return () => anims.forEach((a) => a.cancel());
    }, [built, animate]);

    if (!built) {
      return (
        <div
          ref={ref}
          role={value ? "alert" : undefined}
          className={cn(
            "flex items-center justify-center rounded-[1.25rem] bg-[#F7F7F6] p-3 text-center text-xs text-muted-foreground dark:bg-background/50",
            className
          )}
          style={{ width: size, height: size }}
          {...props}
        >
          {value ? "Too much data for one code" : "No value"}
        </div>
      );
    }

    const pad = includeMargin ? 4 : 0;
    const box_ = built.n + pad * 2;
    return (
      <div ref={ref} className={cn("inline-block leading-none", className)} {...props}>
        <svg
          ref={svgRef}
          role="img"
          aria-label="QR code"
          width={size}
          height={size}
          viewBox={`${-pad} ${-pad} ${box_} ${box_}`}
          shapeRendering={shape === "square" ? "crispEdges" : "geometricPrecision"}
          className="block max-w-full"
          style={{ height: "auto", aspectRatio: "1 / 1" }}
        >
          <rect x={-pad} y={-pad} width={box_} height={box_} fill={bgColor} />
          {built.rows.map((d, i) =>
            d ? <path key={i} data-qr-row d={d} fill={fgColor} /> : null
          )}
          <path data-qr-finder d={built.finders} fill={fgColor} fillRule="evenodd" />
          {logo && built.hole && (
            <image
              data-qr-logo
              href={logo}
              x={built.hole.x + 0.5}
              y={built.hole.y + 0.5}
              width={built.hole.s - 1}
              height={built.hole.s - 1}
              preserveAspectRatio="xMidYMid slice"
              clipPath={`inset(0 round ${(built.hole.s - 1) * 0.28}px)`}
            />
          )}
        </svg>
      </div>
    );
  }
);

QrCodeGenerator.displayName = "QrCodeGenerator";
