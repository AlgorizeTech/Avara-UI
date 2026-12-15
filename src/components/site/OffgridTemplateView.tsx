"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Menu,
  Quote,
  X,
} from "lucide-react";
import {
  TemplatePage,
  type TemplatePreviewTab,
} from "@/components/site/TemplatePage";
import { geistMono, inter } from "@/assets/fonts";
import { cn } from "@/lib/utils";

const OFFGRID_HERO_IMAGE =
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&crop=faces,top&w=1800&h=1100&q=85";

const OFFGRID_MANIFESTO_PORTRAIT =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1797228814/1-1797228813070.avif";

const OFFGRID_MANIFESTO_LANDSCAPE =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1797228814/2-1797228813064.avif";

interface OffgridCollectionItem {
  id: string;
  label: string;
  count: number;
  featuredTitle: string;
  collabTop: string;
  collabBottom: string;
  leftImage: string;
  leftAlt: string;
  rightImage: string;
  rightAlt: string;
  quote: string;
  descriptionLines: [string, string];
}

const OFFGRID_COLLECTIONS: OffgridCollectionItem[] = [
  {
    id: "outerwear",
    label: "Jackets & Knitwear",
    count: 12,
    featuredTitle: "Tundra Parka",
    collabTop: "WEATHERPROOF",
    collabBottom: "FIELD SERIES",
    leftImage:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=85",
    leftAlt: "Structured merino knitwear pullover",
    rightImage:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
    rightAlt: "Slate weatherproof outer jacket look",
    quote: "Technical shells tailored for urban winters.",
    descriptionLines: [
      "Dense 320gsm merino knits paired with stormproof nylon coats,",
      "cropped vests, and modular utility layers made for daily travel.",
    ],
  },
  {
    id: "denim",
    label: "Pants",
    count: 3,
    featuredTitle: "Cordura Pant",
    collabTop: "RINSED SLATE",
    collabBottom: "RELAXED FIT",
    leftImage:
      "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=900&q=85",
    leftAlt: "Heavyweight rinsed canvas texture",
    rightImage:
      "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=900&q=85",
    rightAlt: "Tapered technical trouser silhouette",
    quote: "Tested on long trails, shaped for daily pace.",
    descriptionLines: [
      "Tapered cargo trousers and 14oz organic canvas woven with",
      "custom alloy rivets, articulated knees, and subtle garment dyes.",
    ],
  },
  {
    id: "footwear",
    label: "Sneakers",
    count: 8,
    featuredTitle: "Apex Runner",
    collabTop: "APEX RUNNER",
    collabBottom: "TECH TROUSER",
    leftImage:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=85",
    leftAlt: "Apex Runner low-profile trail sneaker",
    rightImage:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",
    rightAlt: "Apex Runner paired with tailored tech trousers",
    quote: "Precision speaks clearer than the hype.",
    descriptionLines: [
      "Explore modular essentials from structured coats with clean lines, knitwear",
      "built for comfort and endurance, refined daily gear.",
    ],
  },
  {
    id: "accessories",
    label: "Leatherware",
    count: 10,
    featuredTitle: "Voyager Sling",
    collabTop: "BRUSHED ALLOY",
    collabBottom: "DAYPACK",
    leftImage:
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&q=85",
    leftAlt: "Structured matte black leather sling",
    rightImage:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=900&q=85",
    rightAlt: "Minimalist everyday travel accessories",
    quote: "Subtle hardware that anchors the system.",
    descriptionLines: [
      "Weatherproof ballistic packs, milled steel clasps, and tonal caps",
      "designed to elevate every outfit without extra weight.",
    ],
  },
];

interface OffgridCollectiveCard {
  id: string;
  title?: string;
  image: string;
  alt: string;
}

const OFFGRID_COLLECTIVE_CARDS: OffgridCollectiveCard[] = [
  {
    id: "collective-1",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=900&q=85",
    alt: "OUTPOST sand technical overshirt look",
  },
  {
    id: "collective-2",
    title: "Studio Pass ’26",
    image:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=85",
    alt: "Studio Pass heavyweight stone hoodie",
  },
  {
    id: "collective-3",
    image:
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=900&q=85",
    alt: "Brushed graphite crewneck pullover",
  },
  {
    id: "collective-4",
    title: "After Hours ’26",
    image:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85",
    alt: "OUTPOST midnight utility capsule",
  },
];

interface OffgridStoryItem {
  id: string;
  quote: string;
  author: string;
  cardTop: string;
  cardBottom: string;
  thumbImage: string;
  thumbAlt: string;
  featureImage: string;
  featureAlt: string;
}

const OFFGRID_STORIES: OffgridStoryItem[] = [
  {
    id: "story-1",
    quote: "Offgrid is a studio that respects modern craft.",
    author: "— Lucas M., Chicago",
    cardTop: "OFFGRID",
    cardBottom: "FOUNDERS LAB",
    thumbImage:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=800&q=85",
    thumbAlt: "OFFGRID Founders Lab heavyweight pullover",
    featureImage:
      "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=1000&q=85",
    featureAlt: "Lucas M. wearing OFFGRID technical hoodie in Chicago",
  },
  {
    id: "story-2",
    quote: "Every layer feels made for long flights and brisk trails.",
    author: "— Clara B., Berlin",
    cardTop: "BERLIN",
    cardBottom: "SERIES 04",
    thumbImage:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=85",
    thumbAlt: "OUTPOST Berlin Series utility look",
    featureImage:
      "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=1000&q=85",
    featureAlt: "Clara B. editorial portrait in Berlin",
  },
  {
    id: "story-3",
    quote: "Sharp proportions, dense textiles, pure calm.",
    author: "— Sora H., Seoul",
    cardTop: "SEOUL",
    cardBottom: "DAWN EDITION",
    thumbImage:
      "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?auto=format&fit=crop&w=800&q=85",
    thumbAlt: "OUTPOST Seoul capsule sweatshirt",
    featureImage:
      "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=1000&q=85",
    featureAlt: "Sora H. outerwear editorial in Seoul",
  },
];

const OFFGRID_NAV_LINKS = [
  { label: "New Arrivals", href: "#offgrid-hero" },
  { label: "Top", href: "#offgrid-hero" },
  { label: "Layer", href: "#offgrid-hero" },
  { label: "Journal", href: "#offgrid-hero" },
];

function findOffgridScrollParent(el: HTMLElement): HTMLElement | Window {
  let current: HTMLElement | null = el.parentElement;
  while (current) {
    const style = window.getComputedStyle(current);
    if (
      style.overflowY === "auto" ||
      style.overflowY === "scroll" ||
      style.overflowY === "overlay"
    ) {
      return current;
    }
    current = current.parentElement;
  }
  return window;
}

function smoothScrollToOffgridTarget(
  e: React.MouseEvent<HTMLElement>,
  targetId: string,
  durationMs = 1050,
) {
  e.preventDefault();
  const target = document.getElementById(targetId);
  if (!target) return;

  const scrollParent = findOffgridScrollParent(target);
  const startY =
    scrollParent === window
      ? window.scrollY
      : (scrollParent as HTMLElement).scrollTop;
  const parentTop =
    scrollParent === window
      ? 0
      : (scrollParent as HTMLElement).getBoundingClientRect().top;
  const deltaY = target.getBoundingClientRect().top - parentTop;
  const startTime = performance.now();

  const easeInOutCubic = (t: number) =>
    t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (now: number) => {
    const elapsed = now - startTime;
    const progress = Math.min(1, elapsed / durationMs);
    const nextY = startY + deltaY * easeInOutCubic(progress);

    if (scrollParent === window) {
      window.scrollTo(0, nextY);
    } else {
      (scrollParent as HTMLElement).scrollTop = nextY;
    }

    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };

  window.requestAnimationFrame(step);
}

function useRevealBelow(
  ref: React.RefObject<HTMLElement | null>,
  prefersReducedMotion: boolean,
  threshold = 0.78,
) {
  const [revealed, setRevealed] = useState(prefersReducedMotion);

  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealed(true);
      return;
    }

    const el = ref.current;
    if (!el) return;

    const scrollParent = findOffgridScrollParent(el);
    let rafId = 0;

    const check = () => {
      rafId = 0;
      const parentTop =
        scrollParent instanceof Window
          ? 0
          : scrollParent.getBoundingClientRect().top;
      const visibleBottom =
        scrollParent instanceof Window
          ? window.innerHeight
          : Math.min(
              scrollParent.clientHeight,
              window.innerHeight - parentTop,
            );
      const vh = Math.max(240, visibleBottom);
      const relTop = el.getBoundingClientRect().top - parentTop;
      const atScrollBottom =
        scrollParent instanceof Window
          ? window.innerHeight + window.scrollY >=
            document.documentElement.scrollHeight - 4
          : scrollParent.scrollTop + scrollParent.clientHeight >=
            scrollParent.scrollHeight - 4;

      if (relTop <= vh * threshold || (atScrollBottom && relTop < vh)) {
        setRevealed(true);
      } else if (relTop >= vh * 0.98) {
        setRevealed(false);
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(check);
      }
    };

    check();
    scrollParent.addEventListener("scroll", onScroll, { passive: true });
    if (scrollParent !== window) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    window.addEventListener("resize", onScroll, { passive: true });
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(onScroll)
        : null;
    resizeObserver?.observe(el);
    if (scrollParent instanceof HTMLElement) {
      resizeObserver?.observe(scrollParent);
    }

    return () => {
      scrollParent.removeEventListener("scroll", onScroll);
      if (scrollParent !== window) {
        window.removeEventListener("scroll", onScroll);
      }
      window.removeEventListener("resize", onScroll);
      resizeObserver?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [ref, prefersReducedMotion, threshold]);

  return revealed;
}

function OffgridLandingPreview({
  theme,
  onToggleTheme,
}: {
  theme: "light" | "dark";
  onToggleTheme?: (e: React.MouseEvent<HTMLElement>) => void;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const isDark = theme === "dark";
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [activeCollectionIdx, setActiveCollectionIdx] = useState(2);
  const [hoveredCollectionIdx, setHoveredCollectionIdx] = useState<
    number | null
  >(null);
  const [activeStoryIdx, setActiveStoryIdx] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [promoTick, setPromoTick] = useState(0);
  const [promoPaused, setPromoPaused] = useState(false);
  const [collectiveProgress, setCollectiveProgress] = useState(0.18);
  const collectiveTrackRef = useRef<HTMLDivElement>(null);
  const collectiveCardsInView = useRevealBelow(
    collectiveTrackRef,
    prefersReducedMotion,
  );
  const collectiveTrackBarRef = useRef<HTMLDivElement>(null);
  const isScrubbingBarRef = useRef(false);
  const manifestoRef = useRef<HTMLElement>(null);
  const collectionsRef = useRef<HTMLElement>(null);
  const manifestoEyebrowRef = useRef<HTMLDivElement>(null);
  const manifestoEyebrowInView = useRevealBelow(
    manifestoEyebrowRef,
    prefersReducedMotion,
  );
  const manifestoCopyRef = useRef<HTMLDivElement>(null);
  const manifestoCopyInView = useRevealBelow(
    manifestoCopyRef,
    prefersReducedMotion,
  );
  const manifestoPortraitRef = useRef<HTMLDivElement>(null);
  const manifestoPortraitInView = useRevealBelow(
    manifestoPortraitRef,
    prefersReducedMotion,
  );
  const manifestoBottomRef = useRef<HTMLDivElement>(null);
  const manifestoBottomInView = useRevealBelow(
    manifestoBottomRef,
    prefersReducedMotion,
  );
  const collectionsCaptionRef = useRef<HTMLDivElement>(null);
  const collectionsCaptionInView = useRevealBelow(
    collectionsCaptionRef,
    prefersReducedMotion,
  );
  const collectionsEyebrowRef = useRef<HTMLDivElement>(null);
  const collectionsEyebrowInView = useRevealBelow(
    collectionsEyebrowRef,
    prefersReducedMotion,
  );
  const collectionsDividerRef = useRef<HTMLDivElement>(null);
  const collectionsDividerInView = useRevealBelow(
    collectionsDividerRef,
    prefersReducedMotion,
  );
  const collectionsListRef = useRef<HTMLDivElement>(null);
  const collectionsListInView = useRevealBelow(
    collectionsListRef,
    prefersReducedMotion,
  );
  const collectionsCardsRef = useRef<HTMLDivElement>(null);
  const collectionsCardsInView = useRevealBelow(
    collectionsCardsRef,
    prefersReducedMotion,
  );
  const collectiveHeadingRef = useRef<HTMLHeadingElement>(null);
  const collectiveHeadingInView = useRevealBelow(
    collectiveHeadingRef,
    prefersReducedMotion,
  );
  const storyTopRef = useRef<HTMLDivElement>(null);
  const storyTopInView = useRevealBelow(storyTopRef, prefersReducedMotion);
  const storyBottomRef = useRef<HTMLDivElement>(null);
  const storyBottomInView = useRevealBelow(
    storyBottomRef,
    prefersReducedMotion,
  );
  const footerTopRef = useRef<HTMLDivElement>(null);
  const footerTopInView = useRevealBelow(footerTopRef, prefersReducedMotion);
  const footerLinksRef = useRef<HTMLDivElement>(null);
  const footerLinksInView = useRevealBelow(
    footerLinksRef,
    prefersReducedMotion,
  );
  const footerWordmarkRef = useRef<HTMLDivElement>(null);
  const footerWordmarkInView = useRevealBelow(
    footerWordmarkRef,
    prefersReducedMotion,
    0.95,
  );
  const dragStateRef = useRef({ isDown: false, startX: 0, scrollLeft: 0 });
  const currentCollection = OFFGRID_COLLECTIONS[activeCollectionIdx];
  const currentStory = OFFGRID_STORIES[activeStoryIdx];

  const manifestoScrollProgress = useMotionValue(prefersReducedMotion ? 1 : 0);
  const smoothManifestoScroll = useSpring(manifestoScrollProgress, {
    stiffness: 65,
    damping: 24,
    mass: 0.75,
  });
  const manifestoCardY = useTransform(smoothManifestoScroll, [0, 1], [-200, 0]);
  const manifestoLine1Clip = useTransform(
    smoothManifestoScroll,
    [0.08, 0.42],
    ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"],
  );
  const manifestoLine2Clip = useTransform(
    smoothManifestoScroll,
    [0.35, 0.7],
    ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"],
  );
  const manifestoLine3Clip = useTransform(
    smoothManifestoScroll,
    [0.62, 0.96],
    ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"],
  );

  const collectionsScrollProgress = useMotionValue(prefersReducedMotion ? 1 : 0);
  const smoothCollectionsScroll = useSpring(collectionsScrollProgress, {
    stiffness: 65,
    damping: 24,
    mass: 0.75,
  });
  const collectionsLine1Clip = useTransform(
    smoothCollectionsScroll,
    [0.08, 0.42],
    ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"],
  );
  const collectionsLine2Clip = useTransform(
    smoothCollectionsScroll,
    [0.35, 0.7],
    ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"],
  );
  const collectionsLine3Clip = useTransform(
    smoothCollectionsScroll,
    [0.62, 0.96],
    ["inset(0% 100% 0% 0%)", "inset(0% 0% 0% 0%)"],
  );

  useEffect(() => {
    if (prefersReducedMotion) {
      manifestoScrollProgress.set(1);
      collectionsScrollProgress.set(1);
      return;
    }

    const el = manifestoRef.current;
    if (!el) return;

    let scrollParent: HTMLElement | Window = window;
    let current: HTMLElement | null = el.parentElement;
    while (current) {
      const style = window.getComputedStyle(current);
      if (
        style.overflowY === "auto" ||
        style.overflowY === "scroll" ||
        style.overflowY === "overlay"
      ) {
        scrollParent = current;
        break;
      }
      current = current.parentElement;
    }

    let rafId = 0;
    const updateScroll = () => {
      rafId = 0;
      const vh =
        scrollParent instanceof Window
          ? window.innerHeight
          : scrollParent.clientHeight;
      const rect = el.getBoundingClientRect();
      const parentTop =
        scrollParent instanceof Window
          ? 0
          : scrollParent.getBoundingClientRect().top;
      const relTop = rect.top - parentTop;
      const raw = (vh * 0.48 - relTop) / (vh * 0.42);
      manifestoScrollProgress.set(Math.min(1, Math.max(0, raw)));

      const cEl = collectionsRef.current;
      if (cEl) {
        const cRect = cEl.getBoundingClientRect();
        const cRelTop = cRect.top - parentTop;
        const cRaw = (vh * 0.68 - cRelTop) / (vh * 0.42);
        collectionsScrollProgress.set(Math.min(1, Math.max(0, cRaw)));
      }
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    scrollParent.addEventListener("scroll", onScroll, { passive: true });
    if (scrollParent !== window) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    window.addEventListener("resize", onScroll, { passive: true });
    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(onScroll)
        : null;
    resizeObserver?.observe(el);
    if (scrollParent instanceof HTMLElement) {
      resizeObserver?.observe(scrollParent);
    }

    return () => {
      scrollParent.removeEventListener("scroll", onScroll);
      if (scrollParent !== window) {
        window.removeEventListener("scroll", onScroll);
      }
      window.removeEventListener("resize", onScroll);
      resizeObserver?.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, manifestoScrollProgress, collectionsScrollProgress]);

  useEffect(() => {
    if (prefersReducedMotion || promoPaused) return;
    const id = window.setInterval(() => {
      setPromoTick((t) => t + 1);
    }, 3200);
    return () => window.clearInterval(id);
  }, [prefersReducedMotion, promoPaused]);

  void onToggleTheme;

  return (
    <div
      className={cn(
        "@container relative min-h-full w-full overflow-x-clip transition-colors",
        inter.className,
        isDark ? "bg-[#0d0d0f] text-white" : "bg-white text-[#111111]",
      )}
    >
      {/* Top Announcement Bar */}
      <div
        onMouseEnter={() => setPromoPaused(true)}
        onMouseLeave={() => setPromoPaused(false)}
        style={{ perspective: 400 }}
        className="w-full overflow-hidden bg-[#09090b] px-3 py-1.5 text-center text-[9.5px] leading-snug tracking-[-0.01em] text-white/90 @sm:text-[10.5px] @md:py-2 @md:text-[11px]"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={promoTick}
            initial={
              prefersReducedMotion
                ? false
                : { y: "100%", opacity: 0, rotateX: -40 }
            }
            animate={{ y: "0%", opacity: 1, rotateX: 0 }}
            exit={
              prefersReducedMotion
                ? undefined
                : { y: "-100%", opacity: 0, rotateX: 40 }
            }
            transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            className="will-change-transform"
          >
            <span>
              Join us today and unlock a member saving of up to 35% on your
              order!{" "}
            </span>
            <a
              href="#offgrid-collections"
              className="font-semibold text-white underline-offset-2 hover:underline"
            >
              View All
            </a>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Header */}
      <header className="relative z-30 overflow-x-clip px-3 @sm:px-4 @md:px-5">
        <div className="mx-auto grid h-12 w-full max-w-[1440px] grid-cols-[1fr_auto_1fr] items-center @md:h-14">
          {/* Left Nav Links */}
          <div className="flex items-center justify-start gap-4 @4xl:gap-6">
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={menuOpen}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md @lg:hidden"
            >
              {menuOpen ? (
                <X className="size-4" strokeWidth={1.8} />
              ) : (
                <Menu className="size-4" strokeWidth={1.8} />
              )}
            </button>

            <nav
              aria-label="Primary navigation"
              className="hidden items-center gap-4 @lg:flex @xl:gap-5 @4xl:gap-6"
            >
              {OFFGRID_NAV_LINKS.map((item, idx) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, y: 28 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.6,
                    delay: 0.08 + idx * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={cn(
                    "whitespace-nowrap text-[11.5px] font-normal tracking-[-0.01em] transition-colors @4xl:text-[12px]",
                    isDark
                      ? "text-white/80 hover:text-primary"
                      : "text-[#111111]/85 hover:text-primary",
                  )}
                >
                  {item.label}
                </motion.a>
              ))}
            </nav>
          </div>

          {/* Center Brand Wordmark */}
          <motion.a
            href="#offgrid-hero"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.4 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="origin-center justify-self-center whitespace-nowrap text-[14.5px] font-extrabold tracking-[-0.04em] uppercase @md:text-[17px]"
          >
            OFFGRID
            <sup className="ml-0.5 text-[8.5px] font-bold">®</sup>
          </motion.a>

          {/* Right Utility Links */}
          <div className="flex items-center justify-end gap-3 @md:gap-5">
            <motion.a
              href="#offgrid-hero"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "hidden whitespace-nowrap text-[11.5px] font-normal tracking-[-0.01em] transition-colors @md:inline-block @4xl:text-[12px]",
                isDark
                  ? "text-white/80 hover:text-primary"
                  : "text-[#111111]/85 hover:text-primary",
              )}
            >
              Lookup
            </motion.a>
            <motion.a
              href="#offgrid-hero"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.17,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "hidden whitespace-nowrap text-[11.5px] font-normal tracking-[-0.01em] transition-colors @md:inline-block @4xl:text-[12px]",
                isDark
                  ? "text-white/80 hover:text-primary"
                  : "text-[#111111]/85 hover:text-primary",
              )}
            >
              Profile
            </motion.a>
            <motion.button
              type="button"
              onClick={() => setCartCount((c) => c + 1)}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.26,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "cursor-pointer whitespace-nowrap text-[11.5px] font-normal tracking-[-0.01em] transition-colors @4xl:text-[12px]",
                isDark
                  ? "text-white/90 hover:text-primary"
                  : "text-[#111111]/90 hover:text-primary",
              )}
            >
              Tote ({cartCount})
            </motion.button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        {menuOpen && (
          <div
            className={cn(
              "border-t py-3 @lg:hidden",
              isDark ? "border-white/10" : "border-black/10",
            )}
          >
            <div className="flex flex-col gap-2.5">
              {OFFGRID_NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-[12.5px] font-medium"
                >
                  {item.label}
                </a>
              ))}
              <div
                className={cn(
                  "mt-1 flex items-center gap-4 border-t pt-2.5 @md:hidden",
                  isDark ? "border-white/10" : "border-black/10",
                )}
              >
                <a
                  href="#offgrid-hero"
                  onClick={() => setMenuOpen(false)}
                  className="text-[12px] opacity-80"
                >
                  Lookup
                </a>
                <a
                  href="#offgrid-hero"
                  onClick={() => setMenuOpen(false)}
                  className="text-[12px] opacity-80"
                >
                  Profile
                </a>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section
        id="offgrid-hero"
        className="px-2 pb-3 @sm:px-3 @md:px-4 @md:pb-6"
      >
        <div className="relative mx-auto flex min-h-[390px] w-full max-w-[1440px] flex-col justify-between overflow-hidden rounded-[14px] bg-[#161618] p-4 text-white @sm:min-h-[420px] @sm:p-5 @md:min-h-[450px] @md:rounded-[18px] @md:p-6 @4xl:min-h-[640px] @4xl:rounded-[20px] @4xl:p-10">
          {/* Background Editorial Streetwear Image */}
          <img
            src={OFFGRID_HERO_IMAGE}
            alt="OFFGRID streetwear editorial portrait"
            className="absolute inset-0 h-full w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/45 via-black/20 to-black/70"
          />

          {/* Top Row: Editorial Manifesto + Scroll Down */}
          <div className="relative z-10 flex flex-col items-start justify-between gap-3 @sm:flex-row @sm:gap-4">
            <p className="max-w-[290px] text-[1rem] leading-[1.2] font-medium tracking-[-0.025em] text-white @sm:max-w-[320px] @sm:text-[1.1rem] @md:max-w-[340px] @md:text-[1.15rem] @4xl:max-w-[420px] @4xl:text-[1.65rem]">
              {[
                { key: "line-1", content: "High roofs, cold winds, and the" },
                { key: "line-2", content: "fearless pulse of a culture that" },
                {
                  key: "line-3",
                  content: (
                    <>
                      <span className="font-normal italic">dares</span> to stand
                      apart.
                    </>
                  ),
                },
              ].map((line, idx) => (
                <span key={line.key} className="block overflow-hidden">
                  <motion.span
                    initial={
                      prefersReducedMotion ? false : { y: "110%", opacity: 0 }
                    }
                    animate={{ y: "0%", opacity: 1 }}
                    transition={{
                      duration: 0.7,
                      delay: 0.15 + idx * 0.14,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block"
                  >
                    {line.content}
                  </motion.span>
                </span>
              ))}
            </p>

            <a
              href="#offgrid-manifesto"
              onClick={(e) => smoothScrollToOffgridTarget(e, "offgrid-manifesto")}
              className="inline-flex shrink-0 items-center gap-2 text-[10px] font-medium tracking-[-0.01em] text-white/90 transition-opacity hover:opacity-100 @md:text-[11.5px]"
            >
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                Slide below
              </motion.span>
              <motion.span
                initial={prefersReducedMotion ? false : { y: -28, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.75, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="inline-flex size-4 items-center justify-center rounded-[4px] border border-white/65"
              >
                <ArrowDown className="size-2.5" strokeWidth={2} />
              </motion.span>
            </a>
          </div>

          {/* Lower Hero: 3-Column Metadata + Giant Headline */}
          <div className="relative z-10 mt-auto pt-16 @sm:pt-20 @md:pt-28 @4xl:pt-32">
            <div
              className={cn(
                "mb-2.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1.5 text-[8.5px] tracking-[0.08em] text-white/90 uppercase @sm:mb-3.5 @sm:text-[9.5px] @sm:tracking-[0.12em] @md:mb-5 @md:text-[10.5px] @md:tracking-[0.14em]",
                geistMono.className,
              )}
            >
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, x: -64 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                TECHNICAL OUTERWEAR.
              </motion.span>
              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: -32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="hidden @sm:inline"
              >
                EDITION NO. 2026
              </motion.span>
              <motion.a
                href="#offgrid-manifesto"
                onClick={(e) =>
                  smoothScrollToOffgridTarget(e, "offgrid-manifesto")
                }
                initial={prefersReducedMotion ? false : { opacity: 0, x: 64 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.75,
                  delay: 0.2,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group inline-flex items-center gap-1 transition-colors hover:text-white"
              >
                <span>BROWSE DROP</span>
                <ArrowUpRight
                  className="size-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={2}
                />
              </motion.a>
            </div>

            <div className="overflow-hidden">
              <motion.h1
                initial={
                  prefersReducedMotion ? false : { y: "135%", opacity: 0 }
                }
                animate={{ y: "0%", opacity: 1 }}
                transition={{
                  duration: 0.95,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full whitespace-nowrap text-[clamp(2.05rem,11.2cqi,9.1rem)] leading-[0.88] font-bold tracking-[-0.045em] text-white select-none"
              >
                Shape the Pace.
              </motion.h1>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Manifesto Section */}
      <section
        ref={manifestoRef}
        id="offgrid-manifesto"
        className="px-3 py-10 @sm:px-4 @md:px-5 @md:py-14 @4xl:py-16"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Top Eyebrow Row */}
          <div
            ref={manifestoEyebrowRef}
            className={cn(
              "flex items-center justify-between gap-2 text-[8px] tracking-[0.06em] uppercase @sm:gap-3 @sm:text-[9.5px] @sm:tracking-[0.1em] @md:gap-4 @md:text-[10.5px] @md:tracking-[0.14em] @4xl:text-[12px]",
              geistMono.className,
            )}
          >
            <span className="shrink-0">LEAVE NOISE BEHIND.</span>
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { width: 12 }}
              animate={
                prefersReducedMotion || manifestoEyebrowInView
                  ? { width: "100%" }
                  : { width: 12 }
              }
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                "h-[1px] min-w-[12px] shrink @md:min-w-[36px]",
                isDark ? "bg-white/15" : "bg-black/12",
              )}
            />
            <span className="shrink-0">SET YOUR PACE.</span>
          </div>

          {/* Main 2-Column Editorial Grid */}
          <div className="mt-4 grid grid-cols-1 gap-6 @md:mt-6 @lg:grid-cols-12 @lg:items-stretch @lg:gap-8">
            {/* Left Column: Tall Portrait Card */}
            <div
              ref={manifestoPortraitRef}
              className="relative z-20 @lg:col-span-4"
            >
              <motion.div
                initial={prefersReducedMotion ? false : { y: 90, opacity: 0 }}
                animate={
                  prefersReducedMotion || manifestoPortraitInView
                    ? { y: 0, opacity: 1 }
                    : { y: 90, opacity: 0 }
                }
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="group relative aspect-[4/4.9] h-full w-full overflow-hidden rounded-[14px] bg-[#c7bdb1] will-change-transform @md:rounded-[18px]"
              >
                <img
                  src={OFFGRID_MANIFESTO_PORTRAIT}
                  alt="OFFGRID Initial '26 editorial portrait"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 @md:p-5">
                  <span className="text-[13px] font-medium tracking-[-0.02em] text-white @md:text-[15px]">
                    Capsule &rsquo;26
                  </span>
                  <a
                    href="#offgrid-manifesto"
                    aria-label="Explore Initial '26 lookbook"
                    className="inline-flex size-7 items-center justify-center rounded-full border border-white/65 bg-black/25 text-white backdrop-blur-xs transition-colors hover:border-primary hover:bg-primary hover:text-white @md:size-8"
                  >
                    <ArrowUpRight className="size-3.5" strokeWidth={1.8} />
                  </a>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Indented Statement + Split Bottom Row */}
            <div className="flex flex-col justify-between gap-8 @lg:col-span-8">
              <h2 className="text-[1.22rem] leading-[1.14] font-medium tracking-[-0.03em] @sm:text-[1.3rem] @md:text-[1.35rem] @4xl:text-[2.55rem]">
                {[
                  {
                    key: "m-line-1",
                    text: "Made for those who move",
                    clip: manifestoLine1Clip,
                    className: "@md:ml-[22%] @4xl:ml-[28%]",
                  },
                  {
                    key: "m-line-2",
                    text: "beyond limits and convention —",
                    clip: manifestoLine2Clip,
                    className: "",
                  },
                  {
                    key: "m-line-3",
                    text: "who build to inspire, not imitate.",
                    clip: manifestoLine3Clip,
                    className: "font-normal italic",
                  },
                ].map((line) => (
                  <span
                    key={line.key}
                    className={cn("relative block w-fit", line.className)}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "block",
                        isDark ? "text-white/20" : "text-[#111111]/20",
                      )}
                    >
                      {line.text}
                    </span>
                    <motion.span
                      style={
                        prefersReducedMotion
                          ? undefined
                          : { clipPath: line.clip }
                      }
                      className={cn(
                        "absolute inset-0 block",
                        isDark ? "text-white" : "text-[#111111]",
                      )}
                    >
                      {line.text}
                    </motion.span>
                  </span>
                ))}
              </h2>

              <div className="grid grid-cols-1 items-end gap-6 @sm:grid-cols-12">
                {/* Editorial Copy + Pill CTA */}
                <div
                  ref={manifestoCopyRef}
                  className="relative z-10 @sm:col-span-6"
                >
                  <motion.p
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -110 }
                    }
                    animate={
                      prefersReducedMotion || manifestoCopyInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -110 }
                    }
                    transition={{
                      duration: 0.65,
                      delay: 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="text-[12px] font-semibold italic tracking-[-0.01em] @md:text-[11px] @4xl:text-[14px]"
                  >
                    Not distant — just charting ahead.
                  </motion.p>
                  <p className="mt-3 max-w-[330px] text-[11.5px] leading-[1.55] tracking-[-0.01em] opacity-75 @md:text-[10px] @4xl:text-[13.5px]">
                    {[
                      "From rooftop studios, midnight trains, unscripted",
                      "sketches, and ideas born in motion. Each garment",
                      "crafted for makers who balance calm focus and",
                      "ambition — and master both.",
                    ].map((line, idx) => (
                      <motion.span
                        key={line}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, x: -110 }
                        }
                        animate={
                          prefersReducedMotion || manifestoCopyInView
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -110 }
                        }
                        transition={{
                          duration: 0.65,
                          delay: 0.14 + idx * 0.09,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="block"
                      >
                        {line}
                      </motion.span>
                    ))}
                  </p>
                  <motion.a
                    href="#offgrid-hero"
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -110 }
                    }
                    animate={
                      prefersReducedMotion || manifestoCopyInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -110 }
                    }
                    transition={{
                      duration: 0.65,
                      delay: 0.5,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={cn(
                      "group mt-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-[11px] font-medium tracking-[-0.01em] transition-colors @md:px-5 @md:py-2.5",
                      isDark
                        ? "border border-white/25 bg-primary text-white hover:brightness-110"
                        : "bg-primary text-white hover:brightness-110",
                    )}
                  >
                    <span>Preview the Archive</span>
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.9}
                    />
                  </motion.a>
                </div>

                {/* Landscape Dark Feature Card */}
                <motion.div
                  style={
                    prefersReducedMotion ? undefined : { y: manifestoCardY }
                  }
                  className="relative z-20 will-change-transform @sm:col-span-6"
                >
                  <div className="group relative aspect-[16/10.5] w-full overflow-hidden rounded-[14px] bg-[#141416] @md:rounded-[16px]">
                    <img
                      src={OFFGRID_MANIFESTO_LANDSCAPE}
                      alt="OFFGRID x Studio capsule showcase"
                      className="h-full w-full object-cover object-center"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-black/35"
                    />
                    <span
                      className={cn(
                        "pointer-events-none absolute inset-0 flex items-center justify-center px-4 text-center text-[9.5px] tracking-[0.22em] text-white/95 uppercase @md:text-[10.5px]",
                        geistMono.className,
                      )}
                    >
                      OFFGRID X STUDIO
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Bottom Giant Manifesto Headline Row */}
          <div
            ref={manifestoBottomRef}
            className="mt-8 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 pt-2 @md:mt-10"
          >
            <span className="inline-block overflow-hidden pb-1.5">
              <motion.span
                initial={prefersReducedMotion ? false : { y: "115%", opacity: 0 }}
                animate={
                  prefersReducedMotion || manifestoBottomInView
                    ? { y: "0%", opacity: 1 }
                    : { y: "115%", opacity: 0 }
                }
                transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                className="inline-block text-[clamp(1.85rem,5.3cqi,4.5rem)] leading-[1.08] font-medium tracking-[-0.04em]"
              >
                This is
              </motion.span>
            </span>
            <motion.span
              initial={prefersReducedMotion ? false : { scale: 0.4, opacity: 0 }}
              animate={
                prefersReducedMotion || manifestoBottomInView
                  ? { scale: 1, opacity: 1 }
                  : { scale: 0.4, opacity: 0 }
              }
              transition={{
                duration: 0.85,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "inline-block origin-center -translate-y-1 text-[10.5px] tracking-[0.14em] uppercase @md:text-[12px]",
                geistMono.className,
              )}
            >
              (CORE PHILOSOPHY)
            </motion.span>
            <span className="inline-block overflow-hidden pb-1.5">
              <motion.span
                initial={prefersReducedMotion ? false : { y: "115%", opacity: 0 }}
                animate={
                  prefersReducedMotion || manifestoBottomInView
                    ? { y: "0%", opacity: 1 }
                    : { y: "115%", opacity: 0 }
                }
                transition={{
                  duration: 0.75,
                  delay: 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block text-[clamp(1.85rem,5.3cqi,4.5rem)] leading-[1.08] font-medium tracking-[-0.04em]"
              >
                Offgrid Craft.
              </motion.span>
            </span>
          </div>
        </div>
      </section>

      {/* Collections Intro Section */}
      <section
        ref={collectionsRef}
        id="offgrid-collections"
        className="px-3 py-10 @sm:px-4 @md:px-5 @md:py-14 @4xl:py-16"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Top Eyebrow Row */}
          <div
            ref={collectionsEyebrowRef}
            className={cn(
              "flex items-center justify-between gap-2 text-[8px] tracking-[0.05em] uppercase @sm:gap-3 @sm:text-[9.5px] @sm:tracking-[0.1em] @md:gap-4 @md:text-[10.5px] @md:tracking-[0.14em] @4xl:text-[12px]",
              geistMono.className,
            )}
          >
            <span className="shrink-0">(SEASONAL ARCHIVE)</span>
            <motion.span
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { width: 12 }}
              animate={
                prefersReducedMotion || collectionsEyebrowInView
                  ? { width: "100%" }
                  : { width: 12 }
              }
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="h-[1px] min-w-[8px] shrink @md:min-w-[36px]"
            />
            <span className="shrink-0">MADE FOR PEOPLE — ON THE MOVE.</span>
          </div>

          {/* Indented Statement */}
          <h2 className="mt-4 text-[1.25rem] leading-[1.14] font-medium tracking-[-0.03em] @sm:text-[1.35rem] @md:mt-5 @md:text-[1.4rem] @4xl:text-[2.65rem]">
            {/* Mobile balanced lines */}
            <span className="block @md:hidden">
              {[
                {
                  key: "cm-line-1",
                  content: "Shaped by alpine wind, steel",
                  clip: collectionsLine1Clip,
                },
                {
                  key: "cm-line-2",
                  content: "craft, and the steady",
                  clip: collectionsLine1Clip,
                },
                {
                  key: "cm-line-3",
                  content: "resolve of today's makers.",
                  clip: collectionsLine2Clip,
                },
                {
                  key: "cm-line-4",
                  content: (
                    <span className="font-normal italic">
                      Built to endure long, tested
                    </span>
                  ),
                  clip: collectionsLine3Clip,
                },
                {
                  key: "cm-line-5",
                  content: (
                    <span className="font-normal italic">well, and carried.</span>
                  ),
                  clip: collectionsLine3Clip,
                },
              ].map((line) => (
                <span key={line.key} className="relative block w-fit">
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block",
                      isDark ? "text-white/20" : "text-[#111111]/20",
                    )}
                  >
                    {line.content}
                  </span>
                  <motion.span
                    style={
                      prefersReducedMotion ? undefined : { clipPath: line.clip }
                    }
                    className={cn(
                      "absolute inset-0 block",
                      isDark ? "text-white" : "text-[#111111]",
                    )}
                  >
                    {line.content}
                  </motion.span>
                </span>
              ))}
            </span>

            {/* Desktop 3-line editorial layout */}
            <span className="hidden @md:block">
              {[
                {
                  key: "c-line-1",
                  content: "Shaped by alpine wind, steel craft, and the",
                  clip: collectionsLine1Clip,
                  className: "@md:ml-[18%] @4xl:ml-[24%]",
                },
                {
                  key: "c-line-2",
                  content: (
                    <>
                      steady resolve of today&apos;s makers.{" "}
                      <span className="font-normal italic">
                        Built to endure long,
                      </span>
                    </>
                  ),
                  clip: collectionsLine2Clip,
                  className: "",
                },
                {
                  key: "c-line-3",
                  content: (
                    <span className="font-normal italic">
                      tested well, and carried.
                    </span>
                  ),
                  clip: collectionsLine3Clip,
                  className: "",
                },
              ].map((line) => (
                <span
                  key={line.key}
                  className={cn("relative block w-fit", line.className)}
                >
                  <span
                    aria-hidden="true"
                    className={cn(
                      "block",
                      isDark ? "text-white/20" : "text-[#111111]/20",
                    )}
                  >
                    {line.content}
                  </span>
                  <motion.span
                    style={
                      prefersReducedMotion ? undefined : { clipPath: line.clip }
                    }
                    className={cn(
                      "absolute inset-0 block",
                      isDark ? "text-white" : "text-[#111111]",
                    )}
                  >
                    {line.content}
                  </motion.span>
                </span>
              ))}
            </span>
          </h2>

          {/* Hairline Divider */}
          <motion.div
            ref={collectionsDividerRef}
            initial={prefersReducedMotion ? false : { width: "18%" }}
            animate={
              prefersReducedMotion || collectionsDividerInView
                ? { width: "100%" }
                : { width: "18%" }
            }
            transition={{ duration: 2.0, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "mt-7 border-t @md:mt-10",
              isDark ? "border-white/[0.08]" : "border-black/[0.06]",
            )}
          />

          {/* Interactive 2-Column Split: Category Rows | Dual Card Showcase */}
          <div className="mt-6 grid grid-cols-1 gap-8 @md:mt-8 @lg:grid-cols-12 @lg:items-start @lg:gap-10">
            {/* Left Column: 4 Category Rows */}
            <div ref={collectionsListRef} className="@lg:col-span-5">
              {OFFGRID_COLLECTIONS.map((item, idx) => {
                const isActive = idx === activeCollectionIdx;
                const isHovered = idx === hoveredCollectionIdx;
                return (
                  <div
                    key={item.id}
                    onMouseEnter={() => {
                      setActiveCollectionIdx(idx);
                      setHoveredCollectionIdx(idx);
                    }}
                    onMouseLeave={() => setHoveredCollectionIdx(null)}
                    onClick={() => setActiveCollectionIdx(idx)}
                    className="group relative flex cursor-pointer items-center justify-between gap-3 overflow-hidden py-5 @md:py-6"
                  >
                    <motion.span
                      aria-hidden="true"
                      initial={prefersReducedMotion ? false : { width: "18%" }}
                      animate={
                        prefersReducedMotion || collectionsListInView
                          ? { width: "100%" }
                          : { width: "18%" }
                      }
                      transition={{
                        duration: 2.0,
                        delay: idx * 0.14,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={cn(
                        "pointer-events-none absolute bottom-0 left-0 h-[1px]",
                        isDark ? "bg-white/[0.08]" : "bg-black/[0.06]",
                      )}
                    />
                    <motion.span
                      aria-hidden="true"
                      initial={false}
                      animate={{ width: isHovered ? "100%" : "0%" }}
                      transition={{
                        duration: 0.45,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="pointer-events-none absolute bottom-0 left-0 z-10 h-[1.5px] bg-primary"
                    />
                    <div className="flex items-baseline gap-2.5">
                      <span
                        className={cn(
                          "text-[1rem] font-medium tracking-[-0.02em] transition-opacity @md:text-[1.05rem] @4xl:text-[1.25rem]",
                          isActive
                            ? "opacity-100"
                            : "opacity-80 group-hover:opacity-100",
                        )}
                      >
                        {item.label}
                      </span>
                      <span
                        className={cn(
                          "text-[10px] tracking-[0.06em] opacity-55",
                          geistMono.className,
                        )}
                      >
                        ({item.count})
                      </span>
                    </div>

                    {isActive ? (
                      <motion.button
                        key={`shop-${item.id}`}
                        type="button"
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, x: -220 }
                        }
                        animate={
                          prefersReducedMotion || collectionsListInView
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -220 }
                        }
                        transition={{
                          duration: 0.55,
                          delay: idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          setCartCount((c) => c + 1);
                        }}
                        className={cn(
                          "inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3.5 py-2 text-[10px] font-medium tracking-[-0.01em] transition-colors @md:px-3 @md:py-1.5 @md:text-[9.5px] @4xl:gap-2 @4xl:px-4 @4xl:py-2 @4xl:text-[11px]",
                          isDark
                            ? "border border-white/25 bg-primary text-white hover:brightness-110"
                            : "bg-primary text-white hover:brightness-110",
                        )}
                      >
                        <span>View the Selection</span>
                        <ArrowUpRight className="size-3" strokeWidth={1.9} />
                      </motion.button>
                    ) : (
                      <motion.button
                        type="button"
                        aria-label={`Select ${item.label}`}
                        initial={
                          prefersReducedMotion ? false : { opacity: 0, x: -220 }
                        }
                        animate={
                          prefersReducedMotion || collectionsListInView
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -220 }
                        }
                        transition={{
                          duration: 0.55,
                          delay: idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className={cn(
                          "inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full border transition-colors",
                          isDark
                            ? "border-white/20 text-white/80 group-hover:border-white/50 group-hover:text-white"
                            : "border-black/20 text-black/80 group-hover:border-black/50 group-hover:text-black",
                        )}
                      >
                        <ArrowUpRight className="size-3.5" strokeWidth={1.8} />
                      </motion.button>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Right Column: Dual Image Showcase + Caption Split */}
            <div ref={collectionsCardsRef} className="overflow-hidden @lg:col-span-7">
              <div className="grid grid-cols-2 gap-2.5 @sm:gap-4">
                <AnimatePresence mode="wait">
                  {/* Left Card: Product Focus (enters first) */}
                  <motion.div
                    key={`left-${currentCollection.id}`}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: 220 }
                    }
                    animate={
                      prefersReducedMotion || collectionsCardsInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: 220 }
                    }
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: -180 }
                    }
                    transition={{
                      duration: 0.72,
                      delay: 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative aspect-[4/4.2] overflow-hidden rounded-[12px] bg-[#202024] @md:rounded-[16px]"
                  >
                    <img
                      src={currentCollection.leftImage}
                      alt={currentCollection.leftAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-2.5 @sm:p-4">
                      <span className="truncate text-[11px] font-medium tracking-[-0.02em] text-white @sm:text-[13px] @md:text-[15px]">
                        {currentCollection.featuredTitle}
                      </span>
                      <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full border border-white/60 bg-black/25 text-white backdrop-blur-xs @sm:size-7">
                        <ArrowUpRight className="size-3 @sm:size-3.5" strokeWidth={1.8} />
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <AnimatePresence mode="wait">
                  {/* Right Card: Styled Collab Look (enters second) */}
                  <motion.div
                    key={`right-${currentCollection.id}`}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, x: 220 }
                    }
                    animate={
                      prefersReducedMotion || collectionsCardsInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: 220 }
                    }
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, x: -180 }
                    }
                    transition={{
                      duration: 0.72,
                      delay: 0.16,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative aspect-[4/4.2] overflow-hidden rounded-[12px] bg-[#18181b] @md:rounded-[16px]"
                  >
                    <img
                      src={currentCollection.rightImage}
                      alt={currentCollection.rightAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-black/30"
                    />
                    <div
                      className={cn(
                        "pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-1 px-2 text-center text-[8px] tracking-[0.18em] text-white uppercase @sm:px-4 @sm:text-[9.5px] @sm:tracking-[0.22em] @md:text-[10.5px]",
                        geistMono.className,
                      )}
                    >
                      <span>{currentCollection.collabTop}</span>
                      <span className="opacity-80">X</span>
                      <span>{currentCollection.collabBottom}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Bottom Caption Row */}
              <div
                ref={collectionsCaptionRef}
                className="mt-3 grid grid-cols-12 items-start gap-2.5 @sm:mt-4 @sm:gap-4"
              >
                <p className="col-span-5 overflow-hidden pb-0.5 text-[9.5px] leading-[1.35] font-semibold italic tracking-[-0.01em] @sm:col-span-4 @sm:text-[10.5px] @md:text-[11px]">
                  <motion.span
                    key={`quote-${currentCollection.id}`}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { y: "115%", opacity: 0 }
                    }
                    animate={
                      prefersReducedMotion || collectionsCaptionInView
                        ? { y: "0%", opacity: 1 }
                        : { y: "115%", opacity: 0 }
                    }
                    transition={{
                      duration: 0.6,
                      delay: 0.05,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block"
                  >
                    {currentCollection.quote}
                  </motion.span>
                </p>
                <p className="col-span-7 text-[9.5px] leading-[1.45] tracking-[-0.01em] opacity-75 @sm:col-span-8 @sm:text-[10.5px] @sm:leading-[1.5] @md:text-[11px]">
                  {currentCollection.descriptionLines.map((line, idx) => (
                    <span
                      key={`${currentCollection.id}-line-${idx}`}
                      className="block overflow-hidden pb-0.5"
                    >
                      <motion.span
                        initial={
                          prefersReducedMotion
                            ? false
                            : { y: "115%", opacity: 0 }
                        }
                        animate={
                          prefersReducedMotion || collectionsCaptionInView
                            ? { y: "0%", opacity: 1 }
                            : { y: "115%", opacity: 0 }
                        }
                        transition={{
                          duration: 0.6,
                          delay: 0.16 + idx * 0.11,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="block"
                      >
                        {line}
                      </motion.span>
                    </span>
                  ))}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Youth Collective Carousel Section */}
      <section
        id="offgrid-collective"
        className="px-3 py-10 @sm:px-4 @md:px-5 @md:py-14 @4xl:py-16"
      >
        <div className="mx-auto w-full min-w-0 max-w-[1440px]">
          {/* Header Row */}
          <div className="grid grid-cols-1 items-end gap-5 @md:grid-cols-12 @md:gap-6">
            <div className="@md:col-span-5 @lg:col-span-6">
              <h2
                ref={collectiveHeadingRef}
                className="text-[1.45rem] leading-[1.06] font-medium tracking-[-0.035em] @sm:text-[1.6rem] @md:text-[1.75rem] @4xl:text-[2.75rem]"
              >
                {["Trust your pace —", "build your direction."].map(
                  (line, idx) => (
                    <motion.span
                      key={line}
                      initial={
                        prefersReducedMotion ? false : { opacity: 0, x: -180 }
                      }
                      animate={
                        prefersReducedMotion || collectiveHeadingInView
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: -180 }
                      }
                      transition={{
                        duration: 0.75,
                        delay: idx * 0.14,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block"
                    >
                      {line}
                    </motion.span>
                  ),
                )}
              </h2>
            </div>

            <div className="@md:col-span-5 @lg:col-span-4">
              <p
                className={cn(
                  "overflow-hidden pb-0.5 text-[10.5px] tracking-[0.14em] uppercase @md:text-[12px]",
                  geistMono.className,
                )}
              >
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { y: "115%", opacity: 0 }
                  }
                  animate={
                    prefersReducedMotion || collectiveHeadingInView
                      ? { y: "0%", opacity: 1 }
                      : { y: "115%", opacity: 0 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  (MAKER COMMUNITY)
                </motion.span>
              </p>
              <p className="mt-2.5 max-w-[310px] text-[10.5px] leading-[1.5] tracking-[-0.01em] opacity-75 @md:text-[9.5px] @4xl:text-[11.5px]">
                {[
                  "Painters, riders, editors, makers, poets, writers,",
                  "and pioneers. Skip the script, let's shape this bold",
                  "next chapter.",
                ].map((line, idx) => (
                  <span key={line} className="block overflow-hidden pb-0.5">
                    <motion.span
                      initial={
                        prefersReducedMotion ? false : { y: "115%", opacity: 0 }
                      }
                      animate={
                        prefersReducedMotion || collectiveHeadingInView
                          ? { y: "0%", opacity: 1 }
                          : { y: "115%", opacity: 0 }
                      }
                      transition={{
                        duration: 0.65,
                        delay: 0.14 + idx * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="block"
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </p>
            </div>

            <div className="@md:col-span-2 @md:flex @md:justify-end">
              <motion.a
                href="#offgrid-collections"
                initial={prefersReducedMotion ? false : { opacity: 0, x: 180 }}
                animate={
                  prefersReducedMotion || collectiveHeadingInView
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: 180 }
                }
                transition={{
                  duration: 0.75,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "group inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-4 py-2 text-[10.5px] font-medium tracking-[-0.01em] transition-colors @md:px-3 @md:py-1.5 @md:text-[9.5px] @4xl:px-4 @4xl:py-2 @4xl:text-[11px]",
                  isDark
                    ? "border-white/25 text-white hover:border-primary hover:bg-primary hover:text-white"
                    : "border-black/25 text-[#111111] hover:border-primary hover:bg-primary hover:text-white",
                )}
              >
                <span>Read More</span>
                <ArrowUpRight
                  className="size-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  strokeWidth={1.8}
                />
              </motion.a>
            </div>
          </div>

          {/* Hairline Divider */}
          <motion.div
            initial={prefersReducedMotion ? false : { width: "18%" }}
            animate={
              prefersReducedMotion || collectiveHeadingInView
                ? { width: "100%" }
                : { width: "18%" }
            }
            transition={{ duration: 2.0, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "mt-6 border-t @md:mt-8",
              isDark ? "border-white/[0.08]" : "border-black/[0.06]",
            )}
          />

          {/* Horizontal Scrollable Lookbook Strip */}
          <div
            ref={collectiveTrackRef}
            onScroll={(e) => {
              if (isScrubbingBarRef.current) return;
              const el = e.currentTarget;
              const maxScroll = el.scrollWidth - el.clientWidth;
              if (maxScroll <= 0) return;
              const ratio = Math.min(1, Math.max(0, el.scrollLeft / maxScroll));
              setCollectiveProgress(0.18 + ratio * 0.82);
            }}
            onMouseDown={(e) => {
              const el = collectiveTrackRef.current;
              if (!el) return;
              dragStateRef.current = {
                isDown: true,
                startX: e.pageX - el.offsetLeft,
                scrollLeft: el.scrollLeft,
              };
            }}
            onMouseLeave={() => {
              dragStateRef.current.isDown = false;
            }}
            onMouseUp={() => {
              dragStateRef.current.isDown = false;
            }}
            onMouseMove={(e) => {
              const el = collectiveTrackRef.current;
              if (!el || !dragStateRef.current.isDown) return;
              e.preventDefault();
              const x = e.pageX - el.offsetLeft;
              const walk = x - dragStateRef.current.startX;
              el.scrollLeft = dragStateRef.current.scrollLeft - walk;
            }}
            style={{
              display: "flex",
              flexDirection: "row",
              flexWrap: "nowrap",
              overflowX: "auto",
              scrollbarWidth: "none",
              scrollBehavior: "auto",
            }}
            className="mt-6 flex cursor-grab flex-row flex-nowrap gap-3 pb-2 select-none active:cursor-grabbing @sm:gap-4 @md:mt-8"
          >
            {OFFGRID_COLLECTIVE_CARDS.map((card, idx) => (
              <motion.div
                key={card.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 80 }}
                animate={
                  prefersReducedMotion || collectiveCardsInView
                    ? { opacity: 1, y: 0 }
                    : { opacity: 0, y: 80 }
                }
                transition={{
                  duration: 0.75,
                  delay: idx * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ flex: "0 0 auto" }}
                className="group relative aspect-[4/4.7] w-[47%] shrink-0 grow-0 overflow-hidden rounded-[12px] bg-[#d4d2ce] will-change-transform @sm:w-[46%] @md:w-[31.5%] @md:rounded-[18px]"
              >
                <img
                  src={card.image}
                  alt={card.alt}
                  draggable={false}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
                {card.title && (
                  <>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 @md:p-5">
                      <span className="text-[13px] font-medium tracking-[-0.02em] text-white @md:text-[15px]">
                        {card.title}
                      </span>
                      <a
                        href="#offgrid-collections"
                        aria-label={`Explore ${card.title}`}
                        className="inline-flex size-7 items-center justify-center rounded-full border border-white/60 bg-black/25 text-white backdrop-blur-xs transition-colors hover:border-primary hover:bg-primary hover:text-white @md:size-8"
                      >
                        <ArrowUpRight className="size-3.5" strokeWidth={1.8} />
                      </a>
                    </div>
                  </>
                )}
              </motion.div>
            ))}
          </div>

          {/* Bottom Progress Bar + Tagline */}
          <div className="mt-5 flex items-center justify-between gap-6 @md:mt-7">
            <div
              ref={collectiveTrackBarRef}
              role="slider"
              aria-label="Scroll lookbook carousel"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(collectiveProgress * 100)}
              tabIndex={0}
              onPointerDown={(e) => {
                const bar = collectiveTrackBarRef.current;
                const track = collectiveTrackRef.current;
                if (!bar || !track) return;
                isScrubbingBarRef.current = true;
                e.currentTarget.setPointerCapture(e.pointerId);
                const rect = bar.getBoundingClientRect();
                const cursorRatio = Math.min(
                  1,
                  Math.max(0.18, (e.clientX - rect.left) / rect.width),
                );
                const scrollRatio = (cursorRatio - 0.18) / 0.82;
                const maxScroll = track.scrollWidth - track.clientWidth;
                track.scrollLeft = scrollRatio * maxScroll;
                setCollectiveProgress(cursorRatio);
              }}
              onPointerMove={(e) => {
                if (!isScrubbingBarRef.current) return;
                const bar = collectiveTrackBarRef.current;
                const track = collectiveTrackRef.current;
                if (!bar || !track) return;
                const rect = bar.getBoundingClientRect();
                const cursorRatio = Math.min(
                  1,
                  Math.max(0.18, (e.clientX - rect.left) / rect.width),
                );
                const scrollRatio = (cursorRatio - 0.18) / 0.82;
                const maxScroll = track.scrollWidth - track.clientWidth;
                track.scrollLeft = scrollRatio * maxScroll;
                setCollectiveProgress(cursorRatio);
              }}
              onPointerUp={() => {
                isScrubbingBarRef.current = false;
              }}
              onPointerCancel={() => {
                isScrubbingBarRef.current = false;
              }}
              className="group relative flex flex-1 cursor-grab touch-none items-center py-3 -my-3 select-none active:cursor-grabbing"
            >
              <div
                className={cn(
                  "relative h-[1px] w-full",
                  isDark ? "bg-white/[0.08]" : "bg-black/[0.06]",
                )}
              >
                <div
                  style={{ width: `${Math.round(collectiveProgress * 100)}%` }}
                  className="relative h-full bg-primary"
                >
                  <span className="absolute top-1/2 right-0 size-2.5 -translate-y-1/2 rounded-full bg-primary transition-transform group-hover:scale-125" />
                </div>
              </div>
            </div>

            <span
              className={cn(
                "shrink-0 text-[9px] tracking-[0.14em] uppercase opacity-75 @md:text-[10px]",
                geistMono.className,
              )}
            >
              FREEDOM IN MOVEMENT.
            </span>
          </div>
        </div>
      </section>

      {/* Community Story / Testimonial Section */}
      <section
        id="offgrid-story"
        className="px-3 py-10 @sm:px-4 @md:px-5 @md:py-14 @4xl:py-16"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          <div className="grid grid-cols-1 items-stretch gap-6 @md:grid-cols-12 @md:gap-8 @lg:gap-10">
            {/* Left Column: Quote + Nav Arrows + Bottom Square Card & CTA */}
            <div className="relative z-10 flex flex-col justify-between gap-8 @md:col-span-6">
              <motion.div
                ref={storyTopRef}
                initial={prefersReducedMotion ? false : { opacity: 0, x: -40 }}
                animate={
                  prefersReducedMotion || storyTopInView
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -40 }
                }
                transition={{
                  duration: 0.75,
                  delay: 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <p
                  className={cn(
                    "overflow-hidden pb-3 text-[10.5px] tracking-[0.14em] uppercase @md:pb-4 @md:text-[12px]",
                    geistMono.className,
                  )}
                >
                  <motion.span
                    initial={
                      prefersReducedMotion ? false : { y: "115%", opacity: 0 }
                    }
                    animate={
                      prefersReducedMotion || storyTopInView
                        ? { y: "0%", opacity: 1 }
                        : { y: "115%", opacity: 0 }
                    }
                    transition={{
                      duration: 0.65,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block"
                  >
                    (JOIN US IN THE FIELD)
                  </motion.span>
                </p>
                <motion.div
                  initial={prefersReducedMotion ? false : { width: "18%" }}
                  animate={
                    prefersReducedMotion || storyTopInView
                      ? { width: "100%" }
                      : { width: "18%" }
                  }
                  transition={{ duration: 2.0, ease: [0.22, 1, 0.36, 1] }}
                  className={cn(
                    "border-t",
                    isDark ? "border-white/[0.08]" : "border-black/[0.06]",
                  )}
                />

                <AnimatePresence mode="wait">
                  <motion.h2
                    key={currentStory.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 8 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -6 }
                    }
                    transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-4 max-w-[540px] text-[1.6rem] leading-[1.04] font-medium tracking-[-0.04em] @sm:text-[1.65rem] @md:mt-5 @md:text-[1.75rem] @4xl:text-[2.95rem]"
                  >
                    <Quote
                      aria-hidden="true"
                      className="mr-1.5 inline-block size-4 -translate-y-2 rotate-180 fill-current stroke-none @md:size-5"
                    />
                    {currentStory.quote}
                    <Quote
                      aria-hidden="true"
                      className="ml-1.5 inline-block size-4 translate-y-0.5 fill-current stroke-none @md:size-5"
                    />
                  </motion.h2>
                </AnimatePresence>

                {/* Hairline + Prev / Next Circle Buttons */}
                <div className="mt-3 flex items-center gap-4 @md:mt-4">
                  <div className="flex-1">
                    <motion.span
                      aria-hidden="true"
                      initial={prefersReducedMotion ? false : { width: "18%" }}
                      animate={
                        prefersReducedMotion || storyTopInView
                          ? { width: "100%" }
                          : { width: "18%" }
                      }
                      transition={{ duration: 2.0, ease: [0.22, 1, 0.36, 1] }}
                      className={cn(
                        "block h-[1px]",
                        isDark ? "bg-white/[0.08]" : "bg-black/[0.06]",
                      )}
                    />
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                    type="button"
                    aria-label="Previous story"
                    onClick={() =>
                      setActiveStoryIdx(
                        (prev) =>
                          (prev - 1 + OFFGRID_STORIES.length) %
                          OFFGRID_STORIES.length,
                      )
                    }
                    className={cn(
                      "inline-flex size-8 cursor-pointer items-center justify-center rounded-full border transition-colors @md:size-9",
                      isDark
                        ? "border-white/20 text-white/80 hover:border-primary hover:bg-primary hover:text-white"
                        : "border-black/15 text-black/80 hover:border-primary hover:bg-primary hover:text-white",
                    )}
                  >
                    <ChevronLeft className="size-3.5" strokeWidth={1.8} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next story"
                    onClick={() =>
                      setActiveStoryIdx(
                        (prev) => (prev + 1) % OFFGRID_STORIES.length,
                      )
                    }
                    className={cn(
                      "inline-flex size-8 cursor-pointer items-center justify-center rounded-full border transition-colors @md:size-9",
                      isDark
                        ? "border-white/20 text-white/80 hover:border-primary hover:bg-primary hover:text-white"
                        : "border-black/15 text-black/80 hover:border-primary hover:bg-primary hover:text-white",
                    )}
                  >
                    <ChevronRight className="size-3.5" strokeWidth={1.8} />
                  </button>
                  </div>
                </div>
              </motion.div>

              {/* Bottom Split: Square Card | Copy + Pill CTA */}
              <div
                ref={storyBottomRef}
                className="grid grid-cols-12 items-end gap-3.5 @sm:gap-5"
              >
                <motion.div
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, x: 160 }
                  }
                  animate={
                    prefersReducedMotion || storyBottomInView
                      ? { opacity: 1, x: 0 }
                      : { opacity: 0, x: 160 }
                  }
                  transition={{
                    duration: 0.7,
                    delay: 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative z-20 col-span-6 will-change-transform"
                >
                  <div className="group relative aspect-square w-full overflow-hidden rounded-[12px] bg-[#c8bdb2] @md:rounded-[16px]">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={currentStory.id}
                        src={currentStory.thumbImage}
                        alt={currentStory.thumbAlt}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, scale: 1.03 }
                        }
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.24 }}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </AnimatePresence>
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-black/30"
                    />
                    <div
                      className={cn(
                        "pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-0.5 px-3 text-center text-[8.5px] tracking-[0.2em] text-white/95 uppercase @sm:text-[9.5px] @md:text-[10.5px]",
                        geistMono.className,
                      )}
                    >
                      <span>{currentStory.cardTop}</span>
                      <span className="opacity-85">
                        {currentStory.cardBottom}
                      </span>
                    </div>
                  </div>
                </motion.div>

                <div className="relative z-10 col-span-6">
                  <motion.p
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -200 }
                    }
                    animate={
                      prefersReducedMotion || storyBottomInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -200 }
                    }
                    transition={{
                      duration: 0.7,
                      delay: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="text-[10px] leading-[1.3] font-semibold italic tracking-[-0.01em] @sm:text-[11px] @md:text-[11.5px]"
                  >
                    Not mere apparel — but daily toolkit.
                  </motion.p>
                  <p className="mt-2 text-[9.5px] leading-[1.45] tracking-[-0.01em] opacity-75 @sm:mt-2.5 @sm:text-[10.5px] @sm:leading-[1.5] @md:text-[11px]">
                    {[
                      "Modular garments from tailored coats with crisp",
                      "tailoring, knitwear made for warmth and",
                      "endurance, functional carryalls.",
                    ].map((line, idx) => (
                      <motion.span
                        key={line}
                        initial={
                          prefersReducedMotion
                            ? false
                            : { opacity: 0, x: -200 }
                        }
                        animate={
                          prefersReducedMotion || storyBottomInView
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -200 }
                        }
                        transition={{
                          duration: 0.7,
                          delay: 0.45 + idx * 0.1,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="block"
                      >
                        {line}
                      </motion.span>
                    ))}
                  </p>
                  <motion.a
                    href="#offgrid-collective"
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -200 }
                    }
                    animate={
                      prefersReducedMotion || storyBottomInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -200 }
                    }
                    transition={{
                      duration: 0.7,
                      delay: 0.75,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={cn(
                      "group mt-3.5 inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[10px] font-medium tracking-[-0.01em] transition-colors @sm:mt-4 @sm:px-4 @sm:text-[10.5px] @md:px-5 @md:py-2.5",
                      isDark
                        ? "border border-white/25 bg-primary text-white hover:brightness-110"
                        : "bg-primary text-white hover:brightness-110",
                    )}
                  >
                    <span>Join the Club</span>
                    <ArrowUpRight
                      className="size-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.9}
                    />
                  </motion.a>
                </div>
              </div>
            </div>

            {/* Right Column: Tall Feature Portrait (starts on left, slides right) */}
            <motion.div
              initial={prefersReducedMotion ? false : { x: "-105%" }}
              animate={
                prefersReducedMotion || storyTopInView
                  ? { x: "0%" }
                  : { x: "-105%" }
              }
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-30 will-change-transform @md:col-span-6"
            >
              <div className="group relative aspect-[4/4.7] h-full w-full overflow-hidden rounded-[14px] bg-[#d8d8d6] @md:rounded-[18px]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentStory.id}
                    src={currentStory.featureImage}
                    alt={currentStory.featureAlt}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, scale: 1.02 }
                    }
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.28 }}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </AnimatePresence>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
                />
                <span className="absolute bottom-4 left-4 text-[12px] font-medium tracking-[-0.02em] text-white @md:bottom-5 @md:left-5 @md:text-[14px]">
                  {currentStory.author}
                </span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer
        id="offgrid-footer"
        className="overflow-x-clip bg-[#09090b] px-3 pt-12 pb-0 text-white @sm:px-4 @md:px-5 @md:pt-16"
      >
        <div className="mx-auto w-full max-w-[1440px]">
          {/* Top Row: Community Headline + Pill Newsletter Form */}
          <div
            ref={footerTopRef}
            className="grid grid-cols-1 gap-6 @md:grid-cols-12 @md:items-end"
          >
            <div className="@md:col-span-6">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, x: -200 }}
                animate={
                  prefersReducedMotion || footerTopInView
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -200 }
                }
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "text-[9px] tracking-[0.14em] text-white/65 uppercase @md:text-[10px]",
                  geistMono.className,
                )}
              >
                (YOUR CRAFT — YOUR DIRECTION)
              </motion.p>
              <h2 className="mt-3 text-[1.45rem] leading-[1.08] font-medium tracking-[-0.035em] text-white @sm:text-[1.65rem] @md:text-[1.8rem] @4xl:text-[2.6rem]">
                {[
                  "Enter the network and",
                  "help shape our next drop.",
                ].map((line, idx) => (
                  <motion.span
                    key={line}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -200 }
                    }
                    animate={
                      prefersReducedMotion || footerTopInView
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: -200 }
                    }
                    transition={{
                      duration: 0.75,
                      delay: 0.12 + idx * 0.12,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="block"
                  >
                    {line}
                  </motion.span>
                ))}
              </h2>
            </div>

            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, x: 200 }}
              animate={
                prefersReducedMotion || footerTopInView
                  ? { opacity: 1, x: 0 }
                  : { opacity: 0, x: 200 }
              }
              transition={{
                duration: 0.75,
                delay: 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="@md:col-span-6 @md:flex @md:justify-end"
            >
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newsletterEmail.trim()) return;
                  setSubscribed(true);
                  setNewsletterEmail("");
                }}
                className="flex w-full max-w-[440px] items-center rounded-full border border-white/20 bg-white/[0.02] p-1.5 pl-4 @md:pl-5"
              >
                <input
                  type="email"
                  value={newsletterEmail}
                  onChange={(e) => {
                    setNewsletterEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder={
                    subscribed ? "Spot is reserved." : "Enter your email"
                  }
                  aria-label="Enter your email"
                  className="min-w-0 flex-1 bg-transparent text-[11px] text-white placeholder:text-white/45 focus:outline-none @md:text-[12px]"
                />
                <button
                  type="submit"
                  className="group inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-white px-4 py-2 text-[10.5px] font-medium tracking-[-0.01em] text-[#09090b] transition-colors hover:bg-primary hover:text-white @md:px-5 @md:text-[11px]"
                >
                  <span>{subscribed ? "Confirmed" : "Join List"}</span>
                  <ArrowUpRight
                    className="size-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.9}
                  />
                </button>
              </form>
            </motion.div>
          </div>

          {/* Hairline Divider */}
          <div className="my-9 border-t border-white/15 @md:my-12" />

          {/* 4-Column Footer Directory */}
          <div
            ref={footerLinksRef}
            className="grid grid-cols-2 gap-8 @md:grid-cols-4 @md:gap-6"
          >
            <div>
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0.15 }}
                animate={
                  prefersReducedMotion || footerLinksInView
                    ? { opacity: 1 }
                    : { opacity: 0.15 }
                }
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "mb-4 text-[9px] tracking-[0.14em] text-white/60 uppercase @md:text-[10px]",
                  geistMono.className,
                )}
              >
                (DIRECTORY)
              </motion.p>
              <ul className="space-y-2.5 text-[11px] text-white/85 @md:text-[12px]">
                {[
                  { label: "New Arrivals", href: "#offgrid-hero", arrow: false },
                  { label: "Top", href: "#offgrid-collections", arrow: false },
                  { label: "Layer", href: "#offgrid-collections", arrow: false },
                  { label: "Journal", href: "#offgrid-collective", arrow: true },
                ].map((link, idx) => (
                  <li key={link.label} className="overflow-hidden">
                    <motion.a
                      href={link.href}
                      initial={
                        prefersReducedMotion ? false : { y: 24, opacity: 0 }
                      }
                      animate={
                        prefersReducedMotion || footerLinksInView
                          ? { y: 0, opacity: 1 }
                          : { y: 24, opacity: 0 }
                      }
                      transition={{
                        duration: 0.55,
                        delay: 0.08 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className={cn(
                        "inline-flex items-center gap-1 transition-colors hover:text-white",
                        link.arrow && "underline underline-offset-4",
                      )}
                    >
                      <span>{link.label}</span>
                      {link.arrow && (
                        <ArrowUpRight className="size-3" strokeWidth={1.8} />
                      )}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0.15 }}
                animate={
                  prefersReducedMotion || footerLinksInView
                    ? { opacity: 1 }
                    : { opacity: 0.15 }
                }
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "mb-4 text-[9px] tracking-[0.14em] text-white/60 uppercase @md:text-[10px]",
                  geistMono.className,
                )}
              >
                (CLIENT SUPPORT)
              </motion.p>
              <ul className="space-y-2.5 text-[11px] text-white/85 @md:text-[12px]">
                {[
                  "Delivery & Refunds",
                  "Service & Warranty",
                  "Legal Notice",
                ].map((label, idx) => (
                  <li key={label} className="overflow-hidden">
                    <motion.a
                      href="#offgrid-footer"
                      initial={
                        prefersReducedMotion ? false : { y: 24, opacity: 0 }
                      }
                      animate={
                        prefersReducedMotion || footerLinksInView
                          ? { y: 0, opacity: 1 }
                          : { y: 24, opacity: 0 }
                      }
                      transition={{
                        duration: 0.55,
                        delay: 0.08 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block transition-colors hover:text-white"
                    >
                      {label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0.15 }}
                animate={
                  prefersReducedMotion || footerLinksInView
                    ? { opacity: 1 }
                    : { opacity: 0.15 }
                }
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "mb-4 text-[9px] tracking-[0.14em] text-white/60 uppercase @md:text-[10px]",
                  geistMono.className,
                )}
              >
                (REACH OUT)
              </motion.p>
              <ul className="space-y-2.5 text-[11px] text-white/85 @md:text-[12px]">
                {[
                  { label: "team@offgrid.store", href: "mailto:team@offgrid.store" },
                  { label: "+1987 654321", href: "tel:+1987654321" },
                ].map((item, idx) => (
                  <li key={item.label} className="overflow-hidden">
                    <motion.a
                      href={item.href}
                      initial={
                        prefersReducedMotion ? false : { y: 24, opacity: 0 }
                      }
                      animate={
                        prefersReducedMotion || footerLinksInView
                          ? { y: 0, opacity: 1 }
                          : { y: 24, opacity: 0 }
                      }
                      transition={{
                        duration: 0.55,
                        delay: 0.08 + idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block transition-colors hover:text-white"
                    >
                      {item.label}
                    </motion.a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0.15 }}
                animate={
                  prefersReducedMotion || footerLinksInView
                    ? { opacity: 1 }
                    : { opacity: 0.15 }
                }
                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                className={cn(
                  "mb-4 text-[9px] tracking-[0.14em] text-white/60 uppercase @md:text-[10px]",
                  geistMono.className,
                )}
              >
                (FOLLOW ALONG)
              </motion.p>
              <ul className="space-y-2.5 text-[11px] text-white/85 @md:text-[12px]">
                {["Dribbble", "LinkedIn", "Threads (X)", "Vimeo"].map(
                  (social, idx) => (
                    <li key={social} className="overflow-hidden">
                      <motion.a
                        href="#offgrid-footer"
                        initial={
                          prefersReducedMotion ? false : { y: 24, opacity: 0 }
                        }
                        animate={
                          prefersReducedMotion || footerLinksInView
                            ? { y: 0, opacity: 1 }
                            : { y: 24, opacity: 0 }
                        }
                        transition={{
                          duration: 0.55,
                          delay: 0.08 + idx * 0.08,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="inline-block transition-colors hover:text-white"
                      >
                        {social}
                      </motion.a>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>

          {/* Giant Bottom Wordmark with Sliding + Stroke Beam Animation */}
          <div
            ref={footerWordmarkRef}
            aria-label="OFFGRID"
            className="mt-8 overflow-hidden pt-2 select-none @md:mt-12"
          >
            <motion.div
              initial={
                prefersReducedMotion ? false : { y: "105%", opacity: 0.35 }
              }
              animate={
                prefersReducedMotion || footerWordmarkInView
                  ? { y: "0%", opacity: 1 }
                  : { y: "105%", opacity: 0.35 }
              }
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="w-full"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 775 152"
                className="h-auto w-full overflow-visible"
              >
                <text
                  x="6"
                  y="56%"
                  dominantBaseline="central"
                  textLength="708"
                  lengthAdjust="spacing"
                  fill="#ffffff"
                  fillOpacity="0.94"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="2"
                  fontSize="182"
                  fontWeight="800"
                  style={{ fontFamily: inter.style.fontFamily }}
                >
                  OFFGRID
                </text>
                <text
                  x="724"
                  y="28%"
                  dominantBaseline="central"
                  fill="#ffffff"
                  fillOpacity="0.94"
                  fontSize="58"
                  fontWeight="700"
                  style={{ fontFamily: inter.style.fontFamily }}
                >
                  ®
                </text>
                {!prefersReducedMotion && (
                  <motion.text
                    x="6"
                    y="56%"
                    dominantBaseline="central"
                    textLength="708"
                    lengthAdjust="spacing"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeDasharray="90 220"
                    animate={{ strokeDashoffset: [0, -310] }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                    fontSize="182"
                    fontWeight="800"
                    style={{ fontFamily: inter.style.fontFamily }}
                  >
                    OFFGRID
                  </motion.text>
                )}
              </svg>
            </motion.div>
          </div>
        </div>
      </footer>
    </div>
  );
}

const OFFGRID_PREVIEW_PAGES: TemplatePreviewTab[] = [
  {
    id: "home",
    label: "Home",
    path: "/",
    render: (theme, onToggleTheme) => (
      <OffgridLandingPreview theme={theme} onToggleTheme={onToggleTheme} />
    ),
  },
];

export function OffgridTemplateView() {
  return (
    <TemplatePage
      category="Fashion & Streetwear"
      tier="Free"
      isNew
      title="Offgrid"
      description="A bold streetwear e-commerce template featuring a full-width promo strip, clean centered OFFGRID® navbar, rounded editorial hero frame, monospace metadata bar, and giant Own the Moment display headline."
      demoDomain="offgrid.store"
      defaultPrimaryColor="#111111"
      defaultFont={{
        className: inter.className,
        fontFamily: inter.style.fontFamily,
        headingFontFamily: inter.style.fontFamily,
      }}
      pages={OFFGRID_PREVIEW_PAGES}
      whatYouGet={{
        description:
          "Built with tight-tracked Inter display typography, Geist Mono metadata accents, responsive container queries, and interactive product filtering for modern streetwear brands.",
        techStack: [
          { name: "Next.js", version: "15", iconKey: "nextjs" },
          { name: "React", version: "19", iconKey: "react" },
          { name: "Tailwind CSS", version: "4", iconKey: "tailwind" },
          { name: "TypeScript", version: "5", iconKey: "typescript" },
          { name: "Motion", version: "12", iconKey: "motion" },
        ],
        features: [
          "Full-width black announcement bar with inline Shop Now CTA",
          "Centered OFFGRID® header with left category links and live Cart counter",
          "Rounded editorial hero card with italic accent copy and Scroll down cue",
          "Monospace 3-column metadata strip paired with giant Own the Moment headline",
        ],
      }}
      pagesOverview={{
        subtitle:
          "High-impact streetwear hero composition built for seasonal drops and editorial campaigns.",
        items: [
          {
            id: "home",
            number: "01",
            path: "/#offgrid-hero",
            title: "Announcement Bar & Navbar",
            description:
              "Top promo strip, left category navigation, centered OFFGRID® wordmark, and right utility controls.",
          },
          {
            id: "home",
            number: "02",
            path: "/#offgrid-hero",
            title: "Editorial Streetwear Hero",
            description:
              "Rounded full-bleed campaign frame with top-left manifesto, Scroll down badge, metadata bar, and Own the Moment display type.",
          },
          {
            id: "home",
            number: "03",
            path: "/#offgrid-manifesto",
            title: "Brand Manifesto",
            description:
              "Asymmetric portrait and landscape cards paired with indented editorial copy, Lookbook CTA, and We are Offgrid Youth headline.",
          },
          {
            id: "home",
            number: "04",
            path: "/#offgrid-collections",
            title: "Collections Intro",
            description:
              "Interactive 4-row category index paired with synchronized dual showcase cards and editorial notes.",
          },
          {
            id: "home",
            number: "05",
            path: "/#offgrid-collective",
            title: "Youth Collective",
            description:
              "Horizontal snap-scroll lookbook strip with dynamic progress bar and editorial intro.",
          },
          {
            id: "home",
            number: "06",
            path: "/#offgrid-story",
            title: "Community Story",
            description:
              "Interactive testimonial carousel with prev/next controls, square capsule card, and tall editorial portrait.",
          },
          {
            id: "home",
            number: "07",
            path: "/#offgrid-footer",
            title: "Footer & Newsletter",
            description:
              "Dark full-bleed footer with pill newsletter signup, 4-column link directory, and giant OFFGRID® wordmark.",
          },
        ],
      }}
      pricingSection={{
        subtitle:
          "Both are one payment, with every update to this template included.",
        options: [
          {
            label: "This template",
            badge: "Single license",
            price: "$40",
            description:
              "The complete Offgrid streetwear template on its own, ready to customize and deploy.",
            features: [
              "Full Next.js 15 & React 19 source code",
              "Announcement bar, OFFGRID® header & rounded campaign hero",
              "Filterable product drops grid with live cart counter",
              "Commercial license for unlimited projects",
              "Lifetime updates for this template",
            ],
            ctaLabel: "Buy for $40",
          },
          {
            label: "All Access",
            badge: "Best value",
            price: "$80",
            description:
              "This template, every template to come, and every Pro block and component.",
            features: [
              "Everything in This template",
              "Every future website template included",
              "All Pro UI components & marketing blocks",
              "Priority support & early-access drops",
              "Unlimited commercial & client projects",
            ],
            ctaLabel: "Get All Access",
            featured: true,
          },
        ],
      }}
      afterYouBuy={{
        subtitle:
          "You're taken to your downloads right after checkout. Come back any time with the email you bought with.",
        steps: [
          "Download the zip and unpack it.",
          "Install and start it (Node.js 20.9 or newer).",
          <span key="step-3">
            Customize your store in{" "}
            <code className="rounded bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              lib/site.ts
            </code>{" "}
            and catalog in{" "}
            <code className="rounded bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              content/
            </code>
            . The README walks through the rest.
          </span>,
        ],
        terminalCommand: "npm install\nnpm run dev",
      }}
    />
  );
}
