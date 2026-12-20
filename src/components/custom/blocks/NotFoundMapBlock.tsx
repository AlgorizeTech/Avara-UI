"use client";

import {
  BookOpenIcon,
  HomeIcon,
  RouteIcon,
  SearchIcon,
  StoreIcon,
} from "@/components/custom/ui/animated-icons";
import {
  NotFoundActions,
  NotFoundShell,
  NotFoundShortcuts,
  rise,
} from "@/components/custom/ui/not-found-parts";
import type {
  NotFoundBaseProps,
  NotFoundShortcutProps,
} from "@/components/custom/ui/not-found-types";

export interface MapNotFoundSectionProps extends NotFoundBaseProps, NotFoundShortcutProps {}

type Point = [number, number];

/** A closed, smooth blob around (cx, cy): one contour line of a hill. */
function contour(cx: number, cy: number, radius: number, ring: number): string {
  const n = 16;
  const pts: Point[] = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2;
    const wobble = 1 + 0.16 * Math.sin(a * 3 + ring * 0.7) + 0.08 * Math.sin(a * 5 + ring * 1.3);
    return [cx + Math.cos(a) * radius * wobble * 1.5, cy + Math.sin(a) * radius * wobble];
  });
  const at = (i: number): Point => pts[(i + n) % n] as Point;
  let d = `M${at(0)[0].toFixed(1)} ${at(0)[1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const [x0, y0] = at(i - 1);
    const [x1, y1] = at(i);
    const [x2, y2] = at(i + 1);
    const [x3, y3] = at(i + 2);
    d += `C${(x1 + (x2 - x0) / 6).toFixed(1)} ${(y1 + (y2 - y0) / 6).toFixed(1)} ${(x2 - (x3 - x1) / 6).toFixed(1)} ${(y2 - (y3 - y1) / 6).toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  }
  return `${d}Z`;
}

/** Two hills, drawn as rings every 22 units. Every fourth ring is an index contour. */
const CONTOURS = [
  ...Array.from({ length: 9 }, (_, k) => ({ d: contour(250, 210, 30 + k * 22, k), index: k % 4 === 0 })),
  ...Array.from({ length: 8 }, (_, k) => ({ d: contour(770, 400, 26 + k * 22, k + 3), index: k % 4 === 0 })),
];

function ContourMap() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_80%_75%_at_50%_50%,#000_35%,transparent_100%)]"
    >
      <svg viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" className="nf-loop size-full [animation:nf-drift_28s_ease-in-out_infinite_alternate]">
        <g fill="none">
          {CONTOURS.map((c, i) => (
            <path key={i} d={c.d} className={c.index ? "stroke-foreground/[0.16]" : "stroke-foreground/[0.08]"} strokeWidth={c.index ? 1.6 : 1} />
          ))}
        </g>
      </svg>
    </div>
  );
}

/** A dashed route that draws itself toward a pin that cannot find its destination. */
function LostPin() {
  return (
    <svg viewBox="0 0 320 130" aria-hidden className="h-auto w-full max-w-[300px] overflow-visible">
      <path
        pathLength={1}
        d="M8 108C58 108 60 64 108 70S168 112 214 82"
        fill="none"
        strokeLinecap="round"
        className="nf-draw stroke-primary/40 [stroke-dasharray:0.02_0.03]"
        strokeWidth={3}
        style={rise(1)}
      />
      {/* The ripple is a scaling circle that fades out, never a solid edge */}
      <g className="[transform-box:fill-box]">
        <ellipse cx="248" cy="112" rx="18" ry="5" className="nf-loop fill-foreground/[0.12] blur-[2px] [animation:nf-breathe_2.6s_ease-in-out_infinite] [transform-box:fill-box] [transform-origin:center]" />
        <circle cx="248" cy="112" r="26" className="nf-loop fill-primary/25 [animation:nf-ripple_2.6s_ease-out_infinite] [transform-box:fill-box] [transform-origin:center]" />
      </g>
      <g className="nf-loop [animation:nf-bob_2.6s_ease-in-out_infinite]">
        <path
          d="M248 106C232 88 224 76 224 62a24 24 0 0 1 48 0c0 14-8 26-24 44z"
          className="fill-primary drop-shadow-[0_10px_8px_rgba(0,0,0,0.14)]"
        />
        <circle cx="248" cy="62" r="13" className="fill-primary-foreground" />
        <text x="248" y="68" textAnchor="middle" className="fill-primary text-[17px] font-semibold">
          ?
        </text>
      </g>
    </svg>
  );
}

export function MapNotFoundSection({
  code = "404",
  title = "Looks like you're off the map",
  description = "We couldn't find a page at this address. Let's get you back on a route we know.",
  primaryAction = { label: "Find a store", href: "/stores", icon: <StoreIcon className="size-4" /> },
  secondaryAction = { label: "Back to home", href: "/", icon: <HomeIcon className="size-4" /> },
  shortcutsTitle = "Popular routes",
  shortcuts = [
    { label: "Shop all", href: "/shop", icon: <SearchIcon /> },
    { label: "Track an order", href: "/orders", icon: <RouteIcon /> },
    { label: "Help centre", href: "/help", icon: <BookOpenIcon /> },
  ],
  showShortcuts = true,
  color,
  linkComponent,
  className,
  ...props
}: MapNotFoundSectionProps) {
  return (
    <NotFoundShell color={color} className={className} {...props}>
      <ContourMap />
      <div className="flex w-full max-w-xl flex-col items-center">
        <div className="nf-rise flex w-full justify-center" style={rise(0)}>
          <LostPin />
        </div>
        <h1
          className="nf-focus mt-4 select-none text-[clamp(4rem,16vw,6rem)] font-semibold leading-none tracking-[-0.04em]"
          style={rise(1)}
        >
          {code}
        </h1>
        <h2 className="nf-rise mt-5 text-balance text-[clamp(1.375rem,4vw,2rem)] font-medium leading-[1.15] tracking-[-0.02em]" style={rise(3)}>
          {title}
        </h2>
        <p className="nf-rise mt-2.5 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]" style={rise(4)}>
          {description}
        </p>
        <NotFoundActions
          className="mt-7"
          primary={primaryAction}
          secondary={secondaryAction}
          linkComponent={linkComponent}
          index={5}
        />
        {showShortcuts && (
          <NotFoundShortcuts
            className="mt-9"
            title={shortcutsTitle}
            items={shortcuts}
            linkComponent={linkComponent}
            index={8}
          />
        )}
      </div>
    </NotFoundShell>
  );
}

export default MapNotFoundSection;
