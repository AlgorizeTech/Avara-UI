"use client";

import { cn } from "@/lib/utils";
import { useActivePill, useHoverPill } from "@/lib/animate";
import type { ElementType, HTMLAttributes } from "react";

/**
 * A row of options with one pill that glides to the selected one and a fainter
 * pill that follows the pointer or keyboard focus. Each option is a direct
 * child that is `relative z-10`, carries `data-pill`, and marks the selected one
 * `data-active="true"`. Style the two pills with `activeClassName` and
 * `hoverClassName`; `as` swaps the wrapper, e.g. `nav`.
 */
export function PillTrack({
  as: Root = "div",
  hoverClassName = "rounded-xl bg-foreground/[0.06]",
  activeClassName = "rounded-xl bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
  className,
  children,
  ...rest
}: HTMLAttributes<HTMLElement> & { as?: ElementType; hoverClassName?: string; activeClassName?: string }) {
  const { containerProps, pillRef: hoverRef } = useHoverPill<HTMLElement>();
  const activeRef = useActivePill();
  return (
    <Root {...rest} {...containerProps} className={cn("relative", className)}>
      <span ref={hoverRef} aria-hidden="true" className={cn("pointer-events-none absolute left-0 top-0 opacity-0", hoverClassName)} />
      <span ref={activeRef} aria-hidden="true" className={cn("pointer-events-none absolute left-0 top-0 opacity-0", activeClassName)} />
      {children}
    </Root>
  );
}
