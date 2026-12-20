"use client";

import { cn } from "@/lib/utils";
import { getThemeStyles } from "./login-form-theme";
import {
  LoginFormCard,
  type LoginFormCardProps,
  type LoginFormValues,
} from "@/components/custom/ui/login-form-kit";

export type { LoginFormValues };

export interface LoginFormMinimalProps extends Omit<LoginFormCardProps, "look"> {
  className?: string;
  style?: React.CSSProperties;
}

/** A sign-in form with no card around it, so the fields sit on your own background. */
export function LoginFormMinimal({
  color = "primary",
  className,
  style,
  ...form
}: LoginFormMinimalProps) {
  const { style: themeStyle } = getThemeStyles(color);
  return (
    <div
      className={cn(
        "w-full max-w-[480px] mx-auto p-4 xs:p-6 sm:p-8 md:p-10 transition-colors duration-300 bg-transparent",
        className,
      )}
      style={{ ...themeStyle, ...style }}
    >
      <LoginFormCard look="minimal" color={color} {...form} />
    </div>
  );
}

export default LoginFormMinimal;
