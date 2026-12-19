"use client";

import React from "react";
import { PrismMetrics } from "@/components/custom/blocks/PrismMetricsBlock";
import { isDefaultAccent, resolveAccent } from "@/lib/accent";

export default function PrismMetricsDemo({
  themeColor,
  color,
}: {
  themeColor?: string;
  color?: string;
}) {
  const chosen = color || themeColor;
  const accent = isDefaultAccent(chosen)
    ? undefined
    : (resolveAccent(chosen) ?? chosen);

  return <PrismMetrics themeColor={accent} />;
}
