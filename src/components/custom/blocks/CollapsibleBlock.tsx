"use client";

import { cn } from "@/lib/utils";
import React, {
  createContext,
  forwardRef,
  useContext,
  useId,
  useState,
} from "react";

/**
 * "plain" carries no surface of its own, so you can dress it with classes (a
 * file tree, a menu). "card" is the soft white tray: no border, a well-grey
 * panel for the content, a round morphing indicator for the trigger.
 */
export type CollapsibleVariant = "plain" | "card";

// ==========================================
// 1. MOTION
// ==========================================
// Height eases on `grid-template-rows` (0fr to 1fr), so nothing is measured in
// JavaScript. Direct children of the content blur in one after another once the
// panel has started to grow, and leave quickly. They animate the individual
// `translate` and `filter` properties, so a child's own `transform` is left
// alone, and nothing is left on them at rest (no stacking context). Closed
// content is `visibility:hidden`, which also takes it out of the tab order.
// Shipped inline, so no Tailwind config or global CSS changes are needed.
const COLLAPSIBLE_CSS = `
.ui-co{--ui-co-ease:cubic-bezier(.22,1,.36,1);display:grid;grid-template-rows:0fr;visibility:hidden;transition:grid-template-rows 560ms var(--ui-co-ease),visibility 0s linear 560ms}
.ui-co[data-state="open"]{grid-template-rows:1fr;visibility:visible;transition:grid-template-rows 560ms var(--ui-co-ease),visibility 0s}
.ui-co-inner{min-height:0;overflow:hidden}
.ui-co-body>*{opacity:0;translate:0 -8px;filter:blur(6px);transition:opacity 150ms ease-in,translate 150ms ease-in,filter 150ms ease-in}
.ui-co[data-state="open"]>.ui-co-inner>.ui-co-body>*{opacity:1;translate:none;filter:none;transition:opacity 420ms var(--ui-co-ease) calc(130ms + var(--i,0) * 45ms),translate 420ms var(--ui-co-ease) calc(130ms + var(--i,0) * 45ms),filter 420ms var(--ui-co-ease) calc(130ms + var(--i,0) * 45ms)}
.ui-co-body>:nth-child(2){--i:1}.ui-co-body>:nth-child(3){--i:2}.ui-co-body>:nth-child(4){--i:3}.ui-co-body>:nth-child(5){--i:4}.ui-co-body>:nth-child(6){--i:5}.ui-co-body>:nth-child(n+7){--i:6}
@media (prefers-reduced-motion:reduce){.ui-co,.ui-co-body>*{transition-duration:1ms!important;transition-delay:0s!important}}
`;

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const ROOT_STYLES: Record<CollapsibleVariant, string> = {
  plain: "",
  card: cn(
    "rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] dark:ring-border/60",
    "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
    "transition-shadow duration-500 motion-reduce:transition-none",
    SOFT,
    "data-[state=open]:shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] data-[disabled]:cursor-not-allowed",
  ),
};

const TRIGGER_STYLES: Record<CollapsibleVariant, string> = {
  plain: "",
  card: cn(
    "w-full gap-4 rounded-[1.25rem] px-3 py-3 text-left sm:px-4",
    "transition-colors duration-500 motion-reduce:transition-none enabled:hover:bg-muted/50",
    SOFT,
  ),
};

const BODY_STYLES: Record<CollapsibleVariant, string> = {
  plain: "",
  card: "mx-1 mb-1 mt-1 rounded-[1.25rem] bg-[#F7F7F6] px-4 py-3.5 text-sm text-muted-foreground dark:bg-background/50 sm:px-5",
};

// ==========================================
// 2. CONTEXT
// ==========================================
interface CollapsibleContextType {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  disabled?: boolean;
  variant: CollapsibleVariant;
  contentId: string;
}

const CollapsibleContext = createContext<CollapsibleContextType | undefined>(
  undefined,
);

function useCollapsible() {
  const context = useContext(CollapsibleContext);
  if (!context)
    throw new Error(
      "Collapsible components must be used within a <Collapsible> root.",
    );
  return context;
}

// ==========================================
// 3. ROOT COMPONENT
// ==========================================
export interface CollapsibleProps extends React.HTMLAttributes<HTMLDivElement> {
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  disabled?: boolean;
  variant?: CollapsibleVariant;
}

export const Collapsible = forwardRef<HTMLDivElement, CollapsibleProps>(
  (
    {
      className,
      open: controlledOpen,
      defaultOpen = false,
      onOpenChange,
      disabled = false,
      variant = "plain",
      children,
      ...props
    },
    ref,
  ) => {
    const isControlled = controlledOpen !== undefined;
    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
    const isOpen = isControlled ? controlledOpen : uncontrolledOpen;
    const contentId = useId();
    // A Collapsible inside another one reuses the stylesheet its ancestor rendered.
    const nested = useContext(CollapsibleContext) !== undefined;

    const handleOpenChange = (newOpen: boolean) => {
      if (disabled) return;
      if (!isControlled) setUncontrolledOpen(newOpen);
      onOpenChange?.(newOpen);
    };

    return (
      <CollapsibleContext.Provider
        value={{
          open: isOpen,
          onOpenChange: handleOpenChange,
          disabled,
          variant,
          contentId,
        }}
      >
        {!nested && <style dangerouslySetInnerHTML={{ __html: COLLAPSIBLE_CSS }} />}
        <div
          ref={ref}
          data-state={isOpen ? "open" : "closed"}
          data-disabled={disabled ? "" : undefined}
          className={cn(ROOT_STYLES[variant], className)}
          {...props}
        >
          {children}
        </div>
      </CollapsibleContext.Provider>
    );
  },
);
Collapsible.displayName = "Collapsible";

// ==========================================
// 4. TRIGGER
// ==========================================
export type CollapsibleTriggerProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export const CollapsibleTrigger = forwardRef<
  HTMLButtonElement,
  CollapsibleTriggerProps
>(({ className, onClick, children, ...props }, ref) => {
  const { open, onOpenChange, disabled, variant, contentId } = useCollapsible();

  return (
    <button
      ref={ref}
      type="button"
      disabled={disabled}
      aria-expanded={open}
      aria-controls={contentId}
      data-state={open ? "open" : "closed"}
      data-disabled={disabled ? "" : undefined}
      onClick={(e) => {
        onOpenChange(!open);
        onClick?.(e);
      }}
      className={cn(
        "group flex items-center justify-between outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-60",
        TRIGGER_STYLES[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  );
});
CollapsibleTrigger.displayName = "CollapsibleTrigger";

// ==========================================
// 5. INDICATOR
// ==========================================
/**
 * A round chip holding a plus that turns into a minus. Drawn as SVG strokes so
 * each part moves on its own: the pair spins half a turn and the vertical
 * stroke retracts when the panel opens, and the plus turns a quarter on hover.
 * Driven by the trigger's `group` and `data-state`, so it needs no state. Put
 * it inside a `CollapsibleTrigger`.
 */
export const CollapsibleIndicator = forwardRef<
  HTMLSpanElement,
  React.HTMLAttributes<HTMLSpanElement>
>(({ className, ...props }, ref) => {
  const pop = "ease-[cubic-bezier(0.34,1.56,0.64,1)]";
  return (
    <span
      ref={ref}
      aria-hidden="true"
      data-slot="collapsible-indicator"
      className={cn(
        "flex size-8 shrink-0 items-center justify-center rounded-full bg-muted text-foreground",
        "transition-[background-color,color] duration-500 motion-reduce:transition-none",
        SOFT,
        "group-data-[state=closed]:group-hover:bg-foreground/10 group-data-[state=open]:bg-foreground/15",
        className,
      )}
      {...props}
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        className={cn(
          "size-4 overflow-visible transition-transform duration-500 motion-reduce:transition-none group-hover:scale-110",
          pop,
        )}
      >
        <g
          style={{ transformOrigin: "8px 8px" }}
          className={cn(
            "transition-transform duration-500 motion-reduce:transition-none",
            pop,
            "group-data-[state=closed]:group-hover:rotate-90 group-data-[state=open]:rotate-180",
          )}
        >
          <line x1="3" y1="8" x2="13" y2="8" />
          <line
            x1="8"
            y1="3"
            x2="8"
            y2="13"
            style={{ transformOrigin: "8px 8px" }}
            className={cn(
              "transition-[scale,opacity] duration-500 motion-reduce:transition-none group-data-[state=open]:scale-y-0 group-data-[state=open]:opacity-0",
              SOFT,
            )}
          />
        </g>
      </svg>
    </span>
  );
});
CollapsibleIndicator.displayName = "CollapsibleIndicator";

// ==========================================
// 6. CONTENT
// ==========================================
export type CollapsibleContentProps = React.HTMLAttributes<HTMLDivElement>;

export const CollapsibleContent = forwardRef<
  HTMLDivElement,
  CollapsibleContentProps
>(({ className, children, ...props }, ref) => {
  const { open, variant, contentId } = useCollapsible();

  return (
    <div
      ref={ref}
      id={contentId}
      data-state={open ? "open" : "closed"}
      aria-hidden={!open}
      className={cn("ui-co", className)}
      {...props}
    >
      {/* The grid trick needs an inner wrapper with overflow hidden. */}
      <div className="ui-co-inner">
        <div className={cn("ui-co-body", BODY_STYLES[variant])}>{children}</div>
      </div>
    </div>
  );
});
CollapsibleContent.displayName = "CollapsibleContent";
