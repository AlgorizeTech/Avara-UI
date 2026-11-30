"use client";

import React from "react";
import {
  CheckSquareIcon,
  FileTextIcon,
  HeadphonesIcon,
  PaletteIcon,
  RadioIcon,
  ShieldCheckIcon,
  TerminalIcon,
} from "@/components/custom/ui/animated-icons";
import {
  CardStack,
  type CardStackItem,
} from "@/components/custom/blocks/motion/CardStackBlock";

// Exact replica of the MakerHunt brand mark from the reference design
function MakerHuntLogo() {
  return (
    <div className="relative size-12 rounded-2xl bg-[#091642] overflow-hidden flex items-center justify-center shadow-xs">
      {/* 16 white dots ring matching the screenshot */}
      <svg viewBox="0 0 40 40" className="size-8 relative z-10" fill="none">
        <circle cx="20" cy="20" r="11" stroke="white" strokeWidth="2.8" strokeDasharray="3.2 2.2" strokeLinecap="round" />
        <circle cx="20" cy="20" r="6" fill="#091642" />
      </svg>
    </div>
  );
}

const ARRIVALS: CardStackItem[] = [
  {
    id: "maker-hunt",
    title: "MakerHunt",
    description: "Daily product launches for indie makers.",
    category: "Productivity",
    date: "1d ago",
    href: "https://makerhunt.example.com",
    icon: <MakerHuntLogo />,
  },
  {
    id: "design-forge",
    title: "DesignForge",
    description: "AI-powered vector generation and canvas tools for modern UI designers.",
    category: "Design",
    date: "2d ago",
    href: "https://designforge.example.com",
    icon: (
      <div className="size-12 rounded-2xl bg-purple-600 text-white flex items-center justify-center shadow-xs">
        <PaletteIcon className="size-6" />
      </div>
    ),
  },
  {
    id: "dev-pulse",
    title: "DevPulse",
    description: "Real-time deployment monitors and automated error triage alerts.",
    category: "Developer Tools",
    date: "3d ago",
    href: "https://devpulse.example.com",
    icon: (
      <div className="size-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-xs">
        <TerminalIcon className="size-6" />
      </div>
    ),
  },
  {
    id: "draft-craft",
    title: "DraftCraft",
    description: "Collaborative markdown workspace with branch versioning and instant preview.",
    category: "Writing",
    date: "4d ago",
    href: "https://draftcraft.example.com",
    icon: (
      <div className="size-12 rounded-2xl bg-amber-600 text-white flex items-center justify-center shadow-xs">
        <FileTextIcon className="size-6" />
      </div>
    ),
  },
  {
    id: "echo-feed",
    title: "EchoFeed",
    description: "Minimalist social reader with smart RSS deduplication and topic filters.",
    category: "News",
    date: "5d ago",
    href: "https://echofeed.example.com",
    icon: (
      <div className="size-12 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-xs">
        <RadioIcon className="size-6" />
      </div>
    ),
  },
  {
    id: "task-zen",
    title: "TaskZen",
    description: "Fluid Kanban boards and time-boxing timers engineered for deep work.",
    category: "Productivity",
    date: "6d ago",
    href: "https://taskzen.example.com",
    icon: (
      <div className="size-12 rounded-2xl bg-violet-600 text-white flex items-center justify-center shadow-xs">
        <CheckSquareIcon className="size-6" />
      </div>
    ),
  },
  {
    id: "hyper-audio",
    title: "HyperAudio",
    description: "Studio-grade neural speech synthesis and automatic podcast noise removal.",
    category: "Audio",
    date: "1w ago",
    href: "https://hyperaudio.example.com",
    icon: (
      <div className="size-12 rounded-2xl bg-rose-600 text-white flex items-center justify-center shadow-xs">
        <HeadphonesIcon className="size-6" />
      </div>
    ),
  },
  {
    id: "nova-vault",
    title: "NovaVault",
    description: "Zero-knowledge encrypted secret storage and API key manager.",
    category: "Security",
    date: "1w ago",
    href: "https://novavault.example.com",
    icon: (
      <div className="size-12 rounded-2xl bg-zinc-800 text-white flex items-center justify-center shadow-xs">
        <ShieldCheckIcon className="size-6" />
      </div>
    ),
  },
];

/**
 * The deck is white and lit by a shadow, so it sits on the soft stone stage
 * (transparent in dark mode, where the card rests on the page ground). The
 * fan is wider, so its stage is too.
 */
function Stage({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <div className="w-full">
      <div
        className={`mx-auto flex w-full justify-center rounded-3xl bg-[#F5F5F4] p-4 sm:p-6 md:p-8 dark:bg-transparent ${wide ? "max-w-4xl" : "max-w-xl"}`}
      >
        {children}
      </div>
    </div>
  );
}

export default function CardStackDemo({
  example = "swipe",
  slideDirection = "right",
  loop = false,
  swipeToDismiss,
  showNavigation,
  showHeader,
}: {
  example?: "swipe" | "buttons" | "left" | "loop" | "fan";
  slideDirection?: "right" | "left";
  loop?: boolean;
  swipeToDismiss?: boolean;
  showNavigation?: boolean;
  showHeader?: boolean;
}) {
  if (example === "fan") {
    return (
      <Stage wide>
        <CardStack
          items={ARRIVALS}
          layout="fan"
          showHeader={showHeader ?? true}
          showNavigation={showNavigation ?? true}
        />
      </Stage>
    );
  }

  if (example === "buttons") {
    return (
      <Stage>
        <CardStack
          items={ARRIVALS}
          swipeToDismiss={swipeToDismiss ?? false}
          showNavigation={showNavigation ?? true}
          showHeader={showHeader ?? true}
          defaultIndex={0}
          slideDirection={slideDirection}
          loop={loop}
        />
      </Stage>
    );
  }

  if (example === "left") {
    return (
      <Stage>
        <CardStack
          items={ARRIVALS}
          slideDirection="left"
          swipeToDismiss={swipeToDismiss ?? false}
          showNavigation={showNavigation ?? true}
          showHeader={showHeader ?? true}
          loop={loop}
        />
      </Stage>
    );
  }

  if (example === "loop") {
    return (
      <Stage>
        <CardStack
          items={ARRIVALS.slice(0, 5)}
          slideDirection={slideDirection}
          loop={true}
          swipeToDismiss={swipeToDismiss ?? true}
          showNavigation={showNavigation ?? false}
          showHeader={showHeader ?? false}
        />
      </Stage>
    );
  }

  // Default: swipe or drag to discard (no header, no back buttons, swipe left or right)
  return (
    <Stage>
      <CardStack
        items={ARRIVALS}
        defaultIndex={0}
        swipeToDismiss={swipeToDismiss ?? true}
        showHeader={showHeader ?? false}
        loop={loop}
      />
    </Stage>
  );
}
