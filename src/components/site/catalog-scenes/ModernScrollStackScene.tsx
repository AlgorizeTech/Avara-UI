"use client";

import { DEFAULT_STACKED_SCROLL_STACK_ITEMS } from "@/components/custom/blocks/ModernScrollStackBlock";

/**
 * The Modern Scroll Stack catalog card's scene. The real component rests on an
 * empty block until it is scrolled, which a card cannot do, so this shows the
 * `deck` layout in its settled state: the front card full size, the ones
 * buried under it scaled down and dimmed.
 */
export default function ModernScrollStackScene() {
  const cards = DEFAULT_STACKED_SCROLL_STACK_ITEMS.slice(0, 3);
  return (
    <div className="flex w-full items-center justify-center px-6 py-10">
      <div className="relative h-[250px] w-[400px] max-w-full">
        {cards.map((item, index) => {
          const depth = cards.length - 1 - index;
          return (
            <div
              key={item.id}
              className="absolute inset-x-0 top-0 flex h-[210px] origin-top flex-col justify-between overflow-hidden rounded-[1.75rem] bg-card p-6 text-foreground shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] dark:ring-border/60"
              style={{
                transform: `translateY(${-11 * depth}px) scale(${1 - 0.045 * depth})`,
                top: 22,
                zIndex: index + 1,
              }}
            >
              <div className="flex items-center gap-3">
                <span className="flex size-9 items-center justify-center rounded-full bg-[#F7F7F6] dark:bg-background/50">
                  {item.icon}
                </span>
                <h3 className="flex-1 truncate text-base font-medium">{item.title}</h3>
                <span className="rounded-full bg-[#F7F7F6] px-3 py-1 text-xs font-medium dark:bg-background/50">
                  {item.badge}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <span className="text-5xl font-semibold leading-none tracking-[-0.03em] tabular-nums">
                  {item.stat}
                </span>
                <p className="max-w-[34ch] text-[13px] leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-background"
                style={{ opacity: Math.min(0.5, depth * 0.14) }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
