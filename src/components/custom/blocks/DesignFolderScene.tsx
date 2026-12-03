"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { designFolderOutline } from "./rounded-polygon";
import { springLinear } from "./motion-curves";

// The design size of the whole scene; smaller containers scale it down.
const STAGE_W = 960;
const STAGE_H = 700;

// The folder box, drawn at its on-screen size with Folder's rounded corners.
const FOLDER_W = 720;
const FOLDER_H = 440;
const FOLDER_PATH = designFolderOutline(FOLDER_W, FOLDER_H);

// The widest the scene may grow: 379px, the width it shows at the md breakpoint
// (768px screen), and 20% more (455px) from lg up, so larger screens do not
// scale the scene up any further.
const FRAME_MAX_W = "max-w-[379px] lg:max-w-[455px]";

const ACCENT_PRESETS: Record<string, string> = {
  indigo: "#6366f1",
  rose: "#f43f5e",
  emerald: "#10b981",
  zinc: "#18181b",
};

/** A preset name or any CSS colour; unset, "primary" or "default" keeps the theme. */
function resolveAccent(color?: string) {
  if (!color || color === "primary" || color === "default") return undefined;
  return ACCENT_PRESETS[color] || color;
}

export interface DesignFolderSceneProps {
  color?: string;
  className?: string;
  /** Receives the stage element, e.g. to watch it with an IntersectionObserver. */
  stageRef?: React.RefObject<HTMLDivElement | null>;
  /** Spread onto the stage, e.g. pointer handlers for a hover-driven fan. */
  stageProps?: React.HTMLAttributes<HTMLDivElement>;
  /** The cards, positioned inside a stage of 960×700 behind the folder. */
  children?: React.ReactNode;
}

/**
 * The scene shared by the Design folders: a stage for cards, and the folder
 * in front of it with its "Design Components" wordmark. The stage is laid out
 * once at 960×700 and scaled down to fit its container, so on a phone it is a
 * smaller copy of the desktop scene rather than a re-flowed one whose cards
 * crowd and crop.
 */
export function DesignFolderScene({ color, className, stageRef, stageProps, children }: DesignFolderSceneProps) {
  const resolvedColor = resolveAccent(color);
  const customStyle = resolvedColor ? ({ "--primary": resolvedColor } as React.CSSProperties) : undefined;

  const frameRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState<number | null>(null);
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    const measure = () => setScale(Math.min(1, frame.clientWidth / STAGE_W));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(frame);
    return () => ro.disconnect();
  }, []);

  return (
    <section
      style={customStyle}
      className={cn("relative w-full py-4 md:py-8 select-none flex justify-center items-center", className)}
    >
      {/* The frame takes the container's width and the scaled height; the stage
          inside is always laid out at full size and scaled to fit. */}
      <div
        ref={frameRef}
        className={cn("w-full", FRAME_MAX_W, scale === null && "invisible")}
        style={{ height: STAGE_H * (scale ?? 1) }}
      >
        <div
          {...stageProps}
          ref={stageRef}
          className={cn("relative flex items-end justify-center origin-top-left", stageProps?.className)}
          style={{ ...stageProps?.style, width: STAGE_W, height: STAGE_H, transform: `scale(${scale ?? 1})` }}
        >
          <div className="absolute inset-0 z-10 pointer-events-none">
            <div className="relative w-full h-full pointer-events-auto">{children}</div>
          </div>

          {/* The folder in front, solid so cards tucked behind never show through. */}
          <div className="absolute bottom-0 z-30 pointer-events-none" style={{ width: FOLDER_W, height: FOLDER_H }}>
            <div className="relative w-full h-full">
              <svg
                className="absolute inset-0 w-full h-full overflow-visible"
                viewBox={`0 0 ${FOLDER_W} ${FOLDER_H}`}
                style={{ filter: "drop-shadow(0 1px 2px rgba(0,0,0,0.04)) drop-shadow(0 18px 24px rgba(0,0,0,0.1))" }}
                aria-hidden
              >
                <defs>
                  {/* A faint white wash keeps the top-left highlight. */}
                  <linearGradient id="themeFolderGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#ffffff" stopOpacity="0.14" />
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="0.06" />
                    <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
                  </linearGradient>
                </defs>
                {/* A soft tint of the colour, not the colour itself — the same
                    OKLCH recipe as Folder, so every theme reads light and calm. */}
                <path d={FOLDER_PATH} fill="oklch(from var(--primary) 0.88 calc(c * 0.4) h)" />
                <path d={FOLDER_PATH} fill="url(#themeFolderGradient)" />
              </svg>

              <div className="absolute inset-0 p-20 flex flex-col justify-end pointer-events-auto">
                <h3
                  className="relative z-10 text-7xl font-semibold tracking-tight leading-[1.05]"
                  // Deep ink of the same hue, readable on the light tint.
                  style={{ color: "oklch(from var(--primary) 0.32 calc(c * 0.6) h)" }}
                >
                  Design<br />Components
                </h3>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// Springs, drawn as CSS `linear()` curves: the fan-out, the retract into the
// folder, and the lift under the pointer (the move and the scale).
const FAN_OUT = springLinear({ stiffness: 90, damping: 14 });
const RETRACT = springLinear({ stiffness: 110, damping: 15 });
const HOVER_MOVE = springLinear({ stiffness: 500, damping: 25 });
const HOVER_SCALE = springLinear({ stiffness: 550, damping: 30 });
const HOVER_LAYER = "0.3s cubic-bezier(0.25, 0.1, 0.35, 1)";
const timing = (spring: { duration: number; easing: string }, delay = 0) =>
  `${spring.duration}ms ${spring.easing}${delay ? ` ${delay}s` : ""}`;

/** One card of the fan: where it is laid out, where it starts (tucked in the folder), and how it lifts. */
export interface FanCard {
  /** Where the card sits on the 960×700 stage when fanned out. */
  box: { top: string; left?: string; right?: string; width: number; height: number };
  /** Tucked offset in the folder, from the card's place. */
  initX: number;
  initY: number;
  rotate: number;
  delay: number;
  zIndex: number;
  hoverScale: number;
  hoverRotate: number;
}

/** The eight cards the Design folders fan out, in the order they come out. */
export const FAN_CARDS: FanCard[] = [
  { initX: 240, initY: 340, rotate: -8, delay: 0.1, zIndex: 11, hoverScale: 1.06, hoverRotate: -3, box: { top: "6%", left: "16%", width: 320, height: 235 } },
  { initX: 60, initY: 350, rotate: 2, delay: 0.22, zIndex: 14, hoverScale: 1.06, hoverRotate: 0, box: { top: "4%", left: "40%", width: 330, height: 240 } },
  { initX: -240, initY: 340, rotate: 12, delay: 0.34, zIndex: 11, hoverScale: 1.06, hoverRotate: 4, box: { top: "4%", right: "12%", width: 290, height: 235 } },
  { initX: 180, initY: 280, rotate: -4, delay: 0.46, zIndex: 16, hoverScale: 1.05, hoverRotate: -1, box: { top: "18%", left: "23%", width: 350, height: 295 } },
  { initX: -180, initY: 260, rotate: 4, delay: 0.7, zIndex: 18, hoverScale: 1.05, hoverRotate: 1, box: { top: "20%", right: "18%", width: 350, height: 420 } },
  { initX: 260, initY: 250, rotate: -12, delay: 0.82, zIndex: 10, hoverScale: 1.05, hoverRotate: -6, box: { top: "28%", left: "9%", width: 290, height: 385 } },
  { initX: -260, initY: 250, rotate: 12, delay: 0.94, zIndex: 10, hoverScale: 1.05, hoverRotate: 6, box: { top: "28%", right: "5%", width: 290, height: 385 } },
  { initX: 60, initY: 250, rotate: 1, delay: 0.58, zIndex: 28, hoverScale: 1.06, hoverRotate: 0, box: { top: "28%", left: "36%", width: 330, height: 295 } },
];

/**
 * The fan shared by the Design folders: the cards spring out of the folder the
 * first time it scrolls into view, then one at a time retracts and returns
 * while the folder is on screen, and the card under a mouse lifts. Attach
 * `stageRef` to the scene and spread `cardMotion(i)` on each of the
 * `FAN_CARDS`; it places, sizes and animates the card.
 */
export function useFolderFan() {
  const [isInView, setIsInView] = useState(false);
  const [retractedIndex, setRetractedIndex] = useState<number | null>(null);

  // The retract loop runs only while the folder is on screen: off screen it
  // would keep re-rendering every card for nothing. It picks up at the next
  // card when the reader scrolls back.
  const [onScreen, setOnScreen] = useState(false);
  const nextCardRef = useRef(0);

  useEffect(() => {
    if (!isInView || !onScreen) return;

    let interval = 0;
    let bringBack = 0;
    // Start the loop 2 seconds after the entrance fan-out (or the return).
    const startTimer = window.setTimeout(() => {
      interval = window.setInterval(() => {
        setRetractedIndex(nextCardRef.current);

        // Bring the card back out after 900ms.
        bringBack = window.setTimeout(() => {
          setRetractedIndex(null);
          nextCardRef.current = (nextCardRef.current + 1) % FAN_CARDS.length;
        }, 900);
      }, 2500);
    }, 2000);

    // Every timer is cleared here, the interval and the pending bring-back
    // included, so leaving the screen or unmounting stops the loop cold.
    return () => {
      window.clearTimeout(startTimer);
      window.clearInterval(interval);
      window.clearTimeout(bringBack);
      setRetractedIndex(null);
    };
  }, [isInView, onScreen]);

  // The stage reports when it is on screen; the first time also starts the fan-out.
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (entry.isIntersecting) {
        setIsInView(true);
        setOnScreen(true);
      } else setOnScreen(false);
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // The card under a (non-touch) pointer lifts, turns and rises above the rest.
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  // Fan-out: each card starts small and hidden down in the folder and springs
  // out to its place after its own delay; the retract loop springs one back
  // in. A lifted card springs to its hover pose, and settles back the way it
  // fanned out, its delay included.
  const cardMotion = (index: number) => {
    const card = FAN_CARDS[index];
    const state = !isInView ? "hidden" : retractedIndex === index ? "retracted" : "visible";
    const tucked = state !== "visible";
    const hovered = hoveredIndex === index;
    const settle = state === "visible" ? timing(FAN_OUT, card.delay) : timing(RETRACT);
    const move = hovered ? timing(HOVER_MOVE) : settle;
    return {
      style: {
        ...card.box,
        translate: `${tucked ? card.initX : 0}px ${hovered ? -10 : tucked ? card.initY : 0}px`,
        scale: hovered ? card.hoverScale : tucked ? 0.2 : 1,
        rotate: `${hovered ? card.hoverRotate : tucked ? 0 : card.rotate}deg`,
        opacity: tucked ? 0 : 1,
        zIndex: hovered ? 40 : card.zIndex,
        transition: [
          `translate ${move}`,
          `rotate ${move}`,
          `scale ${hovered ? timing(HOVER_SCALE) : settle}`,
          `opacity ${settle}`,
          `z-index ${hovered ? HOVER_LAYER : settle}`,
        ].join(", "),
      } as React.CSSProperties,
      onPointerEnter: (e: React.PointerEvent) => {
        if (e.pointerType !== "touch") setHoveredIndex(index);
      },
      onPointerLeave: () => setHoveredIndex((current) => (current === index ? null : current)),
    };
  };

  return { stageRef, cardMotion };
}