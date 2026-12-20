"use client";

import { useRef, useState } from "react";
import { useSwapBlur } from "@/lib/animate";
import { cn } from "@/lib/utils";
import { ServerIcon, TerminalIcon } from "@/components/custom/ui/animated-icons";
import { PillTabs, type PillTab } from "@/components/custom/ui/pill-tabs";
import { WELL } from "@/components/custom/ui/overlay";
import {
  ERROR_TRAY,
  CopyChip,
  ErrorActions,
  StatusChip,
  useErrorActions,
  useErrorArrival,
  useSoftLoop,
  type ErrorSectionBaseProps,
} from "@/components/custom/ui/error-kit";

export interface ErrorTerminalProps extends ErrorSectionBaseProps {
  /** Primary error code or status, e.g. "500", "503". */
  errorCode?: string;
}

const DEFAULT_TITLE = "Something broke on our side";
const DEFAULT_DESCRIPTION =
  "The server hit an unexpected error while loading this page. Your data is safe, and the details below are what our engineers need to fix it.";

const TABS: PillTab[] = [
  { value: "trace", label: "Trace" },
  { value: "request", label: "Request" },
  { value: "runtime", label: "Runtime" },
];

export function ErrorTerminal({
  errorCode = "500",
  title,
  description,
  errorDetails,
  errorId = "ERR_0x9481FA",
  onRetry,
  onHome,
  onSupport,
  className,
  ...props
}: ErrorTerminalProps) {
  const { copied, retrying, sampleDetails, copy, handleRetry } = useErrorActions({
    errorId,
    errorDetails,
    onRetry,
  });
  const [tab, setTab] = useState("trace");
  const arrival = useErrorArrival();
  const consoleRef = useRef<HTMLDivElement>(null);
  useSwapBlur(consoleRef, tab);
  const glow = useSoftLoop<HTMLDivElement>(
    [
      { transform: "translate3d(-8%, 0, 0) scale(1)", opacity: 0.7 },
      { transform: "translate3d(8%, 6%, 0) scale(1.12)", opacity: 1 },
    ],
    7000,
  );

  const lines: Record<string, string[]> = {
    trace: sampleDetails.split("\n"),
    request: [
      "GET /dashboard/orders?page=2",
      `status        ${errorCode} Internal Server Error`,
      "region        iad1",
      "duration      312 ms",
      `digest        ${errorId}`,
    ],
    runtime: [
      "node          22.4.0",
      "framework     next 15.3",
      "memory        412 MB / 1024 MB",
      "uptime        6d 14h",
      "deploy        a41f9c2 (production)",
    ],
  };
  const active = lines[tab] ?? lines.trace;

  return (
    <section
      ref={arrival}
      className={cn("relative flex w-full items-center justify-center px-3 py-8 font-sans sm:px-6 sm:py-14", className)}
      {...props}
    >
      <div className={cn("relative w-full max-w-3xl overflow-hidden", ERROR_TRAY)}>
        <div
          ref={glow}
          aria-hidden
          className="pointer-events-none absolute -top-28 left-1/2 h-56 w-[70%] -translate-x-1/2 rounded-full bg-destructive/15 blur-3xl will-change-transform"
        />

        <div className="relative flex items-center justify-between gap-3 px-4 pt-4 sm:px-7 sm:pt-6">
          <span data-arrive="" className="flex min-w-0 items-center gap-2 text-xs font-medium text-muted-foreground">
            <TerminalIcon className="size-4 shrink-0" animated={false} />
            <span className="truncate font-mono">diagnostic_monitor</span>
          </span>
          <StatusChip data-arrive="">HTTP {errorCode}</StatusChip>
        </div>

        <div className="relative space-y-5 p-4 sm:space-y-7 sm:p-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
            <div
              data-arrive=""
              className={cn(
                "flex size-14 shrink-0 items-center justify-center rounded-[1.25rem] text-destructive sm:size-[4.5rem]",
                WELL,
              )}
            >
              <ServerIcon className="size-7 sm:size-9" />
            </div>
            <div className="min-w-0 flex-1 space-y-2">
              <p data-arrive="" className="font-mono text-xs text-muted-foreground">
                incident <span className="text-foreground">{errorId}</span>
              </p>
              <h1
                data-arrive=""
                className="text-balance text-xl font-semibold tracking-tight text-foreground sm:text-2xl lg:text-3xl"
              >
                {title || DEFAULT_TITLE}
              </h1>
              <p data-arrive="" className="max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
                {description || DEFAULT_DESCRIPTION}
              </p>
            </div>
          </div>

          <div data-arrive="" className={cn("rounded-[1.25rem] p-2 sm:p-3", WELL)}>
            <div className="flex items-center justify-between gap-2">
              <PillTabs tabs={TABS} value={tab} onValueChange={setTab} className="min-w-0 max-w-full shrink [&_button]:h-8 [&_button]:px-3 [&_button]:text-xs" />
              <CopyChip
                copied={copied}
                label="Copy"
                className="max-sm:px-2.5 max-sm:[&>span]:sr-only"
                onClick={() => copy(`${errorId}\n${active.join("\n")}`)}
              />
            </div>
            <div ref={consoleRef} className="mt-2 max-h-56 overflow-y-auto px-2 py-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-3">
              <pre className="font-mono text-[11px] leading-relaxed sm:text-xs">
                <code className="grid">
                  {active.map((line, i) => (
                    <span
                      key={`${tab}-${i}`}
                      data-swap=""
                      className={cn(
                        "whitespace-pre-wrap break-words",
                        tab === "trace" && i === 0 ? "font-medium text-destructive" : "text-muted-foreground",
                      )}
                    >
                      {line}
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          </div>

          <ErrorActions
            onRetry={handleRetry}
            onHome={onHome}
            onSupport={onSupport}
            retrying={retrying}
            retryLabel="Reload page"
            retryingLabel="Reloading…"
          />
        </div>
      </div>
    </section>
  );
}

export default ErrorTerminal;
