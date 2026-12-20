"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { ActivityIcon, ClockIcon } from "@/components/custom/ui/animated-icons";
import { WELL, SETTLE_CLASS } from "@/components/custom/ui/overlay";
import { PillTabs, type PillTab } from "@/components/custom/ui/pill-tabs";
import {
  ERROR_TRAY,
  ErrorActions,
  StatusChip,
  useErrorActions,
  useErrorArrival,
  type ErrorSectionBaseProps,
  type ServiceStatusItem,
} from "@/components/custom/ui/error-kit";

export interface IncidentUpdate {
  /** Short time label, e.g. "09:42". */
  time: string;
  /** What happened at that time. */
  label: string;
  /** Updates up to the current one are done; the current one pulses. */
  state: "done" | "current" | "next";
}

export interface ErrorStatusBoardProps extends ErrorSectionBaseProps {
  /** Services to list, with their live status. */
  services?: ServiceStatusItem[];
  /** Incident updates, oldest first. */
  updates?: IncidentUpdate[];
}

const DEFAULT_TITLE = "Some services are having trouble";
const DEFAULT_DESCRIPTION =
  "We found the cause and a fix is rolling out. Pages that depend on Payments may load slowly or fail until it finishes.";

const DEFAULT_SERVICES: ServiceStatusItem[] = [
  { name: "Web app", status: "operational", latency: "84 ms" },
  { name: "Public API", status: "operational", latency: "121 ms" },
  { name: "Payments", status: "outage", latency: "timeout" },
  { name: "Notifications", status: "degraded", latency: "1.8 s" },
];

const DEFAULT_UPDATES: IncidentUpdate[] = [
  { time: "09:12", label: "Investigating elevated error rates on Payments", state: "done" },
  { time: "09:31", label: "Cause identified: a database failover did not complete", state: "done" },
  { time: "09:48", label: "Fix is rolling out to all regions", state: "current" },
  { time: "10:15", label: "Monitoring recovery, then we will close the incident", state: "next" },
];

const TABS: PillTab[] = [
  { value: "services", label: "Services" },
  { value: "timeline", label: "Timeline" },
];

const STATUS = {
  operational: { label: "Operational", dot: "bg-emerald-500", bar: "bg-emerald-500/70", text: "text-emerald-600 dark:text-emerald-400" },
  degraded: { label: "Degraded", dot: "bg-amber-500", bar: "bg-amber-500/80", text: "text-amber-600 dark:text-amber-400" },
  outage: { label: "Outage", dot: "bg-destructive", bar: "bg-destructive/80", text: "text-destructive" },
} as const;

/** 30 day bars, stable for a given name so the page never changes between renders. */
function dayBars(name: string, status: ServiceStatusItem["status"]) {
  let seed = 0;
  for (const ch of name) seed = (seed * 31 + ch.charCodeAt(0)) % 997;
  return Array.from({ length: 30 }, (_, i) => {
    if (i === 29) return status;
    const roll = (seed * (i + 7) * 13) % 41;
    return roll === 0 ? "degraded" : "operational";
  });
}

export function ErrorStatusBoard({
  title,
  description,
  errorId = "INC-2048",
  services = DEFAULT_SERVICES,
  updates = DEFAULT_UPDATES,
  onRetry,
  onHome,
  onSupport,
  className,
  ...props
}: ErrorStatusBoardProps) {
  const { retrying, handleRetry } = useErrorActions({ errorId, onRetry });
  const [tab, setTab] = useState("services");
  const arrival = useErrorArrival();
  const worst = services.some((s) => s.status === "outage") ? "destructive" : "warning";

  const panel = (value: string) =>
    cn(
      "col-start-1 row-start-1 transition-[opacity,filter,transform] duration-500 motion-reduce:transition-none",
      SETTLE_CLASS,
      tab === value ? "translate-y-0 opacity-100 blur-0" : "pointer-events-none translate-y-2 opacity-0 blur-[6px]",
    );

  return (
    <section
      ref={arrival}
      className={cn("relative flex w-full items-center justify-center px-3 py-8 font-sans sm:px-6 sm:py-14", className)}
      {...props}
    >
      <div className={cn("w-full max-w-3xl p-4 sm:p-7", ERROR_TRAY)}>
        <div className="flex flex-col gap-3">
          <StatusChip data-arrive="" tone={worst} className="self-start">
            Incident {errorId}
          </StatusChip>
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

        <div data-arrive="" className={cn("mt-5 rounded-[1.25rem] p-2 sm:mt-7 sm:p-3", WELL)}>
          <PillTabs tabs={TABS} value={tab} onValueChange={setTab} className="w-full sm:w-fit" />

          <div className="mt-2 grid">
            <ul className={cn("flex flex-col gap-1", panel("services"))} aria-hidden={tab !== "services"} inert={tab !== "services"}>
              {services.map((service) => {
                const s = STATUS[service.status];
                return (
                  <li
                    key={service.name}
                    className="flex flex-col gap-2.5 rounded-2xl bg-card px-3 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:flex-row sm:items-center sm:gap-4 sm:px-4 sm:py-4"
                  >
                    <div className="flex min-w-0 flex-1 items-center justify-between gap-3 sm:justify-start">
                      <span className="flex min-w-0 items-center gap-2.5">
                        <span className={cn("size-2 shrink-0 rounded-full", s.dot)} aria-hidden />
                        <span className="truncate text-sm font-medium text-foreground">{service.name}</span>
                      </span>
                      <span className={cn("text-xs font-medium sm:hidden", s.text)}>{s.label}</span>
                    </div>
                    <div className="flex items-center gap-[2px]" aria-hidden>
                      {dayBars(service.name, service.status).map((state, i) => (
                        <span key={i} className={cn("h-5 w-[3px] rounded-full sm:h-6", STATUS[state].bar)} />
                      ))}
                    </div>
                    <div className="flex items-center justify-between gap-3 sm:w-40 sm:justify-end">
                      <span className="font-mono text-xs tabular-nums text-muted-foreground">{service.latency}</span>
                      <span className={cn("hidden w-24 text-right text-xs font-medium sm:inline", s.text)}>{s.label}</span>
                    </div>
                  </li>
                );
              })}
            </ul>

            <ol className={cn("flex flex-col gap-1", panel("timeline"))} aria-hidden={tab !== "timeline"} inert={tab !== "timeline"}>
              {updates.map((update) => (
                <li key={update.time} className="flex items-start gap-3 rounded-2xl bg-card px-3 py-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)] sm:px-4">
                  <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center text-muted-foreground">
                    {update.state === "current" ? (
                      <ActivityIcon className="size-4 text-amber-600 dark:text-amber-400" />
                    ) : (
                      <ClockIcon className={cn("size-4", update.state === "next" && "opacity-55")} />
                    )}
                  </span>
                  <div className={cn("min-w-0 flex-1", update.state === "next" && "opacity-55")}>
                    <p className="text-sm text-foreground">{update.label}</p>
                    <p className="mt-0.5 font-mono text-xs text-muted-foreground">{update.time}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        <ErrorActions
          className="mt-5 sm:mt-7"
          onRetry={handleRetry}
          onHome={onHome}
          onSupport={onSupport}
          retrying={retrying}
          retryLabel="Check again"
          retryingLabel="Checking…"
          supportLabel="Subscribe to updates"
        />
      </div>
    </section>
  );
}

export default ErrorStatusBoard;
