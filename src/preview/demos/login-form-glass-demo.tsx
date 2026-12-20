"use client";

import { LoginFormGlass, type LoginFormGlassProps } from "@/components/custom/blocks/LoginFormGlassBlock";

export default function LoginFormGlassDemo({ color = "primary", ...props }: LoginFormGlassProps) {
  return (
    <div
      className="w-full max-w-full flex items-center justify-center min-h-[600px] transition-colors duration-300 relative overflow-hidden rounded-2xl p-0"
    >
      <div className="relative z-10 w-full max-w-full min-w-0 h-full flex justify-center overflow-hidden">
        <LoginFormGlass
          key={`${color}-${props.title || ""}-${props.bgImage || ""}`}
          color={color}
          {...props}
        />
      </div>
    </div>
  );
}
