"use client";

import { cn } from "@/lib/utils";
import { getThemeStyles } from "./login-form-theme";
import {
  LoginFormCard,
  type LoginFormCardProps,
  type LoginFormValues,
} from "@/components/custom/ui/login-form-kit";

export type { LoginFormValues };

export interface LoginFormGlassProps extends Omit<LoginFormCardProps, "look"> {
  /** Full-bleed photo behind the frosted card. */
  bgImage?: string;
  className?: string;
  style?: React.CSSProperties;
}

/** A translucent sign-in card over a full-bleed photo. */
export function LoginFormGlass({
  color = "primary",
  bgImage = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1600,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
  className,
  style,
  ...form
}: LoginFormGlassProps) {
  const { style: themeStyle } = getThemeStyles(color);
  return (
    <div
      className={cn(
        "relative w-full min-h-[600px] sm:min-h-[700px] flex items-center justify-center overflow-hidden rounded-3xl p-4 sm:p-6 md:p-8",
        className,
      )}
      style={{ ...themeStyle, ...style }}
    >
      {/* Full-bleed glass backdrop */}
      <img
        src={bgImage}
        alt="Glass landscape backdrop"
        className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
      />
      <div className="absolute inset-0 bg-black/45 backdrop-blur-[1px] pointer-events-none" />

      {/* Floating Glass Card */}
      <div className="relative z-10 w-full max-w-[460px] p-6 sm:p-8 md:p-10 bg-background/70 backdrop-blur-2xl backdrop-saturate-150 rounded-[1.75rem] ring-1 ring-white/30 shadow-[inset_0_1px_0_rgb(255_255_255/0.35),0_30px_60px_-24px_rgb(0_0_0/0.55)] transition-colors duration-300">
        <LoginFormCard look="glass" color={color} {...form} />
      </div>
    </div>
  );
}

export default LoginFormGlass;
