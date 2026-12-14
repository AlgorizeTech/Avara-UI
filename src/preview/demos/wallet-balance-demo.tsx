"use client";

import React from "react";
import { WalletBalance, type WalletBalanceProps } from "@/components/custom/blocks/WalletBalanceBlock";

export default function WalletBalanceDemo(props: WalletBalanceProps) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-lg p-4 sm:p-6 md:p-8">
        <WalletBalance {...props} />
      </div>
    </div>
  );
}
