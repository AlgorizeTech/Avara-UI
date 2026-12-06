"use client";

import { cn } from "@/lib/utils";
import React, { forwardRef, useEffect, useLayoutEffect, useRef, useState } from "react";
import { FlowchartContext, useFlowchart } from "./flowchart-context";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

// ==========================================
// MOTION
// ==========================================
// Soft settle for the entrance, power2.out as a cubic-bezier for the line draw.
const NODE_IN_EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const DRAW_EASE = "cubic-bezier(.3333, 1, .6667, 1)";

// Nodes arrive left to right with the blur recipe; `backwards` fill means the
// filter is gone once the animation ends, so nothing keeps a layer.
const FLOWCHART_CSS = `
@keyframes flowchart-node-in {
  from { opacity: 0; transform: translateY(14px); filter: blur(10px); }
  to { opacity: 1; transform: none; filter: blur(0px); }
}
@media (prefers-reduced-motion: reduce) {
  [data-flow-node] { animation: none !important; }
}
@keyframes flowchart-draw {
  from { stroke-dashoffset: var(--flowchart-len); }
  to { stroke-dashoffset: 0; }
}
`;

// ==========================================
// COMPONENTS
// ==========================================

export interface FlowchartProps extends React.HTMLAttributes<HTMLDivElement> {
  initialActivePath?: string | null;
  color?: "primary" | "blue" | "indigo" | "rose" | "emerald" | "zinc";
  /**
   * `fixed` is the 900×400 blueprint canvas with a grid. `fluid` is just the
   * context and a positioned box, for connectors drawn between ordinary
   * layout — size the `FlowCanvas` yourself with `viewBox`.
   */
  layout?: "fixed" | "fluid";
}

export const Flowchart = forwardRef<HTMLDivElement, FlowchartProps>(
  (
    {
      children,
      initialActivePath = null,
      color = "primary",
      layout = "fixed",
      className,
      ...props
    },
    ref,
  ) => {
    const [activePath, setActivePath] = useState<string | null>(
      initialActivePath,
    );
    const containerRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);

    useIsomorphicLayoutEffect(() => {
      if (layout === "fluid") return;
      const el = containerRef.current;
      if (!el || typeof ResizeObserver === "undefined") return;

      const measure = () => {
        const availableWidth = el.clientWidth;
        if (availableWidth > 0 && availableWidth < 900) {
          setScale(availableWidth / 900);
        } else if (availableWidth >= 900) {
          setScale(1);
        }
      };

      measure();
      const ro = new ResizeObserver(measure);
      ro.observe(el);
      window.addEventListener("resize", measure);
      return () => {
        ro.disconnect();
        window.removeEventListener("resize", measure);
      };
    }, [layout]);

    if (layout === "fluid") {
      return (
        <FlowchartContext.Provider value={{ activePath, setActivePath, color }}>
          <div ref={ref} className={cn("relative w-full", className)} {...props}>
            {children}
          </div>
        </FlowchartContext.Provider>
      );
    }

    return (
      <FlowchartContext.Provider value={{ activePath, setActivePath, color }}>
        <div
          ref={ref}
          className={cn(
            "w-full rounded-[1.75rem] bg-card p-2 select-none overflow-hidden ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
            className,
          )}
          {...props}
        >
          <div
            ref={containerRef}
            className="w-full relative overflow-hidden rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50"
            style={{
              height: scale < 1 ? `${Math.ceil(400 * scale)}px` : "400px",
            }}
          >
            {/* Scaled Responsive Canvas Matrix Workspace Container */}
            <div
              className="absolute left-1/2 top-0 origin-top"
              style={{
                width: "900px",
                height: "400px",
                transform: `translateX(-50%) scale(${scale})`,
                transformOrigin: "top center",
              }}
            >
              {/* Dot grid, faded toward the edges so the canvas has no hard frame */}
              <div className="absolute inset-0 bg-[radial-gradient(circle,rgb(128_128_128/0.28)_1px,transparent_1.2px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_55%,transparent_100%)] pointer-events-none z-0" />

              {/* Content Container Layer */}
              <div className="relative z-10 w-full h-full">{children}</div>
            </div>
          </div>
        </div>
      </FlowchartContext.Provider>
    );
  },
);
Flowchart.displayName = "Flowchart";

export interface FlowNodeProps extends React.HTMLAttributes<HTMLDivElement> {
  id: string;
  title: string;
  description?: string;
  icon?: React.ElementType;
  connectedPaths?: string[];
}

export const FlowNode = forwardRef<HTMLDivElement, FlowNodeProps>(
  (
    {
      title,
      description,
      icon: Icon,
      connectedPaths = [],
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const { activePath, setActivePath, color } = useFlowchart();
    const nodeRef = useRef<HTMLDivElement>(null);

    React.useImperativeHandle(ref, () => nodeRef.current as HTMLDivElement);

    const isActiveNode = connectedPaths.includes(activePath || "");

    const colorThemes: Record<string, { dot: string; iconBg: string }> = {
      indigo: { dot: "bg-indigo-500", iconBg: "bg-indigo-500 text-white" },
      blue: { dot: "bg-blue-500", iconBg: "bg-blue-500 text-white" },
      rose: { dot: "bg-rose-500", iconBg: "bg-rose-500 text-white" },
      emerald: { dot: "bg-emerald-500", iconBg: "bg-emerald-500 text-white" },
      zinc: { dot: "bg-foreground", iconBg: "bg-foreground text-background" },
      // The default. Unlike the fixed palettes above it follows whatever
      // --primary the consumer's theme sets, so a flowchart matches the rest of
      // their app without being told which colour to use.
      primary: { dot: "bg-primary", iconBg: "bg-primary text-primary-foreground" },
    };

    const currentTheme = colorThemes[color] ?? colorThemes["primary"] ?? { dot: "", iconBg: "" };

    // Arrival runs left to right, then top to bottom, from where the node sits.
    const [delay, setDelay] = useState(0);
    useIsomorphicLayoutEffect(() => {
      const el = nodeRef.current;
      if (el) setDelay(el.offsetLeft / 900 * 0.35 + el.offsetTop / 400 * 0.1);
    }, []);

    const activate = () => {
      const first = connectedPaths[0];
      if (first) setActivePath(first);
    };

    return (
      <div
        ref={nodeRef}
        data-flow-node=""
        role="button"
        tabIndex={0}
        aria-pressed={isActiveNode}
        onClick={activate}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            activate();
          }
        }}
        // Enforced strict absolute height & width to secure connection nodes
        className={cn(
          "absolute w-[240px] h-[68px] p-3 rounded-[1.25rem] bg-card cursor-pointer flex items-center gap-3 select-none outline-none",
          "transition-[box-shadow,opacity,translate] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          isActiveNode
            ? "z-30 -translate-y-0.5 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.1),0_24px_48px_-24px_rgba(0,0,0,0.9)]"
            : cn(
                "z-20 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_12px_32px_-16px_rgba(0,0,0,0.8)] hover:-translate-y-0.5",
                activePath && "opacity-60 hover:opacity-100",
              ),
          className,
        )}
        style={{
          animation: `flowchart-node-in 0.4s ${NODE_IN_EASE} ${delay}s backwards`,
          ...style,
        }}
        {...props}
      >
        <style>{FLOWCHART_CSS}</style>
        {Icon && (
          <div
            className={cn(
              "size-10 rounded-full flex-shrink-0 flex items-center justify-center transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isActiveNode
                ? currentTheme.iconBg
                : "bg-[#F7F7F6] dark:bg-background/50 text-muted-foreground",
            )}
          >
            <Icon className="size-[18px]" />
          </div>
        )}
        <div className="min-w-0 flex-1">
          <h4 className="text-sm font-medium tracking-tight text-foreground truncate">
            {title}
          </h4>
          {description && (
            <p className="text-xs text-muted-foreground truncate mt-0.5">
              {description}
            </p>
          )}
        </div>
        {isActiveNode && (
          <span aria-hidden className="relative mr-1 flex size-2 shrink-0">
            <span className={cn("absolute inset-0 rounded-full opacity-60 animate-ping motion-reduce:animate-none", currentTheme.dot)} />
            <span className={cn("relative size-2 rounded-full", currentTheme.dot)} />
          </span>
        )}
      </div>
    );
  },
);
FlowNode.displayName = "FlowNode";

// ==========================================
// SVG CANVAS OVERLAY
// ==========================================
export type FlowCanvasProps = React.SVGAttributes<SVGSVGElement>;

export const FlowCanvas = forwardRef<SVGSVGElement, FlowCanvasProps>(
  ({ children, className, ...props }, ref) => {
    return (
      <svg
        ref={ref}
        width="900"
        height="400"
        viewBox="0 0 900 400"
        className={cn(
          "absolute inset-0 w-full h-full pointer-events-none z-10",
          className,
        )}
        {...props}
      >
        {children}
      </svg>
    );
  },
);
FlowCanvas.displayName = "FlowCanvas";

export interface FlowConnectionProps
  extends React.SVGAttributes<SVGPathElement> {
  id: string;
  path: string;
  /** Draw the resting line dashed — `true` for "4 6", or your own pattern. */
  dashed?: boolean | string;
  /** Dash pattern of the moving overlay while the route is active. */
  flowDash?: string;
  /** The soft blurred halo under the active line. */
  glow?: boolean;
  /** Seconds the draw-in takes on mount. */
  drawDuration?: number;
}

export const FlowConnection = forwardRef<SVGPathElement, FlowConnectionProps>(
  (
    { id, path, dashed = false, flowDash = "6 10", glow = true, drawDuration = 1.2, className, ...props },
    ref,
  ) => {
    const { activePath, color } = useFlowchart();
    const staticLineRef = useRef<SVGPathElement>(null);

    React.useImperativeHandle(
      ref,
      () => staticLineRef.current as SVGPathElement,
    );
    const isActive = activePath === id;
    const restingDash = dashed === true ? "4 6" : dashed || null;
    // The moving overlay waits for the line to finish drawing itself.
    const [drawn, setDrawn] = useState(false);
    // Where the route meets a node: a small port dot at each end.
    const [ends, setEnds] = useState<[DOMPoint, DOMPoint] | null>(null);

    useLayoutEffect(() => {
      const el = staticLineRef.current;
      if (!el) return;
      const total = el.getTotalLength();
      setEnds([el.getPointAtLength(0), el.getPointAtLength(total)]);
      const reduced =
        typeof window !== "undefined" &&
        window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
      if (reduced) {
        el.style.strokeDasharray = restingDash ?? "none";
        el.style.strokeDashoffset = "0";
        setDrawn(true);
        return;
      }
      const length = el.getTotalLength();
      // Draw-in: one dash as long as the line, its offset run from the full
      // length down to 0 (held hidden through the delay by `backwards`).
      el.style.strokeDasharray = `${length}px`;
      el.style.setProperty("--flowchart-len", `${length}px`);
      el.style.animation = `flowchart-draw ${drawDuration}s ${DRAW_EASE} 0.1s backwards`;

      let done = false;
      // Once drawn, hand the line its resting pattern — the draw-in borrowed
      // the dash array, so a dashed line has to be restored here.
      const finish = () => {
        if (done) return;
        done = true;
        window.clearTimeout(fallback);
        el.removeEventListener("animationend", onEnd);
        el.style.animation = "";
        el.style.strokeDasharray = restingDash ?? "none";
        el.style.strokeDashoffset = "0";
        setDrawn(true);
      };
      const onEnd = (e: AnimationEvent) => {
        if (e.target === el && e.animationName === "flowchart-draw") finish();
      };
      el.addEventListener("animationend", onEnd);
      // A canvas under `display: none` (e.g. `hidden lg:block`) never runs the
      // animation, so no animationend comes; finish on time regardless.
      const fallback = window.setTimeout(finish, (0.1 + drawDuration) * 1000 + 100);
      return () => {
        window.clearTimeout(fallback);
        el.removeEventListener("animationend", onEnd);
      };
      // Runs once: the draw-in is a mount effect, later `path` changes just move the line.
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // One dash + one gap is the loop length, so the flow never jumps.
    const flowCycle = flowDash
      .split(/[\s,]+/)
      .map(Number)
      .filter((n) => !Number.isNaN(n))
      .reduce((a, b) => a + b, 0);

    const strokeColors: Record<string, string> = {
      // A var() rather than a hex: SVG stroke resolves it, so the active
      // connector tracks the consumer's theme like the nodes do.
      primary: "var(--primary)",
      indigo: "#6366f1",
      blue: "#3b82f6",
      rose: "#f43f5e",
      emerald: "#10b981",
      zinc: "#71717a",
    };
    const activeStroke = strokeColors[color] ?? strokeColors["primary"] ?? "var(--primary)";

    return (
      <>
        {/* Base Blueprint Structural Track Vector Line */}
        <path
          ref={staticLineRef}
          d={path}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={cn(
            "text-foreground/15 transition-colors duration-500",
            className,
          )}
          {...props}
        />

        {ends &&
          ends.map((pt, i) => (
            <circle
              key={i}
              cx={pt.x}
              cy={pt.y}
              r="3.5"
              fill={isActive ? activeStroke : "currentColor"}
              className={cn("text-foreground/25 transition-[fill] duration-500", isActive && "text-transparent")}
            />
          ))}

        {/* Active Streaming Overlay Line */}
        {isActive && drawn && (
          <>
            <path
              d={path}
              fill="none"
              stroke={activeStroke}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={flowDash}
              className="animate-[flow-dash_1.2s_linear_infinite] motion-reduce:animate-none"
              style={{ "--flow-cycle": `${flowCycle || 16}px` } as React.CSSProperties}
            />
            {glow && (
              <path
                d={path}
                fill="none"
                stroke={activeStroke}
                strokeWidth="5"
                className="opacity-20 dark:opacity-30 blur-[2px]"
              />
            )}
          </>
        )}

        <style>{FLOWCHART_CSS}</style>
        <style>{`
          @keyframes flow-dash {
            to { stroke-dashoffset: calc(-1 * var(--flow-cycle, 16px)); }
          }
        `}</style>
      </>
    );
  },
);
FlowConnection.displayName = "FlowConnection";
