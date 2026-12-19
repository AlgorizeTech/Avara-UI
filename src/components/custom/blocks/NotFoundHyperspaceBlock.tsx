"use client";

import {
  BookOpenIcon,
  HomeIcon,
  LayoutGridIcon,
  RocketIcon,
} from "@/components/custom/ui/animated-icons";
import {
  NotFoundActions,
  NotFoundShell,
  NotFoundShortcuts,
  rise,
  seeded,
} from "@/components/custom/ui/not-found-parts";
import type {
  NotFoundBaseProps,
  NotFoundShortcutProps,
} from "@/components/custom/ui/not-found-types";

export interface HyperspaceNotFoundSectionProps extends NotFoundBaseProps, NotFoundShortcutProps {}

/** Light streaks leaving the centre, each at its own angle, speed and phase. */
const STREAKS = Array.from({ length: 48 }, (_, i) => ({
  angle: Math.round((i * 360) / 48 + (seeded(i, 1) - 0.5) * 6),
  duration: 2.6 + seeded(i, 2) * 3,
  phase: -seeded(i, 3) * 5,
  length: 12 + Math.round(seeded(i, 4) * 10),
}));

function Warp() {
  return (
    <div
      aria-hidden
      className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(circle_at_center,transparent_0,transparent_16%,#000_42%,#000_62%,transparent_88%)]"
    >
      <div className="nf-loop absolute left-1/2 top-1/2 size-[min(70vmin,520px)] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[90px] [animation:nf-breathe_7s_ease-in-out_infinite]" />
      {STREAKS.map((s, i) => (
        <span
          key={i}
          className="absolute left-1/2 top-1/2 block h-0 w-0"
          style={{ transform: `rotate(${s.angle}deg)` }}
        >
          <span
            className="nf-loop block h-[1.5px] origin-left rounded-full bg-gradient-to-r from-transparent via-primary/60 to-foreground/80 blur-[0.6px]"
            style={{
              width: `${s.length}vmin`,
              animation: `nf-warp ${s.duration}s cubic-bezier(0.5, 0, 0.9, 0.6) ${s.phase}s infinite`,
            }}
          />
        </span>
      ))}
    </div>
  );
}

export function HyperspaceNotFoundSection({
  code = "404",
  title = "This page jumped out of orbit",
  description = "The link may be old, or the page was moved. Head back to somewhere we know exists.",
  primaryAction = { label: "Browse the docs", href: "/docs", icon: <BookOpenIcon className="size-4" /> },
  secondaryAction = { label: "Back to home", href: "/", icon: <HomeIcon className="size-4" /> },
  shortcutsTitle = "Popular destinations",
  shortcuts = [
    { label: "Components", href: "/docs/components", icon: <LayoutGridIcon /> },
    { label: "Installation", href: "/docs/installation", icon: <BookOpenIcon /> },
    { label: "Changelog", href: "/changelog", icon: <RocketIcon /> },
  ],
  showShortcuts = true,
  color,
  linkComponent,
  className,
  ...props
}: HyperspaceNotFoundSectionProps) {
  return (
    <NotFoundShell color={color} className={className} {...props}>
      <Warp />
      <div className="flex w-full max-w-2xl flex-col items-center">
        <h1
          className="nf-focus select-none text-[clamp(4.5rem,19vw,6rem)] font-semibold leading-none tracking-[-0.04em] text-foreground [text-shadow:0_0_64px_color-mix(in_oklab,var(--primary)_40%,transparent)]"
          style={rise(0)}
        >
          {code}
        </h1>
        <h2
          className="nf-rise mt-6 max-w-lg text-balance text-[clamp(1.5rem,4.4vw,2.25rem)] font-medium leading-[1.15] tracking-[-0.02em]"
          style={rise(2)}
        >
          {title}
        </h2>
        <p
          className="nf-rise mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]"
          style={rise(3)}
        >
          {description}
        </p>
        <NotFoundActions
          className="mt-8"
          primary={primaryAction}
          secondary={secondaryAction}
          linkComponent={linkComponent}
          index={4}
        />
        {showShortcuts && (
          <NotFoundShortcuts
            className="mt-10"
            title={shortcutsTitle}
            items={shortcuts}
            linkComponent={linkComponent}
            index={7}
          />
        )}
      </div>
    </NotFoundShell>
  );
}

export default HyperspaceNotFoundSection;
