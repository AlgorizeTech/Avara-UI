"use client";

import { useCallback, useEffect, useState } from "react";
import { Compass, MapPin } from "lucide-react";
import { SparklesIcon } from "@/components/custom/ui/animated-icons";
import { FAQList, FAQ_STYLES, FAQ_SURFACE, type FAQListItem } from "@/components/custom/ui/faq-kit";
import { cn } from "@/lib/utils";
import { FAQ_ITEMS, type FAQItem } from "./faq-section-data";
import { TwoColumnFAQSection } from "./FAQTwoColumnBlock";

/** @deprecated Moved to the `faq-two-column` item (FAQTwoColumnBlock.tsx). Re-exported for one release. */
export { TwoColumnFAQSection, DEFAULT_SUPPORT_TEAM } from "./FAQTwoColumnBlock";
export type { TwoColumnFAQSectionProps } from "./FAQTwoColumnBlock";

export type { FAQItem };

// ==========================================
// MOTION CONSTANTS & KEYFRAMES
// The canvas eases to each item's size; the photos crossfade, the new one
// settling from a touch larger while the old one shrinks away; the answer
// panels open and close to their own height; the chevron turns over.
// ==========================================
const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";

const STYLES = `
@keyframes faq-photo-in { from { opacity: 0; transform: scale(1.04); } }
@keyframes faq-photo-out { to { opacity: 0; transform: scale(0.98); } }
.faq-photo-in { animation: faq-photo-in 0.4s ${EASE} backwards; }
.faq-photo-out { animation: faq-photo-out 0.4s ${EASE} forwards; }
`;

interface PhotoLayer {
  key: number;
  item: FAQItem;
  leaving: boolean;
}

function usePhotoLayers(item: FAQItem) {
  const [layers, setLayers] = useState<PhotoLayer[]>(() => [{ key: 0, item, leaving: false }]);

  const top = layers[layers.length - 1];
  if (top.item.id !== item.id) {
    setLayers([
      ...layers.map((layer) => (layer.leaving ? layer : { ...layer, leaving: true })),
      { key: top.key + 1, item, leaving: false },
    ]);
  } else if (top.item !== item) {
    setLayers([...layers.slice(0, -1), { ...top, item }]);
  }

  const drop = useCallback((key: number) => {
    setLayers((current) => current.filter((layer) => layer.key !== key));
  }, []);

  const leavingKeys = layers.filter((layer) => layer.leaving).map((layer) => layer.key).join();
  useEffect(() => {
    if (!leavingKeys) return;
    const t = window.setTimeout(() => {
      setLayers((current) => current.filter((layer) => !layer.leaving || !leavingKeys.split(",").includes(String(layer.key))));
    }, 500);
    return () => window.clearTimeout(t);
  }, [leavingKeys]);

  return { layers, drop };
}

// ==========================================
// INNER ANIMATED FAQ GRID (CANVAS + ACCORDION)
// ==========================================

export interface AnimatedFAQBlockProps {
  items?: FAQItem[];
  className?: string;
  defaultActiveId?: string;
}

export function AnimatedFAQBlock({
  items = FAQ_ITEMS,
  className,
  defaultActiveId = FAQ_ITEMS[0].id,
}: AnimatedFAQBlockProps) {
  const [activeId, setActiveId] = useState<string>(defaultActiveId);
  const activeItem = items.find((i) => i.id === activeId) || items[0];
  const photos = usePhotoLayers(activeItem);

  const listItems: FAQListItem[] = items.map((item) => ({
    id: item.id,
    question: item.question,
    answer: item.answer,
    category: item.category,
    footer: (
      <>
        <MapPin className="size-3 text-primary" />
        <span>{item.location}</span>
      </>
    ),
  }));

  return (
    <div
      className={cn(
        "grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center",
        className,
      )}
    >
      <style>{STYLES}</style>
      <style>{FAQ_STYLES}</style>
      {/* ───────────────────────────────────────────────────────────
          LEFT COLUMN: VERTICALLY CENTERED NATURE CANVAS
          ─────────────────────────────────────────────────────────── */}
      <div className="lg:col-span-6 w-full lg:sticky lg:top-24 self-center flex flex-col items-center justify-center min-h-[480px] py-6">
        {/* Dynamic morphing canvas container */}
        <div
          style={{
            height: activeItem.height,
            maxWidth: activeItem.maxWidth,
            transition: `height 0.45s ${EASE}, max-width 0.45s ${EASE}`,
          }}
          className="relative w-full flex items-center justify-center"
        >
          {/* Extended Horizontal Guide: Top */}
          <div className="pointer-events-none absolute -top-[1px] -left-10 -right-10 h-[1px] bg-border" />

          {/* Extended Horizontal Guide: Bottom */}
          <div className="pointer-events-none absolute -bottom-[1px] -left-10 -right-10 h-[1px] bg-border" />

          {/* Extended Vertical Guide: Left */}
          <div className="pointer-events-none absolute -left-[1px] -top-10 -bottom-10 w-[1px] bg-border" />

          {/* Extended Vertical Guide: Right */}
          <div className="pointer-events-none absolute -right-[1px] -top-10 -bottom-10 w-[1px] bg-border" />

          {/* 4 Corner Square Dots / Registration Markers */}
          <div
            className="pointer-events-none absolute -top-1 -left-1 size-2 bg-muted-foreground border border-border rounded-[1px] shadow-xs z-20"
            title="Top Left Anchor"
          />
          <div
            className="pointer-events-none absolute -top-1 -right-1 size-2 bg-muted-foreground border border-border rounded-[1px] shadow-xs z-20"
            title="Top Right Anchor"
          />
          <div
            className="pointer-events-none absolute -bottom-1 -left-1 size-2 bg-muted-foreground border border-border rounded-[1px] shadow-xs z-20"
            title="Bottom Left Anchor"
          />
          <div
            className="pointer-events-none absolute -bottom-1 -right-1 size-2 bg-muted-foreground border border-border rounded-[1px] shadow-xs z-20"
            title="Bottom Right Anchor"
          />

          {/* Subtle Ambient Radial Backlight */}
          <div className="pointer-events-none absolute -inset-6 rounded-3xl bg-primary/8 dark:bg-primary/5 blur-2xl opacity-60" />

          {/* Chamfered Nature Image Container (Cut Top-Left & Bottom-Right) */}
          <div
            className="relative w-full h-full overflow-hidden bg-muted/90 shadow-xl dark:shadow-2xl border border-border/70 transition-all"
            style={{
              clipPath: `polygon(${activeItem.clipCut} 0%, 100% 0%, 100% calc(100% - ${activeItem.clipCut}), calc(100% - ${activeItem.clipCut}) 100%, 0% 100%, 0% ${activeItem.clipCut})`,
            }}
          >
            {photos.layers.map(({ key, item: photo, leaving }) => (
              <div
                key={key}
                onAnimationEnd={(e) => {
                  if (leaving && e.target === e.currentTarget) photos.drop(key);
                }}
                className={cn(
                  "absolute inset-0 w-full h-full",
                  leaving ? "faq-photo-out" : "faq-photo-in",
                )}
              >
                <img
                  src={photo.image}
                  alt={photo.question}
                  className="w-full h-full object-cover object-center filter brightness-[0.97] contrast-[1.03]"
                />

                {/* Soft Light-Aware Vignette Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/20 dark:from-black/75 dark:via-black/20 dark:to-black/35 pointer-events-none" />

                {/* Top Corner Watermark Tag */}
                <div className="absolute top-4 left-5 right-5 flex items-center justify-between text-xs pointer-events-none">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-background/85 backdrop-blur-md border border-border/70 text-[11px] font-mono tracking-wider text-foreground shadow-xs">
                    <Compass className="size-3 text-primary" />
                    <span>{photo.category}</span>
                  </div>

                  <span className="font-mono text-[10px] text-muted-foreground tracking-widest uppercase bg-background/75 border border-border/50 px-2 py-0.5 rounded backdrop-blur-xs shadow-xs">
                    {photo.coordinates}
                  </span>
                </div>

                {/* Bottom Nature Caption & Location */}
                <div className="absolute bottom-4 left-5 right-5 pointer-events-none">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-background/90 backdrop-blur-md border border-border/80 text-xs text-foreground font-medium shadow-sm">
                    <MapPin className="size-3.5 text-primary shrink-0" />
                    <span className="truncate">{photo.location}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Chamfered Border Outline via SVG to preserve crisp angle */}
            <svg
              className="pointer-events-none absolute inset-0 w-full h-full text-foreground/20"
              fill="none"
              preserveAspectRatio="none"
              viewBox="0 0 100 100"
            >
              <polygon
                points="8 0, 100 0, 100 92, 92 100, 0 100, 0 8"
                stroke="currentColor"
                strokeWidth="1"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
          </div>
        </div>

        {/* Dimension indicator tag below */}
        <div className="mt-6 flex items-center gap-4 text-[11px] font-mono text-muted-foreground/80">
          <span>
            W: <strong className="text-foreground">{activeItem.maxWidth}px</strong>
          </span>
          <span>•</span>
          <span>
            H: <strong className="text-foreground">{activeItem.height}px</strong>
          </span>
          <span>•</span>
          <span className="text-foreground/70 font-medium">Dynamic Nature Canvas</span>
        </div>
      </div>

      {/* ───────────────────────────────────────────────────────────
          RIGHT COLUMN: ONE CARD PER QUESTION
          ─────────────────────────────────────────────────────────── */}
      <div className="lg:col-span-6 w-full">
        {/* One question always stays open: the canvas needs a photo to show. */}
        <FAQList
          items={listItems}
          activeId={activeId}
          onChange={(id) => id && setActiveId(id)}
        />
      </div>
    </div>
  );
}

// ==========================================
// COMPLETE WEBSITE FAQ SECTION COMPONENT
// Matching the homepage FAQ Section layout
// ==========================================

export interface FAQSectionProps {
  id?: string;
  className?: string;
  variant?: "canvas" | "two-column";
  eyebrow?: string;
  title?: string;
  description?: string;
  items?: FAQItem[];
  showGlows?: boolean;
  defaultActiveId?: string;
  supportTeam?: Array<{ name: string; src: string }>;
  supportEmail?: string;
}

export function FAQSection({
  id = "faq",
  className,
  variant = "canvas",
  eyebrow = "Common Queries",
  title = "Frequently Asked Questions",
  description = "Everything you need to know about using Docs UI, component integration, licensing, and custom styling.",
  items = FAQ_ITEMS,
  showGlows = true,
  defaultActiveId,
  supportTeam,
  supportEmail,
}: FAQSectionProps) {
  if (variant === "two-column") {
    return (
      <TwoColumnFAQSection
        id={id}
        className={className}
        title={title}
        description={description}
        items={items}
        supportTeam={supportTeam}
        supportEmail={supportEmail}
        defaultActiveId={defaultActiveId}
      />
    );
  }

  return (
    <section
      id={id}
      className={cn("relative overflow-hidden py-16 md:py-24", className)}
    >
      {showGlows && (
        <>
          {/* Ambient background glows */}
          <div className="pointer-events-none absolute left-1/4 top-10 h-[300px] w-[600px] -translate-x-1/2 rounded-full bg-primary/5 opacity-60 blur-3xl" />
          <div className="pointer-events-none absolute bottom-10 right-1/4 h-[300px] w-[500px] rounded-full bg-primary/5 opacity-50 blur-3xl" />
        </>
      )}

      <div className="relative z-10 mx-auto max-w-[1320px] px-6 md:px-8">
        {/* Section Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          {eyebrow && (
            <div
              className={cn(
                FAQ_SURFACE,
                "mb-5 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium text-foreground",
              )}
            >
              <SparklesIcon className="size-3.5 text-primary" animated={false} />
              <span>{eyebrow}</span>
            </div>
          )}

          <h2 className="mb-4 font-serif text-[clamp(28px,3.8vw,48px)] font-normal leading-[1.1] tracking-[-0.02em] text-foreground">
            {title}
          </h2>

          {description && (
            <p className="mx-auto max-w-[520px] text-[15px] leading-[1.65] text-muted-foreground">
              {description}
            </p>
          )}
        </div>

        {/* Animated FAQ Nature Canvas + Accordion */}
        <AnimatedFAQBlock items={items} defaultActiveId={defaultActiveId} />
      </div>
    </section>
  );
}

export default FAQSection;
