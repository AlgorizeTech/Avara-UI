"use client";

import { useId, type CSSProperties, type ReactNode } from "react";
import { ChevronDownIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

// Shared pieces of the FAQ items (faq-section, animated-faq, faq-two-column):
// one question card per item, in the Accordion "inset" style.

/** Soft settle, the curve for every hover and every open. */
export const FAQ_EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Soft gray well: the answer panel and the chips inside a card. */
export const FAQ_WELL = "bg-[#F7F7F6] dark:bg-background/50";

/** Surface: white card lit by a soft shadow. No border. */
export const FAQ_SURFACE =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

/** Keyframes the kit needs. Render once next to the components that use it. */
export const FAQ_STYLES = `
@keyframes faq-row-in { from { opacity: 0; transform: translateY(8px); filter: blur(6px); } }
.faq-row-in { animation: faq-row-in 0.8s cubic-bezier(0.22, 1, 0.36, 1) backwards; animation-delay: calc(var(--faq-i, 0) * 70ms); }
@media (prefers-reduced-motion: reduce) { .faq-row-in { animation: none; } }
`;

// ==========================================
// QUESTION LIST
// ==========================================

export interface FAQListItem {
  id: string;
  question: string;
  answer: ReactNode;
  category?: string;
  /** Quiet line under the answer, e.g. a location. */
  footer?: ReactNode;
}

export interface FAQListProps {
  items: FAQListItem[];
  /** The open question, or null for none. */
  activeId: string | null;
  onChange: (id: string | null) => void;
  className?: string;
}

/** One card per question. One is open at a time; the open one rises and shows its answer in a soft well. */
export function FAQList({ items, activeId, onChange, className }: FAQListProps) {
  const uid = useId();

  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      {items.map((item, idx) => {
        const open = item.id === activeId;
        const buttonId = `${uid}-q-${item.id}`;
        const panelId = `${uid}-a-${item.id}`;

        return (
          <div
            key={item.id}
            data-open={open}
            style={{ "--faq-i": idx } as CSSProperties}
            className={cn(
              "faq-row-in rounded-[1.75rem] p-2 transition-transform duration-500 motion-reduce:transition-none",
              FAQ_SURFACE,
              FAQ_EASE,
              open && "-translate-y-px",
            )}
          >
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => onChange(open ? null : item.id)}
                className="group flex w-full cursor-pointer select-none items-center gap-4 rounded-[1.25rem] px-3 py-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring/60 sm:px-4"
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full font-mono text-xs tabular-nums transition-colors duration-500 motion-reduce:transition-none",
                    FAQ_EASE,
                    open ? "bg-muted text-foreground" : "bg-background text-muted-foreground",
                  )}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>

                <span className="min-w-0 flex-1">
                  {item.category && (
                    <span
                      className={cn(
                        "mb-0.5 block text-xs transition-colors duration-500 motion-reduce:transition-none",
                        FAQ_EASE,
                        open ? "text-primary" : "text-muted-foreground",
                      )}
                    >
                      {item.category}
                    </span>
                  )}
                  <span
                    className={cn(
                      "block text-[15px] font-medium leading-snug tracking-[-0.01em] transition-colors duration-500 motion-reduce:transition-none",
                      FAQ_EASE,
                      open ? "text-foreground" : "text-muted-foreground group-hover:text-foreground",
                    )}
                  >
                    {item.question}
                  </span>
                </span>

                <span
                  aria-hidden
                  className={cn(
                    "flex size-8 shrink-0 items-center justify-center rounded-full transition-[background-color,color,rotate] duration-500 motion-reduce:transition-none",
                    FAQ_EASE,
                    open
                      ? "rotate-180 bg-primary text-primary-foreground"
                      : "bg-muted text-foreground group-hover:bg-foreground/10",
                  )}
                >
                  <ChevronDownIcon className="size-4" />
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
                FAQ_EASE,
                open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="min-h-0 overflow-hidden">
                <div className="px-1.5 pb-1.5 pt-1">
                  <div
                    className={cn(
                      "rounded-[1.25rem] px-4 py-3.5 text-sm leading-relaxed text-foreground/80 transition-[opacity,transform,filter] duration-700 motion-reduce:transition-none",
                      FAQ_WELL,
                      FAQ_EASE,
                      open
                        ? "translate-y-0 opacity-100 delay-100 [filter:none]"
                        : "translate-y-2 opacity-0 [filter:blur(6px)]",
                    )}
                  >
                    <p>{item.answer}</p>
                    {item.footer && (
                      <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                        {item.footer}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
