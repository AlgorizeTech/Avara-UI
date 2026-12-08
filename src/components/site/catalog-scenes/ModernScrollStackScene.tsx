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
              className="absolute inset-x-0 top-0 flex h-[210px] origin-top flex-col justify-between overflow-hidden rounded-[1.75rem] p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]"
              style={{
                transform: `translateY(${-11 * depth}px) scale(${1 - 0.045 * depth})`,
                top: 22,
                backgroundColor: item.bgColor,
                color: item.textColor,
                zIndex: index + 1,
              }}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 rounded-full bg-current/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] ring-1 ring-current/15">
                  <span className="size-1.5 rounded-full bg-current" />
                  {item.badge}
                </span>
                <span
                  className="flex size-9 items-center justify-center rounded-full ring-1 ring-current/15"
                  style={{
                    background:
                      "linear-gradient(135deg, color-mix(in oklab, currentColor 30%, transparent), color-mix(in oklab, currentColor 6%, transparent))",
                    boxShadow: "0 0 22px color-mix(in oklab, currentColor 28%, transparent)",
                  }}
                >
                  {item.icon}
                </span>
              </div>
              <div className="flex flex-col items-center text-center">
                <span className="text-5xl font-extrabold leading-none tracking-[-0.04em] tabular-nums">
                  {item.stat}
                </span>
                <h3 className="mt-1 text-base font-semibold">{item.title}</h3>
              </div>
              <p className="border-t border-current/15 pt-3 text-center text-[12px] leading-snug opacity-85">
                {item.description}
              </p>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black"
                style={{ opacity: Math.min(0.5, depth * 0.14) }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
