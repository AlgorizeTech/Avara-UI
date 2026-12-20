"use client";

import type React from "react";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";
import { ArrowRightIcon, CheckIcon } from "@/components/custom/ui/animated-icons";
import { FOCUS, WELL } from "@/components/custom/ui/overlay";
import {
  ERROR_TRAY,
  StatusChip,
  useErrorArrival,
  useSoftLoop,
  type ErrorSectionBaseProps,
} from "@/components/custom/ui/error-kit";

export interface ErrorMaintenanceProps extends ErrorSectionBaseProps {
  /** Status number shown in the chip, e.g. "503". */
  errorCode?: string;
  /** When the service is expected back: a Date, a timestamp, or an ISO string. Counts down live. */
  resumeAt?: Date | number | string;
  /** Called with the email a visitor leaves to be told when it is back. */
  onNotify?: (email: string) => void | Promise<void>;
}

const DEFAULT_TITLE = "We're upgrading, back shortly";
const DEFAULT_DESCRIPTION =
  "We're moving to faster infrastructure. Your work is saved, and the app comes back by itself when we finish.";

const pad = (n: number) => String(Math.max(0, n)).padStart(2, "0");

function useCountdown(resumeAt?: Date | number | string) {
  // Computed after mount, so the server and the browser never disagree on "now".
  const [left, setLeft] = useState<number | null>(null);
  useEffect(() => {
    const target = resumeAt === undefined ? Date.now() + 47 * 60_000 : new Date(resumeAt).getTime();
    const tick = () => setLeft(Math.max(0, Math.floor((target - Date.now()) / 1000)));
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
    // a Date passed inline changes identity every render; its value is what matters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resumeAt === undefined ? 0 : new Date(resumeAt).getTime()]);
  return left;
}

function RackLight({ delay }: { delay: number }) {
  const ref = useSoftLoop<HTMLSpanElement>([{ opacity: 0.25 }, { opacity: 1 }], 900, delay);
  return <span ref={ref} className="size-2 rounded-full bg-amber-500" />;
}

/** Three server slabs with status lights that run one after another. */
function RackArt() {
  const sweep = useSoftLoop<HTMLDivElement>(
    [{ transform: "translateX(-60%)", opacity: 0 }, { transform: "translateX(260%)", opacity: 1 }],
    2400,
  );
  const indent = ["", "ml-3", "ml-6"];
  return (
    <div data-arrive="" className="relative mx-auto w-full max-w-[15rem] sm:mx-0" aria-hidden>
      <div className="flex flex-col gap-2.5">
        {indent.map((offset, row) => (
          <div
            key={row}
            className={cn(
              "relative flex h-12 items-center gap-2 overflow-hidden rounded-2xl bg-card px-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.05),0_14px_24px_-14px_rgba(0,0,0,0.22)]",
              offset,
            )}
          >
            <RackLight delay={row * 300} />
            <span className="h-1.5 w-10 rounded-full bg-foreground/10" />
            <span className="h-1.5 flex-1 rounded-full bg-foreground/[0.06]" />
            {row === 0 && (
              <div
                ref={sweep}
                className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-primary/10 to-transparent blur-sm"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export function ErrorMaintenance({
  errorCode = "503",
  title,
  description,
  resumeAt,
  onNotify,
  className,
  ...props
}: ErrorMaintenanceProps) {
  const arrival = useErrorArrival();
  const left = useCountdown(resumeAt);
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "done">("idle");

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || status !== "idle") return;
    setStatus("sending");
    try {
      await onNotify?.(email.trim());
    } finally {
      setStatus("done");
    }
  };

  const parts =
    left === null
      ? [["--", "hours"], ["--", "min"], ["--", "sec"]]
      : [
          [pad(Math.floor(left / 3600)), "hours"],
          [pad(Math.floor((left % 3600) / 60)), "min"],
          [pad(left % 60), "sec"],
        ];

  return (
    <section
      ref={arrival}
      className={cn("relative flex w-full items-center justify-center px-3 py-8 font-sans sm:px-6 sm:py-14", className)}
      {...props}
    >
      <div className={cn("grid w-full max-w-4xl items-center gap-7 p-5 sm:p-8 md:grid-cols-[1fr_auto] md:gap-12 md:p-10", ERROR_TRAY)}>
        <div className="min-w-0">
          <StatusChip data-arrive="" tone="warning">
            Scheduled maintenance · {errorCode}
          </StatusChip>
          <h1
            data-arrive=""
            className="mt-4 text-balance text-2xl font-semibold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            {title || DEFAULT_TITLE}
          </h1>
          <p data-arrive="" className="mt-3 max-w-lg text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
            {description || DEFAULT_DESCRIPTION}
          </p>

          <div data-arrive="" className="mt-6 flex items-stretch gap-2" role="timer" aria-label="Time until we are back">
            {parts.map(([value, unit]) => (
              <div key={unit} className={cn("flex min-w-[4.25rem] flex-col items-center rounded-[1.25rem] px-3 py-2.5 sm:min-w-20", WELL)}>
                <span className="text-2xl font-semibold tabular-nums tracking-tight text-foreground sm:text-3xl">{value}</span>
                <span className="text-[11px] text-muted-foreground">{unit}</span>
              </div>
            ))}
          </div>

          <form data-arrive="" onSubmit={submit} className="mt-6 max-w-md">
            {status === "done" ? (
              <p role="status" className={cn("flex h-12 items-center gap-2 rounded-full px-5 text-sm text-foreground", WELL)}>
                <CheckIcon className="size-4 text-emerald-600 dark:text-emerald-400" animateOnMount />
                We'll email you the moment it's back.
              </p>
            ) : (
              <label className={cn("flex h-12 items-center gap-2 rounded-full pl-5 pr-1.5 focus-within:ring-2 focus-within:ring-ring/30", WELL)}>
                <span className="sr-only">Email address</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  autoComplete="email"
                  className="min-w-0 flex-1 bg-transparent text-sm text-foreground outline-none placeholder:text-muted-foreground"
                />
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={cn(
                    "flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98] disabled:opacity-60 motion-reduce:transition-none",
                    FOCUS,
                  )}
                >
                  Notify me
                  <ArrowRightIcon className="size-4" />
                </button>
              </label>
            )}
          </form>
        </div>

        <RackArt />
      </div>
    </section>
  );
}

export default ErrorMaintenance;
