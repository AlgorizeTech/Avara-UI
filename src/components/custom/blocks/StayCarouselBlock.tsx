"use client";

import * as React from "react";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import { StayCard, type StayCardProps } from "./StayCardBlock";
import { cn } from "@/lib/utils";

const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const DEFAULT_CARD_WIDTH = "w-48 shrink-0 snap-start sm:w-52";

export type StayCarouselItem = Omit<StayCardProps, "variant">;

export type StayCarouselProps<T = StayCarouselItem> = {
  title?: string;
  showTitleArrow?: boolean;
  titleHref?: string;
  onTitleClick?: () => void;
  items: T[];
  slideBy?: number;
  rootClassName?: string;
  trackClassName?: string;
  cardClassName?: string;
  showArrows?: boolean;
  className?: string;
  renderItem?: (item: T, index: number) => React.ReactNode;
};

export function StayCarousel<T = StayCarouselItem>({
  title = "Featured stays",
  showTitleArrow = false,
  titleHref,
  onTitleClick,
  items,
  slideBy = 1,
  rootClassName,
  trackClassName,
  cardClassName,
  showArrows = true,
  className,
  renderItem,
}: StayCarouselProps<T>) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = React.useState(false);
  const [canNext, setCanNext] = React.useState(items.length > 1);

  const updateScrollState = React.useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    setCanPrev(el.scrollLeft > 2);
    setCanNext(maxScroll > 2 && el.scrollLeft < maxScroll - 2);
  }, []);

  React.useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    const ro = new ResizeObserver(updateScrollState);
    ro.observe(el);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      ro.disconnect();
    };
  }, [updateScrollState, items.length]);

  const scrollByStep = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const children = Array.from(el.children) as HTMLElement[];
    if (!children.length) return;
    const stride =
      children.length >= 2
        ? children[1].offsetLeft - children[0].offsetLeft
        : children[0].offsetWidth;
    if (stride <= 0) return;
    const stepCount = Math.max(1, Math.round(slideBy));
    const currentIndex = Math.round(el.scrollLeft / stride);
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);
    const targetLeft = Math.min(
      maxScroll,
      Math.max(0, (currentIndex + direction * stepCount) * stride),
    );
    el.scrollTo({ left: targetLeft, behavior: "smooth" });
  };

  if (!items.length) return null;

  const hasHeader = Boolean(title) || showArrows;

  const titleInner = (
    <span className="inline-flex items-center gap-1.5">
      <span>{title}</span>
      {showTitleArrow && (
        <span
          aria-hidden
          className="inline-flex size-6 items-center justify-center rounded-full bg-muted text-foreground transition-colors group-hover/title:bg-muted/80"
        >
          <ArrowRight className="size-3.5 stroke-[2.25]" />
        </span>
      )}
    </span>
  );

  return (
    <section className={cn("w-full min-w-0", rootClassName, className)}>
      {hasHeader && (
        <div className="mb-3.5 flex items-center justify-between gap-4">
          {title ? (
            titleHref ? (
              <a
                href={titleHref}
                onClick={onTitleClick}
                className={cn(
                  "group/title inline-flex cursor-pointer items-center text-left text-[18px] font-semibold tracking-tight text-foreground md:text-[20px]",
                  FOCUS,
                  "rounded-md",
                )}
              >
                {titleInner}
              </a>
            ) : (
              <button
                type="button"
                onClick={onTitleClick}
                className={cn(
                  "group/title inline-flex cursor-pointer items-center text-left text-[18px] font-semibold tracking-tight text-foreground md:text-[20px]",
                  FOCUS,
                  "rounded-md",
                )}
              >
                {titleInner}
              </button>
            )
          ) : (
            <div />
          )}

          {showArrows && (
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                disabled={!canPrev}
                aria-label="Previous items"
                className={cn(
                  "grid size-7 place-items-center rounded-full border transition-all duration-200",
                  FOCUS,
                  canPrev
                    ? "cursor-pointer border-border bg-background text-foreground hover:border-foreground/30 hover:shadow-sm active:scale-95"
                    : "cursor-default border-border/50 bg-muted/30 text-muted-foreground/35",
                )}
              >
                <ChevronLeft className="size-3.5 stroke-[2.25]" />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep(1)}
                disabled={!canNext}
                aria-label="Next items"
                className={cn(
                  "grid size-7 place-items-center rounded-full border transition-all duration-200",
                  FOCUS,
                  canNext
                    ? "cursor-pointer border-border bg-background text-foreground hover:border-foreground/30 hover:shadow-sm active:scale-95"
                    : "cursor-default border-border/50 bg-muted/30 text-muted-foreground/35",
                )}
              >
                <ChevronRight className="size-3.5 stroke-[2.25]" />
              </button>
            </div>
          )}
        </div>
      )}

      <div
        ref={trackRef}
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "nowrap",
          overflowX: "auto",
          scrollbarWidth: "none",
        }}
        className={cn(
          "flex flex-row flex-nowrap snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-1 md:gap-4",
          trackClassName,
        )}
      >
        {items.map((item, idx) =>
          renderItem ? (
            <React.Fragment key={idx}>{renderItem(item, idx)}</React.Fragment>
          ) : (
            <div
              key={idx}
              style={{ flex: "0 0 auto" }}
              className={cn(DEFAULT_CARD_WIDTH, cardClassName)}
            >
              <StayCard
                variant="minimal"
                {...(item as unknown as StayCarouselItem)}
              />
            </div>
          ),
        )}
      </div>
    </section>
  );
}

export default StayCarousel;
