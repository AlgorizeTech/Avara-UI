"use client";

import React from "react";
import { WalletPots, type WalletPotsProps } from "@/components/custom/blocks/WalletPotsBlock";

export default function WalletPotsDemo(props: WalletPotsProps) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-lg p-4 sm:p-6 md:p-8">
        <WalletPots {...props} />
      </div>
    </div>
  );
}
