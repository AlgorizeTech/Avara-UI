"use client";

import React from "react";
import { VerificationStack } from "@/components/custom/blocks/motion/VerificationStackBlock";
import { isDefaultAccent, resolveAccent } from "@/lib/accent";

export default function VerificationStackMotionDemo({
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

  return <VerificationStack themeColor={accent} />;
}
