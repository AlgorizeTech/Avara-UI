"use client";

import React from "react";
import { TactileWallet } from "@/components/custom/blocks/TactileWalletBlock";
import { isDefaultAccent, resolveAccent } from "@/lib/accent";

export default function TactileWalletDemo({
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

  return <TactileWallet themeColor={accent} />;
}
