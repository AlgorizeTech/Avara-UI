"use client";

import LoginForm, {
  LoginFormProps,
} from "@/components/custom/blocks/LoginForm";

export default function LoginFormDemo({
  variant = "default",
  color = "primary",
  ...props
}: LoginFormProps) {
  // The flows are a single card with no ground of their own: render them bare,
  // exactly as the usage code does.
  if (variant === "passwordless") {
    return <LoginForm key={color} variant={variant} color={color} {...props} />;
  }

  const isFullBleed =
    variant === "split" ||
    variant === "scenic" ||
    variant === "nature" ||
    variant === "landscape" ||
    variant === "glass" ||
    variant === "liquid-glass" ||
    variant === "ribbon-drift";

  return (
    <div
      className={`w-full max-w-full flex items-center justify-center min-h-[600px] transition-colors duration-300 relative overflow-hidden rounded-2xl ${
        isFullBleed ? "p-0" : "bg-muted/40 py-12"
      }`}
    >
      <div className="relative z-10 w-full max-w-full min-w-0 h-full flex justify-center overflow-hidden">
        <LoginForm
          key={`${variant}-${color}-${props.title || props.heading || ""}-${props.bgImage || props.image || ""}`}
          variant={variant}
          color={color}
          {...props}
        />
      </div>
    </div>
  );
}
