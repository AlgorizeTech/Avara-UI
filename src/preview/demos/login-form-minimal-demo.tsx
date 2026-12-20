"use client";

import { LoginFormMinimal, type LoginFormMinimalProps } from "@/components/custom/blocks/LoginFormMinimalBlock";

export default function LoginFormMinimalDemo({ color = "primary", ...props }: LoginFormMinimalProps) {
  return (
    <div
      className="w-full max-w-full flex items-center justify-center min-h-[600px] transition-colors duration-300 relative overflow-hidden rounded-2xl bg-muted/40 py-12"
    >
      <div className="relative z-10 w-full max-w-full min-w-0 h-full flex justify-center overflow-hidden">
        <LoginFormMinimal
          key={`${color}-${props.title || ""}`}
          color={color}
          {...props}
        />
      </div>
    </div>
  );
}
