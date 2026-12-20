"use client";

import React from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, Clock } from "lucide-react";
import data from "../data.json";

export function RecentActivitySection({
  searchQuery = "",
}: {
  searchQuery?: string;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { title, groups } = data.recentActivity;
  const query = searchQuery.trim().toLowerCase();

  const filteredGroups = groups
    .map((group) => ({
      ...group,
      items: query
        ? group.items.filter(
            (item) =>
              item.name.toLowerCase().includes(query) ||
              group.label.toLowerCase().includes(query),
          )
        : group.items,
    }))
    .filter((group) => group.items.length > 0);
  const displayGroups = filteredGroups.length > 0 ? filteredGroups : groups;

  return (
    <motion.section
      initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.48, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
          <Clock className="size-3.5 text-[color:var(--do-text-subtle)]" />
          <span>{title}</span>
        </span>
        <ArrowUpRight className="size-3.5 text-[color:var(--do-text-subtle)]" />
      </div>

      {/* Activity Groups */}
      <div className="mt-3 space-y-3">
        {displayGroups.map((group, gIdx) => (
          <div key={group.label}>
            <p className="text-[10.5px] font-medium text-[color:var(--do-text-subtle)]">
              {group.label}
            </p>
            <div className="mt-1.5 space-y-2">
              {group.items.map((item, iIdx) => (
                <motion.div
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.36,
                    delay: prefersReducedMotion ? 0 : 0.28 + (gIdx * 2 + iIdx) * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-center justify-between gap-2.5 rounded-lg border border-[color:var(--do-border)] bg-[var(--do-muted-hover)] px-2.5 py-2"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-9 shrink-0 rounded-md object-cover bg-[var(--do-border-strong)]"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[11.5px] font-semibold text-[color:var(--do-text)]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 truncate text-[10px] text-[color:var(--do-text-faint)]">
                        <span>{item.meta}</span>
                        <span className="mx-1 text-[#d4d4d8]">·</span>
                        <span className="text-[color:var(--do-red-text)]/85">{item.time}</span>
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11.5px] font-semibold text-[color:var(--do-text)] tabular-nums">
                    {item.price}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
