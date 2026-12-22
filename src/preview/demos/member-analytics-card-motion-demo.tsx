"use client";

import React from "react";
import { MemberAnalyticsCard } from "@/components/custom/blocks/motion/MemberAnalyticsCardBlock";
import { isDefaultAccent, resolveAccent } from "@/lib/accent";

export default function MemberAnalyticsCardMotionDemo({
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

  return <MemberAnalyticsCard themeColor={accent} />;
}
