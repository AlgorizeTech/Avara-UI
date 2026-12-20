"use client";

import { RegisterFormRibbonDrift, type RegisterFormRibbonDriftProps } from "@/components/custom/blocks/RegisterFormRibbonDriftBlock";

export default function RegisterFormRibbonDriftDemo({ color = "primary", ...props }: RegisterFormRibbonDriftProps) {
  return (
    <div
      className="w-full max-w-full flex items-center justify-center min-h-[600px] transition-colors duration-300 relative overflow-hidden rounded-2xl p-0"
    >
      <div className="relative z-10 w-full max-w-full min-w-0 h-full flex justify-center overflow-hidden">
        <RegisterFormRibbonDrift
          key={`${color}-${props.heading || ""}-${props.image || ""}`}
          color={color}
          onGoogle={() => {}}
          {...props}
        />
      </div>
    </div>
  );
}
