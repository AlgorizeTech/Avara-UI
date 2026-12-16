"use client";

import { useState } from "react";
import { ArrowUpRightIcon } from "@/components/custom/ui/animated-icons";
import { FAQ_EASE, FAQ_STYLES, FAQ_SURFACE, FAQList } from "@/components/custom/ui/faq-kit";
import { cn } from "@/lib/utils";
import { TWO_COLUMN_FAQ_ITEMS, type TwoColumnFAQItem } from "./faq-two-column-data";

export type { TwoColumnFAQItem };

// ==========================================
// TWO-COLUMN FAQ SECTION
// Inspired by the sticky two-column layout with support card
// ==========================================

export const DEFAULT_SUPPORT_TEAM = [
  {
    name: "Ana R.",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  },
  {
    name: "Tom M.",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
  },
  {
    name: "Mara K.",
    src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
  },
];

export interface TwoColumnFAQSectionProps {
  id?: string;
  className?: string;
  title?: string;
  description?: string;
  items?: TwoColumnFAQItem[];
  supportTeam?: Array<{ name: string; src: string }>;
  supportEmail?: string;
  defaultActiveId?: string;
}

export function TwoColumnFAQSection({
  id = "faq",
  className,
  title = "Questions people ask before they install.",
  description = "Short answers on licensing, theming and where the components run. If yours isn't here, we read every message.",
  items = TWO_COLUMN_FAQ_ITEMS,
  supportTeam = DEFAULT_SUPPORT_TEAM,
  supportEmail = "hello@example.com",
  defaultActiveId,
}: TwoColumnFAQSectionProps) {
  const [activeId, setActiveId] = useState<string | null>(defaultActiveId || items[0]?.id || null);

  return (
    <section
      id={id}
      className={cn("w-full px-4 py-8 sm:px-10 lg:px-14 lg:py-16", className)}
    >
      <style>{FAQ_STYLES}</style>
      <div className="mx-auto grid max-w-6xl gap-10 sm:gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        {/* Left column stays put while the answers scroll on large screens. */}
        <div className="lg:sticky lg:top-8 lg:self-start">
          <h2 className="max-w-md font-serif text-3xl leading-[1.1] tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {title}
          </h2>
          {description && (
            <p className="mt-4 max-w-md text-sm leading-relaxed text-muted-foreground sm:mt-5 sm:text-base">
              {description}
            </p>
          )}

          {supportTeam && supportTeam.length > 0 && (
            <div
              className={cn(
                FAQ_SURFACE,
                "mt-8 flex max-w-md flex-col items-start gap-4 rounded-[1.25rem] p-4 sm:flex-row sm:items-center",
              )}
            >
              <div className="flex shrink-0 -space-x-3">
                {supportTeam.map((person) => (
                  <img
                    key={person.name}
                    src={person.src}
                    alt={person.name}
                    className="size-10 shrink-0 rounded-full object-cover ring-2 ring-card"
                    loading="lazy"
                  />
                ))}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-foreground">Still stuck?</p>
                <p className="text-xs text-muted-foreground">We reply within a day.</p>
              </div>
              <a
                href={`mailto:${supportEmail}`}
                className={cn(
                  "group inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-500 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring/60 active:scale-[0.97] motion-reduce:transition-none",
                  FAQ_EASE,
                )}
              >
                Email us
                <ArrowUpRightIcon className="size-4" />
              </a>
            </div>
          )}
        </div>

        {/* Right column: one tray of questions */}
        <div className="w-full">
          <FAQList
            items={items.map(({ id: itemId, question, answer, category }) => ({
              id: itemId,
              question,
              answer,
              category,
            }))}
            activeId={activeId}
            onChange={setActiveId}
          />
        </div>
      </div>
    </section>
  );
}

export default TwoColumnFAQSection;
