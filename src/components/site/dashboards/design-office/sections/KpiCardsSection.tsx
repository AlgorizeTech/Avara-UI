"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Headphones,
  ListChecks,
  Tag,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import data from "../data.json";

const KPI_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  tag: Tag,
  list: ListChecks,
  users: Users,
  headphones: Headphones,
};

function parseMetricFormat(raw: string, multiplier: number) {
  const hasDollar = raw.startsWith("$");
  const hasDotThousands = /^\$?\d{1,3},\d{3}\.\d{3}$/.test(raw);
  const numeric = Number(raw.replace(/[^0-9]/g, ""));
  const target =
    Number.isFinite(numeric) && numeric > 0
      ? Math.round(numeric * multiplier)
      : 0;
  return { hasDollar, hasDotThousands, target };
}

function formatMetricNumber(
  value: number,
  hasDollar: boolean,
  hasDotThousands: boolean,
) {
  const rounded = Math.max(0, Math.round(value));
  if (hasDotThousands) {
    const str = String(rounded).padStart(4, "0");
    const head = str.slice(0, -3).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    const tail = str.slice(-3);
    return `${hasDollar ? "$" : ""}${head}.${tail}`;
  }
  return `${hasDollar ? "$" : ""}${rounded.toLocaleString("en-US")}`;
}

function KpiCountUp({
  raw,
  multiplier,
}: {
  raw: string;
  multiplier: number;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { hasDollar, hasDotThousands, target } = parseMetricFormat(
    raw,
    multiplier,
  );
  const [displayNum, setDisplayNum] = useState(
    prefersReducedMotion ? target : 0,
  );
  const prevTargetRef = useRef(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (prefersReducedMotion) {
      prevTargetRef.current = target;
      return;
    }

    const from = prevTargetRef.current;
    const to = target;
    prevTargetRef.current = to;

    const startTime = performance.now();
    const duration = 900;
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayNum(from + (to - from) * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [target, prefersReducedMotion]);

  const shown = prefersReducedMotion ? target : displayNum;
  return <>{formatMetricNumber(shown, hasDollar, hasDotThousands)}</>;
}

export function KpiCardsSection({
  periodMultiplier = 1,
  searchQuery = "",
}: {
  periodMultiplier?: number;
  searchQuery?: string;
}) {
  const query = searchQuery.trim().toLowerCase();
  const visibleKpis = query
    ? data.kpis.filter(
        (k) =>
          k.title.toLowerCase().includes(query) ||
          k.note.toLowerCase().includes(query),
      )
    : data.kpis;
  const items = visibleKpis.length > 0 ? visibleKpis : data.kpis;

  const prefersReducedMotion = Boolean(useReducedMotion());

  return (
    <section
      aria-label="Key metrics"
      className="grid grid-cols-1 gap-3 @sm:grid-cols-2 @4xl:grid-cols-4"
    >
      {items.map((kpi, idx) => {
        const Icon = KPI_ICON_MAP[kpi.icon] ?? Tag;
        const isUp = kpi.trend === "up";

        return (
          <motion.article
            key={kpi.id}
            initial={
              prefersReducedMotion ? false : { opacity: 0, y: 12 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: prefersReducedMotion ? 0 : idx * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="rounded-[14px] border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1"
          >
            {/* Outer Header Strip */}
            <div className="flex items-center gap-1.5 px-2.5 py-1.5 text-[10px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
              <Icon className="size-3 text-[color:var(--do-text-muted)]" />
              <span>{kpi.title}</span>
            </div>

            {/* Inner Card */}
            <div className="rounded-[10px] border border-[color:var(--do-border)] bg-[var(--do-card)] px-3 py-2.5 shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
              {/* Metric Value + Arrow */}
              <div className="flex items-center justify-between gap-2">
                <div className="flex min-w-0 flex-wrap items-baseline gap-1.5">
                  <span className="text-[20px] font-semibold leading-none tracking-[-0.025em] text-[color:var(--do-text)] tabular-nums">
                    <KpiCountUp raw={kpi.value} multiplier={periodMultiplier} />
                  </span>
                  {"inlineBadge" in kpi && kpi.inlineBadge && (
                    <span className="rounded-md bg-[var(--do-green-bg)] px-1.5 py-0.5 text-[9.5px] font-semibold text-[color:var(--do-green-text)]">
                      {kpi.inlineBadge}
                    </span>
                  )}
                  {"unit" in kpi && kpi.unit && (
                    <span className="text-[11px] font-normal text-[color:var(--do-text-subtle)]">
                      {kpi.unit}
                    </span>
                  )}
                </div>
                <ArrowUpRight className="size-3.5 shrink-0 text-[color:var(--do-text-muted)]" />
              </div>

              {/* Footer Delta Row */}
              <div className="mt-2.5 flex items-center gap-1.5 text-[10.5px]">
                <span
                  className={cn(
                    "inline-flex items-center gap-0.5 rounded-full px-1.5 py-0.5 text-[9.5px] font-semibold tabular-nums",
                    isUp
                      ? "bg-[var(--do-green-bg)] text-[color:var(--do-green-text)]"
                      : "bg-[var(--do-red-bg)] text-[color:var(--do-red-text)]",
                  )}
                >
                  {isUp ? (
                    <ArrowUpRight className="size-2.5" />
                  ) : (
                    <ArrowDownRight className="size-2.5" />
                  )}
                  <span>{kpi.delta}</span>
                </span>
                <span className="text-[color:var(--do-text-subtle)]">{kpi.note}</span>
              </div>
            </div>
          </motion.article>
        );
      })}
    </section>
  );
}
