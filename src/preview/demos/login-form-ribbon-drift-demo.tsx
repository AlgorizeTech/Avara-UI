"use client";

import { LoginFormRibbonDrift, type LoginFormRibbonDriftProps } from "@/components/custom/blocks/LoginFormRibbonDriftBlock";

export default function LoginFormRibbonDriftDemo({ color = "primary", ...props }: LoginFormRibbonDriftProps) {
  return (
    <div
      className="w-full max-w-full flex items-center justify-center min-h-[600px] transition-colors duration-300 relative overflow-hidden rounded-2xl p-0"
    >
      <div className="relative z-10 w-full max-w-full min-w-0 h-full flex justify-center overflow-hidden">
        <LoginFormRibbonDrift
          key={`${color}-${props.heading || ""}-${props.image || ""}`}
          color={color}
          onGoogle={() => {}}
          {...props}
        />
      </div>
    </div>
  );
}
