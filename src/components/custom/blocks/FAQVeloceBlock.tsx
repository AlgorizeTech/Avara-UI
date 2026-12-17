"use client";

import { useId, useState, type CSSProperties, type ReactNode } from "react";
import { ArrowRightIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import { VELOCE_FAQ_ITEMS, type VeloceFAQItem } from "./faq-veloce-data";

export type { VeloceFAQItem };

/** Soft settle, the curve for every open and hover. */
const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const STYLES = `
@keyframes faq-veloce-in { from { opacity: 0; transform: translateY(8px); filter: blur(6px); } }
.faq-veloce-in { animation: faq-veloce-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) backwards; animation-delay: calc(var(--faq-i, 0) * 70ms); }
@media (prefers-reduced-motion: reduce) { .faq-veloce-in { animation: none; } }
`;

// ==========================================
// VELOCE FAQ SECTION
// A centred heading over a flat, many-open question list, closed by a
// "still have questions" call-to-action card. Ported from the Veloce template.
// ==========================================

export interface FAQVeloceSectionProps {
  id?: string;
  className?: string;
  /** Headline. A line break (`\n`) splits it over two lines. */
  title?: string;
  items?: VeloceFAQItem[];
  /** Questions open on first render. Any number can be open at once. */
  defaultOpenIds?: string[];
  /** Small line above the call-to-action title. Pass "" to drop the card. */
  ctaEyebrow?: string;
  ctaTitle?: string;
  ctaLabel?: string;
  /** Renders the call-to-action as a link when set. */
  ctaHref?: string;
  onCtaClick?: () => void;
  /** Custom node for the card's action, replacing the built-in button. */
  ctaAction?: ReactNode;
}

export function FAQVeloceSection({
  id = "faq",
  className,
  title = "Frequently\nAsked Questions",
  items = VELOCE_FAQ_ITEMS,
  defaultOpenIds = [items[1]?.id, items[3]?.id].filter(Boolean) as string[],
  ctaEyebrow = "Still have questions?",
  ctaTitle = "Start building today!",
  ctaLabel = "Get started",
  ctaHref,
  onCtaClick,
  ctaAction,
}: FAQVeloceSectionProps) {
  const uid = useId();
  const [openIds, setOpenIds] = useState<string[]>(defaultOpenIds);

  const toggle = (itemId: string) =>
    setOpenIds((prev) =>
      prev.includes(itemId) ? prev.filter((x) => x !== itemId) : [...prev, itemId],
    );

  const ctaClass = cn(
    "group relative inline-flex h-11 shrink-0 cursor-pointer items-center justify-center self-start overflow-hidden rounded-full bg-primary pl-5 pr-3 text-sm font-medium text-primary-foreground transition-[transform,opacity] duration-700 hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring/60 active:scale-[0.97] motion-reduce:transition-none sm:self-auto",
    EASE,
  );
  const ctaInner = (
    <>
      <span
        className={cn(
          "relative z-10 pr-2 transition-transform duration-700 group-hover:-translate-x-0.5 motion-reduce:transition-none",
          EASE,
        )}
      >
        {ctaLabel}
      </span>
      <span
        aria-hidden
        className="relative z-10 flex size-6 items-center justify-center rounded-full bg-primary-foreground/15"
      >
        <ArrowRightIcon className="size-3.5" />
      </span>
    </>
  );

  return (
    <section id={id} className={cn("mx-auto w-full max-w-2xl px-4 py-12 sm:px-6 sm:py-16", className)}>
      <style>{STYLES}</style>

      <h2 className="whitespace-pre-line text-center text-3xl font-semibold leading-[1.12] tracking-tight text-foreground sm:text-4xl">
        {title}
      </h2>

      <div className="mt-10 divide-y divide-foreground/[0.07] border-b border-foreground/[0.07]">
        {items.map((item, idx) => {
          const open = openIds.includes(item.id);
          const buttonId = `${uid}-q-${item.id}`;
          const panelId = `${uid}-a-${item.id}`;

          return (
            <div
              key={item.id}
              style={{ "--faq-i": idx } as CSSProperties}
              className="faq-veloce-in"
            >
              <h3 className="m-0">
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={open}
                  aria-controls={panelId}
                  onClick={() => toggle(item.id)}
                  className="group flex w-full cursor-pointer items-center justify-between gap-4 rounded-xl py-5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring/60"
                >
                  <span className="text-[15px] font-medium tracking-tight text-foreground">
                    {item.question}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      "flex size-8 shrink-0 items-center justify-center rounded-full transition-[background-color,color] duration-500 motion-reduce:transition-none",
                      EASE,
                      open
                        ? "bg-primary text-primary-foreground"
                        : "bg-[#F7F7F6] text-foreground group-hover:bg-[#EFEFED] dark:bg-background/50 dark:group-hover:bg-background/70",
                    )}
                  >
                    {/* Plus that loses its upright bar and turns half a circle as it opens. */}
                    <svg
                      viewBox="0 0 16 16"
                      className={cn(
                        "size-4 transition-transform duration-700 motion-reduce:transition-none",
                        EASE,
                        open && "rotate-180",
                      )}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.75"
                      strokeLinecap="round"
                    >
                      <line x1="3.5" y1="8" x2="12.5" y2="8" />
                      <line
                        x1="8"
                        y1="3.5"
                        x2="8"
                        y2="12.5"
                        className={cn(
                          "origin-center transition-[opacity,transform] duration-500 motion-reduce:transition-none",
                          EASE,
                          open ? "scale-y-0 opacity-0" : "scale-y-100 opacity-100",
                        )}
                        style={{ transformBox: "fill-box", transformOrigin: "center" }}
                      />
                    </svg>
                  </span>
                </button>
              </h3>

              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                inert={!open}
                className={cn(
                  "grid transition-[grid-template-rows] duration-500 motion-reduce:transition-none",
                  EASE,
                  open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
              >
                <div className="min-h-0 overflow-hidden">
                  <p
                    className={cn(
                      "pb-5 pr-12 text-sm leading-relaxed text-muted-foreground transition-[opacity,transform,filter] duration-700 motion-reduce:transition-none",
                      EASE,
                      open
                        ? "translate-y-0 opacity-100 delay-100 [filter:none]"
                        : "translate-y-2 opacity-0 [filter:blur(6px)]",
                    )}
                  >
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {ctaEyebrow !== "" && (
        <div
          className="faq-veloce-in mt-8 flex flex-col justify-between gap-4 rounded-[1.25rem] bg-[#F7F7F6] px-6 py-5 dark:bg-background/50 sm:flex-row sm:items-center sm:px-7 sm:py-6"
          style={{ "--faq-i": items.length } as CSSProperties}
        >
          <div>
            <p className="text-xs font-medium text-primary">{ctaEyebrow}</p>
            <h4 className="mt-0.5 text-xl font-semibold tracking-tight text-foreground">{ctaTitle}</h4>
          </div>
          {ctaAction ??
            (ctaHref ? (
              <a href={ctaHref} className={ctaClass}>
                {ctaInner}
              </a>
            ) : (
              <button type="button" onClick={onCtaClick} className={ctaClass}>
                {ctaInner}
              </button>
            ))}
        </div>
      )}
    </section>
  );
}

export default FAQVeloceSection;
