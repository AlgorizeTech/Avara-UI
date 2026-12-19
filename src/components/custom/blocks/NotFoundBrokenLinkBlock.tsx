"use client";

import {
  BookOpenIcon,
  HomeIcon,
  LayoutGridIcon,
  LifeBuoyIcon,
  TagIcon,
} from "@/components/custom/ui/animated-icons";
import {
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

export interface BrokenLinkNotFoundSectionProps extends NotFoundBaseProps, NotFoundShortcutProps {
  /** The address that failed, shown in a small address chip. */
  path?: string;
}

const CABLE_LEFT = "M108 60C74 60 62 32 14 32";
const CABLE_RIGHT = "M252 60C286 60 298 88 346 88";

/** A plug and a socket that drift toward each other and never quite meet. */
function Unplugged() {
  return (
    <svg viewBox="0 0 360 120" aria-hidden className="h-auto w-full max-w-[420px] overflow-visible">
      {/* Cables, with a signal that runs toward the gap and goes nowhere */}
      {[CABLE_LEFT, CABLE_RIGHT].map((d) => (
        <g key={d} fill="none" strokeLinecap="round">
          <path d={d} className="stroke-foreground/[0.12]" strokeWidth={7} />
          <path
            d={d}
            pathLength={100}
            className="nf-loop stroke-primary/60 [animation:nf-flow_1.6s_linear_infinite]"
            strokeWidth={2}
            strokeDasharray="3 9"
          />
        </g>
      ))}

      {/* The gap: a soft spark that cannot decide whether to catch */}
      <g className="nf-loop [animation:nf-spark_2.8s_ease-in-out_infinite] [transform-box:fill-box] [transform-origin:center]">
        <circle cx="180" cy="60" r="26" className="fill-primary/25 blur-xl" />
        <path d="M180 46l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" className="fill-primary" />
      </g>

      <g className="nf-loop [animation:nf-plug-l_5s_ease-in-out_infinite] drop-shadow-[0_8px_8px_rgba(0,0,0,0.12)]">
        <rect x="156" y="49" width="22" height="6" rx="3" className="fill-foreground/70" />
        <rect x="156" y="65" width="22" height="6" rx="3" className="fill-foreground/70" />
        <rect x="104" y="36" width="56" height="48" rx="14" className="fill-card" />
        <rect x="116" y="52" width="12" height="16" rx="6" className="fill-primary/20" />
      </g>
      <g className="nf-loop [animation:nf-plug-r_5s_ease-in-out_infinite] drop-shadow-[0_8px_8px_rgba(0,0,0,0.12)]">
        <rect x="200" y="36" width="56" height="48" rx="14" className="fill-card" />
        <rect x="200" y="49" width="14" height="6" rx="3" className="fill-foreground/20" />
        <rect x="200" y="65" width="14" height="6" rx="3" className="fill-foreground/20" />
        <rect x="232" y="52" width="12" height="16" rx="6" className="fill-primary/20" />
      </g>
    </svg>
  );
}

export function BrokenLinkNotFoundSection({
  code = "404",
  title = "That link is no longer connected",
  description = "The page was moved, renamed or removed. Nothing is wrong on your end.",
  path = "/docs/old-page",
  primaryAction = { label: "Go to the docs", href: "/docs", icon: <BookOpenIcon className="size-4" /> },
  secondaryAction = { label: "Back to home", href: "/", icon: <HomeIcon className="size-4" /> },
  shortcutsTitle = "Try one of these",
  shortcuts = [
    { label: "Components", href: "/docs/components", icon: <LayoutGridIcon /> },
    { label: "Pricing", href: "/pricing", icon: <TagIcon /> },
    { label: "Support", href: "/support", icon: <LifeBuoyIcon /> },
  ],
  showShortcuts = true,
  color,
  linkComponent,
  className,
  ...props
}: BrokenLinkNotFoundSectionProps) {
  return (
    <NotFoundShell color={color} className={className} {...props}>
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[30%] -z-10 size-[min(80vw,480px)] -translate-x-1/2 rounded-full bg-primary/10 blur-[110px]"
      />
      <div className="flex w-full max-w-xl flex-col items-center">
        <div className="nf-rise flex w-full justify-center" style={rise(0)}>
          <Unplugged />
        </div>
        <h1
          className="nf-focus mt-6 select-none text-[clamp(4rem,16vw,6rem)] font-semibold leading-none tracking-[-0.04em]"
          style={rise(1)}
        >
          {code}
        </h1>
        <p
          className={`nf-rise mt-5 inline-flex max-w-full items-center gap-2 rounded-full px-3.5 py-1.5 text-xs text-muted-foreground ${NOT_FOUND_WELL}`}
          style={rise(2)}
        >
          <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-destructive" />
          <span className="truncate line-through decoration-destructive/50">{path}</span>
        </p>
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

export default BrokenLinkNotFoundSection;
