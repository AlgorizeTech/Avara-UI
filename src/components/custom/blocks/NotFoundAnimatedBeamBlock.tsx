"use client";

import {
  BookOpenIcon,
  HistoryIcon,
  HomeIcon,
  LayoutGridIcon,
  SparklesIcon,
} from "@/components/custom/ui/animated-icons";
import {
  NOT_FOUND_TRAY,
  NOT_FOUND_WELL,
  NotFoundActions,
  NotFoundShell,
  NotFoundShortcuts,
  rise,
} from "@/components/custom/ui/not-found-parts";
import type {
  NotFoundBaseProps,
  NotFoundShortcutProps,
} from "@/components/custom/ui/not-found-types";

export interface AnimatedBeamNotFoundSectionProps extends NotFoundBaseProps, NotFoundShortcutProps {
  /** The sheet label in the drawing's title block. */
  sheet?: string;
}

const WALL = "fill-none stroke-foreground/70 [stroke-linecap:square] [stroke-linejoin:miter]";
const THIN = "fill-none stroke-foreground/25 [stroke-linecap:round]";

/** A floor plan with one missing wall: the route that should be there is drawn dashed and marked. */
function Plan({ code }: { code: string }) {
  return (
    <svg viewBox="0 0 480 330" className="h-auto w-full" role="img" aria-label="Floor plan with a missing wall section">
      {/* Walls draw themselves in, outside first */}
      <path pathLength={1} className={`nf-draw ${WALL}`} strokeWidth={5} style={rise(1, 200)} d="M270 280H420V60H60V280H210" />
      <path pathLength={1} className={`nf-draw ${WALL}`} strokeWidth={3} style={rise(3, 200)} d="M250 60V170M60 170H160M220 170H420" />

      {/* Furniture and the door swing */}
      <g className="nf-rise" style={rise(6, 200)}>
        <rect x="96" y="200" width="78" height="44" rx="6" className={THIN} strokeWidth={1.5} />
        <rect x="300" y="96" width="84" height="42" rx="10" className={THIN} strokeWidth={1.5} />
        <circle cx="342" cy="226" r="26" className={THIN} strokeWidth={1.5} />
        <path d="M160 170A60 60 0 0 1 220 110" className="fill-none stroke-primary/40" strokeWidth={1.5} strokeDasharray="3 5" />
      </g>

      {/* Dimension line across the top */}
      <g className="nf-rise" style={rise(5, 200)}>
        <path d="M60 30H420M60 22V38M420 22V38" className="fill-none stroke-primary" strokeWidth={1.5} />
        <rect x="204" y="19" width="72" height="22" rx="11" className="fill-card" />
        <text x="240" y="34" textAnchor="middle" className="fill-primary text-[12px] font-medium tabular-nums">
          {code} cm
        </text>
      </g>

      {/* The gap where the route should be */}
      <g className="nf-rise" style={rise(8, 200)}>
        <path d="M210 280H270" className="fill-none stroke-primary" strokeWidth={3} strokeDasharray="5 6" />
        <circle cx="240" cy="280" r="26" className="nf-loop fill-primary/10 [animation:nf-breathe_3.6s_ease-in-out_infinite] [transform-box:fill-box] [transform-origin:center]" />
        <circle cx="240" cy="280" r="14" className="fill-card stroke-primary" strokeWidth={1.5} />
        <text x="240" y="285" textAnchor="middle" className="fill-primary text-[15px] font-semibold">
          ?
        </text>
      </g>
    </svg>
  );
}

export function AnimatedBeamNotFoundSection({
  code = "404",
  title = "This page isn't on the plan",
  description = "The route you followed leads to a wall that was never built. Pick a room we did draw.",
  primaryAction = { label: "Browse the docs", href: "/docs", icon: <BookOpenIcon className="size-4" /> },
  secondaryAction = { label: "Back to home", href: "/", icon: <HomeIcon className="size-4" /> },
  shortcutsTitle = "Sheet index",
  shortcuts = [
    { label: "All components", href: "/docs/components", icon: <LayoutGridIcon /> },
    { label: "Installation guide", href: "/docs/installation", icon: <BookOpenIcon /> },
    { label: "Templates", href: "/templates", icon: <SparklesIcon /> },
    { label: "Changelog", href: "/changelog", icon: <HistoryIcon /> },
  ],
  showShortcuts = true,
  sheet = "Sheet 404 · Route not found",
  color,
  linkComponent,
  className,
  ...props
}: AnimatedBeamNotFoundSectionProps) {
  return (
    <NotFoundShell color={color} className={className} {...props}>
      {/* Drafting grid: fine lines every 20px, heavier every 100px, faded at the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background-image:linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_7%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_7%,transparent)_1px,transparent_1px),linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_4%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_4%,transparent)_1px,transparent_1px)] [background-size:100px_100px,100px_100px,20px_20px,20px_20px] [mask-image:radial-gradient(ellipse_75%_70%_at_50%_50%,#000_30%,transparent_100%)]"
      />

      <div className="grid w-full max-w-5xl items-center gap-10 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
        <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
          <h1
            className="nf-focus select-none text-[clamp(4.5rem,18vw,6rem)] font-semibold leading-none tracking-[-0.04em] text-foreground"
            style={rise(0)}
          >
            {code}
          </h1>
          <h2
            className="nf-rise mt-5 max-w-md text-balance text-[clamp(1.5rem,4vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.02em]"
            style={rise(2)}
          >
            {title}
          </h2>
          <p className="nf-rise mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]" style={rise(3)}>
            {description}
          </p>
          <NotFoundActions
            className="mt-7 lg:justify-start"
            primary={primaryAction}
            secondary={secondaryAction}
            linkComponent={linkComponent}
            index={4}
          />
          {showShortcuts && (
            <NotFoundShortcuts
              className="mt-8"
              title={shortcutsTitle}
              items={shortcuts}
              linkComponent={linkComponent}
              layout="list"
              index={7}
            />
          )}
        </div>

        {/* The drawing sheet */}
        <div className={`nf-rise relative overflow-hidden p-3 sm:p-5 ${NOT_FOUND_TRAY}`} style={rise(3)}>
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_9%,transparent)_1px,transparent_1px)] [background-size:16px_16px]"
          />
          <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 w-1/3">
            <div className="nf-loop h-full w-full bg-gradient-to-r from-transparent via-primary/15 to-transparent blur-xl [animation:nf-scan_6s_ease-in-out_infinite_alternate]" />
          </div>
          <div className="relative">
            <Plan code={code} />
            <p className={`mt-1 ml-auto w-fit rounded-full px-3 py-1.5 text-[11px] text-muted-foreground ${NOT_FOUND_WELL}`}>
              {sheet}
            </p>
          </div>
        </div>
      </div>
    </NotFoundShell>
  );
}

export default AnimatedBeamNotFoundSection;
