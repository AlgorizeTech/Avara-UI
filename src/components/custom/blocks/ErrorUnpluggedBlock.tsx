"use client";

import { cn } from "@/lib/utils";
import { CopyChip, ErrorActions, StatusChip, useErrorActions, useErrorArrival, useSoftLoop, type ErrorSectionBaseProps } from "@/components/custom/ui/error-kit";
import { WELL } from "@/components/custom/ui/overlay";

export interface ErrorUnpluggedProps extends ErrorSectionBaseProps {
  /** Large status number drawn softly behind the illustration. */
  errorCode?: string;
}

const DEFAULT_TITLE = "We lost the connection";
const DEFAULT_DESCRIPTION =
  "Something unplugged on our end while loading this page. Nothing you did caused it, and nothing was lost. Give it another go.";

/** A cable pulled out of its socket: the plug and socket drift, a spark flickers between them. */
function UnpluggedArt() {
  const plug = useSoftLoop<SVGGElement>(
    [{ transform: "translateX(0px)" }, { transform: "translateX(-9px)" }],
    3600,
  );
  const socket = useSoftLoop<SVGGElement>(
    [{ transform: "translateX(0px)" }, { transform: "translateX(9px)" }],
    3600,
  );
  const spark = useSoftLoop<SVGGElement>(
    [
      { opacity: 0.15, transform: "scale(0.85)" },
      { opacity: 1, transform: "scale(1.1)" },
    ],
    1100,
  );
  const shadow = useSoftLoop<SVGEllipseElement>(
    [{ opacity: 0.5, transform: "scaleX(1)" }, { opacity: 0.25, transform: "scaleX(1.12)" }],
    3600,
  );

  return (
    <svg
      viewBox="0 0 320 150"
      role="img"
      aria-label="A cable unplugged from its socket"
      className="mx-auto h-auto w-full max-w-[20rem] overflow-visible text-foreground sm:max-w-sm"
    >
      <ellipse
        ref={shadow}
        cx="160"
        cy="132"
        rx="92"
        ry="7"
        className="fill-foreground/15 blur-[6px]"
        style={{ transformOrigin: "160px 132px", transformBox: "fill-box" }}
      />
      {/* cables */}
      <path d="M0 112 C 44 112, 52 78, 96 78" fill="none" strokeWidth="9" strokeLinecap="round" className="stroke-foreground/80" />
      <path d="M224 78 C 268 78, 276 112, 320 112" fill="none" strokeWidth="9" strokeLinecap="round" className="stroke-foreground/80" />
      {/* plug */}
      <g ref={plug}>
        <rect x="84" y="56" width="58" height="44" rx="14" className="fill-card drop-shadow-[0_10px_14px_rgba(0,0,0,0.14)]" />
        <rect x="142" y="64" width="22" height="8" rx="4" className="fill-muted-foreground/70" />
        <rect x="142" y="84" width="22" height="8" rx="4" className="fill-muted-foreground/70" />
        <rect x="96" y="68" width="18" height="6" rx="3" className="fill-foreground/10" />
      </g>
      {/* socket */}
      <g ref={socket}>
        <rect x="178" y="56" width="58" height="44" rx="14" className="fill-card drop-shadow-[0_10px_14px_rgba(0,0,0,0.14)]" />
        <rect x="178" y="64" width="16" height="8" rx="4" className="fill-foreground/15" />
        <rect x="178" y="84" width="16" height="8" rx="4" className="fill-foreground/15" />
        <rect x="206" y="68" width="18" height="6" rx="3" className="fill-foreground/10" />
      </g>
      {/* spark */}
      <g ref={spark} style={{ transformOrigin: "171px 78px", transformBox: "fill-box" }}>
        <path
          d="M165 58 l-7 15 h11 l-6 15"
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="stroke-destructive"
        />
        <circle cx="171" cy="78" r="16" className="fill-destructive/20 blur-[8px]" />
      </g>
    </svg>
  );
}

export function ErrorUnplugged({
  errorCode = "500",
  title,
  description,
  errorId = "ERR_0x9481FA",
  onRetry,
  onHome,
  onSupport,
  className,
  ...props
}: ErrorUnpluggedProps) {
  const { copied, retrying, copy, handleRetry } = useErrorActions({ errorId, onRetry });
  const arrival = useErrorArrival();

  return (
    <section
      ref={arrival}
      className={cn("relative flex w-full items-center justify-center overflow-hidden px-4 py-12 font-sans sm:px-6 sm:py-20", className)}
      {...props}
    >
      <span
        aria-hidden
        data-arrive=""
        className="pointer-events-none absolute left-1/2 top-6 -translate-x-1/2 select-none text-[clamp(7rem,30vw,16rem)] font-semibold leading-none tracking-tighter text-foreground/[0.05] blur-[3px] sm:top-2"
      >
        {errorCode}
      </span>

      <div className="relative flex w-full max-w-xl flex-col items-center text-center">
        <div data-arrive="" className="w-full">
          <UnpluggedArt />
        </div>
        <StatusChip data-arrive="" className="mt-6">
          Error {errorCode}
        </StatusChip>
        <h1
          data-arrive=""
          className="mt-4 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl md:text-4xl"
        >
          {title || DEFAULT_TITLE}
        </h1>
        <p data-arrive="" className="mt-3 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
          {description || DEFAULT_DESCRIPTION}
        </p>
        <ErrorActions
          className="mt-7 sm:justify-center"
          onRetry={handleRetry}
          onHome={onHome}
          onSupport={onSupport}
          retrying={retrying}
        />
        <div data-arrive="" className={cn("mt-8 inline-flex max-w-full items-center gap-2 rounded-full py-1 pl-4 pr-1", WELL)}>
          <span className="truncate font-mono text-xs text-muted-foreground">
            Reference <span className="text-foreground">{errorId}</span>
          </span>
          <CopyChip copied={copied} onClick={() => copy(errorId)} />
        </div>
      </div>
    </section>
  );
}

export default ErrorUnplugged;
