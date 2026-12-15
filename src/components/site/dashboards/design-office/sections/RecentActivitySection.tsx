"use client";

import React from "react";
import { ArrowUpRight, Clock } from "lucide-react";
import data from "../data.json";

export function RecentActivitySection({
  searchQuery = "",
}: {
  searchQuery?: string;
}) {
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
    <section className="rounded-xl border border-[#ececef] bg-white p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)]">
      {/* Header */}
      <div className="flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[#52525b] uppercase">
          <Clock className="size-3.5 text-[#71717a]" />
          <span>{title}</span>
        </span>
        <ArrowUpRight className="size-3.5 text-[#71717a]" />
      </div>

      {/* Activity Groups */}
      <div className="mt-3 space-y-3">
        {displayGroups.map((group) => (
          <div key={group.label}>
            <p className="text-[10.5px] font-medium text-[#71717a]">
              {group.label}
            </p>
            <div className="mt-1.5 space-y-2">
              {group.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2.5 rounded-lg border border-[#f0f0f3] bg-[#fafafa] px-2.5 py-2"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="size-9 shrink-0 rounded-md object-cover bg-[#e4e4e7]"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-[11.5px] font-semibold text-[#111827]">
                        {item.name}
                      </p>
                      <p className="mt-0.5 truncate text-[10px] text-[#9ca3af]">
                        <span>{item.meta}</span>
                        <span className="mx-1 text-[#d4d4d8]">·</span>
                        <span className="text-[#ef4444]/85">{item.time}</span>
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11.5px] font-semibold text-[#111827] tabular-nums">
                    {item.price}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
