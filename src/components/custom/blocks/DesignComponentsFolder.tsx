"use client";

import React, { type ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { DesignFolderScene, useFolderFan } from "./DesignFolderScene";

export type FolderCardTone = "indigo" | "emerald" | "sky" | "violet" | "amber" | "rose" | "cyan" | "purple";

export interface FolderCard {
  id: string;
  /** Where the card goes. The defaults point at this site's docs; pass your own, or set `disableLinks`. */
  href: string;
  title: string;
  subtitle: string;
  /** The file name in the little window's title bar. */
  file: string;
  /** The accent of the dot, the title on hover and the arrow. */
  tone: FolderCardTone;
  /** The miniature picture inside the window. */
  preview: ReactNode;
}

export interface DesignComponentsFolderProps {
  color?: string;
  className?: string;
  disableLinks?: boolean;
  /**
   * The element used for links. Defaults to a plain `a`, so this component works
   * in any React app with no adaptation. In Next.js, pass `next/link` to keep
   * client-side navigation and prefetching: `linkComponent={Link}`.
   */
  linkComponent?: React.ElementType;
  /** The cards, up to eight. Default: `DEFAULT_FOLDER_CARDS`. */
  cards?: FolderCard[];
}

// ==========================================
// LOOKUP TABLES
// ==========================================
const CARD = "absolute rounded-2xl overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] cursor-pointer group bg-card p-4 flex flex-col justify-between";
const WINDOW = "w-full flex-1 rounded-xl bg-[#F7F7F6] dark:bg-background/50 p-2.5 flex flex-col justify-between overflow-hidden relative mb-2";

const TONES: Record<FolderCardTone, { dot: string; title: string; arrow: string }> = {
  indigo: {
    dot: "bg-indigo-500/40",
    title: "group-hover:text-indigo-500",
    arrow: "bg-indigo-500/10 text-indigo-500 group-hover:bg-indigo-600 group-hover:text-white",
  },
  emerald: {
    dot: "bg-emerald-500/40",
    title: "group-hover:text-emerald-500",
    arrow: "bg-emerald-500/10 text-emerald-500 group-hover:bg-emerald-600 group-hover:text-white",
  },
  sky: {
    dot: "bg-sky-500/40",
    title: "group-hover:text-sky-500",
    arrow: "bg-sky-500/10 text-sky-500 group-hover:bg-sky-600 group-hover:text-white",
  },
  violet: {
    dot: "bg-violet-500/40",
    title: "group-hover:text-violet-500",
    arrow: "bg-violet-500/10 text-violet-500 group-hover:bg-violet-600 group-hover:text-white",
  },
  amber: {
    dot: "bg-amber-500/40",
    title: "group-hover:text-amber-500",
    arrow: "bg-amber-500/10 text-amber-500 group-hover:bg-amber-600 group-hover:text-white",
  },
  rose: {
    dot: "bg-rose-500/40",
    title: "group-hover:text-rose-500",
    arrow: "bg-rose-500/10 text-rose-500 group-hover:bg-rose-600 group-hover:text-white",
  },
  cyan: {
    dot: "bg-cyan-500/40",
    title: "group-hover:text-cyan-500",
    arrow: "bg-cyan-500/10 text-cyan-500 group-hover:bg-cyan-600 group-hover:text-white",
  },
  purple: {
    dot: "bg-purple-500/40",
    title: "group-hover:text-purple-500",
    arrow: "bg-purple-500/10 text-purple-500 group-hover:bg-purple-600 group-hover:text-white",
  },
};

// ==========================================
// DEFAULT CARDS: change a card here, or pass `cards`.
// ==========================================
export const DEFAULT_FOLDER_CARDS: FolderCard[] = [
  {
    id: "calendar",
    href: "/docs/nextjs/calendar",
    title: "Calendar",
    subtitle: "Date Picker Grid",
    file: "calendar.tsx",
    tone: "indigo",
    preview: (
      <>

        <div className="flex-1 flex flex-col justify-center items-center relative overflow-hidden w-full">
          <div className="w-full p-1.5 rounded-xl bg-card border border-indigo-500/20 space-y-1 my-auto text-[6.5px]">
            <div className="flex items-center justify-between border-b border-border/40 pb-0.5 px-0.5">
              <div className="flex items-center gap-1">
                <span className="size-1.5 rounded-full bg-indigo-500 animate-pulse" />
                <span className="font-extrabold text-[7.5px] text-foreground">August 2026</span>
              </div>
              <div className="flex items-center gap-0.5 text-muted-foreground text-[6px]">
                <span className="size-3 rounded bg-muted/60 border border-border flex items-center justify-center font-semibold">‹</span>
                <span className="size-3 rounded bg-muted/60 border border-border flex items-center justify-center font-semibold">›</span>
              </div>
            </div>
            <div className="grid grid-cols-7 gap-0.5 font-extrabold text-muted-foreground/70 text-center text-[5.5px] uppercase">
              <span>Su</span><span>Mo</span><span>Tu</span><span>We</span><span>Th</span><span>Fr</span><span>Sa</span>
            </div>
            <div className="grid grid-cols-7 gap-0.5 text-center font-semibold text-[6px] items-center">
              <span className="text-muted-foreground/30 py-0.5">30</span>
              <span className="text-muted-foreground/30 py-0.5">31</span>
              <span className="py-0.5 rounded text-foreground">1</span>
              <span className="py-0.5 rounded text-foreground">2</span>
              <span className="py-0.5 rounded text-foreground">3</span>
              <span className="py-0.5 rounded text-foreground">4</span>
              <span className="py-0.5 rounded text-foreground">5</span>
              <span className="py-0.5 rounded-l-md bg-indigo-600 text-white font-semibold">14</span>
              <span className="py-0.5 bg-indigo-500/20 text-indigo-600 font-extrabold">15</span>
              <span className="py-0.5 bg-indigo-500/20 text-indigo-600 font-extrabold">16</span>
              <span className="py-0.5 rounded-r-md bg-indigo-600 text-white font-semibold">17</span>
            </div>
          </div>
        </div>
      </>
    ),
  },
  {
    id: "data-table",
    href: "/docs/nextjs/table",
    title: "Data Table",
    subtitle: "Sortable Table",
    file: "data-table.tsx",
    tone: "emerald",
    preview: (
      <>

        <div className="flex-1 flex flex-col justify-center items-center relative overflow-hidden w-full">
          <div className="w-full p-1.5 rounded-xl bg-card border border-emerald-500/20 space-y-1 my-auto text-[6px]">
            <div className="flex justify-between items-center border-b border-border/40 pb-1 px-0.5">
              <div className="flex items-center gap-1">
                <span className="font-extrabold text-foreground text-[6.5px]">Invoices</span>
                <span className="px-1 py-0.2 rounded bg-emerald-500/15 text-emerald-600 font-mono text-[5px]">128 total</span>
              </div>
            </div>
            <div className="grid grid-cols-12 gap-1 items-center bg-emerald-500/10 p-0.5 rounded border border-emerald-500/20 text-[5.5px]">
              <span className="col-span-1 text-center text-emerald-600 font-semibold">☑</span>
              <span className="col-span-6 font-semibold text-foreground truncate">Alex Rivers</span>
              <span className="col-span-5 text-right font-extrabold text-emerald-500">$1,250.00</span>
            </div>
          </div>
        </div>

        <span className="absolute top-2.5 right-2.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-emerald-500 text-white shadow-sm z-10">
          New
        </span>
      </>
    ),
  },
  {
    id: "fleet-tracker",
    href: "/docs/nextjs/fleet-tracker",
    title: "Map",
    subtitle: "Fleet Tracker Map",
    file: "fleet-tracker.tsx",
    tone: "sky",
    preview: (
      <>

        <div className="w-full h-full rounded-lg bg-sky-500/10 border border-sky-500/20 relative flex items-center justify-center my-auto overflow-hidden">
          <svg className="absolute inset-0 w-full h-full pointer-events-none fill-sky-500/20 stroke-sky-500/50 stroke-1" viewBox="0 0 100 100">
            <path d="M 45 10 Q 55 12, 60 20 Q 65 25, 75 30 Q 80 40, 70 50 Q 75 60, 68 75 Q 60 85, 55 90 Q 50 82, 45 78 Q 40 70, 32 65 Q 25 60, 28 50 Q 30 40, 35 30 Q 32 20, 45 10 Z" />
          </svg>
          <div className="absolute top-[48%] left-[50%] z-10 -translate-x-1/2 -translate-y-1/2">
            <span className="size-3 rounded-full bg-rose-500/30 block animate-ping absolute inset-0" />
            <span className="size-2 rounded-full bg-rose-500 block ring-2 ring-rose-500/40 border border-white shadow-xs" />
          </div>
          <div className="absolute bottom-1 left-1 px-1 py-0.2 rounded bg-background/90 border border-sky-500/30 text-[5px] font-semibold text-sky-600 shadow-2xs">
            Bangladesh
          </div>
        </div>
      </>
    ),
  },
  {
    id: "breadcrumb",
    href: "/docs/nextjs/breadcrumb",
    title: "Breadcrumb",
    subtitle: "Truncated Navigation",
    file: "breadcrumb.tsx",
    tone: "violet",
    preview: (
      <>

        <div className="w-full flex items-center justify-center my-auto">
          <div className="px-3 py-2 rounded-xl bg-card border border-violet-500/20 shadow-sm flex items-center gap-1.5 text-[8px] font-semibold">
            <span className="text-muted-foreground">Docs</span>
            <span className="text-muted-foreground/50">/</span>
            <span className="text-muted-foreground">Components</span>
            <span className="text-muted-foreground/50">/</span>
            <span className="text-violet-600 dark:text-violet-400 font-extrabold">Breadcrumb</span>
          </div>
        </div>
      </>
    ),
  },
  {
    id: "dock",
    href: "/docs/nextjs/dock",
    title: "Dock",
    subtitle: "macOS Magnification",
    file: "dock.tsx",
    tone: "amber",
    preview: (
      <>

        <div className="w-full flex items-center justify-center my-auto">
          <div className="px-2.5 py-1.5 rounded-2xl bg-card border border-amber-500/20 shadow-md flex items-end gap-1.5">
            <div className="size-4 rounded-lg bg-rose-500/80 flex items-center justify-center text-[7px] text-white font-semibold">A</div>
            <div className="size-4 rounded-lg bg-amber-500/80 flex items-center justify-center text-[7px] text-white font-semibold">B</div>
            <div className="size-5 rounded-lg bg-amber-500 text-white flex items-center justify-center text-[9px] font-semibold shadow-sm -translate-y-1">★</div>
            <div className="size-4 rounded-lg bg-emerald-500/80 flex items-center justify-center text-[7px] text-white font-semibold">C</div>
          </div>
        </div>

        <span className="absolute top-2.5 right-2.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500 text-white shadow-sm z-10">
          New
        </span>
      </>
    ),
  },
  {
    id: "file-upload",
    href: "/docs/nextjs/file-upload",
    title: "File Upload",
    subtitle: "Drag & Drop Motion",
    file: "file-upload.tsx",
    tone: "rose",
    preview: (
      <>

        <div className="w-full max-w-[130px] p-2 rounded-xl bg-card border border-dashed border-rose-500/60 text-center space-y-1 my-auto mx-auto">
          <span className="text-xs text-rose-500 font-semibold">☁</span>
          <div className="text-[8px] font-semibold text-foreground">Drag &amp; Drop File</div>
        </div>
      </>
    ),
  },
  {
    id: "network-graph",
    href: "/docs/nextjs/network-graph",
    title: "Network Graph",
    subtitle: "Node Graph Canvas",
    file: "network-graph.tsx",
    tone: "cyan",
    preview: (
      <>

        <div className="w-full h-full relative flex items-center justify-center p-1 my-auto overflow-hidden">
          <div className="size-20 rounded-full border border-dashed border-cyan-500/35 absolute flex items-center justify-center pointer-events-none">
            <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 size-3 rounded-full bg-emerald-500 text-[5px] font-semibold text-white flex items-center justify-center shadow-xs">A</div>
            <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 size-3 rounded-full bg-amber-500 text-[5px] font-semibold text-white flex items-center justify-center shadow-xs">B</div>
          </div>
          <div className="size-5 rounded-full bg-cyan-500 text-white font-semibold text-[7px] flex items-center justify-center shadow-md z-10 border-2 border-background ring-2 ring-cyan-500/20">Core</div>
        </div>

        <span className="absolute top-2.5 right-2.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-cyan-500 text-white shadow-sm z-10">
          New
        </span>
      </>
    ),
  },
  {
    id: "navbar",
    href: "/docs/nextjs/navbar",
    title: "Navbar",
    subtitle: "Responsive Header",
    file: "navbar.tsx",
    tone: "purple",
    preview: (
      <>

        <div className="w-full my-auto px-0.5">
          <div className="w-full p-1.5 rounded-xl bg-card border border-purple-500/20 flex items-center justify-between shadow-xs px-2.5">
            <div className="flex items-center gap-1.5 text-[8.5px] font-semibold text-foreground">
              <span className="size-2 rounded bg-purple-500" />
              <span>DocsUI</span>
            </div>
            <div className="flex items-center gap-2 text-[7px] font-semibold text-muted-foreground">
              <span>Docs</span>
              <span className="px-2 py-0.5 rounded-md bg-purple-600 text-white font-extrabold text-[6.5px]">Login</span>
            </div>
          </div>
        </div>

        <span className="absolute top-2.5 right-2.5 text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-purple-500 text-white shadow-sm z-10">
          Core
        </span>
      </>
    ),
  },
];

export function DesignComponentsFolder({
  color,
  className,
  disableLinks = false,
  linkComponent: Link = "a",
  cards = DEFAULT_FOLDER_CARDS,
}: DesignComponentsFolderProps) {
  const { stageRef, cardMotion } = useFolderFan();
  return (
    <DesignFolderScene color={color} className={className} stageRef={stageRef}>
      {cards.slice(0, 8).map((card, i) => {
        const tone = TONES[card.tone];
        return (
          <div key={card.id} {...cardMotion(i)} className={CARD}>
            <Link href={disableLinks ? "#" : card.href} onClick={disableLinks ? (e: React.MouseEvent) => e.preventDefault() : undefined} className="w-full h-full flex flex-col justify-between">
              {/* Top: Miniature Illustration Container */}
              <div className={WINDOW}>
                <div className="flex items-center justify-between border-b border-border/50 pb-1.5 mb-1.5 shrink-0">
                  <div className="flex items-center gap-1">
                    <span className="size-1.5 rounded-full bg-rose-500/80 inline-block" />
                    <span className="size-1.5 rounded-full bg-amber-500/80 inline-block" />
                    <span className="size-1.5 rounded-full bg-emerald-500/80 inline-block" />
                  </div>
                  <span className="text-[9px] font-mono text-muted-foreground/70 truncate max-w-[120px] font-semibold">{card.file}</span>
                  <div className={`size-2 rounded-full ${tone.dot}`} />
                </div>
                {card.preview}
              </div>

              {/* Bottom: Card Info & Arrow */}
              <div className="flex items-center justify-between pt-1 shrink-0">
                <div className="min-w-0 pr-1">
                  <h4 className={`text-sm font-semibold text-foreground transition-colors truncate ${tone.title}`}>
                    {card.title}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-0.5 font-medium truncate">
                    {card.subtitle}
                  </p>
                </div>
                <div className={`size-7 rounded-lg flex items-center justify-center transition-all shrink-0 ${tone.arrow}`}>
                  <ArrowRight className="size-3.5" />
                </div>
              </div>
            </Link>
          </div>
        );
      })}
    </DesignFolderScene>
  );
}

export default DesignComponentsFolder;
