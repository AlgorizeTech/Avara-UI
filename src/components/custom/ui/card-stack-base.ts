import type React from "react";

export interface CardStackItem {
  id: string | number;
  title: string;
  description?: string;
  category?: string;
  date?: string;
  meta?: string;
  icon?: React.ReactNode | string;
  href?: string;
  [key: string]: unknown;
}

export type CardLayout = "stack" | "fan";

/** A round well-coloured button: no border, a tonal hover step, a quick press. */
export const ROUND_BUTTON =
  "inline-flex shrink-0 items-center justify-center rounded-full bg-[#F7F7F6] text-foreground hover:bg-[#EFEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55 dark:bg-background/50 dark:hover:bg-background/70 [transition:background-color_500ms_cubic-bezier(0.22,1,0.36,1),transform_200ms_cubic-bezier(0.22,1,0.36,1),opacity_500ms_cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";

/** A card is lit by the Tray shadow and lifts to the Raised shadow while dragged. */
export const CARD_SURFACE =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] data-[dragging=true]:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] dark:ring-border/60 motion-reduce:transition-none";

/**
 * The stack clips cards at its edges. A soft mask fades them out there instead
 * of cutting them off, so a card that leaves the deck dissolves as it reaches
 * the edge (the exit also blurs it). The fade zone is the stack's own padding,
 * so a card at rest is never dimmed. At the bottom the padding is deeper than the fade (4rem against 2.5rem): the card stays solid and only its shadow melts away, instead of ending in a hard line.
 */
export const EDGE_MASK: React.CSSProperties = {
  maskImage:
    "linear-gradient(to right, transparent, #000 2.5rem, #000 calc(100% - 2.5rem), transparent), linear-gradient(to bottom, transparent, #000 1.75rem, #000 calc(100% - 2.5rem), transparent)",
  WebkitMaskImage:
    "linear-gradient(to right, transparent, #000 2.5rem, #000 calc(100% - 2.5rem), transparent), linear-gradient(to bottom, transparent, #000 1.75rem, #000 calc(100% - 2.5rem), transparent)",
  maskComposite: "intersect",
  WebkitMaskComposite: "source-in",
};

/** On first load each card behind the front one fans out this much later. */
export const INTRO_STAGGER = 0.09;
/** On first load the copy blurs in once the cards have started to deal. */
export const INTRO_COPY_DELAY = 0.35;
