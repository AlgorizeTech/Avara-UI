"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Home,
  Copy,
  Check,
  LifeBuoy,
  RefreshCw,
  ShieldAlert,
  Terminal,
  ChevronDown,
  ChevronUp,
  Sparkles,
} from "lucide-react";
import {
  useErrorActions,
  type ErrorSectionBaseProps,
  type ServiceStatusItem,
} from "@/components/custom/ui/error-kit";

export interface ErrorPrismaticGlassProps extends ErrorSectionBaseProps {
  /** Primary error code or status, e.g. "500", "503". */
  errorCode?: string;
  /** Micro-service status pills (name, status, latency). */
  services?: ServiceStatusItem[];
}

const PRISMATIC_STYLES = `
@keyframes prism-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}
@keyframes prism-float {
  0%, 100% { transform: translateY(0px) rotate(45deg); }
  50% { transform: translateY(-10px) rotate(45deg); }
}
@keyframes prism-orbit {
  from { transform: rotate(0deg) translateX(70px) rotate(0deg); }
  to { transform: rotate(360deg) translateX(70px) rotate(-360deg); }
}
@keyframes prism-aurora-glow {
  0%, 100% { opacity: 0.35; transform: scale(1) translate(-50%, -50%); }
  50% { opacity: 0.7; transform: scale(1.15) translate(-48%, -52%); }
}
@media (prefers-reduced-motion: reduce) {
  .prism-anim-spin,
  .prism-anim-float,
  .prism-anim-orbit,
  .prism-anim-glow {
    animation: none !important;
  }
}
`;

const DEFAULT_TITLE = "UNRESOLVED SYSTEM STATE";
const DEFAULT_DESCRIPTION =
  "A transient disruption fractured the runtime pipeline. Cryptographic memory buffers remain sealed and preserved for triage.";
const DEFAULT_SERVICES: ServiceStatusItem[] = [
  { name: "Edge Mesh", status: "operational", latency: "12ms" },
  { name: "Auth Cluster", status: "degraded", latency: "420ms" },
  { name: "State Store", status: "outage", latency: "TIMEOUT" },
];

export function ErrorPrismaticGlass({
  errorCode = "500",
  title,
  description,
  errorDetails,
  errorId = "ERR_0x9481FA",
  services,
  onRetry,
  onHome,
  onSupport,
  className,
  ...props
}: ErrorPrismaticGlassProps) {
  const { copied, retrying, sampleDetails, copyIncidentId, handleRetry } = useErrorActions({
    errorId,
    errorDetails,
    onRetry,
  });
  const [detailsOpen, setDetailsOpen] = useState(false);
  const resolvedServices = services || DEFAULT_SERVICES;
  const resolvedTitle = title || DEFAULT_TITLE;
  const resolvedDescription = description || DEFAULT_DESCRIPTION;

  return (
    <section
      className={cn(
        "relative w-full py-12 sm:py-20 md:py-24 px-4 sm:px-6 lg:px-8 bg-background text-foreground overflow-hidden flex flex-col items-center justify-center min-h-[660px] transition-colors duration-300 font-sans select-none",
        className
      )}
      {...props}
    >
      <style>{PRISMATIC_STYLES}</style>

      {/* Ambient multi-color liquid aurora mesh backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] max-w-full h-[440px] bg-gradient-to-tr from-rose-500/15 via-red-500/10 to-violet-500/15 blur-[140px] rounded-full prism-anim-glow"
        style={{ animation: "prism-aurora-glow 6s ease-in-out infinite" }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.03] dark:opacity-[0.045] bg-[radial-gradient(#ef4444_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_center,black_45%,transparent_75%)]"
      />

      <div className="relative z-10 w-full max-w-2xl mx-auto flex flex-col items-center text-center space-y-6 sm:space-y-8">
        {/* Header Iridescent Pill Badge */}
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-rose-500/30 bg-rose-500/10 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 text-xs font-mono tracking-wider font-semibold shadow-xs backdrop-blur-md">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500" />
          </span>
          <Sparkles className="w-3.5 h-3.5 text-rose-500 animate-pulse" />
          <span>PRISMATIC RUNTIME INTERRUPT // 0x500</span>
        </div>

        {/* Central Prismatic Glass Shard Centerpiece */}
        <div className="relative flex items-center justify-center w-52 h-52 sm:w-60 sm:h-60 my-2 select-none">
          {/* Spinning Rainbow Refraction Halo Ring */}
          <div
            className="absolute inset-4 rounded-full opacity-60 dark:opacity-80 blur-xl prism-anim-spin pointer-events-none"
            style={{
              background:
                "conic-gradient(from 0deg, #ef4444, #f43f5e, #a855f7, #3b82f6, #06b6d4, #ef4444)",
              animation: "prism-spin 16s linear infinite",
            }}
          />

          {/* Orbiting Glass Satellite Bead */}
          <div
            className="absolute inset-0 rounded-full pointer-events-none prism-anim-orbit"
            style={{ animation: "prism-orbit 8s linear infinite" }}
          >
            <div className="w-3 h-3 rounded-full bg-rose-500 shadow-[0_0_12px_#f43f5e]" />
          </div>

          {/* Levitating Diamond Glass Gem */}
          <div
            className="relative z-10 w-28 h-28 sm:w-32 sm:h-32 rounded-2xl bg-card/60 dark:bg-card/40 backdrop-blur-2xl border border-white/40 dark:border-white/10 shadow-[0_12px_40px_rgba(244,63,94,0.22)] dark:shadow-[0_12px_45px_rgba(239,68,68,0.3)] flex items-center justify-center prism-anim-float"
            style={{ animation: "prism-float 5s ease-in-out infinite" }}
          >
            {/* Upright Center Icon Counter-Rotated (-45deg) */}
            <div className="-rotate-45 relative flex items-center justify-center">
              <ShieldAlert className="w-12 h-12 text-rose-500 dark:text-rose-400 drop-shadow-[0_0_15px_rgba(244,63,94,0.6)]" />
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-3 w-3 bg-rose-500" />
              </span>
            </div>
          </div>
        </div>

        {/* Typography: Stylized High-Fashion Gradient Code & Titles */}
        <div className="space-y-2 max-w-lg">
          <div className="font-mono font-black text-4xl sm:text-5xl md:text-6xl tracking-tight bg-gradient-to-r from-red-500 via-rose-500 to-amber-500 bg-clip-text text-transparent drop-shadow-xs">
            {errorCode}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-foreground uppercase font-sans">
            {resolvedTitle}
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-muted-foreground leading-relaxed">
            {resolvedDescription}
          </p>
        </div>

        {/* Live Micro-Mesh Service Pills */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 w-full max-w-lg mx-auto">
          {resolvedServices.map((svc, i) => {
            const isOk = svc.status === "operational";
            const isDegraded = svc.status === "degraded";
            return (
              <div
                key={i}
                className="flex items-center justify-between px-3.5 py-2.5 rounded-xl border border-border/80 bg-card/65 backdrop-blur-xl transition-all hover:scale-[1.02] shadow-xs"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className={cn(
                      "w-2 h-2 rounded-full shrink-0",
                      isOk && "bg-emerald-500 shadow-[0_0_8px_#10b981]",
                      isDegraded && "bg-amber-500 animate-pulse shadow-[0_0_8px_#f59e0b]",
                      !isOk && !isDegraded && "bg-rose-500 animate-ping shadow-[0_0_8px_#f43f5e]"
                    )}
                  />
                  <span className="text-[12px] font-medium text-foreground truncate">
                    {svc.name}
                  </span>
                </div>
                <span
                  className={cn(
                    "text-[10px] font-mono uppercase font-semibold shrink-0 ml-2 px-1.5 py-0.5 rounded",
                    isOk && "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10",
                    isDegraded && "text-amber-600 dark:text-amber-400 bg-amber-500/10",
                    !isOk && !isDegraded && "text-rose-600 dark:text-rose-400 bg-rose-500/10"
                  )}
                >
                  {svc.latency ?? svc.status}
                </span>
              </div>
            );
          })}
        </div>

        {/* Frosted Glass Diagnostic Drawer with Copy Trace Button */}
        <div className="w-full max-w-lg mx-auto rounded-xl border border-border/80 bg-card/70 backdrop-blur-xl overflow-hidden transition-all shadow-xs text-left">
          <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-border/60 bg-muted/40 text-xs">
            <button
              type="button"
              onClick={() => setDetailsOpen(!detailsOpen)}
              className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors cursor-pointer select-none font-mono"
            >
              <Terminal className="w-3.5 h-3.5 text-rose-500 shrink-0" />
              <span className="truncate">
                Prism Trace: <strong className="text-foreground">{errorId}</strong>
              </span>
              {detailsOpen ? (
                <ChevronUp className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5 shrink-0" />
              )}
            </button>

            <button
              type="button"
              onClick={copyIncidentId}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[11px] font-mono bg-background hover:bg-muted border border-border transition-colors cursor-pointer shrink-0 ml-2"
            >
              {copied ? (
                <>
                  <Check className="w-3 h-3 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium">Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3 text-muted-foreground" />
                  <span>Copy Hash</span>
                </>
              )}
            </button>
          </div>

          {detailsOpen && (
            <div className="p-2.5 sm:p-3">
              <div className="p-3 sm:p-3.5 rounded-lg border border-neutral-200/90 dark:border-neutral-800 bg-neutral-100/70 dark:bg-neutral-950/80 text-rose-600 dark:text-rose-400 text-[11px] font-mono overflow-x-auto max-h-44 overflow-y-auto leading-relaxed whitespace-pre-wrap select-all shadow-xs selection:bg-rose-500/20">
                {sampleDetails}
              </div>
            </div>
          )}
        </div>

        {/* Interactive Floating Action Pills Hub */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md mx-auto pt-2">
          <button
            type="button"
            onClick={handleRetry}
            disabled={retrying}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-2.5 rounded-xl font-medium text-xs sm:text-sm bg-gradient-to-r from-red-600 via-rose-600 to-rose-500 hover:opacity-95 text-white shadow-lg shadow-rose-500/25 transition-all active:scale-95 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={cn("w-4 h-4", retrying && "animate-spin")} />
            {retrying ? "Re-crystallizing State..." : "Re-crystallize State"}
          </button>
          <button
            type="button"
            onClick={onHome}
            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-2.5 rounded-xl font-medium text-xs sm:text-sm bg-secondary hover:bg-secondary/80 text-secondary-foreground border border-border transition-all active:scale-95 cursor-pointer"
          >
            <Home className="w-4 h-4" />
            Return to Safety
          </button>
        </div>

        {onSupport && (
          <button
            type="button"
            onClick={onSupport}
            className="text-xs text-muted-foreground hover:text-rose-500 dark:hover:text-rose-400 inline-flex items-center gap-1.5 transition-colors cursor-pointer mt-1"
          >
            <LifeBuoy className="w-3.5 h-3.5" /> Consult Core Architecture Team &rarr;
          </button>
        )}
      </div>
    </section>
  );
}

export default ErrorPrismaticGlass;
