"use client";

import {
  type ScrollStackItem,
  SplitScrollStack,
} from "@/components/custom/blocks/SplitScrollStackBlock";
import {
  ChartNoAxesColumnIcon,
  CpuIcon,
  LayoutGridIcon,
  SmartphoneIcon,
} from "@/components/custom/ui/animated-icons";
import { useRef } from "react";

const surface =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const well = "bg-[#F7F7F6] dark:bg-background/50";
const chip = `rounded-full ${well} px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground`;

// Card bodies: one well with a few lit surfaces inside it.
const LandingView = () => (
  <div className={`${well} flex h-full flex-col justify-center gap-3 rounded-[1.25rem] p-4`}>
    <div className="flex items-center gap-2.5">
      <span className={`${surface} flex size-9 items-center justify-center rounded-full text-primary`}>
        <LayoutGridIcon className="size-4" animated={false} />
      </span>
      <span className="text-base font-semibold tracking-tight">High-converting layouts</span>
    </div>
    <div className={`${surface} flex flex-col gap-3 rounded-[1.25rem] p-4`}>
      <div className="h-2.5 w-2/3 rounded-full bg-foreground/15" />
      <div className="h-2 w-1/2 rounded-full bg-foreground/[0.08]" />
      <div className="mt-1 flex gap-2">
        <span className="rounded-full bg-primary px-3.5 py-1.5 text-xs font-medium text-primary-foreground">
          Start free
        </span>
        <span className={`${chip} px-3.5 py-1.5 text-xs`}>See demo</span>
      </div>
    </div>
  </div>
);

const SaaSView = () => (
  <div className={`${well} flex h-full flex-col justify-center gap-3 rounded-[1.25rem] p-4`}>
    <div className="flex items-center gap-2.5">
      <span className={`${surface} flex size-9 items-center justify-center rounded-full text-primary`}>
        <ChartNoAxesColumnIcon className="size-4" animated={false} />
      </span>
      <span className="text-base font-semibold tracking-tight">Dashboard architecture</span>
    </div>
    <div className="grid grid-cols-2 gap-3">
      <div className={`${surface} flex flex-col gap-2 rounded-[1.25rem] p-4`}>
        <span className="text-xs text-muted-foreground">MRR growth</span>
        <span className="text-xl font-semibold tabular-nums tracking-tight">+148.2%</span>
      </div>
      <div className={`${surface} flex flex-col gap-2 rounded-[1.25rem] p-4`}>
        <span className="text-xs text-muted-foreground">Active users</span>
        <span className="text-xl font-semibold tabular-nums tracking-tight">24,892</span>
      </div>
    </div>
  </div>
);

const AIView = () => (
  <div className={`${well} flex h-full flex-col justify-center gap-3 rounded-[1.25rem] p-4`}>
    <div className="flex items-center gap-2.5">
      <span className={`${surface} flex size-9 items-center justify-center rounded-full text-primary`}>
        <CpuIcon className="size-4" animated={false} />
      </span>
      <span className="text-base font-semibold tracking-tight">Retrieval pipeline</span>
    </div>
    <div className={`${surface} flex flex-col gap-1 rounded-[1.25rem] p-2`}>
      {[
        { label: "Documents chunked", value: "1,284" },
        { label: "Embeddings synced", value: "1.2 ms" },
        { label: "Streaming tokens", value: "Ready" },
      ].map((row) => (
        <div key={row.label} className="flex items-center gap-3 rounded-2xl px-3 py-2">
          <span className="size-2 rounded-full bg-emerald-500" />
          <span className="flex-1 text-sm">{row.label}</span>
          <span className={chip}>{row.value}</span>
        </div>
      ))}
    </div>
  </div>
);

const MobileView = () => (
  <div className={`${well} flex h-full items-center justify-between gap-4 rounded-[1.25rem] p-4`}>
    <div className="flex flex-col gap-2">
      <span className={`${surface} flex size-9 items-center justify-center rounded-full text-primary`}>
        <SmartphoneIcon className="size-4" animated={false} />
      </span>
      <span className="text-base font-semibold tracking-tight">Mobile first</span>
      <p className="max-w-[180px] text-xs leading-relaxed text-muted-foreground">
        Smooth 60 fps on iOS and Android from one codebase.
      </p>
    </div>
    <div className={`${surface} flex h-36 w-24 shrink-0 flex-col gap-2 rounded-[1.25rem] p-2.5`}>
      <div className="mx-auto h-1.5 w-8 rounded-full bg-foreground/15" />
      <div className="h-12 rounded-xl bg-primary/10" />
      <div className="mt-auto h-2 w-3/4 rounded-full bg-foreground/15" />
      <div className="h-2 w-1/2 rounded-full bg-foreground/[0.08]" />
    </div>
  </div>
);

const items: ScrollStackItem[] = [
  {
    id: "landing",
    stepNumber: "01",
    title: "Landing pages",
    description:
      "Most landing pages fail quietly: traffic comes in and nothing happens. We build layouts that earn the click, with scroll motion that holds attention.",
    tags: ["Conversion focused", "Figma to code", "Mobile first"],
    cardContent: <LandingView />,
  },
  {
    id: "saas",
    stepNumber: "02",
    title: "SaaS products",
    description:
      "Every good SaaS starts with a hard problem. We build modular, multi-tenant apps that scale cleanly to millions of requests.",
    tags: ["Multi-tenant", "Stripe billing", "Real-time sync"],
    cardContent: <SaaSView />,
  },
  {
    id: "ai",
    stepNumber: "03",
    title: "AI products",
    description:
      "An AI product is more than an API key. We wire retrieval pipelines, evaluate models and build streaming chat that feels instant.",
    tags: ["LLM integration", "Vector search", "Streaming UI"],
    cardContent: <AIView />,
  },
  {
    id: "mobile",
    stepNumber: "04",
    title: "Mobile apps",
    description:
      "Shipping mobile should not mean two codebases. One architecture, native-feeling performance, store submission included.",
    tags: ["iOS and Android", "Single codebase", "Store submission"],
    cardContent: <MobileView />,
  },
];

export default function SplitScrollStackExample({
  stickySide = "right",
  cardDepthScale = 0.06,
  cardOffset = 20,
}: {
  stickySide?: "left" | "right";
  cardDepthScale?: number;
  cardOffset?: number;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
        {/* The deck scrolls inside this box. On a full page, drop the box and `scrollerRef`. */}
        <div
          ref={viewportRef}
          className="h-[560px] w-full overflow-y-auto overflow-x-hidden rounded-[1.75rem] px-1 sm:px-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          <SplitScrollStack
            items={items}
            stickySide={stickySide}
            cardDepthScale={cardDepthScale}
            cardOffset={cardOffset}
            scrollerRef={viewportRef}
          />
        </div>
      </div>
    </div>
  );
}
