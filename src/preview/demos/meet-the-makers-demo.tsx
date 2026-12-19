"use client";

import React from "react";
import { MeetTheMakers } from "@/components/custom/blocks/MeetTheMakersBlock";
import { isDefaultAccent, resolveAccent } from "@/lib/accent";

export default function MeetTheMakersDemo({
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

  return <MeetTheMakers themeColor={accent} />;
}
