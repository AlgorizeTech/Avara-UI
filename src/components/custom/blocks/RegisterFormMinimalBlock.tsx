"use client";

import { cn } from "@/lib/utils";
import { getThemeStyles } from "./register-form-theme";
import {
  RegisterFormCard,
  type RegisterFormCardProps,
  type RegisterFormValues,
} from "@/components/custom/ui/register-form-kit";

export type { RegisterFormValues };

export interface RegisterFormMinimalProps extends Omit<RegisterFormCardProps, "look"> {
  className?: string;
  style?: React.CSSProperties;
}

/** A sign-up form with no card around it, so the fields sit on your own background. */
export function RegisterFormMinimal({
  color = "primary",
  className,
  style,
  ...form
}: RegisterFormMinimalProps) {
  const { style: themeStyle } = getThemeStyles(color);
  return (
    <div
      className={cn(
        "w-full max-w-[480px] mx-auto p-4 xs:p-6 sm:p-8 md:p-10 transition-colors duration-300 bg-transparent",
        className,
      )}
      style={{ ...themeStyle, ...style }}
    >
      <RegisterFormCard look="minimal" color={color} {...form} />
    </div>
  );
}

export default RegisterFormMinimal;
