"use client";

import { useState } from "react";
import type React from "react";
import { cn } from "@/lib/utils";
import { accentStyle } from "@/lib/accent";
import {
  BookOpen,
  Home,
  LayoutGrid,
  Sparkles,
  ArrowRight,
  Activity,
  Search,
} from "lucide-react";
import {
  type NotFoundAction,
  type NotFoundBaseProps,
  type NotFoundShortcutProps,
} from "@/components/custom/ui/not-found-types";

export interface AnimatedBeamNotFoundSectionProps extends NotFoundBaseProps, NotFoundShortcutProps {}

const ANIMATED_BORDER_KEYFRAMES = `
@keyframes not-found-float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-4px); }
}
@keyframes not-found-ruler-scan {
  0% { transform: translateX(-100%); }
  50% { transform: translateX(500%); }
  100% { transform: translateX(-100%); }
}
`;

export function AnimatedBeamNotFoundSection({
  code = "404",
  badge = "CAD SPEC // 0x404 ROUTE EXCEPTION",
  title = "Lost in the Digital Architecture?",
  description = "The requested navigation vector has collapsed or relocated to an unindexed partition. Re-anchor to safety using the architectural directory below.",
  primaryAction = {
    label: "Explore Documentation",
    href: "#",
    icon: <BookOpen className="h-4 w-4" />,
  },
  secondaryAction = {
    label: "Return to Homepage",
    href: "/",
    icon: <Home className="h-4 w-4" />,
  },
  shortcutsTitle = "Tactical Navigation Directory",
  shortcuts = [
    {
      label: "All Components",
      href: "#",
      icon: <LayoutGrid className="h-4 w-4" />,
    },
    {
      label: "Installation Guide",
      href: "#",
      icon: <BookOpen className="h-4 w-4" />,
    },
    {
      label: "Templates Library",
      href: "#",
      icon: <Sparkles className="h-4 w-4" />,
    },
    {
      label: "Live Changelog",
      href: "#",
      icon: <Activity className="h-4 w-4" />,
    },
  ],
  showShortcuts = true,
  color,
  className,
  ...props
}: AnimatedBeamNotFoundSectionProps) {
  const dynamicAccent = accentStyle(color);
  const [searchVal, setSearchVal] = useState("");
  const [searchStatus, setSearchStatus] = useState<string | null>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchVal.trim()) return;
    setSearchStatus(`Scanning vector "${searchVal.trim()}"... 4 verified healthy routes identified.`);
    setTimeout(() => setSearchStatus(null), 3500);
  };

  const renderAction = (action?: NotFoundAction, isPrimary = false) => {
    if (!action) return null;

    const baseClass = isPrimary
      ? "group relative inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-[var(--radius-xl,0.875rem)] bg-primary text-primary-foreground font-semibold px-5 sm:px-6 py-2.5 text-xs sm:text-sm hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 cursor-pointer select-none"
      : "relative inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-[var(--radius-xl,0.875rem)] border border-border bg-background hover:bg-muted hover:border-primary/40 hover:scale-[1.02] text-foreground font-medium px-5 sm:px-6 py-2.5 text-xs sm:text-sm active:scale-[0.98] transition-all duration-200 cursor-pointer select-none";

    const defaultIcon = isPrimary ? (
      <BookOpen className="h-4 w-4" />
    ) : (
      <Home className="h-4 w-4" />
    );
    const actionIcon = action.icon !== undefined ? action.icon : defaultIcon;

    if (action.href) {
      return (
        <a
          href={action.href}
          onClick={(e) => {
            if (action.onClick) {
              e.preventDefault();
              action.onClick();
            }
          }}
          className={baseClass}
        >
          {actionIcon}
          <span>{action.label}</span>
          {isPrimary && (
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
          )}
        </a>
      );
    }

    return (
      <button type="button" onClick={action.onClick} className={baseClass}>
        {actionIcon}
        <span>{action.label}</span>
        {isPrimary && (
          <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1.5" />
        )}
      </button>
    );
  };

  return (
    <section
      style={dynamicAccent}
      className={cn(
        "relative flex w-full h-full min-h-full flex-1 min-h-[640px] sm:min-h-[720px] lg:min-h-screen flex-col items-center justify-center overflow-hidden px-3 sm:px-6 lg:px-8 py-8 sm:py-14 text-left transition-colors duration-300 font-sans select-none bg-background",
        className
      )}
      {...props}
    >
      <style>{ANIMATED_BORDER_KEYFRAMES}</style>

      {/* Crisp Architectural Background Grid (Zero Blur Blobs) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--foreground)_5%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--foreground)_5%,transparent)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_70%_at_50%_50%,#000_70%,transparent_100%)]"
      />

      {/* Architectural CAD Blueprint Master Container (Zero Shadow) */}
      <div className="relative w-full max-w-5xl rounded-[var(--radius-3xl,1.5rem)] bg-card border border-border overflow-hidden transition-all flex flex-col">
        {/* ================================================================== */}
        {/* TOP SPEC RAIL: Technical Status Header                             */}
        {/* ================================================================== */}
        <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-border bg-muted/40 px-4 sm:px-6 py-3 font-mono text-xs">
          <div className="flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <span className="font-bold text-foreground tracking-wider uppercase transition-colors hover:text-primary cursor-default">
              {badge}
            </span>
          </div>
          <div className="hidden sm:flex items-center gap-2 text-muted-foreground text-[11px] uppercase tracking-wider">
            <span>{"CAD SPEC // ROUTE_EXCEPTION"}</span>
            <span className="text-border">/</span>
            <span className="text-primary font-semibold">0x404</span>
          </div>
          <div className="flex items-center gap-3 text-muted-foreground text-[11px]">
            <span className="hidden md:inline font-mono">STATUS: 404_NOT_FOUND</span>
            <span className="px-2 py-0.5 rounded-[var(--radius-sm,0.25rem)] border border-primary/30 bg-primary/10 text-primary font-semibold transition-all hover:bg-primary/20 cursor-default">
              UNRESOLVED
            </span>
          </div>
        </div>

        {/* ================================================================== */}
        {/* HERO ROW: Monumental Typographic 404 + Metadata Spec Tiles          */}
        {/* ================================================================== */}
        <div className="relative w-full py-6 sm:py-8 px-4 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6 bg-muted/10 border-b border-border">
          <div className="flex flex-col items-center sm:items-start text-center sm:text-left">
            <span className="font-mono text-[10px] text-muted-foreground uppercase tracking-widest mb-1 flex items-center gap-1.5">
              <span className="text-primary font-bold">[+]</span>
              <span>{"ERROR_IDENTIFIER // VECTOR_NULL"}</span>
            </span>
            <h1 className="font-mono font-black text-[clamp(60px,13vw,100px)] leading-none tracking-tight text-foreground select-none animate-[not-found-float_5s_ease-in-out_infinite] transition-transform duration-300 hover:scale-[1.02] cursor-default">
              {code}
            </h1>
          </div>

          {/* Technical Metadata Spec Box with Hover Scale & Border Glow Transitions */}
          <div className="w-full sm:w-auto grid grid-cols-2 sm:flex sm:flex-row gap-2 sm:gap-3 font-mono text-[11px]">
            <div className="p-3 rounded-[var(--radius-lg,0.5rem)] border border-border bg-background flex flex-col transition-all duration-200 hover:border-primary/50 hover:bg-muted/40 hover:scale-[1.02] cursor-default group">
              <span className="text-muted-foreground text-[9px] uppercase group-hover:text-primary transition-colors">PROTOCOL</span>
              <span className="font-bold text-foreground">HTTP/3 QUIC</span>
            </div>
            <div className="p-3 rounded-[var(--radius-lg,0.5rem)] border border-border bg-background flex flex-col transition-all duration-200 hover:border-primary/50 hover:bg-muted/40 hover:scale-[1.02] cursor-default group">
              <span className="text-muted-foreground text-[9px] uppercase group-hover:text-primary transition-colors">STATE</span>
              <span className="font-bold text-primary">NULL_POINTER</span>
            </div>
            <div className="p-3 rounded-[var(--radius-lg,0.5rem)] border border-border bg-background flex flex-col col-span-2 sm:col-span-1 transition-all duration-200 hover:border-primary/50 hover:bg-muted/40 hover:scale-[1.02] cursor-default group">
              <span className="text-muted-foreground text-[9px] uppercase group-hover:text-primary transition-colors">SAFE_NODES</span>
              <span className="font-bold text-foreground flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
                </span>
                04 VERIFIED
              </span>
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* DRAFTING RULER TICK BAR (Architectural Spec Lines with Scan Beam)   */}
        {/* ================================================================== */}
        <div className="relative w-full flex items-center justify-between border-b border-border py-2 px-4 sm:px-6 font-mono text-[10px] text-muted-foreground/70 select-none overflow-hidden bg-background">
          {/* Animated laser scan beam along the ruler bar */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 w-28 bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-[not-found-ruler-scan_6s_ease-in-out_infinite]"
          />
          <span className="font-bold transition-transform duration-200 hover:scale-125 hover:text-primary cursor-default">+</span>
          <div className="flex-1 mx-3 flex justify-between items-center opacity-40">
            {Array.from({ length: 32 }).map((_, i) => (
              <span
                key={i}
                className={cn(
                  "inline-block w-px bg-foreground transition-all duration-200 hover:scale-y-150 hover:bg-primary cursor-pointer",
                  i % 4 === 0 ? "h-3" : "h-1.5"
                )}
              />
            ))}
          </div>
          <span className="font-bold transition-transform duration-200 hover:scale-125 hover:text-primary cursor-default">+</span>
        </div>

        {/* ================================================================== */}
        {/* MODULAR CONTENT BODY: 2-Column Architectural Layout                 */}
        {/* ================================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
          {/* Left Column: Diagnostics, Description & Action Controls */}
          <div className="md:col-span-6 lg:col-span-7 p-5 sm:p-7 md:p-8 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10.5px] text-primary font-bold uppercase tracking-widest">
                  {"// DIAGNOSTIC SUMMARY"}
                </span>
              </div>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-tight text-foreground transition-colors">
                {title}
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed max-w-lg">
                {description}
              </p>
            </div>

            {/* Flat Route Resolver Search Form (Zero Shadow, Smooth Focus) */}
            <form onSubmit={handleSearch} className="mt-5 sm:mt-6 w-full">
              <div className="relative flex items-center">
                <Search className="absolute left-3.5 h-4 w-4 text-muted-foreground pointer-events-none" />
                <input
                  type="text"
                  value={searchVal}
                  onChange={(e) => setSearchVal(e.target.value)}
                  placeholder="Search route or component directory..."
                  className="w-full rounded-[var(--radius-xl,0.875rem)] bg-background border border-border pl-10 pr-22 py-2.5 text-xs sm:text-sm text-foreground placeholder:text-muted-foreground/60 focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all duration-200 font-mono"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 rounded-[var(--radius-lg,0.5rem)] bg-primary text-primary-foreground font-mono text-xs font-semibold px-3 py-1.5 hover:opacity-90 hover:scale-[1.03] active:scale-[0.97] transition-all duration-200 cursor-pointer"
                >
                  RESOLVE
                </button>
              </div>
              {searchStatus && (
                <p className="mt-2 text-xs font-mono text-primary animate-pulse transition-all">
                  {searchStatus}
                </p>
              )}
            </form>

            {/* Primary & Secondary Action Buttons (Zero Shadow with Smooth Micro-Interaction) */}
            {(primaryAction || secondaryAction) && (
              <div className="mt-6 flex flex-wrap items-center gap-2.5 sm:gap-3 w-full">
                {renderAction(primaryAction, true)}
                {renderAction(secondaryAction, false)}
              </div>
            )}
          </div>

          {/* Right Column: Navigation Directory Tiles */}
          <div className="md:col-span-6 lg:col-span-5 p-5 sm:p-7 md:p-8 border-t md:border-t-0 md:border-l border-border bg-muted/20 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-3 border-b border-border">
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-foreground">
                  {shortcutsTitle}
                </span>
                <span className="font-mono text-[10px] text-primary font-bold">
                  [SELECT VECTOR]
                </span>
              </div>

              {/* 4 Quick-link tiles in responsive grid with Smooth Hover Transitions */}
              {showShortcuts && shortcuts && shortcuts.length > 0 && (
                <div className="my-4 grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
                  {shortcuts.map((shortcut, idx) => {
                    const ItemTag = shortcut.href ? "a" : "button";
                    return (
                      <ItemTag
                        key={idx}
                        href={shortcut.href}
                        onClick={(e) => {
                          if (shortcut.onClick) {
                            e.preventDefault();
                            shortcut.onClick();
                          }
                        }}
                        className="group relative flex items-center justify-between gap-3 p-3 rounded-[var(--radius-lg,0.5rem)] border border-border bg-background hover:bg-muted/70 hover:border-primary/50 hover:translate-x-0.5 transition-all duration-200 cursor-pointer text-left"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {/* Icon container: flat border, fills with solid primary on hover, icon turns pure white */}
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[var(--radius-md,0.375rem)] border border-primary/25 bg-primary/10 text-primary group-hover:scale-110 group-hover:bg-primary group-hover:border-primary transition-all duration-200 [&_svg]:transition-colors [&_svg]:group-hover:!text-white dark:[&_svg]:group-hover:!text-white">
                            {shortcut.icon}
                          </div>
                          <div className="min-w-0 flex-1">
                            <span className="text-xs sm:text-[13px] font-semibold text-foreground group-hover:text-primary transition-colors duration-200 block truncate">
                              {shortcut.label}
                            </span>
                            <span className="text-[9.5px] font-mono text-muted-foreground block truncate">
                              VEC_0{idx + 1}
                            </span>
                          </div>
                        </div>
                        <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1.5 transition-all duration-200 shrink-0" />
                      </ItemTag>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Bottom Status Spec within Right Column */}
            <div className="pt-3 border-t border-border flex items-center justify-between text-[10.5px] font-mono text-muted-foreground">
              <span>DESTINATION_STATUS</span>
              <span className="text-primary font-bold flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                READY TO ANCHOR
              </span>
            </div>
          </div>
        </div>

        {/* ================================================================== */}
        {/* BOTTOM ARCHITECTURAL SPEC BAR                                      */}
        {/* ================================================================== */}
        <div className="border-t border-border px-4 sm:px-6 py-2.5 bg-muted/30 flex flex-wrap items-center justify-between gap-2 text-[10.5px] font-mono text-muted-foreground">
          <span>{"CAD DRAFT // 01_ROOT -- RECOVERY DIRECTORY"}</span>
          <span className="hidden sm:inline">ALGORIZE UI • SYSTEM SPEC</span>
          <span>COORD: [404, 0, NULL]</span>
        </div>
      </div>
    </section>
  );
}

export default AnimatedBeamNotFoundSection;
