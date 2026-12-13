"use client";

import React from "react";
import { WalletStack, type WalletStackProps } from "@/components/custom/blocks/WalletStackBlock";

export default function WalletStackDemo(props: WalletStackProps) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-lg p-4 sm:p-6 md:p-8">
        <WalletStack {...props} />
      </div>
    </div>
  );
}
