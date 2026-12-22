"use client";

import React from "react";
import { DailyAgendaCard } from "@/components/custom/blocks/motion/DailyAgendaCardBlock";
import { isDefaultAccent, resolveAccent } from "@/lib/accent";

export default function DailyAgendaCardMotionDemo({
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

  return <DailyAgendaCard themeColor={accent} />;
}
