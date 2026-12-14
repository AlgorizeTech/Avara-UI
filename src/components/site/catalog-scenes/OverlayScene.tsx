"use client";

import { Suspense, useEffect, useRef } from "react";

import { sandboxRegistry } from "@/preview/registry";

/** One thing the scene does to its demo: press a button, or hover it, `at` ms after mount. */
export type OverlayStep = {
  at: number;
  /** The button (or role=button, as a popover trigger is) whose text contains this; the first button when left out. */
  text?: string;
  hover?: boolean;
  /** Target this CSS selector instead of a button (the demo's own hover area), taking its `index`th match. */
  selector?: string;
  index?: number;
};

const RETRY_MS = 150;
const RETRIES = 30;

/**
 * Card scene for anything that opens on interaction (modal, dialog, popover,
 * tooltip): nobody clicks a card in a grid, so the real docs demo is mounted
 * and its own buttons are pressed on a timer, which plays the component's
 * opening animation as if a reader had. Each step retries while the lazy demo
 * is still loading. Card-only; lives with the catalog, not the registry.
 *
 * The wrapper is the overlay boundary, so a dialog or drawer opens inside the
 * card instead of over the page.
 */
export default function OverlayScene({
  demo,
  demoProps,
  steps,
  minHeight,
  className,
}: {
  demo: string;
  demoProps?: Record<string, unknown>;
  steps: OverlayStep[];
  /** Replaces the demo's own tall `min-h`, so the card has no spare space. */
  minHeight?: number;
  /** Extra classes on the boundary, to restyle the demo for the card (hide a part of it). */
  className?: string;
}) {
  const root = useRef<HTMLDivElement>(null);
  const Demo = sandboxRegistry[demo];

  useEffect(() => {
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (const step of steps) {
      let tries = 0;
      const run = () => {
        const found = Array.from(
          root.current?.querySelectorAll<HTMLElement>(step.selector ?? "button, [role=button]") ?? [],
        );
        const target = step.selector
          ? found[step.index ?? 0]
          : step.text
            ? found.find((b) => b.textContent?.includes(step.text!))
            : found[0];
        if (target) {
          if (step.hover) {
            // React derives pointer/mouse enter from these two, so both go out.
            target.dispatchEvent(new PointerEvent("pointerover", { bubbles: true, pointerType: "mouse" }));
            target.dispatchEvent(new MouseEvent("mouseover", { bubbles: true }));
          } else {
            target.click();
          }
        } else if (++tries < RETRIES) {
          timers.push(setTimeout(run, RETRY_MS));
        }
      };
      timers.push(setTimeout(run, step.at));
    }
    return () => timers.forEach(clearTimeout);
  }, [steps]);

  return (
    <div
      ref={root}
      data-overlay-boundary=""
      // Rounded, and the veil is a light tint without blur: the stock one is too heavy for a small card.
      className={`relative w-full overflow-hidden rounded-[1.25rem] ${className ?? ""} [&>div]:min-h-(--scene-min)! [&_[class*=backdrop-blur]]:bg-black/5! [&_[class*=backdrop-blur]]:backdrop-blur-none!`}
      style={{ "--scene-min": `${minHeight ?? 0}px` } as React.CSSProperties}
    >
      <Suspense fallback={null}>
        <Demo {...demoProps} />
      </Suspense>
    </div>
  );
}
