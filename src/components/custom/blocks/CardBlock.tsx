"use client";

import { cn } from "@/lib/utils";
import React, { useCallback, useEffect, useRef, useState } from "react";
import { useBlurReveal } from "@/lib/animate";
import {
  ArrowUpRightIcon,
  CheckIcon,
  CopyIcon,
  MailIcon,
} from "@/components/custom/ui/animated-icons";

// Surfaces are lit by shadow and tone, never outlined (see DESIGN.md).
const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const TRAY_SHADOW =
  "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const HOVER_RAISED_SHADOW = "hover:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

// ==========================================
// 1. ROOT CARD WRAPPER
// ==========================================
export interface CardProps extends React.ComponentProps<"div"> {
  /**
   * `default` is a lit surface, `bordered` the larger tray (a surface with a
   * near-invisible ring), `flat` a soft gray well with no shadow.
   */
  variant?: "default" | "bordered" | "flat";
  /** Lifts on hover and presses on click. Does not make the card a link. */
  interactive?: boolean;
  /** Blur the card and its parts in once, as it scrolls into view. Default true. */
  reveal?: boolean;
}

export function Card({
  className,
  variant = "bordered",
  interactive = false,
  reveal = true,
  children,
  ref,
  ...props
}: CardProps) {
  const innerRef = useRef<HTMLDivElement | null>(null);
  const setRef = useCallback(
    (node: HTMLDivElement | null) => {
      innerRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );
  useBlurReveal(innerRef, reveal);

  const variants = {
    default: `bg-card ${SURFACE_SHADOW}`,
    bordered: `bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 ${TRAY_SHADOW}`,
    flat: WELL,
  };

  return (
    <div
      ref={setRef}
      data-reveal-root=""
      className={cn(
        "rounded-[1.75rem] text-card-foreground flex flex-col transition-[transform,box-shadow,background-color] duration-[600ms] motion-reduce:transition-none",
        SOFT,
        variants[variant],
        interactive &&
          `cursor-pointer hover:-translate-y-0.5 ${HOVER_RAISED_SHADOW} active:scale-[0.98] active:duration-200 ${FOCUS}`,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}

// ==========================================
// 2. HEADER
// ==========================================
export function CardHeader({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div data-reveal="" className={cn("flex flex-col gap-1.5 p-6", className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn(
        "font-semibold leading-none tracking-tight text-lg text-foreground",
        className,
      )}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLParagraphElement>) {
  return (
    <p className={cn("text-sm text-muted-foreground", className)} {...props}>
      {children}
    </p>
  );
}

// ==========================================
// 3. CONTENT AREA
// ==========================================
export function CardContent({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div data-reveal="" className={cn("p-6 pt-0 flex-1", className)} {...props}>
      {children}
    </div>
  );
}

// ==========================================
// 4. FOOTER
// ==========================================
export function CardFooter({
  className,
  children,
  ...props
}: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      data-reveal=""
      className={cn("flex items-center p-6 pt-0 mt-auto", className)}
      {...props}
    >
      {children}
    </div>
  );
}

// ==========================================
// 5. PROJECT SHOWCASE CARD
// A responsive, full-width two-column showcase card: a preview panel with the
// package slug on the left, and on the right tags, headline, description, a
// 2x2 specification grid, action buttons and a copyable install command.
// ==========================================
export interface ProjectCardSpec {
  label: string;
  value: string;
}

export interface ProjectCardProps extends React.HTMLAttributes<HTMLDivElement> {
  title?: string;
  image?: string;
  slug?: string;
  scope?: string;
  badge1?: string;
  badge2?: string;
  description?: string;
  specs?: ProjectCardSpec[];
  ctaLabel?: string;
  ctaHref?: string;
  contactLabel?: string;
  installCommand?: string;
  onCtaClick?: (e: React.MouseEvent<HTMLElement>) => void;
  onContactClick?: (e: React.MouseEvent<HTMLElement>) => void;
}

export function ProjectCard({
  title = "Platform grid",
  image = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516057/platform-grid-1790516064500.jpg",
  slug,
  scope = "avara-ui",
  badge1 = "Component Block",
  badge2 = "TypeScript & Tailwind",
  description = "A meticulously crafted, responsive interactive block built with modern animations, responsive layouts, and accessible standards. Ready to drop into your Next.js and React applications.",
  specs,
  ctaLabel = "Full View",
  ctaHref = "#",
  contactLabel = "Contact",
  installCommand,
  onCtaClick,
  onContactClick,
  className,
  ...props
}: ProjectCardProps) {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const resolvedSlug =
    slug ??
    title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

  const resolvedCommand = installCommand ?? `npx shadcn@latest add @${scope}/${resolvedSlug}`;

  const defaultSpecs: ProjectCardSpec[] = [
    { label: "Framework", value: "Next.js / React 19" },
    { label: "Styling", value: "Tailwind CSS v4" },
    { label: "Animation", value: "Motion / GSAP" },
    { label: "Responsive", value: "Fluid Mobile & Desktop" },
  ];

  const specsList = specs ?? defaultSpecs;

  const handleCopy = () => {
    if (typeof window !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(resolvedCommand);
      setCopied(true);
      clearTimeout(resetTimer.current);
      resetTimer.current = setTimeout(() => setCopied(false), 2000);
    }
  };

  const buttonBase = cn(
    "inline-flex h-11 w-full items-center justify-center gap-2 rounded-full px-5 text-sm font-medium cursor-pointer",
    "transition-[background-color,opacity,transform] duration-[600ms] motion-reduce:transition-none active:scale-[0.98] active:duration-200",
    SOFT,
    FOCUS,
  );

  return (
    <Card
      variant="bordered"
      className={cn("group/project w-full overflow-hidden", className)}
      {...props}
    >
      <div className="grid w-full grid-cols-1 gap-0 lg:grid-cols-2">
        {/* Left column: the preview, on a well */}
        <div data-reveal="" className={cn("flex w-full flex-col justify-center p-3 sm:p-4 lg:p-5", WELL)}>
          <div
            className={cn(
              "flex w-full flex-col justify-between rounded-[1.25rem] bg-card p-4 sm:p-6",
              SURFACE_SHADOW,
            )}
          >
            <div className="mb-3 font-mono text-base font-semibold tracking-tight text-foreground sm:text-lg">
              {title}
            </div>

            <div
              className={cn(
                "relative my-auto flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-[1.25rem] p-2 sm:aspect-[16/11] sm:p-3",
                WELL,
              )}
            >
              <img
                src={image}
                alt={title}
                className={cn(
                  "h-full w-full select-none rounded-xl object-contain pointer-events-none transition-transform duration-700 motion-reduce:transition-none group-hover/project:scale-[1.03]",
                  SOFT,
                )}
              />
            </div>

            <div className="mt-3 font-mono text-xs text-muted-foreground sm:text-sm">
              @{scope}/{resolvedSlug}
            </div>
          </div>
        </div>

        {/* Right column: details */}
        <div className="flex w-full flex-col justify-between gap-6 p-5 sm:p-7 lg:p-9">
          <div className="space-y-4">
            <div data-reveal="" className="flex flex-wrap items-center gap-2">
              {badge1 && (
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium text-foreground",
                    WELL,
                  )}
                >
                  <span aria-hidden className="size-1.5 rounded-full bg-primary" />
                  {badge1}
                </span>
              )}
              {badge2 && (
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-medium text-muted-foreground",
                    WELL,
                  )}
                >
                  {badge2}
                </span>
              )}
            </div>

            <div data-reveal="">
              <h2 className="text-3xl font-semibold leading-[1.15] tracking-tight text-foreground sm:text-4xl lg:text-[40px]">
                {title}
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                {description}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
              {specsList.map((spec, i) => (
                <div
                  key={i}
                  data-reveal=""
                  className={cn(
                    "rounded-[1.25rem] p-4 transition-colors duration-[600ms] motion-reduce:transition-none",
                    SOFT,
                    WELL,
                    WELL_HOVER,
                  )}
                >
                  <div className="text-xs text-muted-foreground">{spec.label}</div>
                  <div className="mt-1 truncate text-sm font-semibold text-foreground sm:text-base">
                    {spec.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div data-reveal="" className="flex w-full flex-col items-center gap-3 sm:flex-row">
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  if (ctaHref && ctaHref !== "#") {
                    window.open(ctaHref, "_blank", "noopener,noreferrer");
                  }
                  onCtaClick?.(e);
                }}
                className={cn(buttonBase, "bg-primary text-primary-foreground hover:opacity-90")}
              >
                {ctaLabel}
                <ArrowUpRightIcon className="size-4" />
              </button>

              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  onContactClick?.(e);
                }}
                className={cn(buttonBase, "text-foreground", WELL, WELL_HOVER)}
              >
                <MailIcon className="size-4" />
                {contactLabel}
              </button>
            </div>

            {/* Install command */}
            <div
              data-reveal=""
              className={cn(
                "flex h-12 w-full items-center justify-between rounded-full pl-5 pr-2 font-mono text-xs text-muted-foreground sm:text-sm",
                WELL,
              )}
            >
              <span className="truncate">{resolvedCommand}</span>
              <button
                type="button"
                onClick={handleCopy}
                aria-label={copied ? "Copied" : "Copy install command"}
                title="Copy install command"
                className={cn(
                  "ml-2 grid size-8 shrink-0 cursor-pointer place-items-center rounded-full transition-colors duration-[600ms] hover:bg-card hover:text-foreground motion-reduce:transition-none",
                  SOFT,
                  FOCUS,
                )}
              >
                {copied ? (
                  <CheckIcon className="size-4 text-emerald-500" animateOnMount />
                ) : (
                  <CopyIcon className="size-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}

export { ProjectCard as ShowcaseCard };

// Re-export ProductCard for convenient unified importing from CardBlock
export { ProductCard } from "@/components/custom/blocks/ProductCardBlock";
export type { ProductCardProps, ProductColorOption } from "@/components/custom/blocks/ProductCardBlock";
