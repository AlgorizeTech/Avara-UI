"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  CornerDownRight,
  Menu,
  Star,
  Tag,
  X,
} from "lucide-react";
import {
  TemplatePage,
  type TemplatePreviewTab,
} from "@/components/site/TemplatePage";
import { generalSans } from "@/assets/fonts";
import { cn } from "@/lib/utils";

const ARTORA_IMAGES = {
  heroBg:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796698582/ab621027-92ec-48c5-966a-fb88f11d2114-1796698581552.png",
  studio:
    "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=900&q=85",
  showcasePrint:
    "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=1200&q=85",
  showcaseSculpt:
    "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=85",
  storyTeam1:
    "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=1600&q=85",
  storyTeam2:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=85",
  storyTeam3:
    "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1600&q=85",
};

const ARTORA_STORY_SLIDES = [
  {
    badge: "Artora Team",
    image: ARTORA_IMAGES.storyTeam1,
    alt: "Artora creative team collaborating at studio table",
  },
  {
    badge: "Design Direction",
    image: ARTORA_IMAGES.storyTeam2,
    alt: "Artora designers reviewing brand systems together",
  },
  {
    badge: "Studio Culture",
    image: ARTORA_IMAGES.storyTeam3,
    alt: "Artora studio workshop and creative session",
  },
];

const ARTORA_AVATARS = [
  {
    name: "Elena Rostova",
    src: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=160&h=160&q=80",
    alt: "Elena Rostova portrait",
  },
  {
    name: "Marcus Vance",
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=160&h=160&q=80",
    alt: "Marcus Vance portrait",
  },
  {
    name: "Sora Takahashi",
    src: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=160&h=160&q=80",
    alt: "Sora Takahashi portrait",
  },
];

const ARTORA_MENU_LINKS = [
  { label: "Agency", href: "#artora-hero", index: "01" },
  { label: "Crafted Work", href: "#artora-work", index: "02" },
  { label: "Our Craft", href: "#artora-story", index: "03" },
  { label: "Offerings", href: "#artora-services", index: "04" },
];

function BrandCloudWatchLogo() {
  return (
    <svg
      viewBox="0 0 28 20"
      fill="currentColor"
      aria-hidden="true"
      className="h-5 w-7 shrink-0 text-white @md:h-5 @md:w-7 @4xl:h-7 @4xl:w-9"
    >
      <circle cx="9" cy="11.5" r="5.5" />
      <circle cx="16.5" cy="9.5" r="6.5" />
      <circle cx="22.5" cy="12.5" r="4" />
      <rect x="9" y="11" width="13.5" height="5.5" rx="2.75" />
    </svg>
  );
}

function BrandBoltshiftLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-5 shrink-0 text-white @4xl:size-7"
    >
      <circle cx="12" cy="12" r="10.5" fill="currentColor" />
      <path
        d="M13.2 5.8L7.8 13H12L10.8 18.2L16.2 11H12L13.2 5.8Z"
        fill="#0A0A0B"
      />
    </svg>
  );
}

function BrandEpicuriousLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="size-5 shrink-0 text-white @4xl:size-7"
    >
      <path d="M5 7.2C7.4 5.4 10.6 5.4 13 6.6C15.2 7.7 17.6 7.4 19.2 6.2V8.9C17.4 10.2 14.8 10.4 12.4 9.2C10.2 8.1 7.6 8.1 5 9.8V7.2Z" />
      <path d="M5 11.7C7.4 9.9 10.6 9.9 13 11.1C15.2 12.2 17.6 11.9 19.2 10.7V13.4C17.4 14.7 14.8 14.9 12.4 13.7C10.2 12.6 7.6 12.6 5 14.3V11.7Z" />
      <path d="M5 16.2C7.4 14.4 10.6 14.4 13 15.6C15.2 16.7 17.6 16.4 19.2 15.2V17.9C17.4 19.2 14.8 19.4 12.4 18.2C10.2 17.1 7.6 17.1 5 18.8V16.2Z" />
    </svg>
  );
}

function BrandNietzscheLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-5 shrink-0 text-white @4xl:size-7"
    >
      <circle cx="12" cy="12" r="3.6" fill="currentColor" />
      {Array.from({ length: 12 }).map((_, i) => {
        const angle = (i * 30 * Math.PI) / 180;
        const x1 = Number((12 + Math.cos(angle) * 5.4).toFixed(4));
        const y1 = Number((12 + Math.sin(angle) * 5.4).toFixed(4));
        const x2 = Number((12 + Math.cos(angle) * 9.8).toFixed(4));
        const y2 = Number((12 + Math.sin(angle) * 9.8).toFixed(4));
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

function BrandQuotientLogo() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-5 shrink-0 text-white @4xl:size-7"
    >
      <circle
        cx="11.5"
        cy="11.5"
        r="7.2"
        stroke="currentColor"
        strokeWidth="4.2"
      />
      <path
        d="M15.2 15.2L20 20"
        stroke="currentColor"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

const ARTORA_BRANDS = [
  { name: "Northstar", Logo: BrandCloudWatchLogo },
  { name: "Veloceon", Logo: BrandBoltshiftLogo },
  { name: "Monolith", Logo: BrandEpicuriousLogo },
  { name: "Kinetix", Logo: BrandNietzscheLogo },
  { name: "Luminor", Logo: BrandQuotientLogo },
];

function Crosshair({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none font-mono text-[11px] leading-none text-white/40",
        className,
      )}
    >
      +
    </span>
  );
}

const ARTORA_SERVICES = [
  {
    id: "branding",
    index: "01",
    title: "Identity Systems",
    description:
      "We shape marks, type systems, and style manuals that outlive hype—they're made to endure. every detail is tuned to express your company's core character across every medium.",
    tags: ["Identity Craft", "Mark Systems", "Style Manuals"],
    images: [
      {
        src: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&w=900&q=85",
        alt: "Minimalist brand architecture stationery and print",
      },
      {
        src: "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?auto=format&fit=crop&w=900&q=85",
        alt: "Clean packaging and tactile brand system",
      },
    ],
  },
  {
    id: "uiux",
    index: "02",
    title: "Interface Craft",
    description:
      "Responsive layouts and component kits built for speed and usability. We remove complexity so every user journey feels seamless and intentional.",
    tags: ["UI Systems", "App Interfaces", "Wireframing"],
    images: [
      {
        src: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=85",
        alt: "Product design wireframe and layout system",
      },
      {
        src: "https://images.unsplash.com/photo-1545235617-9465d2a55698?auto=format&fit=crop&w=900&q=85",
        alt: "Modern digital interface design preview",
      },
    ],
  },
  {
    id: "direction",
    index: "03",
    title: "Art & Direction",
    description:
      "Unified creative vision across launches, studio photography, and kinetic language—crafting memorable brand atmospheres for growing teams.",
    tags: ["Visual Lead", "Launch Assets", "Brand Narrative"],
    images: [
      {
        src: "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&w=900&q=85",
        alt: "Visual direction studio moodboard",
      },
      {
        src: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=900&q=85",
        alt: "Editorial composition and visual craft",
      },
    ],
  },
  {
    id: "development",
    index: "04",
    title: "Web Engineering",
    description:
      "High-speed frontend builds with fluid motion, layout accuracy, and instant static/edge delivery powered by modern React and Next.js.",
    tags: ["React & Next", "Fluid Motion", "Speed Audit"],
    images: [
      {
        src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=85",
        alt: "Clean frontend engineering and code architecture",
      },
      {
        src: "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=900&q=85",
        alt: "Interactive web engineering workspace",
      },
    ],
  },
];

function VerticalBarcode({ light = false }: { light?: boolean }) {
  const bars = [
    2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 2,
  ];
  return (
    <div
      aria-hidden="true"
      className="flex flex-col items-center gap-[1.5px]"
    >
      {bars.map((h, idx) => (
        <span
          key={idx}
          className={cn(
            "block w-2.5",
            light ? "bg-white/80" : "bg-[#111113]/85",
          )}
          style={{ height: `${h}px` }}
        />
      ))}
    </div>
  );
}

function HorizontalBarcode({ dark = false }: { dark?: boolean }) {
  const bars = [
    2, 1, 3, 1, 2, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3,
  ];
  return (
    <div
      aria-hidden="true"
      className="flex items-center gap-[1.5px]"
    >
      {bars.map((w, idx) => (
        <span
          key={idx}
          className={cn("block h-2.5", dark ? "bg-[#111113]/80" : "bg-white/80")}
          style={{ width: `${w}px` }}
        />
      ))}
    </div>
  );
}

interface ArtoraProjectItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  alt: string;
  aspectClass: string;
}

const ARTORA_WORK_LEFT: ArtoraProjectItem[] = [
  {
    id: "forma-lighting",
    title: "Forma Lighting",
    description:
      "A sculptural study in proportion, shadow, and quiet geometry. Crafted for modern spaces.",
    tags: ["Brand Architecture"],
    image:
      "https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?auto=format&fit=crop&w=1000&q=85",
    alt: "Forma Lighting minimalist architectural pendant study",
    aspectClass: "aspect-[4/4.8]",
  },
  {
    id: "retail-platform",
    title: "Retail Platform",
    description:
      "A seamless storefront that turns multi-step checkout into pure ease.",
    tags: ["Product UI", "Engineering"],
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1000&q=85",
    alt: "Retail Platform minimal product showcase",
    aspectClass: "aspect-[4/4.6]",
  },
];

const ARTORA_WORK_RIGHT: ArtoraProjectItem[] = [
  {
    id: "audio-companion",
    title: "Audio Companion App",
    description:
      "Streamlined mobile console built for focus, precision and instant pairing.",
    tags: ["Product UI", "Hardware Sync"],
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=1000&q=85",
    alt: "Audio Companion App dark mobile interface",
    aspectClass: "aspect-[1.42/1]",
  },
  {
    id: "norden-identity",
    title: "Norden Identity",
    description:
      "Restrained unboxing system grounded in geometry. Crisp neutral tones and balanced form.",
    tags: ["Brand Architecture"],
    image:
      "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=1000&q=85",
    alt: "Norden Identity monochrome print stack",
    aspectClass: "aspect-[1.12/1]",
  },
  {
    id: "optic-analog",
    title: "Optic Analog",
    description: "A crisp hardware identity rooted in tactile precision.",
    tags: ["Brand Architecture"],
    image:
      "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=85",
    alt: "Optic Analog minimalist camera hardware",
    aspectClass: "aspect-[1.42/1]",
  },
];

const ARTORA_TESTIMONIALS = [
  {
    quote:
      "They translated our core goals with remarkable focus. The workflow was smooth, transparent, and the final outcome feels enduring.",
    author: "Claire Mercer",
    year: "2026©",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&h=600&q=85",
    alt: "Claire Mercer portrait",
  },
  {
    quote:
      "Artora cleared out every redundant element and gave us a visual toolkit our whole crew genuinely enjoys using each working week.",
    author: "David Kowalski",
    year: "2026©",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=600&h=600&q=85",
    alt: "David Kowalski portrait",
  },
  {
    quote:
      "Editorial discipline paired with measurable business lift. Every touchpoint from grid layout to motion felt truly deliberate and natural.",
    author: "Nadia Rahman",
    year: "2026©",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=600&h=600&q=85",
    alt: "Nadia Rahman portrait",
  },
];

const ARTORA_MILESTONES = [
  { target: 5, padZero: true, suffix: "+", label: "Years Active" },
  { target: 120, padZero: false, suffix: "+", label: "Launches Shipped" },
  { target: 50, padZero: false, suffix: "+", label: "Identities Built" },
  { target: 92, padZero: false, suffix: "%", label: "Client Retention" },
];

function MilestoneCounter({
  target,
  padZero,
  prefersReducedMotion,
  delay = 0,
  inView: externalInView,
}: {
  target: number;
  padZero: boolean;
  prefersReducedMotion: boolean;
  delay?: number;
  inView?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const localInView = useInView(ref, { once: true, amount: 0.4 });
  const inView = externalInView ?? localInView;
  const [display, setDisplay] = useState(
    prefersReducedMotion ? target : 0,
  );

  useEffect(() => {
    if (prefersReducedMotion || !inView) return;
    const controls = animate(0, target, {
      duration: 1.4,
      delay,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, target, delay, prefersReducedMotion]);

  const formatted = padZero ? String(display).padStart(2, "0") : String(display);

  return (
    <span ref={ref} className="tabular-nums">
      {formatted}
    </span>
  );
}

const ARTORA_PRICING_PLANS = [
  {
    id: "basic",
    badge: "STARTER",
    index: "// 01 - 03",
    monthlyAmount: 990,
    yearlyAmount: 792,
    period: "/month",
    description: "For studios needing steady visual support.",
    features: [
      "1 core deliverable/month",
      "Direct inbox support",
      "2 feedback rounds",
    ],
    ctaLabel: "SELECT THIS TIER",
    featured: false,
  },
  {
    id: "pro",
    badge: "STUDIO",
    popularBadge: "Top Choice",
    index: "// 02 - 03",
    monthlyAmount: 2400,
    yearlyAmount: 1920,
    period: "/month",
    description: "For brands scaling high-impact launches.",
    features: [
      "2 core deliverables/month",
      "Unlimited quick tweaks",
      "Shared Notion board",
      "Weekly sync call",
    ],
    ctaLabel: "SELECT THIS TIER",
    featured: true,
  },
  {
    id: "custom",
    badge: "BESPOKE",
    index: "// 03 - 03",
    fixedTitle: "Scoped Sprint",
    description: "For teams with custom goals.",
    features: [
      "Tailored project roadmap",
      "Lead creative oversight",
      "Cross-platform asset kit",
      "Flexible sprint or retainer",
    ],
    ctaLabel: "GET IN TOUCH",
    featured: false,
  },
];

const ARTORA_FOOTER_COLUMNS = [
  {
    title: "EXPLORE",
    links: [
      { label: "Overview", href: "#artora-hero" },
      { label: "Story", href: "#artora-story" },
      { label: "Capabilities", href: "#artora-services" },
      { label: "Archive", href: "#artora-work" },
      { label: "Reviews", href: "#artora-testimonials" },
    ],
  },
  {
    title: "PACKAGES",
    links: [
      { label: "Starter Tier", href: "#artora-pricing" },
      { label: "Studio Tier", href: "#artora-pricing" },
      { label: "Bespoke Tier", href: "#artora-pricing" },
    ],
  },
  {
    title: "CONNECT",
    links: [
      { label: "Dribbble", href: "#artora-footer" },
      { label: "X / Twitter", href: "#artora-footer" },
      { label: "LinkedIn", href: "#artora-footer" },
      { label: "Behance", href: "#artora-footer" },
    ],
  },
];

function PriceCounter({
  amount,
  prefersReducedMotion,
}: {
  amount: number;
  prefersReducedMotion: boolean;
}) {
  const prevRef = useRef(amount);
  const [display, setDisplay] = useState(amount);

  useEffect(() => {
    const start = prevRef.current;
    prevRef.current = amount;
    if (prefersReducedMotion || start === amount) {
      setDisplay(amount);
      return;
    }
    const controls = animate(start, amount, {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [amount, prefersReducedMotion]);

  return <span className="tabular-nums">${display.toLocaleString("en-US")}</span>;
}

function findArtoraScrollParent(el: HTMLElement): HTMLElement | Window {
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

function ArtoraProjectCard({
  project,
  onInquire,
  className,
  scrollOffset = 0,
}: {
  project: ArtoraProjectItem;
  onInquire: () => void;
  className?: string;
  scrollOffset?: number;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const wrapperRef = useRef<HTMLDivElement>(null);
  const scrollProgress = useMotionValue(prefersReducedMotion ? 1 : 0);
  const smoothProgress = useSpring(scrollProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.45,
  });
  const y = useTransform(smoothProgress, [0, 1], [160, 0]);
  const opacity = useTransform(smoothProgress, [0, 0.72, 1], [0, 0.9, 1]);
  const scale = useTransform(smoothProgress, [0, 1], [0.96, 1]);

  useEffect(() => {
    if (prefersReducedMotion) {
      scrollProgress.set(1);
      return;
    }

    const el = wrapperRef.current;
    if (!el) return;

    const scrollParent = findArtoraScrollParent(el);
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const rect = el.getBoundingClientRect();
      const containerRect =
        scrollParent instanceof Window
          ? null
          : scrollParent.getBoundingClientRect();
      const containerTop = containerRect ? containerRect.top : 0;
      const containerHeight =
        scrollParent instanceof Window
          ? window.innerHeight
          : scrollParent.clientHeight;
      const relTop = rect.top - containerTop;
      const startY = containerHeight * (1.02 - scrollOffset);
      const endY = containerHeight * (0.48 - scrollOffset);
      const range = Math.max(startY - endY, 1);
      const clamped = Math.min(1, Math.max(0, (startY - relTop) / range));
      scrollProgress.set(clamped);
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    scrollParent.addEventListener("scroll", onScroll, { passive: true });
    if (scrollParent !== window) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      scrollParent.removeEventListener("scroll", onScroll);
      if (scrollParent !== window) {
        window.removeEventListener("scroll", onScroll);
      }
      window.removeEventListener("resize", onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [prefersReducedMotion, scrollOffset, scrollProgress]);

  return (
    <div ref={wrapperRef} className={cn("w-full", className)}>
      <motion.article
        style={prefersReducedMotion ? undefined : { y, opacity, scale }}
        className="w-full will-change-transform"
      >
      <div className="flex items-stretch gap-2.5">
        {/* Image Frame */}
        <div
          className={cn(
            "relative w-full overflow-hidden border border-white/10 bg-[#141416]",
            project.aspectClass,
          )}
        >
          <img
            src={project.image}
            alt={project.alt}
            className="h-full w-full object-cover grayscale contrast-115"
          />
        </div>

        {/* Right Barcode + 20-25° / 2025 Stamps */}
        <div className="hidden shrink-0 flex-col items-center justify-between py-0.5 @sm:flex">
          <div className="flex flex-col items-center gap-2">
            <VerticalBarcode light />
            <span className="[writing-mode:vertical-rl] font-mono text-[8px] tracking-[0.08em] text-white/55">
              24-26°
            </span>
          </div>
          <span className="[writing-mode:vertical-rl] font-mono text-[8px] tracking-[0.08em] text-white/45">
            2026
          </span>
        </div>
      </div>

      {/* Project Title & Copy */}
      <h3
        className={cn(
          "mt-2.5 text-[15px] font-medium tracking-[-0.025em] text-white @md:text-[13px] @3xl:text-[14.5px] @4xl:mt-3.5 @4xl:text-[18px]",
          generalSans.className,
        )}
      >
        {project.title}
      </h3>
      <p className="mt-1 max-w-[320px] text-[11px] leading-[1.52] text-white/55 @md:text-[9.5px] @3xl:text-[10px] @4xl:mt-1.5 @4xl:text-[11.5px] @4xl:leading-[1.55]">
        {project.description}
      </p>

      {/* Tags + Action Arrow */}
      <div className="mt-2.5 flex flex-wrap items-center gap-1.5 @4xl:mt-3.5 @4xl:gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-0.5 text-[9px] font-medium text-white/75 @md:px-2 @md:text-[8.5px] @4xl:px-3 @4xl:py-1 @4xl:text-[9.5px]"
          >
            {tag}
          </span>
        ))}
        <button
          type="button"
          onClick={onInquire}
          aria-label={`View ${project.title} details`}
          className="inline-flex size-5 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.06] text-white/80 transition-colors hover:border-primary hover:bg-primary hover:text-white @4xl:size-6"
        >
          <ArrowUpRight className="size-2.5 @4xl:size-3" strokeWidth={1.7} />
        </button>
      </div>
      </motion.article>
    </div>
  );
}

function ArtoraTestimonialQuote({
  quote,
  inView,
  prefersReducedMotion,
  onLineCountChange,
}: {
  quote: string;
  inView: boolean;
  prefersReducedMotion: boolean;
  onLineCountChange?: (count: number) => void;
}) {
  const measureRef = useRef<HTMLQuoteElement>(null);
  const [lines, setLines] = useState<
    Array<{ hasQuoteIcon: boolean; text: string }>
  >([]);
  const words = React.useMemo(() => quote.split(" "), [quote]);

  useLayoutEffect(() => {
    const el = measureRef.current;
    if (!el || prefersReducedMotion) return;

    const measure = () => {
      const containerRect = el.getBoundingClientRect();
      if (containerRect.width === 0) return;

      const wordEls = Array.from(
        el.querySelectorAll<HTMLSpanElement>("[data-word-idx]"),
      );
      if (wordEls.length === 0) return;

      const grouped: Array<{ top: number; words: string[] }> = [];

      for (const wordEl of wordEls) {
        const rect = wordEl.getBoundingClientRect();
        const wordText = wordEl.textContent ?? "";
        const last = grouped[grouped.length - 1];
        const tolerance = Math.max(6, rect.height * 0.45);

        if (last && Math.abs(rect.top - last.top) <= tolerance) {
          last.words.push(wordText);
        } else {
          grouped.push({ top: rect.top, words: [wordText] });
        }
      }

      const nextLines = grouped.map((g, idx) => ({
        hasQuoteIcon: idx === 0,
        text: g.words.join(" "),
      }));

      setLines(nextLines);
      onLineCountChange?.(nextLines.length);
    };

    measure();

    const ro = new ResizeObserver(() => measure());
    ro.observe(el);

    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [quote, prefersReducedMotion, onLineCountChange]);

  const quoteClasses = cn(
    "pr-10 text-[1.55rem] font-medium tracking-[-0.035em] leading-[1.12] text-[#111113] @sm:text-[1.9rem] @md:pr-12 @md:text-[2.2rem] @lg:text-[clamp(1.85rem,3.3cqi,3.2rem)] @lg:leading-[1.1]",
    generalSans.className,
  );

  const quoteIcon = (
    <span
      aria-hidden="true"
      className="mr-4 inline-flex align-top text-primary @md:mr-7"
    >
      <svg
        viewBox="0 0 28 22"
        fill="currentColor"
        className="mt-1 h-5 w-6 @md:mt-1.5 @md:h-6 @md:w-7"
      >
        <path d="M11.6 0C5.4 2.2 1.2 7.5 1.2 14.3c0 4.3 2.5 7.4 6.1 7.4 3.1 0 5.4-2.3 5.4-5.4 0-3-2.2-5.1-5.1-5.1-.5 0-1 .1-1.4.2.6-3.7 3.1-6.9 6.8-8.6L11.6 0zm15.2 0c-6.2 2.2-10.4 7.5-10.4 14.3 0 4.3 2.5 7.4 6.1 7.4 3.1 0 5.4-2.3 5.4-5.4 0-3-2.2-5.1-5.1-5.1-.5 0-1 .1-1.4.2.6-3.7 3.1-6.9 6.8-8.6L26.8 0z" />
      </svg>
    </span>
  );

  return (
    <div className="relative">
      {/* Hidden measurement copy preserves 100% natural responsive line wrapping */}
      <blockquote
        ref={measureRef}
        aria-hidden="true"
        className={cn(
          quoteClasses,
          "pointer-events-none invisible absolute inset-x-0 top-0 select-none",
        )}
      >
        {quoteIcon}
        {words.map((word, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && " "}
            <span data-word-idx={idx}>{word}</span>
          </React.Fragment>
        ))}
      </blockquote>

      {/* Visible animated lines */}
      <blockquote className={cn(quoteClasses, "relative")}>
        {!prefersReducedMotion && lines.length > 0 && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 z-10 inline-flex bg-white pr-4 pb-1 text-primary @md:pr-7"
          >
            <svg
              viewBox="0 0 28 22"
              fill="currentColor"
              className="mt-1 h-5 w-6 @md:mt-1.5 @md:h-6 @md:w-7"
            >
              <path d="M11.6 0C5.4 2.2 1.2 7.5 1.2 14.3c0 4.3 2.5 7.4 6.1 7.4 3.1 0 5.4-2.3 5.4-5.4 0-3-2.2-5.1-5.1-5.1-.5 0-1 .1-1.4.2.6-3.7 3.1-6.9 6.8-8.6L11.6 0zm15.2 0c-6.2 2.2-10.4 7.5-10.4 14.3 0 4.3 2.5 7.4 6.1 7.4 3.1 0 5.4-2.3 5.4-5.4 0-3-2.2-5.1-5.1-5.1-.5 0-1 .1-1.4.2.6-3.7 3.1-6.9 6.8-8.6L26.8 0z" />
            </svg>
          </span>
        )}

        {prefersReducedMotion || lines.length === 0 ? (
          <span className={prefersReducedMotion ? undefined : "opacity-0"}>
            {quoteIcon}
            {quote}
          </span>
        ) : (
          lines.map((line, idx) => (
            <span key={`${quote}-${idx}`} className="block overflow-hidden">
              <motion.span
                initial={{ opacity: 0, x: -56 }}
                animate={
                  inView ? { opacity: 1, x: 0 } : { opacity: 0, x: -56 }
                }
                transition={{
                  duration: 1.05,
                  delay: idx * 0.35,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block whitespace-nowrap"
              >
                {line.hasQuoteIcon && (
                  <span
                    aria-hidden="true"
                    className="invisible mr-4 inline-flex align-top @md:mr-7"
                  >
                    <svg
                      viewBox="0 0 28 22"
                      fill="currentColor"
                      className="mt-1 h-5 w-6 @md:mt-1.5 @md:h-6 @md:w-7"
                    >
                      <path d="M11.6 0C5.4 2.2 1.2 7.5 1.2 14.3c0 4.3 2.5 7.4 6.1 7.4 3.1 0 5.4-2.3 5.4-5.4 0-3-2.2-5.1-5.1-5.1-.5 0-1 .1-1.4.2.6-3.7 3.1-6.9 6.8-8.6L11.6 0zm15.2 0c-6.2 2.2-10.4 7.5-10.4 14.3 0 4.3 2.5 7.4 6.1 7.4 3.1 0 5.4-2.3 5.4-5.4 0-3-2.2-5.1-5.1-5.1-.5 0-1 .1-1.4.2.6-3.7 3.1-6.9 6.8-8.6L26.8 0z" />
                    </svg>
                  </span>
                )}
                {line.text}
              </motion.span>
            </span>
          ))
        )}
      </blockquote>
    </div>
  );
}

function ArtoraHeroCopy({
  prefersReducedMotion,
}: {
  prefersReducedMotion: boolean;
}) {
  const copy =
    "We shape more than visuals. We clear out the clutter, keeping only what endures iconic craft, and stories that live.";
  const words = React.useMemo(() => copy.split(" "), []);
  const measureRef = useRef<HTMLParagraphElement>(null);
  const [lines, setLines] = useState<string[]>([]);

  useLayoutEffect(() => {
    const el = measureRef.current;
    if (!el || prefersReducedMotion) return;

    const measure = () => {
      const containerRect = el.getBoundingClientRect();
      if (containerRect.width === 0) return;

      const wordEls = Array.from(
        el.querySelectorAll<HTMLSpanElement>("[data-hero-word]"),
      );
      if (wordEls.length === 0) return;

      const grouped: Array<{ top: number; words: string[] }> = [];
      for (const wordEl of wordEls) {
        const rect = wordEl.getBoundingClientRect();
        const wordText = wordEl.textContent ?? "";
        const last = grouped[grouped.length - 1];
        const tolerance = Math.max(5, rect.height * 0.45);
        if (last && Math.abs(rect.top - last.top) <= tolerance) {
          last.words.push(wordText);
        } else {
          grouped.push({ top: rect.top, words: [wordText] });
        }
      }

      setLines(grouped.map((g) => g.words.join(" ")));
    };

    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);

    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [prefersReducedMotion]);

  const copyClasses =
    "max-w-md text-[12px] leading-[1.58] text-white/85 @lg:max-w-[235px]";

  return (
    <div className="relative">
      <p
        ref={measureRef}
        aria-hidden="true"
        className={cn(
          copyClasses,
          "pointer-events-none invisible absolute inset-x-0 top-0 select-none",
        )}
      >
        {words.map((word, idx) => (
          <React.Fragment key={idx}>
            {idx > 0 && " "}
            <span data-hero-word={idx}>{word}</span>
          </React.Fragment>
        ))}
      </p>

      <p className={copyClasses}>
        {prefersReducedMotion || lines.length === 0 ? (
          <span className={prefersReducedMotion ? undefined : "opacity-0"}>
            {copy}
          </span>
        ) : (
          lines.map((line, idx) => (
            <span key={idx} className="block overflow-hidden">
              <motion.span
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: 0.28 + idx * 0.14,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block whitespace-nowrap"
              >
                {line}
              </motion.span>
            </span>
          ))
        )}
      </p>
    </div>
  );
}

function ArtoraStoryHeadline({
  inView,
  prefersReducedMotion,
}: {
  inView: boolean;
  prefersReducedMotion: boolean;
}) {
  const leadLine = "Artora Builds for Teams that Seek —";
  const bodyText =
    "Purpose Over Clutter, Knowing that Lasting Craft Starts with Clear Vision and Steadily Evolves.";
  const words = React.useMemo(() => bodyText.split(" "), []);
  const measureRef = useRef<HTMLHeadingElement>(null);
  const [bodyLines, setBodyLines] = useState<string[]>([]);

  useLayoutEffect(() => {
    const el = measureRef.current;
    if (!el || prefersReducedMotion) return;

    const measure = () => {
      const containerRect = el.getBoundingClientRect();
      if (containerRect.width === 0) return;

      const wordEls = Array.from(
        el.querySelectorAll<HTMLSpanElement>("[data-story-word]"),
      );
      if (wordEls.length === 0) return;

      const grouped: Array<{ top: number; words: string[] }> = [];
      for (const wordEl of wordEls) {
        const rect = wordEl.getBoundingClientRect();
        const wordText = wordEl.textContent ?? "";
        const last = grouped[grouped.length - 1];
        const tolerance = Math.max(6, rect.height * 0.45);
        if (last && Math.abs(rect.top - last.top) <= tolerance) {
          last.words.push(wordText);
        } else {
          grouped.push({ top: rect.top, words: [wordText] });
        }
      }

      setBodyLines(grouped.map((g) => g.words.join(" ")));
    };

    measure();
    const ro = new ResizeObserver(() => measure());
    ro.observe(el);

    let cancelled = false;
    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!cancelled) measure();
      });
    }

    return () => {
      cancelled = true;
      ro.disconnect();
    };
  }, [prefersReducedMotion]);

  const headingClasses = cn(
    "text-[clamp(1.1rem,5.2cqi,1.8rem)] font-medium tracking-[-0.04em] leading-[1.15] @lg:text-[clamp(1.4rem,3.1cqi,3.1rem)] @lg:leading-[1.08]",
    generalSans.className,
  );

  const lineTransition = (idx: number) => ({
    duration: 0.85,
    delay: idx * 0.12,
    times: [0, 0.48, 1],
    ease: ["linear" as const, "easeOut" as const],
  });

  return (
    <div className="relative">
      {/* Hidden measurement copy preserves natural responsive line wrapping */}
      <h2
        ref={measureRef}
        aria-hidden="true"
        className={cn(
          headingClasses,
          "pointer-events-none invisible absolute inset-x-0 top-0 select-none",
        )}
      >
        <span className="block whitespace-nowrap text-[#111113] @lg:pl-[8%]">
          {leadLine}
        </span>
        <span className="block text-[#6e6e73]">
          {words.map((word, idx) => (
            <React.Fragment key={idx}>
              {idx > 0 && " "}
              <span data-story-word={idx}>{word}</span>
            </React.Fragment>
          ))}
        </span>
      </h2>

      {/* Visible animated lines */}
      <h2 className={headingClasses}>
        {prefersReducedMotion || bodyLines.length === 0 ? (
          <span className={prefersReducedMotion ? undefined : "opacity-0"}>
            <span className="block whitespace-nowrap text-[#111113] @lg:pl-[8%]">
              {leadLine}
            </span>
            <span className="block text-[#6e6e73]">{bodyText}</span>
          </span>
        ) : (
          <>
            <span className="block overflow-hidden">
              <motion.span
                initial={{ opacity: 0, y: 120 }}
                animate={
                  inView
                    ? { opacity: [0, 0.85, 1], y: [120, 36, 0] }
                    : { opacity: 0, y: 120 }
                }
                transition={lineTransition(0)}
                className="block whitespace-nowrap text-[#111113] @lg:pl-[8%]"
              >
                {leadLine}
              </motion.span>
            </span>
            {bodyLines.map((line, idx) => (
              <span key={idx} className="block overflow-hidden">
                <motion.span
                  initial={{ opacity: 0, y: 120 }}
                  animate={
                    inView
                      ? { opacity: [0, 0.85, 1], y: [120, 36, 0] }
                      : { opacity: 0, y: 120 }
                  }
                  transition={lineTransition(idx + 1)}
                  className="block whitespace-nowrap text-[#6e6e73]"
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </>
        )}
      </h2>
    </div>
  );
}

function ArtoraLandingPreview({
  theme: _theme,
}: {
  theme: "light" | "dark";
  onToggleTheme?: (e: React.MouseEvent<HTMLElement>) => void;
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hoveredAvatar, setHoveredAvatar] = useState<number | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [storyIdx, setStoryIdx] = useState(0);
  const [activeServiceIdx, setActiveServiceIdx] = useState(0);
  const [prevServiceIdx, setPrevServiceIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);
  const [quoteLineCount, setQuoteLineCount] = useState(4);
  const testimonialRef = useRef<HTMLDivElement>(null);
  const testimonialInView = useInView(testimonialRef, {
    once: true,
    amount: 0.25,
  });
  const milestonesRef = useRef<HTMLDivElement>(null);
  const milestonesInView = useInView(milestonesRef, {
    once: true,
    amount: 0.25,
  });
  const workHeaderRef = useRef<HTMLDivElement>(null);
  const workHeaderInView = useInView(workHeaderRef, {
    once: true,
    amount: 0.2,
  });
  const servicesImagesRef = useRef<HTMLDivElement>(null);
  const servicesImagesInView = useInView(servicesImagesRef, {
    once: true,
    amount: 0.2,
  });
  const servicesListRef = useRef<HTMLDivElement>(null);
  const servicesListInView = useInView(servicesListRef, {
    once: true,
    amount: 0.2,
  });
  const storyHeadlineRef = useRef<HTMLDivElement>(null);
  const storyHeadlineInView = useInView(storyHeadlineRef, {
    once: true,
    amount: 0.25,
  });
  const storyLowerRef = useRef<HTMLDivElement>(null);
  const storyLowerInView = useInView(storyLowerRef, {
    once: true,
    amount: 0.15,
  });
  const storyStageRef = useRef<HTMLDivElement>(null);
  const storyStickyRef = useRef<HTMLDivElement>(null);
  const storyExitProgress = useMotionValue(0);
  const smoothStoryProgress = useSpring(storyExitProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.5,
  });
  const [servicesActive, setServicesActive] = useState(false);
  const [servicesRevealed, setServicesRevealed] = useState(false);
  const storyTopOpacity = useTransform(smoothStoryProgress, [0, 0.35], [1, 0]);
  const storyTopBlur = useTransform(smoothStoryProgress, [0, 0.35], [0, 16]);
  const storyTopFilter = useMotionTemplate`blur(${storyTopBlur}px)`;
  const storyTopScale = useTransform(smoothStoryProgress, [0, 0.35], [1, 0.97]);
  const storyLeftOpacity = useTransform(smoothStoryProgress, [0.02, 0.36], [1, 0]);
  const storyLeftBlur = useTransform(smoothStoryProgress, [0.02, 0.36], [0, 14]);
  const storyLeftFilter = useMotionTemplate`blur(${storyLeftBlur}px)`;
  const storyPhotoOpacity = useTransform(smoothStoryProgress, [0.04, 0.38], [1, 0]);
  const storyPhotoBlur = useTransform(smoothStoryProgress, [0.04, 0.38], [0, 18]);
  const storyPhotoFilter = useMotionTemplate`blur(${storyPhotoBlur}px)`;
  const storyPhotoScale = useTransform(smoothStoryProgress, [0.04, 0.38], [1, 0.97]);
  const servicesEnterOpacity = useTransform(smoothStoryProgress, [0.21, 0.52], [0, 1]);
  const servicesEnterBlur = useTransform(smoothStoryProgress, [0.21, 0.52], [10, 0]);
  const servicesEnterFilter = useMotionTemplate`blur(${servicesEnterBlur}px)`;
  const brandsRef = useRef<HTMLDivElement>(null);
  const brandsInView = useInView(brandsRef, {
    once: true,
    amount: 0.2,
  });
  const [serviceFlipCounts, setServiceFlipCounts] = useState<number[]>(() =>
    ARTORA_SERVICES.map(() => 0),
  );
  const arrivedServiceRowsRef = useRef(false);
  const triggerServiceFlip = (idx: number) => {
    setServiceFlipCounts((prev) =>
      prev.map((count, i) => (i === idx ? count + 1 : count)),
    );
  };
  const [billingCycle, setBillingCycle] = useState<"monthly" | "yearly">(
    "monthly",
  );
  const footerNavRef = useRef<HTMLDivElement>(null);
  const footerNavInView = useInView(footerNavRef, { once: true, amount: 0.15 });
  const footerCtaRef = useRef<HTMLDivElement>(null);
  const footerCtaInView = useInView(footerCtaRef, { once: true, amount: 0.2 });
  const footerBottomRef = useRef<HTMLDivElement>(null);
  const footerBottomInView = useInView(footerBottomRef, {
    once: true,
    amount: 0.1,
  });
  const pricingHeaderRef = useRef<HTMLDivElement>(null);
  const pricingHeaderInView = useInView(pricingHeaderRef, {
    once: true,
    amount: 0.2,
  });
  const pricingCardsRef = useRef<HTMLDivElement>(null);
  const pricingCardsInView = useInView(pricingCardsRef, {
    once: true,
    amount: 0.15,
  });
  const prefersReducedMotion = Boolean(useReducedMotion());

  useEffect(() => {
    if (prefersReducedMotion || !servicesRevealed || arrivedServiceRowsRef.current) {
      return;
    }
    arrivedServiceRowsRef.current = true;
    const timers = ARTORA_SERVICES.map((_, idx) =>
      window.setTimeout(() => {
        triggerServiceFlip(idx);
      }, (idx * 0.28 + 0.32) * 1000),
    );
    return () => {
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [servicesRevealed, prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) {
      storyExitProgress.set(0);
      setServicesActive(true);
      setServicesRevealed(true);
      return;
    }

    const stageEl = storyStageRef.current;
    if (!stageEl) return;

    const scrollParent = findArtoraScrollParent(stageEl);
    let rafId = 0;

    const updateProgress = () => {
      rafId = 0;
      const stageRect = stageEl.getBoundingClientRect();
      const stickyHeight = storyStickyRef.current?.offsetHeight ?? 680;
      const runway = Math.max(stageEl.offsetHeight - stickyHeight, 480);
      const containerRect =
        scrollParent instanceof Window ? null : scrollParent.getBoundingClientRect();
      const containerTop = containerRect ? containerRect.top : 0;
      const containerHeight =
        scrollParent instanceof Window
          ? window.innerHeight
          : scrollParent.clientHeight;
      const pinTop = containerTop + containerHeight * 0.1;
      const scrolledPast = pinTop - stageRect.top;
      const clamped = Math.min(1, Math.max(0, scrolledPast / runway));
      storyExitProgress.set(clamped);
      const nextActive = clamped >= 0.24;
      setServicesActive((prev) => (prev === nextActive ? prev : nextActive));
      setServicesRevealed((prev) =>
        clamped >= 0.21 ? true : clamped < 0.08 ? false : prev,
      );
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    scrollParent.addEventListener("scroll", onScroll, { passive: true });
    if (scrollParent !== window) {
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      scrollParent.removeEventListener("scroll", onScroll);
      if (scrollParent !== window) {
        window.removeEventListener("scroll", onScroll);
      }
      window.removeEventListener("resize", onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, storyExitProgress]);

  const currentService = ARTORA_SERVICES[activeServiceIdx];
  const prevService = ARTORA_SERVICES[prevServiceIdx];
  const currentTestimonial = ARTORA_TESTIMONIALS[testimonialIdx];
  const handlePrevTestimonial = () =>
    setTestimonialIdx(
      (prev) =>
        (prev - 1 + ARTORA_TESTIMONIALS.length) % ARTORA_TESTIMONIALS.length,
    );
  const handleNextTestimonial = () =>
    setTestimonialIdx((prev) => (prev + 1) % ARTORA_TESTIMONIALS.length);

  const currentStory = ARTORA_STORY_SLIDES[storyIdx];
  const handlePrevStory = () =>
    setStoryIdx(
      (prev) => (prev - 1 + ARTORA_STORY_SLIDES.length) % ARTORA_STORY_SLIDES.length,
    );
  const handleNextStory = () =>
    setStoryIdx((prev) => (prev + 1) % ARTORA_STORY_SLIDES.length);

  return (
    <div
      style={
        {
          "--font-sans": generalSans.style.fontFamily,
          "--font-serif": generalSans.style.fontFamily,
          "--font-mono": generalSans.style.fontFamily,
          fontFamily: generalSans.style.fontFamily,
        } as React.CSSProperties
      }
      className={cn(
        "relative w-full bg-[#050506] text-white select-none",
        generalSans.className,
      )}
    >
      <div className="@container relative">
      {/* Hero background image */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <img
          src={ARTORA_IMAGES.heroBg}
          alt=""
          className="h-full w-full object-cover object-center"
        />
      </div>

      {/* Header */}
      <header
        className={cn(
          "relative z-30 border-b px-4 transition-colors @md:px-8",
          menuOpen ? "border-white/10" : "border-transparent",
        )}
      >
        <div className="mx-auto flex h-12 w-full max-w-[1440px] items-center justify-between px-[5px] @md:h-14">
          {/* Left: Hamburger */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            className="flex size-8 items-center justify-center rounded-sm text-white/85 transition-colors hover:bg-white/10 hover:text-white"
          >
            {menuOpen ? (
              <X className="size-4" strokeWidth={1.6} />
            ) : (
              <Menu className="size-4" strokeWidth={1.6} />
            )}
          </button>

          {/* Left crosshair */}
          <Crosshair className="hidden @md:inline-block" />

          {/* Center Wordmark */}
          <motion.a
            href="#artora-hero"
            initial={prefersReducedMotion ? false : { opacity: 0, x: 36 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.75,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className={cn(
              "inline-flex items-start gap-0.5 text-[15px] font-extrabold tracking-[-0.04em] text-white uppercase @sm:text-[17px]",
              generalSans.className,
            )}
          >
            <span>ARTORA</span>
            <span className="mt-0.5 text-[8px] font-semibold tracking-normal text-white/75">
              ®
            </span>
          </motion.a>

          {/* Right crosshair */}
          <Crosshair className="hidden @md:inline-block" />

          {/* Right CTA Button */}
          <motion.button
            type="button"
            onClick={() => setContactOpen(true)}
            initial={
              prefersReducedMotion
                ? false
                : { opacity: 0.9, x: 12, clipPath: "inset(0 60% 0 0)" }
            }
            animate={{ opacity: 1, x: 0, clipPath: "inset(0 0% 0 0)" }}
            transition={{
              duration: 0.9,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group inline-flex h-7 items-center gap-1 whitespace-nowrap bg-white px-2.5 text-[9px] font-semibold tracking-[0.06em] text-[#050506] uppercase transition-colors hover:bg-white/90 active:scale-[0.98] @sm:h-8 @sm:gap-1.5 @sm:px-3 @sm:text-[10px]"
          >
            <span>LET&apos;S TALK</span>
            <ArrowUpRight
              className="size-3 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 @sm:size-3.5"
              strokeWidth={1.8}
            />
          </motion.button>
        </div>

        {/* Slide-down Navigation Drawer */}
        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={prefersReducedMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-white/10 bg-[#08080a]/95 px-4 backdrop-blur-md @md:px-8"
            >
              <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-2.5 px-[5px] py-3.5 @xs:grid-cols-2 @md:grid-cols-4 @md:gap-3 @md:py-4">
                {ARTORA_MENU_LINKS.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="group flex items-center justify-between border border-white/10 px-3 py-2.5 text-[11px] tracking-[0.06em] text-white/75 uppercase transition-colors hover:border-white/25 hover:bg-white/[0.04] hover:text-white"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-[10px] text-white/35 group-hover:text-white/70">
                      {item.index}
                    </span>
                  </a>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Hero Section */}
      <section id="artora-hero" className="relative z-10 overflow-x-clip">
        {/* Upper Hero Grid */}
        <div className="px-4 @md:px-8">
          <div className="mx-auto w-full max-w-[1440px] px-[5px] pt-6 pb-5 @md:pt-9 @md:pb-7 @2xl:pt-12 @2xl:pb-8">
          <div className="grid grid-cols-1 gap-6 @lg:grid-cols-12 @lg:gap-6 @2xl:gap-10">
            {/* Left Column: Monochrome Studio Thumbnail + Metadata */}
            <div className="@lg:col-span-3">
              <div className="w-full @2xl:max-w-[168px]">
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, x: -220 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                  className="aspect-[16/10] w-full overflow-hidden border border-white/10 bg-white/5 @lg:aspect-[1.08/1]"
                >
                  <img
                    src={ARTORA_IMAGES.studio}
                    alt="Artora design studio workspace"
                    className="h-full w-full object-cover grayscale contrast-125"
                  />
                </motion.div>
                <div className="mt-2 flex items-center justify-between text-[9px] font-medium tracking-[0.06em] text-white/60 uppercase">
                  <motion.span
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -220 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.35,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    ARTORA DESIGN
                  </motion.span>
                  <motion.span
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: -260 }
                    }
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.55,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="inline-block"
                  >
                    24-26°
                  </motion.span>
                </div>
              </div>
            </div>

            {/* Right Column: Meta Badges + Display Headline + Year */}
            <div className="flex flex-col justify-between @lg:col-span-9">
              {/* Top Meta Row */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.06 }}
                className="flex flex-wrap items-center justify-between gap-2.5 @md:gap-3"
              >
                {/* Left Badge: [ INCREDIBLE AGENCY ] */}
                <div className="inline-flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="relative flex size-3 items-center justify-center rounded-full border border-primary/80"
                  >
                    <span className="size-1 rounded-full bg-primary" />
                  </span>
                  <span className="text-[9px] font-medium tracking-[0.08em] text-white/75 uppercase @sm:text-[10px]">
                    [ VISIONARY STUDIO ]
                  </span>
                </div>

                {/* Right Social Proof: Avatar Stack + [ 1K+ PEOPLE TRUST US ] */}
                <div className="inline-flex items-center gap-2 @sm:gap-2.5">
                  <div className="flex -space-x-2">
                    {ARTORA_AVATARS.map((avatar, idx) => (
                      <div
                        key={avatar.name}
                        onMouseEnter={() => setHoveredAvatar(idx)}
                        onMouseLeave={() => setHoveredAvatar(null)}
                        className="relative size-5 overflow-hidden rounded-full border border-[#050506] bg-neutral-800 ring-1 ring-white/15 transition-transform duration-200 hover:z-10 hover:scale-110 @sm:size-6"
                      >
                        <img
                          src={avatar.src}
                          alt={avatar.alt}
                          className="h-full w-full object-cover"
                        />
                        {hoveredAvatar === idx && (
                          <span className="sr-only">{avatar.name}</span>
                        )}
                      </div>
                    ))}
                  </div>
                  <span className="text-[9px] font-medium tracking-[0.08em] text-white/75 uppercase @sm:text-[10px]">
                    [ 2K+ CLIENTS BACK US ]
                  </span>
                </div>
              </motion.div>

              {/* Main Display Headline */}
              <h1
                aria-label="Clean Forms, Sharp Minds, Enduring Marks."
                className={cn(
                  "mt-6 text-[1.85rem] font-medium tracking-[-0.038em] leading-[1.06] text-white @sm:text-[2.25rem] @md:mt-8 @md:text-[2.35rem] @lg:text-[2.4rem] @3xl:text-[2.65rem] @4xl:mt-10 @4xl:text-[3.5rem] @5xl:text-[4.05rem] @5xl:leading-[1.04]",
                  generalSans.className,
                )}
              >
                {["Clean Forms, Sharp Minds,", "Enduring Marks."].map(
                  (line, lineIdx, lines) => {
                    const lineOffset = lines
                      .slice(0, lineIdx)
                      .reduce((acc, item) => acc + item.length, 0);
                    return (
                      <React.Fragment key={line}>
                        {lineIdx > 0 && <br />}
                        <span aria-hidden="true">
                          {line.split(" ").map((word, wordIdx, words) => {
                            const wordOffset =
                              lineOffset +
                              words
                                .slice(0, wordIdx)
                                .reduce((acc, w) => acc + w.length + 1, 0);
                            return (
                              <React.Fragment key={`${lineIdx}-${wordIdx}`}>
                                {wordIdx > 0 && " "}
                                <span className="inline-block whitespace-nowrap">
                                  {Array.from(word).map((char, charIdx) => {
                                    const globalIdx = wordOffset + charIdx;
                                    const wave = (globalIdx * 7 + wordIdx * 3) % 4;
                                    const waveDuration = 0.95;
                                    const waveStep = 0.24;
                                    const charDelay = Number(
                                      (0.1 + wave * waveStep).toFixed(2),
                                    );
                                    return (
                                      <motion.span
                                        key={`${globalIdx}-${char}`}
                                        initial={
                                          prefersReducedMotion
                                            ? false
                                            : { opacity: 0, scale: 0.15 }
                                        }
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{
                                          duration: waveDuration,
                                          delay: charDelay,
                                          ease: [0.16, 1, 0.3, 1],
                                        }}
                                        className="inline-block origin-center will-change-transform"
                                      >
                                        {char}
                                      </motion.span>
                                    );
                                  })}
                                </span>
                              </React.Fragment>
                            );
                          })}
                        </span>
                      </React.Fragment>
                    );
                  },
                )}
              </h1>

              {/* Right-aligned Copyright Year */}
              <div className="mt-4 flex justify-end @md:mt-5">
                <motion.span
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, x: 220 }
                  }
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.75,
                    delay: 0.3,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="inline-block text-[11px] font-normal tracking-[0.04em] text-white/65 @sm:text-[12px]"
                >
                  ©2026
                </motion.span>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Full-Width Hairline Divider */}
        <div className="border-t border-white/10" />

        {/* Lower Hero Grid: Philosophy + 3-Card Showcase */}
        <div id="artora-showcase" className="px-4 @md:px-8">
          <div className="mx-auto w-full max-w-[1440px] px-[5px] pt-5 pb-6 @md:pt-7 @md:pb-9 @2xl:pt-8 @2xl:pb-12">
          <div className="grid grid-cols-1 gap-6 @lg:grid-cols-12 @lg:items-end @lg:gap-6 @2xl:gap-10">
            {/* Left Column: Globe Icon + Editorial Statement */}
            <motion.div
              id="artora-philosophy"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18 }}
              className="flex flex-col gap-[10px] @lg:col-span-3 @lg:self-start"
            >
              <div>
                <div className="flex size-8 items-center justify-center rounded-full border border-white/20 bg-white/[0.02] text-white/85 @md:size-9">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="10" opacity={0.28} />
                    <path
                      d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"
                      opacity={0.28}
                    />
                    <path d="M2 12h20" opacity={0.28} />
                    {!prefersReducedMotion && (
                      <>
                        <motion.circle
                          cx="12"
                          cy="12"
                          r="10"
                          initial={{ pathLength: 0, opacity: 0.4 }}
                          animate={{
                            pathLength: [0, 1, 0],
                            opacity: [0.4, 1, 0.25],
                          }}
                          transition={{
                            duration: 2.4,
                            repeat: Infinity,
                            repeatDelay: 0.35,
                            ease: "easeInOut",
                          }}
                        />
                        <motion.path
                          d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"
                          initial={{ pathLength: 0, opacity: 0.4 }}
                          animate={{
                            pathLength: [0, 1, 0],
                            opacity: [0.4, 1, 0.25],
                          }}
                          transition={{
                            duration: 2.4,
                            delay: 0.25,
                            repeat: Infinity,
                            repeatDelay: 0.35,
                            ease: "easeInOut",
                          }}
                        />
                        <motion.path
                          d="M2 12h20"
                          initial={{ pathLength: 0, opacity: 0.4 }}
                          animate={{
                            pathLength: [0, 1, 0],
                            opacity: [0.4, 1, 0.25],
                          }}
                          transition={{
                            duration: 2.4,
                            delay: 0.45,
                            repeat: Infinity,
                            repeatDelay: 0.35,
                            ease: "easeInOut",
                          }}
                        />
                      </>
                    )}
                  </svg>
                </div>
              </div>

              <ArtoraHeroCopy prefersReducedMotion={prefersReducedMotion} />
            </motion.div>

            {/* Right Column: 3-Card Showcase with Corner Crosshairs */}
            <div className="@lg:col-span-9 @lg:flex @lg:justify-end">
              <div className="relative w-full @2xl:max-w-[740px]">
                {/* Corner Crosshairs */}
                <Crosshair className="absolute -top-3.5 -left-3.5 hidden @md:block" />
                <Crosshair className="absolute -top-3.5 -right-3.5 hidden @md:block" />
                <Crosshair className="absolute -bottom-3.5 -left-3.5 hidden @md:block" />
                <Crosshair className="absolute -bottom-3.5 -right-3.5 hidden @md:block" />

                <div className="grid grid-cols-2 gap-2 @md:h-[135px] @md:grid-cols-[1.75fr_1fr_1fr] @md:gap-2.5 @3xl:h-[148px] @4xl:h-[175px] @5xl:h-[190px]">
                  {/* Card 1: Editorial Print / Packaging */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.22,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative col-span-2 h-[175px] overflow-hidden border border-white/10 bg-[#141416] @md:col-span-1 @md:h-full"
                  >
                    <img
                      src={ARTORA_IMAGES.showcasePrint}
                      alt="Monochrome editorial print and brand packaging"
                      className="h-full w-full object-cover grayscale contrast-115"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
                  </motion.div>

                  {/* Card 2: Sculptural 3D / Visual Identity */}
                  <motion.div
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.38,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="relative aspect-square overflow-hidden border border-white/10 bg-[#18181b] @md:aspect-auto @md:h-full"
                  >
                    <img
                      src={ARTORA_IMAGES.showcaseSculpt}
                      alt="Sculptural 3D minimal brand object"
                      className="h-full w-full object-cover grayscale contrast-125"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
                  </motion.div>

                  {/* Card 3: Accent CTA Tile (LETS COLLABORATE) */}
                  <motion.button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 48 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.75,
                      delay: 0.54,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative flex aspect-square flex-col justify-between overflow-hidden bg-primary p-3.5 text-left text-white transition-[filter] duration-300 hover:brightness-110 @md:aspect-auto @md:h-full @md:p-3 @4xl:p-4"
                  >
                    <div className="relative flex-1 w-full">
                      <motion.div
                        initial={
                          prefersReducedMotion ? false : { x: -84, y: 68 }
                        }
                        animate={{ x: 0, y: 0 }}
                        transition={{
                          duration: 0.75,
                          delay: 0.85,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="absolute top-0 right-0"
                      >
                        <ArrowUpRight
                          className="size-7 text-white/95 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 @4xl:size-9"
                          strokeWidth={1.35}
                        />
                      </motion.div>
                    </div>
                    <div className="text-[11px] font-normal leading-[1.2] tracking-[0.02em] text-white uppercase @4xl:text-[13px]">
                      {["START", "TOGETHER"].map((word, idx) => (
                        <span key={word} className="block overflow-hidden">
                          <motion.span
                            initial={
                              prefersReducedMotion
                                ? false
                                : { x: "-120%", opacity: 0 }
                            }
                            animate={{ x: "0%", opacity: 1 }}
                            transition={{
                              duration: 0.65,
                              delay: 1.45 + idx * 0.17,
                              ease: [0.22, 1, 0.36, 1],
                            }}
                            className="block"
                          >
                            {word}
                          </motion.span>
                        </span>
                      ))}
                    </div>
                  </motion.button>
                </div>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Sub-Hero Meta Row */}
        <div className="px-4 @md:px-8">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={
              prefersReducedMotion || brandsInView
                ? { opacity: 1 }
                : { opacity: 0 }
            }
            transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-[5px] pb-2.5 text-[9px] font-medium tracking-[0.06em] text-white/50 uppercase"
          >
            <span>200+ TEAMS RELY ON US</span>
            <a
              href="#artora-brands"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-white/80"
            >
              <span className="inline-flex size-3 items-center justify-center rounded-full border border-white/40 text-[7px]">
                ↓
              </span>
              <span>EXPLORE NOW</span>
            </a>
          </motion.div>
        </div>
      </section>

      {/* Brands Section: Slow Right-to-Left Infinite Marquee + Smooth Bottom Fade */}
      <section
        id="artora-brands"
        className="relative z-10 overflow-hidden"
        style={{
          background:
            "linear-gradient(180deg, #060607 0%, #1c1c1f 28%, #4b4b50 56%, #a6a6ab 80%, #f4f4f6 95%, #ffffff 100%)",
        }}
      >
        {/* Scrolling Logo Strip */}
        <motion.div
          ref={brandsRef}
          initial={
            prefersReducedMotion
              ? false
              : { borderColor: "rgba(255, 255, 255, 0)" }
          }
          animate={
            prefersReducedMotion || brandsInView
              ? { borderColor: "rgba(255, 255, 255, 0.06)" }
              : { borderColor: "rgba(255, 255, 255, 0)" }
          }
          transition={{ duration: 1.25, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden border-y border-white/[0.06]"
        >
          <motion.div
            className="flex w-max"
            animate={
              prefersReducedMotion
                ? undefined
                : { x: ["0%", "-50%"] }
            }
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 45,
                ease: "linear",
              },
            }}
          >
            {[0, 1].map((track) => (
              <div key={track} className="flex shrink-0">
                {ARTORA_BRANDS.map(({ name, Logo }, idx) => (
                  <div
                    key={`${track}-${name}`}
                    className="group relative flex h-16 w-[165px] shrink-0 cursor-pointer items-center justify-center overflow-hidden px-4 transition-colors duration-300 hover:bg-white/[0.02] @md:h-20 @md:w-[192px] @md:px-4 @4xl:h-24 @4xl:w-[280px] @4xl:px-6"
                  >
                    <motion.span
                      aria-hidden="true"
                      initial={prefersReducedMotion ? false : { opacity: 0 }}
                      animate={
                        prefersReducedMotion || brandsInView
                          ? { opacity: 1 }
                          : { opacity: 0 }
                      }
                      transition={{
                        duration: 1.25,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="pointer-events-none absolute inset-y-0 right-0 w-px bg-white/[0.06]"
                    />
                    <motion.div
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: 36, scale: 1.35 }
                      }
                      animate={
                        prefersReducedMotion || brandsInView
                          ? { opacity: 1, y: 0, scale: 1 }
                          : { opacity: 0, y: 36, scale: 1.35 }
                      }
                      transition={{
                        duration: 0.95,
                        delay: idx * 0.08,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="flex origin-center items-center justify-center gap-2.5 @4xl:gap-3.5"
                    >
                      <span className="opacity-90 transition-opacity duration-300 group-hover:opacity-100">
                        <Logo />
                      </span>
                      <span
                        className={cn(
                          "text-[15px] font-semibold tracking-[-0.02em] text-white/95 transition-colors group-hover:text-white @md:text-[16px] @4xl:text-[19px]",
                          generalSans.className,
                        )}
                      >
                        {name}
                      </span>
                    </motion.div>
                  </div>
                ))}
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Gradual Bottom Mist Fade (starts continuous container border-x from marquee bottom) */}
        <div
          aria-hidden="true"
          className="pointer-events-none relative h-10 w-full @md:h-12 @4xl:h-14"
        >
          <div className="h-full w-full px-4 @md:px-8">
            <div className="mx-auto h-full w-full max-w-[1440px] border-x border-[#808084]/[0.04]" />
          </div>
        </div>
      </section>

      </div>

      {/* Story + Services Sticky Overlap Stage */}
      <div
        ref={storyStageRef}
        className={cn(
          "relative bg-white",
          prefersReducedMotion ? "pb-0" : "pb-[960px] md:pb-[1080px]",
        )}
      >
        <div
          ref={storyStickyRef}
          className="sticky top-[10%] bg-white"
        >
          <div className="@container grid grid-cols-1">
      {/* Story Section (Light Editorial Canvas) */}
      <section
        id="artora-story"
        className={cn(
          "col-start-1 row-start-1 relative z-20 overflow-x-clip px-4 text-[#111113] @md:px-8",
          servicesActive ? "pointer-events-none" : "pointer-events-auto",
        )}
      >
        <div className="mx-auto w-full max-w-[1440px] border-x border-[#808084]/[0.04] px-[5px] pt-2 pb-12 @md:pt-3 @md:pb-16 @4xl:pt-4 @4xl:pb-20">
        {/* Upper Row: [01] Label + Prev Arrow | Hanging-Indent Two-Tone Statement + Next Arrow */}
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  opacity: storyTopOpacity,
                  filter: storyTopFilter,
                  scale: storyTopScale,
                }
          }
          className="grid grid-cols-1 gap-4 will-change-transform @lg:grid-cols-12 @lg:gap-6 @2xl:gap-10"
        >
          {/* Left Meta Column */}
          <div className="flex items-center justify-between @lg:col-span-3 @lg:flex-col @lg:items-start @lg:justify-start @lg:gap-7">
            <motion.span
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.78 }
              }
              animate={
                prefersReducedMotion || storyHeadlineInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.78 }
              }
              transition={{
                duration: 0.65,
                delay: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="inline-block w-fit origin-center text-[9px] font-medium tracking-[0.06em] text-[#111113]/75 uppercase @sm:text-[10px]"
            >
              [01]&nbsp;&nbsp;A CRAFT WORTH SHARING.
            </motion.span>

            <motion.button
              type="button"
              onClick={handlePrevStory}
              aria-label="Previous studio story"
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.78 }
              }
              animate={
                prefersReducedMotion || storyHeadlineInView
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.78 }
              }
              transition={{
                duration: 0.65,
                delay: 0.45,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="hidden h-5 w-9 origin-center cursor-pointer items-center justify-center rounded-full border border-[#111113]/20 text-[#111113]/75 transition-colors hover:border-[#111113]/50 hover:bg-[#111113]/[0.04] hover:text-[#111113] @lg:inline-flex"
            >
              <ArrowLeft className="size-3" strokeWidth={1.6} />
            </motion.button>
          </div>

          {/* Right Headline Column */}
          <div ref={storyHeadlineRef} className="@lg:col-span-9">
            <ArtoraStoryHeadline
              inView={storyHeadlineInView}
              prefersReducedMotion={prefersReducedMotion}
            />

            <div className="mt-4 flex items-center justify-end gap-2 @md:mt-6">
              <motion.button
                type="button"
                onClick={handlePrevStory}
                aria-label="Previous studio story"
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.78 }
                }
                animate={
                  prefersReducedMotion || storyHeadlineInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.78 }
                }
                transition={{
                  duration: 0.65,
                  delay: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-flex h-5 w-9 origin-center cursor-pointer items-center justify-center rounded-full border border-[#111113]/20 text-[#111113]/75 transition-colors hover:border-[#111113]/50 hover:bg-[#111113]/[0.04] hover:text-[#111113] @lg:hidden"
              >
                <ArrowLeft className="size-3" strokeWidth={1.6} />
              </motion.button>
              <motion.button
                type="button"
                onClick={handleNextStory}
                aria-label="Next studio story"
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.78 }
                }
                animate={
                  prefersReducedMotion || storyHeadlineInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.78 }
                }
                transition={{
                  duration: 0.65,
                  delay: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-flex h-5 w-9 origin-center cursor-pointer items-center justify-center rounded-full border border-[#111113]/20 text-[#111113]/75 transition-colors hover:border-[#111113]/50 hover:bg-[#111113]/[0.04] hover:text-[#111113]"
              >
                <ArrowRight className="size-3" strokeWidth={1.6} />
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Lower Row: Philosophy + SEE MORE | Barcode + Studio Team Photo */}
        <div
          ref={storyLowerRef}
          className="mt-6 grid grid-cols-1 gap-8 @lg:mt-8 @lg:grid-cols-12 @lg:items-end @lg:gap-[20px]"
        >
          {/* Left Philosophy Column (Bottom-Aligned) */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    opacity: storyLeftOpacity,
                    filter: storyLeftFilter,
                  }
            }
            className="order-2 flex flex-col justify-end will-change-transform @lg:order-1 @lg:col-span-3"
          >
            {/* Three Asterisks (staggered bottom-up) */}
            <div
              aria-hidden="true"
              className="mb-4 flex items-center gap-1 text-[18px] leading-none font-semibold"
            >
              {[
                { cls: "text-[#111113]/85", delay: 0 },
                { cls: "text-[#111113]/85", delay: 0.07 },
                { cls: "text-primary", delay: 0.14 },
              ].map((star, idx) => (
                <motion.span
                  key={idx}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={
                    prefersReducedMotion
                      ? { opacity: 1, y: 0 }
                      : storyLowerInView
                        ? { opacity: [0, 0.85, 1], y: [14, 4, 0] }
                        : { opacity: 0, y: 14 }
                  }
                  transition={{
                    duration: 0.75,
                    delay: star.delay,
                    times: [0, 0.48, 1],
                    ease: ["linear", "easeOut"],
                  }}
                  className={cn("inline-block", star.cls)}
                >
                  *
                </motion.span>
              ))}
            </div>

            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 120 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : storyLowerInView
                    ? { opacity: [0, 0.85, 1], y: [120, 36, 0] }
                    : { opacity: 0, y: 120 }
              }
              transition={{
                duration: 0.85,
                delay: 0.2,
                times: [0, 0.48, 1],
                ease: ["linear", "easeOut"],
              }}
              className="w-full text-[11.5px] leading-[1.58] text-[#55555a] @lg:pr-2"
            >
              We are a design studio driven by precision, fresh thinking, pure
              and restraint. Our belief is great work should feel natural.
            </motion.p>

            <motion.a
              href="#artora-services"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 120 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : storyLowerInView
                    ? { opacity: [0, 0.85, 1], y: [120, 36, 0] }
                    : { opacity: 0, y: 120 }
              }
              transition={{
                duration: 0.85,
                delay: 0.42,
                times: [0, 0.48, 1],
                ease: ["linear", "easeOut"],
              }}
              className="group mt-5 inline-flex w-fit items-center gap-2 text-[10px] font-semibold tracking-[0.06em] text-[#111113] uppercase transition-colors hover:text-primary"
            >
              <CornerDownRight
                className="size-3 text-primary transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.8}
              />
              <span>VIEW ALL</span>
            </motion.a>
          </motion.div>

          {/* Right Studio Photo Column (deep bottom-up with 70%/30% speed curve) */}
          <motion.div
            style={
              prefersReducedMotion
                ? undefined
                : {
                    opacity: storyPhotoOpacity,
                    filter: storyPhotoFilter,
                    scale: storyPhotoScale,
                  }
            }
            className="order-1 will-change-transform @lg:order-2 @lg:col-span-9"
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 120 }}
              animate={
                prefersReducedMotion
                  ? { opacity: 1, y: 0 }
                  : storyLowerInView
                    ? { opacity: [0, 0.85, 1], y: [120, 36, 0] }
                    : { opacity: 0, y: 120 }
              }
              transition={{
                duration: 0.85,
                times: [0, 0.48, 1],
                ease: ["linear", "easeOut"],
              }}
            >
            <div className="relative">
              {/* Vertical Barcode + 20-25° Stamp (positioned cleanly outside left edge of photo) */}
              <div className="hidden shrink-0 flex-col items-center gap-2 pt-0.5 @lg:absolute @lg:top-0 @lg:-left-7 @lg:flex">
                <VerticalBarcode />
                <span className="[writing-mode:vertical-rl] rotate-180 font-mono text-[8px] tracking-[0.08em] text-[#111113]/65">
                  24-26°
                </span>
              </div>

              {/* Main Studio Image */}
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-neutral-100 @md:aspect-[1.68/1]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentStory.badge}
                    src={currentStory.image}
                    alt={currentStory.alt}
                    initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.4 }}
                    animate={{ opacity: 1 }}
                    exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0.4 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full w-full object-cover grayscale contrast-105"
                  />
                </AnimatePresence>

                {/* Frosted Bottom-Right Pill Badge */}
                <div className="absolute right-3 bottom-3 rounded-full bg-white/70 px-3 py-1 text-[10px] font-medium tracking-[0.02em] text-[#111113] backdrop-blur-md @md:right-4 @md:bottom-4">
                  {currentStory.badge}
                </div>
              </div>
            </div>
            </motion.div>
          </motion.div>
        </div>
        </div>
      </section>

      {/* Our Services Section (overlaid above Story via higher z-index) */}
      <motion.section
        id="artora-services"
        style={
          prefersReducedMotion
            ? undefined
            : {
                opacity: servicesEnterOpacity,
                filter: servicesEnterFilter,
              }
        }
        className={cn(
          "col-start-1 row-start-1 relative z-30 overflow-x-clip bg-transparent will-change-transform text-[#111113]",
          servicesActive ? "pointer-events-auto" : "pointer-events-none",
        )}
      >
        <div className="relative z-30 px-4 @md:px-8">
          <div className="mx-auto w-full max-w-[1440px] border-x border-[#808084]/[0.04] px-[5px] pt-6 pb-10 @md:pt-10 @md:pb-14 @4xl:pt-12">
          {/* Top Header Row */}
          <div className="flex flex-col justify-between gap-4 @md:flex-row @md:items-start">
            <span className="text-[9px] font-medium tracking-[0.06em] text-[#111113]/75 uppercase @sm:text-[10px]">
              [02]&nbsp;&nbsp;CAPABILITIES
            </span>
            <motion.p
              initial={
                prefersReducedMotion ? false : { opacity: 0, scale: 0.78 }
              }
              animate={
                prefersReducedMotion || servicesRevealed
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.78 }
              }
              transition={{
                duration: 0.65,
                delay: 0.2,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="max-w-[300px] origin-center text-[11px] leading-[1.48] text-[#55555a] @md:text-right @sm:text-[11.5px]"
            >
              We build visual systems and modern interfaces with intent, uniting
              strategy and simplicity.
            </motion.p>
          </div>

          {/* Main 2-Column Services Layout */}
          <div className="mt-10 grid grid-cols-1 gap-8 @lg:mt-12 @lg:grid-cols-12 @lg:items-start @lg:gap-8">
            {/* Left Column: 4 Interactive Service Rows */}
            <div
              ref={servicesListRef}
              className="divide-y divide-[#808084]/[0.08] border-b border-[#808084]/[0.08] @lg:col-span-5"
            >
              {ARTORA_SERVICES.map((service, idx) => {
                const isActive = idx === activeServiceIdx;
                const flipCount = serviceFlipCounts[idx] ?? 0;
                const rowDelay = idx * 0.28;
                const titleContent = (
                  <>
                    {service.title}
                    <sup
                      className={cn(
                        "ml-2 font-mono text-[10px] font-medium tracking-[0.04em] transition-colors duration-200 @md:text-[11px]",
                        isActive
                          ? "text-primary"
                          : "text-[#8a8a90] group-hover:text-[#111113]/60",
                      )}
                    >
                      [{service.index}]
                    </sup>
                  </>
                );

                return (
                  <motion.button
                    key={service.id}
                    type="button"
                    onClick={() => {
                      setActiveServiceIdx(idx);
                      if (!prefersReducedMotion) triggerServiceFlip(idx);
                    }}
                    onMouseEnter={() => {
                      if (activeServiceIdx !== idx) {
                        setActiveServiceIdx(idx);
                        if (!prefersReducedMotion) triggerServiceFlip(idx);
                      }
                    }}
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, x: 48 }
                    }
                    animate={
                      prefersReducedMotion || servicesRevealed
                        ? { opacity: 1, x: 0 }
                        : { opacity: 0, x: 48 }
                    }
                    transition={{
                      duration: 0.55,
                      delay: rowDelay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className="group relative flex w-full cursor-pointer items-center gap-4 py-5 text-left transition-colors @md:gap-6 @md:py-7 @lg:py-8"
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-px origin-left scale-x-0 bg-[#111113] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                    <CornerDownRight
                      className={cn(
                        "size-4 shrink-0 transition-all duration-200",
                        isActive
                          ? "translate-x-0.5 text-primary"
                          : "text-[#111113]/35 group-hover:text-[#111113]/65",
                      )}
                      strokeWidth={1.7}
                    />
                    <span
                      className={cn(
                        "relative inline-block overflow-hidden text-[1.65rem] font-medium tracking-[-0.04em] leading-[1.08] transition-colors duration-200 @sm:text-[2rem] @lg:text-[clamp(1.75rem,3.1cqi,3rem)]",
                        generalSans.className,
                        isActive
                          ? "text-[#111113]"
                          : "text-[#8a8a90] group-hover:text-[#111113]/75",
                      )}
                    >
                      <AnimatePresence initial={false} mode="popLayout">
                        <motion.span
                          key={flipCount}
                          initial={
                            prefersReducedMotion
                              ? false
                              : { y: "110%", opacity: 0 }
                          }
                          animate={{ y: "0%", opacity: 1 }}
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { y: "-110%", opacity: 0 }
                          }
                          transition={{
                            duration: 0.85,
                            ease: [0.22, 1, 0.36, 1],
                          }}
                          className="block"
                        >
                          {titleContent}
                        </motion.span>
                      </AnimatePresence>
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Right Column: Dual Square Preview Images + Description + Tags */}
            <div className="@lg:col-span-6 @lg:col-start-7 @lg:pt-8">
              {/* 2 Side-by-Side Square Images: 1st-time staggered left + zoom-in; slide change slides over previous */}
              <div
                ref={servicesImagesRef}
                className="grid grid-cols-2 gap-3.5 @md:gap-4"
              >
                {currentService.images.map((img, i) => {
                  const prevImg = prevService.images[i];
                  const isTransitioning = prevServiceIdx !== activeServiceIdx;

                  return (
                    <motion.div
                      key={i}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, x: -72, scale: 0.25 }
                      }
                      animate={
                        prefersReducedMotion || servicesRevealed
                          ? { opacity: 1, x: 0, scale: 1 }
                          : { opacity: 0, x: -72, scale: 0.25 }
                      }
                      transition={{
                        duration: 1.3,
                        delay: (currentService.images.length - 1 - i) * 0.75,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="relative aspect-square origin-left overflow-hidden bg-neutral-100"
                    >
                      {isTransitioning && (
                        <img
                          src={prevImg.src}
                          alt={prevImg.alt}
                          className="absolute inset-0 z-0 h-full w-full object-cover"
                        />
                      )}
                      <motion.img
                        key={`${currentService.id}-${i}`}
                        src={img.src}
                        alt={img.alt}
                        initial={
                          prefersReducedMotion || !isTransitioning
                            ? { x: "0%" }
                            : { x: "-100%" }
                        }
                        animate={{ x: "0%" }}
                        transition={{
                          duration: prefersReducedMotion ? 0 : 0.6,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        onAnimationComplete={() => {
                          if (i === 0 && isTransitioning) {
                            setPrevServiceIdx(activeServiceIdx);
                          }
                        }}
                        className="absolute inset-0 z-10 h-full w-full object-cover"
                      />
                    </motion.div>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={currentService.id}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          opacity: 0,
                          y: -8,
                          filter: "blur(4px)",
                          transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
                        }
                  }
                >
                  {/* Description */}
                  <motion.p
                    initial={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 0, y: 28, filter: "blur(8px)" }
                    }
                    animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                    transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
                    className="mt-5 max-w-[540px] text-[11.5px] leading-[1.6] text-[#55555a] @sm:text-[12px]"
                  >
                    {currentService.description}
                  </motion.p>

                  {/* Pill Tags + Action Arrow (Liquid Glass) */}
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    {currentService.tags.map((tag, tagIdx) => (
                      <motion.span
                        key={tag}
                        initial={
                          prefersReducedMotion
                            ? { opacity: 1 }
                            : { opacity: 0, y: 24, filter: "blur(8px)" }
                        }
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{
                          duration: 0.65,
                          delay: 0.12 + tagIdx * 0.1,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="rounded-full border border-[#111113]/[0.03] bg-[#F7F7F8]/80 px-3.5 py-1.5 text-[10.5px] font-medium text-[#111113] backdrop-blur-md"
                      >
                        {tag}
                      </motion.span>
                    ))}
                    <motion.button
                      type="button"
                      onClick={() => setContactOpen(true)}
                      aria-label={`Inquire about ${currentService.title}`}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { opacity: 0, y: 24, filter: "blur(8px)" }
                      }
                      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                      transition={{
                        duration: 0.65,
                        delay: 0.12 + currentService.tags.length * 0.1,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full border border-[#111113]/[0.03] bg-[#F7F7F8]/80 text-[#111113] backdrop-blur-md transition-colors hover:border-primary hover:bg-primary hover:text-white"
                    >
                      <ArrowUpRight className="size-3.5" strokeWidth={1.7} />
                    </motion.button>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          </div>
        </div>
      </motion.section>
          </div>
        </div>
      </div>

      {/* Selected Work Section (Dark Asymmetric Showcase) */}
      <div className="@container">
      <section
        id="artora-work"
        className="relative z-10 overflow-x-clip bg-[#070708] text-white"
      >
        {/* Continuous Container Left & Right Guide Borders */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 px-4 @md:px-8"
        >
          <div className="mx-auto h-full w-full max-w-[1440px] border-x border-[#808084]/[0.04]" />
        </div>
        {/* Top Background Image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-16 z-0 h-96 w-full overflow-hidden @md:-top-24 @md:h-[460px] @4xl:-top-32 @4xl:h-[540px]"
        >
          <img
            src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796798580/1-1796798579675.jpg"
            alt=""
            className="h-full w-full object-cover object-top select-none"
          />
          <div
            className="absolute inset-x-0 bottom-0 h-20"
            style={{
              background:
                "linear-gradient(180deg, rgba(7,7,8,0) 0%, #070708 100%)",
            }}
          />
        </div>

        <div className="relative z-10 px-4 @md:px-8">
          <div className="mx-auto w-full max-w-[1440px] px-[5px] pt-24 pb-[200px] @md:pt-32 @md:pb-[260px] @4xl:pt-40 @4xl:pb-[300px]">
          {/* Row 1: [03] CURATED ARCHIVE (Left) & 24-26° + Barcode (Right) */}
          <div ref={workHeaderRef}>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 72 }}
              animate={
                prefersReducedMotion || workHeaderInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 72 }
              }
              transition={{
                duration: 1.25,
                ease: [0.1, 0.9, 0.2, 1],
              }}
              className="flex items-center justify-between"
            >
              <span className="text-[9px] font-medium tracking-[0.06em] text-white/85 uppercase @sm:text-[10px]">
                [03]&nbsp;&nbsp;CURATED ARCHIVE
              </span>
              <div className="flex items-center gap-2 @4xl:gap-2.5">
                <span className="font-mono text-[8px] tracking-[0.08em] text-white/80">
                  24-26°
                </span>
                <HorizontalBarcode />
              </div>
            </motion.div>

            {/* Row 2: Headline + Statement & VIEW ALL */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 72 }}
              animate={
                prefersReducedMotion || workHeaderInView
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 72 }
              }
              transition={{
                duration: 1.25,
                delay: 0.08,
                ease: [0.1, 0.9, 0.2, 1],
              }}
              className="mt-5 grid grid-cols-1 gap-5 @md:mt-6 @md:grid-cols-12 @md:items-start @md:gap-6"
            >
              <div className="@md:col-span-6 @md:col-start-1">
                <h2
                  className={cn(
                    "text-[1.5rem] font-medium tracking-[-0.038em] leading-[1.08] text-white @sm:text-[1.75rem] @md:text-right @md:text-[1.4rem] @3xl:text-[1.75rem] @4xl:text-[clamp(1.75rem,3cqi,2.85rem)]",
                    generalSans.className,
                  )}
                >
                  Great Craft Never Ages
                  <br />
                  It Grows With You.
                </h2>
              </div>

              <div className="@md:col-span-4 @md:col-start-8 @md:pt-1">
                <div className="max-w-[260px] @md:max-w-[220px]">
                  <p className="text-[11px] leading-[1.52] text-white/65 @md:text-[9.5px] @3xl:text-[10px] @4xl:text-[11px]">
                    Each engagement goes beyond pixels, it&apos;s an idea brought
                    to life.
                  </p>
                  <a
                    href="#artora-hero"
                    className="group mt-3 inline-flex items-center gap-2 text-[10px] font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:text-primary @md:mt-3.5 @md:text-[9px] @4xl:text-[10px]"
                  >
                    <CornerDownRight
                      className="size-3 text-primary transition-transform duration-200 group-hover:translate-x-0.5"
                      strokeWidth={1.8}
                    />
                    <span>VIEW ALL</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Staggered Asymmetric Portfolio Grid (scaled proportionally on md/tablet to match large desktop) */}
          <div className="mt-10 grid grid-cols-1 gap-10 @md:mt-12 @md:grid-cols-12 @md:items-start @md:gap-6 @4xl:mt-16 @4xl:gap-10">
            {/* Left Column (Sonnet Poster spans down to ~50% of Fibespace; E-Commerce starts near bottom of Fibespace image) */}
            <div className="flex flex-col gap-10 @md:col-span-6 @md:gap-[140px] @3xl:gap-[178px] @4xl:gap-[238px]">
              <ArtoraProjectCard
                project={ARTORA_WORK_LEFT[0]}
                onInquire={() => setContactOpen(true)}
                scrollOffset={0}
                className="@md:w-[66%] @4xl:w-[66%]"
              />
              <ArtoraProjectCard
                project={ARTORA_WORK_LEFT[1]}
                onInquire={() => setContactOpen(true)}
                scrollOffset={0.04}
                className="@md:ml-[12%] @md:w-[54%] @3xl:ml-[14%] @3xl:w-[52%] @4xl:ml-[16%] @4xl:w-[50%]"
              />
            </div>

            {/* Right Column (Audio Companion App + Norden Identity + Optic Analog with equal vertical gaps) */}
            <div className="flex flex-col gap-10 @md:col-span-6 @md:mt-5 @md:gap-[65px] @3xl:mt-6 @3xl:gap-[82px] @4xl:mt-8 @4xl:gap-[117px]">
              <ArtoraProjectCard
                project={ARTORA_WORK_RIGHT[0]}
                onInquire={() => setContactOpen(true)}
                scrollOffset={0.15}
                className="@md:ml-4 @md:w-[66%] @4xl:ml-5 @4xl:w-[66%]"
              />
              <ArtoraProjectCard
                project={ARTORA_WORK_RIGHT[1]}
                onInquire={() => setContactOpen(true)}
                scrollOffset={0.14}
                className="@md:-ml-[15%] @md:w-[54%] @3xl:w-[52%] @4xl:-ml-[15%] @4xl:w-[50%]"
              />
              <ArtoraProjectCard
                project={ARTORA_WORK_RIGHT[2]}
                onInquire={() => setContactOpen(true)}
                scrollOffset={0.14}
                className="@md:ml-4 @md:w-[66%] @4xl:ml-5 @4xl:w-[66%]"
              />
            </div>
          </div>
          </div>
        </div>

        {/* Bottom Dark-to-White Mist Fade (starts high behind lower cards and melts into white) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 h-[257px] w-full @md:h-[327px] @4xl:h-[377px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(7,7,8,0) 0%, #0e0e10 12%, #1c1c20 24%, #323237 36%, #525258 48%, #78787f 60%, #a3a3aa 72%, #cfcfd4 84%, #ededef 93%, #ffffff 100%)",
          }}
        />
      </section>

      {/* What Clients Say Section */}
      <section
        id="artora-testimonials"
        className="relative bg-white text-[#111113]"
      >
        <div className="px-4 @md:px-8">
          <div className="mx-auto w-full max-w-[1440px] border-x border-[#808084]/[0.04] px-[5px] pt-2 pb-6 @md:pt-3 @md:pb-8 @4xl:pb-9">
          <div className="grid grid-cols-1 gap-8 @lg:grid-cols-12 @lg:items-start @lg:gap-6">
            {/* Left Column: [04] Label + Portrait Card */}
            <div className="flex flex-col gap-6 @lg:col-span-4 @lg:gap-12">
              <motion.span
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.78 }
                }
                animate={
                  prefersReducedMotion || testimonialInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.78 }
                }
                transition={{
                  duration: 0.65,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block w-fit origin-center text-[9px] font-medium tracking-[0.06em] text-[#111113]/75 uppercase @sm:text-[10px]"
              >
                [04]&nbsp;&nbsp;CLIENT VOICES
              </motion.span>

              <motion.div
                initial={
                  prefersReducedMotion
                    ? false
                    : { opacity: 0, x: -32, filter: "blur(10px)" }
                }
                animate={
                  prefersReducedMotion || testimonialInView
                    ? { opacity: 1, x: 0, filter: "blur(0px)" }
                    : { opacity: 0, x: -32, filter: "blur(10px)" }
                }
                transition={{
                  duration: 0.85,
                  delay: 0.25,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-full max-w-[175px] @sm:max-w-[190px] @5xl:ml-[24%]"
              >
                <div className="mb-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={handlePrevTestimonial}
                    aria-label="Previous client testimonial"
                    className="inline-flex h-5 w-9 cursor-pointer items-center justify-center rounded-full border border-[#111113]/20 text-[#111113]/75 transition-colors hover:border-[#111113]/50 hover:bg-[#111113]/[0.04] hover:text-[#111113]"
                  >
                    <ArrowLeft className="size-3" strokeWidth={1.6} />
                  </button>
                  <span
                    aria-hidden="true"
                    className="font-mono text-[10px] text-[#111113]/45"
                  >
                    +
                  </span>
                </div>

                <div className="aspect-square w-full overflow-hidden bg-neutral-100">
                  <AnimatePresence mode="wait">
                    <motion.img
                      key={currentTestimonial.author}
                      src={currentTestimonial.image}
                      alt={currentTestimonial.alt}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0.4 }}
                      animate={{ opacity: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0.4 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </div>

                <div className="mt-2 flex items-center justify-between text-[8.5px] font-medium tracking-[0.06em] text-[#111113]/65 uppercase">
                  <span>VERIFIED PARTNER</span>
                  <span>{currentTestimonial.year}</span>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Quote + Author | Stationary Avatar Stack + Next Button */}
            <div
              ref={testimonialRef}
              className="flex flex-col justify-between @lg:col-span-8"
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentTestimonial.author}
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                >
                  <ArtoraTestimonialQuote
                    quote={currentTestimonial.quote}
                    inView={testimonialInView}
                    prefersReducedMotion={prefersReducedMotion}
                    onLineCountChange={setQuoteLineCount}
                  />
                </motion.div>
              </AnimatePresence>

              {/* Bottom Meta Row: Animated Author | Stationary Avatar Proof | Stationary Next Arrow */}
              <div className="mt-10 flex flex-wrap items-start justify-between gap-6 @md:mt-16">
                <div className="min-w-[165px] overflow-hidden @sm:min-w-[185px]">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentTestimonial.author}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1, x: 0 }
                          : { opacity: 0, x: -48 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1, x: 0 }
                          : testimonialInView
                            ? { opacity: 1, x: 0 }
                            : { opacity: 0, x: -48 }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { opacity: 0 }
                      }
                      transition={{
                        duration: 0.95,
                        delay: testimonialInView
                          ? quoteLineCount * 0.35 + 0.15
                          : 0,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="inline-block text-[15px] font-medium text-[#55555a] @sm:text-[17px]"
                    >
                      — {currentTestimonial.author}
                    </motion.span>
                  </AnimatePresence>
                </div>

                <motion.div
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.78 }
                  }
                  animate={
                    prefersReducedMotion || testimonialInView
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.78 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: 0.5,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex w-fit origin-center flex-col items-start gap-2"
                >
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {ARTORA_AVATARS.map((avatar) => (
                        <div
                          key={avatar.name}
                          className="size-6 overflow-hidden rounded-full border border-white bg-neutral-200 ring-1 ring-black/10"
                        >
                          <img
                            src={avatar.src}
                            alt={avatar.alt}
                            className="h-full w-full object-cover"
                          />
                        </div>
                      ))}
                    </div>
                    <span className="text-[10px] font-semibold text-[#111113]">
                      +1K
                    </span>
                  </div>
                  <p className="text-[10px] leading-[1.45] text-[#6e6e73]">
                    They stayed not just for visuals,
                    <br />
                    We&apos;re here whenever you&apos;re set.
                  </p>
                </motion.div>

                <button
                  type="button"
                  onClick={handleNextTestimonial}
                  aria-label="Next client testimonial"
                  className="inline-flex h-5 w-9 cursor-pointer items-center justify-center self-end rounded-full border border-[#111113]/20 text-[#111113]/75 transition-colors hover:border-[#111113]/50 hover:bg-[#111113]/[0.04] hover:text-[#111113]"
                >
                  <ArrowRight className="size-3" strokeWidth={1.6} />
                </button>
              </div>
            </div>
          </div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="border-t border-[#808084]/[0.08]" />

        {/* Agency Milestones Section */}
        <div
          id="artora-milestones"
          ref={milestonesRef}
          className="px-4 @md:px-8"
        >
          <div className="mx-auto w-full max-w-[1440px] border-x border-[#808084]/[0.04] px-[5px] py-10 @md:py-12 @4xl:py-14">
          <div className="grid grid-cols-1 gap-8 @lg:grid-cols-12 @lg:items-start @lg:gap-6">
            <div className="@lg:col-span-4">
              <motion.span
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.78 }
                }
                animate={
                  prefersReducedMotion || milestonesInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.78 }
                }
                transition={{
                  duration: 0.65,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block w-fit origin-center text-[9px] font-medium tracking-[0.06em] text-[#111113]/75 uppercase @sm:text-[10px]"
              >
                [05]&nbsp;&nbsp;STUDIO METRICS
              </motion.span>
            </div>

            <div className="grid grid-cols-2 gap-8 @md:grid-cols-4 @md:gap-6 @lg:col-span-8">
              {ARTORA_MILESTONES.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={
                    prefersReducedMotion ? false : { opacity: 0, scale: 0.78 }
                  }
                  animate={
                    prefersReducedMotion || milestonesInView
                      ? { opacity: 1, scale: 1 }
                      : { opacity: 0, scale: 0.78 }
                  }
                  transition={{
                    duration: 0.65,
                    delay: 0.15 + idx * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="origin-center"
                >
                  <div
                    className={cn(
                      "text-[2rem] font-medium tracking-[-0.04em] leading-none text-[#111113] @sm:text-[2.35rem] @lg:text-[clamp(2rem,3cqi,2.9rem)]",
                      generalSans.className,
                    )}
                  >
                    <MilestoneCounter
                      target={stat.target}
                      padZero={stat.padZero}
                      prefersReducedMotion={prefersReducedMotion}
                      inView={milestonesInView}
                      delay={0.15 + idx * 0.08}
                    />
                    <sup className="ml-0.5 text-[0.58em] font-semibold text-primary">
                      {stat.suffix}
                    </sup>
                  </div>
                  <p className="mt-2.5 text-[10px] text-[#6e6e73] @sm:text-[11px]">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
          </div>
        </div>

        {/* Pricing Plan Section */}
        <div id="artora-pricing" className="relative z-20 px-4 @md:px-8">
          <div className="mx-auto w-full max-w-[1440px] border-x border-[#808084]/[0.04] px-[5px] pt-10 pb-[214px] @md:pt-14 @md:pb-[230px] @4xl:pt-16 @4xl:pb-[246px]">
          {/* Upper Header Grid */}
          <div
            ref={pricingHeaderRef}
            className="grid grid-cols-1 gap-8 @lg:grid-cols-12 @lg:items-start @lg:gap-6"
          >
            {/* Left Column: [06] PRICING PLAN + Avatar Proof */}
            <div className="flex flex-col justify-between gap-6 @lg:col-span-4 @lg:gap-12">
              <motion.span
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.78 }
                }
                animate={
                  prefersReducedMotion || pricingHeaderInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.78 }
                }
                transition={{
                  duration: 0.65,
                  delay: 0.15,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block w-fit origin-center text-[9px] font-medium tracking-[0.06em] text-[#111113]/75 uppercase @sm:text-[10px]"
              >
                [06]&nbsp;&nbsp;ENGAGEMENT TIERS
              </motion.span>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.78 }
                }
                animate={
                  prefersReducedMotion || pricingHeaderInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.78 }
                }
                transition={{
                  duration: 0.65,
                  delay: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-fit origin-center"
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex -space-x-2">
                    {ARTORA_AVATARS.map((avatar) => (
                      <div
                        key={avatar.name}
                        className="size-6 overflow-hidden rounded-full border border-white bg-neutral-200 ring-1 ring-black/10"
                      >
                        <img
                          src={avatar.src}
                          alt={avatar.alt}
                          className="h-full w-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  <div className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#111113]">
                    <Star className="size-3 fill-primary text-primary" />
                    <span>
                      4.9<span className="font-normal text-[#6e6e73]">/5</span>
                    </span>
                  </div>
                </div>
                <p className="mt-2.5 text-[10.5px] leading-[1.5] text-[#6e6e73]">
                  Backed by founders globally
                  <br />
                  your brand deserves to shine.
                </p>
              </motion.div>
            </div>

            {/* Right Column: Headline + Billing Toggle */}
            <div className="@lg:col-span-8">
              <h2
                className={cn(
                  "text-[1.45rem] font-medium tracking-[-0.038em] leading-[1.09] text-[#111113] @sm:text-[1.75rem] @md:text-[1.95rem] @lg:text-[clamp(1.6rem,2.85cqi,2.75rem)]",
                  generalSans.className,
                )}
              >
                <span className="block">Craft, Tailored to Your Pace,</span>
                <span className="block overflow-hidden">
                  <motion.span
                    className="block"
                    initial={
                      prefersReducedMotion ? false : { y: "100%", opacity: 0 }
                    }
                    animate={
                      prefersReducedMotion || pricingHeaderInView
                        ? { y: "0%", opacity: 1 }
                        : { y: "100%", opacity: 0 }
                    }
                    transition={{
                      duration: 0.6,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    Always Ready When You Need.
                  </motion.span>
                </span>
              </h2>

              <motion.div
                initial={
                  prefersReducedMotion ? false : { opacity: 0, scale: 0.78 }
                }
                animate={
                  prefersReducedMotion || pricingHeaderInView
                    ? { opacity: 1, scale: 1 }
                    : { opacity: 0, scale: 0.78 }
                }
                transition={{
                  duration: 0.65,
                  delay: 0.58,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="w-fit origin-center"
              >
                <p className="mt-3 text-[11px] text-[#6e6e73] @sm:text-[12px]">
                  Select a single-scope sprint or a monthly partnership.
                </p>

                {/* Monthly / Yearly Toggle */}
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setBillingCycle("monthly")}
                    className={cn(
                      "cursor-pointer text-[11px] transition-colors",
                      billingCycle === "monthly"
                        ? "font-semibold text-[#111113]"
                        : "font-medium text-[#6e6e73] hover:text-[#111113]",
                    )}
                  >
                    Monthly
                  </button>

                  <button
                    type="button"
                    role="switch"
                    aria-checked={billingCycle === "yearly"}
                    aria-label="Toggle annual billing"
                    onClick={() =>
                      setBillingCycle((prev) =>
                        prev === "monthly" ? "yearly" : "monthly",
                      )
                    }
                    className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full bg-primary p-1 transition-colors"
                  >
                    <motion.span
                      layout
                      transition={
                        prefersReducedMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 500, damping: 32 }
                      }
                      className={cn(
                        "block size-4 rounded-full bg-white shadow-sm",
                        billingCycle === "yearly" ? "ml-auto" : "mr-auto",
                      )}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => setBillingCycle("yearly")}
                    className={cn(
                      "cursor-pointer text-[11px] transition-colors",
                      billingCycle === "yearly"
                        ? "font-semibold text-[#111113]"
                        : "font-medium text-[#6e6e73] hover:text-[#111113]",
                    )}
                  >
                    Annual
                  </button>

                  <span className="inline-flex items-center gap-1 rounded-full bg-primary/12 px-2.5 py-1 text-[9.5px] font-medium text-primary">
                    <Tag className="size-2.5" strokeWidth={2} />
                    <span>Save 20%</span>
                  </span>
                </div>
              </motion.div>
            </div>
          </div>

          {/* 3-Column Pricing Cards Grid */}
          <div
            ref={pricingCardsRef}
            className="mt-10 grid grid-cols-1 gap-4 @md:grid-cols-3 @md:gap-5 @4xl:mt-12"
          >
            {ARTORA_PRICING_PLANS.map((plan, idx) => {
              const isDark = plan.featured;
              const targetAmount =
                billingCycle === "yearly"
                  ? plan.yearlyAmount
                  : plan.monthlyAmount;

              return (
                <motion.div
                  key={plan.id}
                  initial={
                    prefersReducedMotion ? false : { y: 220, opacity: 0 }
                  }
                  animate={
                    prefersReducedMotion || pricingCardsInView
                      ? { y: 0, opacity: 1 }
                      : { y: 220, opacity: 0 }
                  }
                  transition={{
                    duration: 1.25,
                    delay: idx * 0.28,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  style={isDark ? undefined : { backgroundColor: "#F7F7F7" }}
                  className={cn(
                    "relative flex flex-col justify-between overflow-hidden p-5 @lg:p-6",
                    isDark
                      ? "bg-[#09090b] text-white shadow-xl"
                      : "bg-[#F7F7F7] text-[#111113]",
                  )}
                >
                  {/* Hero background image (right-side glossy fold) on featured STUDIO card */}
                  {isDark && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 overflow-hidden"
                    >
                      <img
                        src={ARTORA_IMAGES.heroBg}
                        alt=""
                        className="h-full w-full object-cover object-right opacity-90"
                      />
                      <div
                        className="absolute inset-0"
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(9,9,11,0.65) 0%, rgba(9,9,11,0.12) 60%, rgba(9,9,11,0.25) 100%)",
                        }}
                      />
                    </div>
                  )}

                  <div className="relative z-10">
                    {/* Top Row: Badge(s) + Index & Barcode */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "rounded-full px-3 py-1 text-[9px] font-semibold tracking-[0.06em] uppercase",
                            isDark
                              ? "bg-white/10 text-white"
                              : "bg-gradient-to-b from-white to-[#EBEBEB] text-[#111113] shadow-[0_2px_8px_rgba(17,17,19,0.06),inset_0_1px_1px_rgba(255,255,255,1),inset_0_-1px_2px_rgba(17,17,19,0.06)] backdrop-blur-md",
                          )}
                        >
                          {plan.badge}
                        </span>
                        {plan.popularBadge && (
                          <span className="rounded-full border border-primary/25 bg-primary/15 px-2.5 py-1 text-[9px] font-medium text-primary">
                            {plan.popularBadge}
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-2">
                        <span
                          className={cn(
                            "font-mono text-[8px] tracking-[0.06em]",
                            isDark ? "text-white/55" : "text-[#6e6e73]",
                          )}
                        >
                          {plan.index}
                        </span>
                        <HorizontalBarcode dark={!isDark} />
                      </div>
                    </div>

                    {/* Price / Title */}
                    <div className="mt-7 flex items-baseline gap-1.5">
                      <span
                        className={cn(
                          "text-[1.75rem] font-medium tracking-[-0.035em] leading-none @lg:text-[2.15rem]",
                          generalSans.className,
                        )}
                      >
                        {plan.fixedTitle ? (
                          plan.fixedTitle
                        ) : (
                          <PriceCounter
                            amount={targetAmount ?? 0}
                            prefersReducedMotion={prefersReducedMotion}
                          />
                        )}
                      </span>
                      {plan.period && (
                        <span
                          className={cn(
                            "text-[10.5px]",
                            isDark ? "text-white/55" : "text-[#6e6e73]",
                          )}
                        >
                          {plan.period}
                        </span>
                      )}
                    </div>

                    {/* Description */}
                    <p
                      className={cn(
                        "mt-2 text-[11px] leading-[1.45]",
                        isDark ? "text-white/60" : "text-[#6e6e73]",
                      )}
                    >
                      {plan.description}
                    </p>

                    {/* Divider */}
                    <div
                      className={cn(
                        "my-6 border-t",
                        isDark ? "border-white/10" : "border-[#EBEBEB]",
                      )}
                    />

                    {/* What's Included */}
                    <p
                      className={cn(
                        "text-[10px] font-medium",
                        isDark ? "text-white/65" : "text-[#6e6e73]",
                      )}
                    >
                      What&apos;s Included :
                    </p>
                    <ul className="mt-3.5 space-y-2.5">
                      {plan.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-center gap-2.5 text-[11px]"
                        >
                          <span
                            className={cn(
                              "flex size-3.5 shrink-0 items-center justify-center rounded-full",
                              isDark
                                ? "bg-white text-[#09090b]"
                                : "bg-[#111113] text-white",
                            )}
                          >
                            <Check className="size-2.5" strokeWidth={2.5} />
                          </span>
                          <span
                            className={
                              isDark ? "text-white/85" : "text-[#3a3a3f]"
                            }
                          >
                            {feat}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom CTA */}
                  <button
                    type="button"
                    onClick={() => setContactOpen(true)}
                    className={cn(
                      "relative z-10 mt-8 inline-flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 text-[10px] font-semibold tracking-[0.06em] uppercase transition-colors",
                      isDark
                        ? "bg-white text-[#09090b] hover:bg-primary hover:text-white"
                        : "bg-[#0d0d0f] text-white hover:bg-primary",
                    )}
                  >
                    <span>{plan.ctaLabel}</span>
                    <ArrowUpRight className="size-3" strokeWidth={1.8} />
                  </button>
                </motion.div>
              );
            })}
          </div>
          </div>
        </div>
      </section>

      {/* Footer Section */}
      <footer
        id="artora-footer"
        className="relative z-10 overflow-x-clip bg-white text-white"
      >
        {/* Continuous Container Left & Right Guide Borders */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-20 px-4 @md:px-8"
        >
          <div className="mx-auto h-full w-full max-w-[1440px] border-x border-[#808084]/[0.04]" />
        </div>

        {/* Black Footer Background (starts at top of Overview / Dribbble) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[54px] bottom-0 z-0 bg-[#050506] @md:top-[63px]"
        />

        {/* Footer Background Image */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[54px] bottom-0 z-[5] overflow-hidden border-t-2 border-red-500 @md:top-[63px]"
        >
          <img
            src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796801076/2-1796801074637.jpg"
            alt=""
            className="h-full w-full object-cover object-right-bottom opacity-60"
          />
        </div>

        {/* Top Mist Transition Image (bottom edge shifted 15px up from Reviews bottom, extending upward) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-[177px] z-[5] @md:top-[193px]"
        >
          <div className="absolute inset-x-0 bottom-0 h-80 w-full overflow-hidden @md:h-[420px] @4xl:h-[500px]">
            <img
              src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796798580/1-1796798579675.jpg"
              alt=""
              className="h-full w-full object-cover object-top select-none"
            />
          </div>
        </div>

        <div className="relative z-30 px-4 @md:px-8">
          <div className="mx-auto w-full max-w-[1440px] px-[5px] pt-6 pb-8 @md:pt-8 @md:pb-10">
          {/* Upper Footer: 3 Navigation Columns + Vision Email CTA */}
          <div className="grid grid-cols-1 gap-10 @lg:grid-cols-12 @lg:items-start @lg:gap-8">
            {/* Left 3 Columns */}
            <div
              ref={footerNavRef}
              className="grid grid-cols-2 gap-8 @sm:grid-cols-3 @lg:col-span-6"
            >
              {ARTORA_FOOTER_COLUMNS.map((col, colIdx) => (
                <div key={col.title}>
                  <p className="text-[9px] font-medium tracking-[0.06em] text-white/55 uppercase @sm:text-[10px]">
                    {col.title}
                  </p>
                  <ul className="mt-4 space-y-2.5 text-[13px] @md:text-[14px]">
                    {col.links.map((link, linkIdx) => (
                      <motion.li
                        key={link.label}
                        initial={
                          prefersReducedMotion ? false : { y: 90, opacity: 0 }
                        }
                        animate={
                          prefersReducedMotion || footerNavInView
                            ? { y: 0, opacity: 1 }
                            : { y: 90, opacity: 0 }
                        }
                        transition={{
                          duration: 0.95,
                          delay: colIdx * 0.08 + linkIdx * 0.07,
                          ease: [0.08, 0.92, 0.14, 1],
                        }}
                      >
                        <a
                          href={link.href}
                          className="text-white/85 transition-colors hover:text-primary"
                        >
                          {link.label}
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Right Email CTA Column */}
            <div
              ref={footerCtaRef}
              className="@lg:col-span-6 @lg:flex @lg:flex-col @lg:items-end"
            >
              <div className="flex flex-col items-start">
                <motion.p
                initial={prefersReducedMotion ? false : { x: 80, opacity: 0 }}
                animate={
                  prefersReducedMotion || footerCtaInView
                    ? { x: 0, opacity: 1 }
                    : { x: 80, opacity: 0 }
                }
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="text-[9px] font-medium tracking-[0.06em] text-white/55 uppercase @sm:text-[10px]"
              >
                LET&apos;S SHAPE YOUR NEXT LAUNCH
              </motion.p>
              <motion.a
                href="mailto:contact@artorastudio.co"
                onClick={(e) => {
                  e.preventDefault();
                  setContactOpen(true);
                }}
                initial={prefersReducedMotion ? false : { x: 100, opacity: 0 }}
                animate={
                  prefersReducedMotion || footerCtaInView
                    ? { x: 0, opacity: 1 }
                    : { x: 100, opacity: 0 }
                }
                transition={{
                  duration: 0.6,
                  delay: 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "group relative mt-3 inline-block pb-1.5 text-[1.45rem] font-medium tracking-[-0.035em] text-white transition-colors hover:text-primary @sm:text-[1.85rem] @lg:text-[clamp(1.6rem,2.4cqi,2.25rem)]",
                  generalSans.className,
                )}
              >
                <span>contact@artorastudio.co</span>
                <motion.span
                  aria-hidden="true"
                  initial={prefersReducedMotion ? { scaleX: 1 } : { scaleX: 0 }}
                  animate={
                    prefersReducedMotion || footerCtaInView
                      ? { scaleX: 1 }
                      : { scaleX: 0 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : {
                          duration: 0.7,
                          delay: 0.5,
                          ease: [0.22, 1, 0.36, 1],
                        }
                  }
                  className="absolute right-0 bottom-0 left-0 h-[1px] origin-left bg-white/75 transition-colors group-hover:bg-primary"
                />
              </motion.a>
              </div>
            </div>
          </div>

          {/* Mid-Footer Meta Row */}
          <div className="mt-14 flex items-center justify-between @md:mt-20">
            <span className="font-mono text-[9px] text-white/55">
              {"// Shaping Ideas Into Enduring Form."}
            </span>
            <div className="flex items-center gap-2.5">
              <span className="font-mono text-[8px] tracking-[0.08em] text-white/60">
                24-26°
              </span>
              <HorizontalBarcode />
            </div>
          </div>
          </div>
        </div>

        {/* Hairline Divider */}
        <div className="relative z-10 border-t border-white/10" />

        {/* Lower Footer Brand, Address, Hours, Scroll-Up & Copyright */}
        <div ref={footerBottomRef} className="relative z-10 px-4 @md:px-8">
          <div className="mx-auto w-full max-w-[1440px] px-[5px] pt-8 pb-6 @md:pt-10 @md:pb-8">
          <motion.div
            initial={prefersReducedMotion ? false : { y: 64, opacity: 0 }}
            animate={
              prefersReducedMotion || footerBottomInView
                ? { y: 0, opacity: 1 }
                : { y: 64, opacity: 0 }
            }
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 gap-6 @sm:grid-cols-2 @lg:grid-cols-12 @lg:items-center"
          >
            {/* Wordmark */}
            <div className="@lg:col-span-4">
              <a
                href="#artora-hero"
                className={cn(
                  "inline-flex items-start gap-0.5 text-[2rem] font-extrabold tracking-[-0.04em] leading-none text-white uppercase @md:text-[2.35rem]",
                  generalSans.className,
                )}
              >
                <span>ARTORA</span>
                <span className="mt-0.5 text-[10px] font-semibold tracking-normal text-white/75">
                  ®
                </span>
              </a>
            </div>

            {/* Address */}
            <div className="text-[9.5px] leading-[1.6] tracking-[0.04em] text-white/70 uppercase @lg:col-span-3">
              812 MERCER STREET SUITE 4B
              <br />
              AUSTIN, 78701
            </div>

            {/* Working Hours */}
            <div className="text-[9.5px] leading-[1.6] tracking-[0.04em] text-white/70 uppercase @lg:col-span-3">
              MONDAY - FRIDAY
              <br />
              09.00 AM – 18.00 PM
            </div>

            {/* Scroll To Top Button */}
            <div className="flex @sm:justify-end @lg:col-span-2">
              <a
                href="#artora-hero"
                aria-label="Scroll back to top"
                className="inline-flex size-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.08] text-white/85 transition-colors hover:border-primary hover:bg-primary hover:text-white"
              >
                <ArrowUp className="size-3.5" strokeWidth={1.7} />
              </a>
            </div>
          </motion.div>

          {/* Bottom Copyright Row */}
          <motion.div
            initial={prefersReducedMotion ? false : { y: 48, opacity: 0 }}
            animate={
              prefersReducedMotion || footerBottomInView
                ? { y: 0, opacity: 1 }
                : { y: 48, opacity: 0 }
            }
            transition={{
              duration: 0.65,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-10 flex flex-wrap items-center justify-between gap-3 text-[9.5px] text-white/55"
          >
            <span>© 2026 artorastudio, All rights reserved</span>
            <div className="flex items-center gap-6">
              <a
                href="#artora-footer"
                className="transition-colors hover:text-white"
              >
                Terms of Service
              </a>
              <a
                href="#artora-footer"
                className="transition-colors hover:text-white"
              >
                Privacy Notice
              </a>
            </div>
          </motion.div>
          </div>
        </div>
      </footer>
      </div>

      {/* Lightweight Interactive Collaboration Modal */}
      <AnimatePresence>
        {contactOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setContactOpen(false)}
            className="absolute inset-0 z-40 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm border border-white/15 bg-[#0b0b0d] p-5 text-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="text-[11px] font-semibold tracking-[0.08em] text-white/75 uppercase">
                  [ START A PROJECT ]
                </span>
                <button
                  type="button"
                  onClick={() => setContactOpen(false)}
                  aria-label="Close modal"
                  className="text-white/60 transition-colors hover:text-white"
                >
                  <X className="size-4" />
                </button>
              </div>
              <p className="mt-4 text-[13px] leading-relaxed text-white/70">
                Tell us about your brand, product, or campaign. Artora pairs
                minimalist systems with bold creative direction.
              </p>
              <div className="mt-5 flex items-center justify-between border border-white/10 bg-white/[0.03] px-3 py-2.5 text-[12px] text-white/85">
                <span>contact@artorastudio.co</span>
                <span className="font-mono text-[10px] text-primary uppercase">
                  ©2026
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const ARTORA_PREVIEW_PAGES: TemplatePreviewTab[] = [
  {
    id: "home",
    label: "Home",
    path: "/",
    render: (theme, onToggleTheme) => (
      <ArtoraLandingPreview theme={theme} onToggleTheme={onToggleTheme} />
    ),
  },
];

export function ArtoraTemplateView() {
  return (
    <TemplatePage
      category="Agency & Studio"
      tier="Free"
      isNew
      title="Artora"
      description="A stark monochrome creative agency template featuring a Swiss-grid header, editorial studio hero, 3-card showcase strip with a vibrant accent CTA, and a 5-column trusted brands bar."
      demoDomain="artora.studio"
      defaultPrimaryColor="#FF4D00"
      defaultFont={{
        className: generalSans.className,
        fontFamily: generalSans.style.fontFamily,
        headingFontFamily: generalSans.style.fontFamily,
      }}
      pages={ARTORA_PREVIEW_PAGES}
      whatYouGet={{
        description:
          "Built with precision hairline grids, responsive container queries, and smooth Motion entrance choreography ready for any creative studio or brand agency.",
        techStack: [
          { name: "Next.js", version: "15", iconKey: "nextjs" },
          { name: "React", version: "19", iconKey: "react" },
          { name: "Tailwind CSS", version: "4", iconKey: "tailwind" },
          { name: "TypeScript", version: "5", iconKey: "typescript" },
          { name: "Motion", version: "12", iconKey: "motion" },
        ],
        features: [
          "Minimalist Swiss-grid header with crosshair markers, brand wordmark, and slide-down navigation drawer",
          "Editorial hero pairing a monochrome studio card, live avatar trust stack, and tight-tracked display typography",
          "Three-card showcase strip featuring Unsplash photography and an interactive ThemeColorPicker-wired CTA tile",
          "Five-column trusted brands bar with custom monochrome SVG partner marks and atmospheric bottom fade",
        ],
      }}
      pagesOverview={{
        subtitle:
          "Focused, high-impact single-page architecture crafted for brand and design agencies.",
        items: [
          {
            id: "home",
            number: "01",
            path: "/#artora-hero",
            title: "Header & Editorial Hero",
            description:
              "Hairline navigation bar with menu drawer, studio thumbnail, agency badge, avatar trust stack, and bold display headline.",
          },
          {
            id: "home",
            number: "02",
            path: "/#artora-showcase",
            title: "3-Card Showcase Strip",
            description:
              "Crosshair-framed portfolio thumbnails paired with a vibrant LETS COLLABORATE CTA card and studio philosophy.",
          },
          {
            id: "home",
            number: "03",
            path: "/#artora-brands",
            title: "Trusted Brands Bar",
            description:
              "Five-column partner logo grid with crisp hairline dividers and subtle atmospheric bottom mist.",
          },
        ],
      }}
    />
  );
}
