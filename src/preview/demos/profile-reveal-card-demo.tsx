"use client";

import React from "react";
import { ProfileRevealCard } from "@/components/custom/blocks/ProfileRevealCardBlock";
import { isDefaultAccent, resolveAccent } from "@/lib/accent";

export default function ProfileRevealCardDemo({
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

  return <ProfileRevealCard themeColor={accent} />;
}
