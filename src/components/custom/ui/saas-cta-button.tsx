import React from "react";
import { cn } from "@/lib/utils";
import { ArrowUpRightIcon } from "@/components/custom/ui/animated-icons";

export interface SaasCtaButtonProps {
  children: React.ReactNode;
  /** Renders a link when given, a button otherwise. */
  href?: string;
  onClick?: React.MouseEventHandler<HTMLElement>;
  /** `primary` is a gradient pill with a card-coloured chip; `secondary` swaps them. */
  variant?: "primary" | "secondary";
  /** `sm` is the navbar size. */
  size?: "default" | "sm";
  className?: string;
  /** Replaces the arrow in the round chip. */
  icon?: React.ReactNode;
  /** In Next.js pass `next/link`. */
  linkComponent?: React.ElementType;
}

const GRADIENT =
  "bg-[linear-gradient(110deg,color-mix(in_oklab,var(--primary)_72%,white)_0%,var(--primary)_50%,color-mix(in_oklab,var(--primary)_82%,black)_100%)]";

const VARIANT = {
  primary: cn(
    GRADIENT,
    "text-primary-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.22),0_12px_28px_-14px_color-mix(in_oklab,var(--primary)_80%,transparent)] hover:brightness-105",
  ),
  secondary:
    "bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] hover:bg-foreground/[0.04]",
} as const;

const CHIP = {
  primary: "bg-card text-primary shadow-sm",
  secondary: cn(GRADIENT, "text-primary-foreground"),
} as const;

const SIZE = {
  default: { pill: "h-12 gap-3 pl-6 text-[0.9375rem]", chip: "size-10" },
  sm: { pill: "h-10 gap-2 pl-4 text-sm", chip: "size-8" },
} as const;

/**
 * The call-to-action pill of the SaaS hero and navbar: a label and a round
 * icon chip on the right. Painted from the theme's `--primary`, so presets and
 * dark mode recolour it.
 */
export function SaasCtaButton({
  children,
  href,
  onClick,
  variant = "primary",
  size = "default",
  className,
  icon,
  linkComponent: Link = "a",
}: SaasCtaButtonProps) {
  const Comp: React.ElementType = href ? Link : "button";
  const sizes = SIZE[size];
  return (
    <Comp
      {...(href ? { href } : { type: "button" })}
      onClick={onClick}
      className={cn(
        "group relative inline-flex shrink-0 items-center justify-between whitespace-nowrap rounded-full py-1 pr-1 font-medium outline-none transition-[filter,background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] motion-reduce:transition-none",
        sizes.pill,
        VARIANT[variant],
        className,
      )}
    >
      {children}
      <span
        aria-hidden
        className={cn("flex shrink-0 items-center justify-center rounded-full [&_svg]:size-4", sizes.chip, CHIP[variant])}
      >
        {icon ?? (
          <ArrowUpRightIcon
            animated={false}
            className="transition-transform duration-300 group-hover:rotate-45 motion-reduce:transition-none"
          />
        )}
      </span>
    </Comp>
  );
}
