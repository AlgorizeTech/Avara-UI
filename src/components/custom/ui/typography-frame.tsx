"use client";

import { cn } from "@/lib/utils";
import React, { forwardRef } from "react";
import { getThemeStyles } from "@/components/custom/blocks/animated-typography-theme";

export type TypographyTag =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span"
  | "blockquote";

export type TypographyColor =
  | "indigo"
  | "rose"
  | "emerald"
  | "zinc"
  | "default"
  | (string & {});

export type TypographyAlign = "left" | "center" | "right" | "justify";

const alignStyles: Record<TypographyAlign, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
  justify: "text-justify",
};

const baseStyles: Record<TypographyTag, string> = {
  h1: "font-extrabold tracking-tight leading-snug whitespace-nowrap max-w-full overflow-visible",
  h2: "font-semibold tracking-tight leading-snug whitespace-nowrap max-w-full overflow-visible",
  h3: "font-semibold tracking-tight leading-snug whitespace-nowrap max-w-full overflow-visible",
  h4: "font-semibold tracking-tight leading-snug whitespace-nowrap max-w-full overflow-visible",
  h5: "font-medium leading-normal whitespace-nowrap max-w-full overflow-visible",
  h6: "font-medium leading-normal whitespace-nowrap max-w-full overflow-visible",
  p: "leading-relaxed whitespace-nowrap max-w-full overflow-visible",
  span: "whitespace-nowrap max-w-full overflow-visible",
  blockquote: "pl-2 sm:pl-4 italic border-l-2 sm:border-l-4 border-border whitespace-nowrap max-w-full overflow-visible",
};


// Map of valid tailwind text sizes to responsive scaling classes (scales down on small screens to fit 1 line)
const tailwindSizeMap: Record<string, string> = {
  xs: "text-[10px] sm:text-xs",
  sm: "text-[11px] sm:text-sm",
  base: "text-xs sm:text-base",
  lg: "text-xs sm:text-lg",
  xl: "text-xs sm:text-xl",
  "2xl": "text-xs sm:text-2xl",
  "3xl": "text-xs sm:text-3xl",
  "4xl": "text-xs sm:text-2xl md:text-4xl",
  "5xl": "text-sm sm:text-3xl lg:text-5xl",
  "6xl": "text-sm sm:text-4xl lg:text-6xl",
  "7xl": "text-base sm:text-5xl lg:text-7xl",
  "8xl": "text-base sm:text-6xl lg:text-8xl",
  "9xl": "text-lg sm:text-7xl lg:text-9xl",
};


const defaultSizeMap: Record<TypographyTag, string> = {
  h1: "text-base sm:text-2xl md:text-4xl lg:text-5xl",
  h2: "text-sm sm:text-xl md:text-3xl lg:text-4xl",
  h3: "text-xs sm:text-lg md:text-2xl lg:text-3xl",
  h4: "text-[11px] sm:text-base md:text-xl lg:text-2xl",
  h5: "text-[10px] sm:text-sm md:text-lg lg:text-xl",
  h6: "text-[9px] sm:text-xs md:text-base lg:text-lg",
  p: "text-[10px] sm:text-base",
  span: "text-inherit",
  blockquote: "text-[11px] sm:text-lg",
};

/** The props every animated-typography item shares. */
export interface TypographyBaseProps extends React.HTMLAttributes<HTMLElement> {
  as?: TypographyTag;
  /** The text to animate, and what screen readers announce. */
  text?: string;
  /** Rich content in place of `text` where the effect moves the text whole. */
  children?: React.ReactNode;
  titlePrefix?: string;
  titleSuffix?: string;
  color?: TypographyColor;
  align?: TypographyAlign;
  size?: string;
  /** Base delay in ms. */
  delay?: number;
  /** Speed multiplier for staggered effects. */
  speed?: number;
  /** `false` renders the text at rest; the animation starts when it turns `true`. */
  play?: boolean;
  /** Leaves the typography to `className` and the parent. */
  bare?: boolean;
}

const REDUCED_MOTION_CSS = `
  @media (prefers-reduced-motion: reduce) {
    [data-typo-root] *, [data-typo-root] *::before, [data-typo-root] *::after {
      animation-duration: 0.01ms !important;
      animation-delay: 0ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
      transition-delay: 0ms !important;
    }
  }
`;

interface TypographyFrameProps
  extends Omit<TypographyBaseProps, "text" | "children" | "delay" | "speed" | "play"> {
  /** What the text is at rest, and what screen readers hear. */
  still: React.ReactNode;
  /** The keyframes the effect uses. */
  css: string;
  /** Word-token entrances lay the tokens out in a flex line and fade the line in. */
  entrance?: boolean;
  /** What animates. */
  body: React.ReactNode;
}

/**
 * The element every effect renders into: the tag, the colour, size and
 * alignment, a screen-reader copy of the text, and the animated copy.
 */
export const TypographyFrame = forwardRef<HTMLElement, TypographyFrameProps>(
  (
    {
      as: Tag = "p",
      color: colorProp,
      align: alignProp,
      size,
      bare = false,
      titlePrefix,
      titleSuffix,
      still,
      css,
      entrance = false,
      body,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    // `as` picks the element. Every tag it allows accepts HTML attributes
    // and an HTMLElement ref, which is exactly what this says; JSX cannot
    // work that out from the union on its own.
    const Component = Tag as unknown as React.ComponentType<
      React.HTMLAttributes<HTMLElement> & React.RefAttributes<HTMLElement>
    >;

    const color = colorProp ?? (bare ? undefined : "default");
    const align = alignProp ?? (bare ? undefined : "left");
    const { className: colorClass, style: colorStyle } = color
      ? getThemeStyles(color as string)
      : { className: undefined, style: {} };

    // Responsive Sizing (small on mobile so text fits on 1 line)
    let sizeClass = "";
    let customSizeStyle: React.CSSProperties = {};

    if (size) {
      if (tailwindSizeMap[size]) {
        sizeClass = tailwindSizeMap[size];
      } else {
        customSizeStyle = { fontSize: `clamp(10px, 3.2vw, ${size})` };
      }
    } else if (!bare) {
      sizeClass = defaultSizeMap[Tag];
    }

    return (
      <>
        <style>{css + REDUCED_MOTION_CSS}</style>

        <Component
          ref={ref}
          data-typo-root=""
          className={cn(
            !bare && baseStyles[Tag],
            entrance && "flex flex-wrap gap-[0.25em]",
            align && alignStyles[align],
            sizeClass,
            colorClass,
            className,
          )}
          style={{
            ...colorStyle,
            ...customSizeStyle,
            ...(entrance
              ? { animation: "typo-word-in 0.3s cubic-bezier(0.25, 0.1, 0.35, 1) backwards" }
              : null),
            ...style,
          }}
          {...props}
        >
          <span className="sr-only">
            {titlePrefix}
            {still}
            {titleSuffix}
          </span>
          <span
            aria-hidden="true"
            className={
              entrance
                ? "contents"
                : bare
                ? undefined
                : "inline-block w-full max-w-full whitespace-nowrap overflow-visible py-2"
            }
          >
            {titlePrefix}
            {body}
            {titleSuffix}
          </span>
        </Component>
      </>
    );
  },
);
TypographyFrame.displayName = "TypographyFrame";
