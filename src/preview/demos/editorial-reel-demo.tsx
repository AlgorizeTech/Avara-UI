"use client";

import React from "react";
import { EditorialReel } from "@/components/custom/blocks/EditorialReelBlock";
import { isDefaultAccent, resolveAccent } from "@/lib/accent";

export default function EditorialReelDemo({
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

  return <EditorialReel themeColor={accent} />;
}
