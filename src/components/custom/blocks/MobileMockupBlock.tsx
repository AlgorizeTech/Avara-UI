"use client";

import React, { useEffect, useLayoutEffect, useRef } from "react";
import { cn } from "@/lib/utils";

export interface MockupProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
  src?: string;
  videoSrc?: string;
}

/* ---------------------------------------------------------------- devices */

type Cutout =
  | { kind: "island"; w: number; h: number; top: number; sensor: boolean }
  | { kind: "notch"; w: number; h: number }
  | { kind: "punch"; size: number; top: number };

type Button = { side: "l" | "r"; top: number; h: number };

type DeviceSpec = {
  /** Outer size as classes, so a `className` can still override it. */
  size: string;
  /** Corner radius of the body, in px. */
  radius: number;
  /** Thickness of the metal rim, in px. */
  rim: number;
  /** Thickness of the black bezel around the screen, in px. */
  bezel: number;
  /** Height of the black bars above and below the screen (iPhone 5 only). */
  chrome?: number;
  cutout?: Cutout;
  buttons: Button[];
};

const phoneButtons = (extra: Button[] = []): Button[] => [
  { side: "l", top: 120, h: 28 },
  { side: "l", top: 170, h: 55 },
  { side: "l", top: 240, h: 55 },
  { side: "r", top: 190, h: 80 },
  ...extra,
];

const DEVICES = {
  iphone16: {
    size: "w-[330px] h-[680px]",
    radius: 56,
    rim: 3,
    bezel: 8,
    cutout: { kind: "island", w: 88, h: 27, top: 10, sensor: true },
    buttons: phoneButtons(),
  },
  iphone17: {
    size: "w-[340px] h-[712px]",
    radius: 60,
    rim: 3,
    bezel: 7,
    cutout: { kind: "island", w: 100, h: 29, top: 9, sensor: true },
    buttons: [
      { side: "l", top: 128, h: 30 },
      { side: "l", top: 188, h: 58 },
      { side: "l", top: 260, h: 58 },
      { side: "r", top: 200, h: 88 },
      { side: "r", top: 320, h: 36 },
    ],
  },
  iphone14: {
    size: "w-[330px] h-[680px]",
    radius: 56,
    rim: 4,
    bezel: 10,
    cutout: { kind: "island", w: 110, h: 32, top: 8, sensor: false },
    buttons: phoneButtons(),
  },
  iphone12: {
    size: "w-[330px] h-[680px]",
    radius: 56,
    rim: 4,
    bezel: 10,
    cutout: { kind: "notch", w: 150, h: 30 },
    buttons: phoneButtons(),
  },
  iphone5: {
    size: "w-[280px] h-[580px]",
    radius: 40,
    rim: 4,
    bezel: 4,
    chrome: 75,
    buttons: [
      { side: "l", top: 80, h: 24 },
      { side: "l", top: 130, h: 24 },
      { side: "l", top: 170, h: 24 },
    ],
  },
  iphone18: {
    size: "w-[344px] h-[724px]",
    radius: 62,
    rim: 3,
    bezel: 6,
    cutout: { kind: "island", w: 92, h: 26, top: 9, sensor: false },
    buttons: [
      { side: "l", top: 128, h: 30 },
      { side: "l", top: 188, h: 58 },
      { side: "l", top: 260, h: 58 },
      { side: "r", top: 200, h: 88 },
      { side: "r", top: 320, h: 36 },
    ],
  },
  galaxyS26: {
    size: "w-[334px] h-[708px]",
    radius: 24,
    rim: 3,
    bezel: 5,
    cutout: { kind: "punch", size: 13, top: 9 },
    buttons: [
      { side: "r", top: 150, h: 40 },
      { side: "r", top: 220, h: 80 },
    ],
  },
  ipad: {
    size: "w-[460px] h-[620px]",
    radius: 36,
    rim: 4,
    bezel: 14,
    cutout: { kind: "punch", size: 7, top: -9 },
    buttons: [{ side: "r", top: 60, h: 36 }],
  },
  androidTablet: {
    size: "w-[460px] h-[640px]",
    radius: 28,
    rim: 3,
    bezel: 12,
    cutout: { kind: "punch", size: 8, top: -9 },
    buttons: [
      { side: "r", top: 70, h: 40 },
      { side: "r", top: 130, h: 70 },
    ],
  },
  samsung: {
    size: "w-[330px] h-[700px]",
    radius: 28,
    rim: 3,
    bezel: 6,
    cutout: { kind: "punch", size: 14, top: 8 },
    buttons: [
      { side: "r", top: 150, h: 40 },
      { side: "r", top: 220, h: 80 },
    ],
  },
  pixel8: {
    size: "w-[320px] h-[670px]",
    radius: 48,
    rim: 4,
    bezel: 8,
    cutout: { kind: "punch", size: 16, top: 12 },
    buttons: [
      { side: "r", top: 180, h: 50 },
      { side: "r", top: 260, h: 100 },
    ],
  },
  pixel10: {
    size: "w-[330px] h-[690px]",
    radius: 40,
    rim: 3,
    bezel: 6,
    cutout: { kind: "punch", size: 14, top: 10 },
    buttons: [
      { side: "r", top: 170, h: 50 },
      { side: "r", top: 240, h: 100 },
    ],
  },
} satisfies Record<string, DeviceSpec>;

/* ------------------------------------------------------------------ parts */

const LENS_SHADOW = "shadow-[inset_0_0_2px_rgba(255,255,255,0.1)]";

/** A camera lens: a dark ring around a blue-tinted core. */
function Lens({ size }: { size: number }) {
  return (
    <span
      aria-hidden
      className={cn("flex shrink-0 items-center justify-center rounded-full bg-zinc-950", LENS_SHADOW)}
      style={{ width: size, height: size }}
    >
      <span className="size-1/2 rounded-full bg-blue-900/50" />
    </span>
  );
}

function CutoutView({ cutout, bezel }: { cutout: Cutout; bezel: number }) {
  const base = "pointer-events-none absolute inset-x-0 z-20 mx-auto bg-black";
  if (cutout.kind === "punch") {
    return (
      <div
        aria-hidden
        className={cn(base, "flex items-center justify-center rounded-full bg-zinc-950", LENS_SHADOW)}
        style={{ top: bezel + cutout.top, width: cutout.size, height: cutout.size }}
      >
        <span className="size-1/3 rounded-full bg-blue-900/60" />
      </div>
    );
  }
  if (cutout.kind === "notch") {
    return (
      <div
        aria-hidden
        className={cn(base, "flex items-center justify-center gap-4 rounded-b-3xl")}
        style={{ top: bezel, width: cutout.w, height: cutout.h }}
      >
        <span className="h-[6px] w-10 rounded-full bg-zinc-900" />
        <Lens size={12} />
      </div>
    );
  }
  return (
    <div
      aria-hidden
      className={cn(base, "flex items-center rounded-full px-3", cutout.sensor ? "justify-between" : "justify-end")}
      style={{ top: bezel + cutout.top, width: cutout.w, height: cutout.h }}
    >
      {cutout.sensor && <Lens size={9} />}
      <Lens size={13} />
    </div>
  );
}

function Media({ children, src, videoSrc }: Pick<MockupProps, "children" | "src" | "videoSrc">) {
  if (videoSrc) {
    return <video src={videoSrc} autoPlay loop muted playsInline className="h-full w-full object-cover" />;
  }
  if (src) {
    return <img src={src} alt="Mockup" className="h-full w-full object-cover" />;
  }
  return <>{children}</>;
}

/**
 * One phone. The body is lit by a soft shadow and a tonal step, never an
 * outline; the black bezel and the screen sit inside it.
 */
const Phone = React.forwardRef<HTMLDivElement, MockupProps & { spec: DeviceSpec }>(
  ({ spec, children, src, videoSrc, className, style, ...props }, ref) => {
    const { radius, rim, bezel, chrome, cutout, buttons } = spec;
    const bezelRadius = radius - rim;
    const screenRadius = chrome ? 0 : bezelRadius - bezel;

    return (
      <div
        ref={ref}
        className={cn(
          "relative mx-auto shrink-0 bg-gradient-to-b from-zinc-200 to-zinc-300 dark:from-zinc-700 dark:to-zinc-800",
          "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]",
          spec.size,
          className,
        )}
        style={{ borderRadius: radius, padding: rim, ...style }}
        {...props}
      >
        {buttons.map((b, i) => (
          <span
            key={i}
            aria-hidden
            className={cn(
              "absolute w-1 bg-zinc-300 dark:bg-zinc-700",
              b.side === "l" ? "-left-[3px] rounded-l-[2px]" : "-right-[3px] rounded-r-[2px]",
            )}
            style={{ top: b.top, height: b.h }}
          />
        ))}

        <div
          className="relative z-10 flex h-full w-full flex-col overflow-hidden bg-black"
          style={{ borderRadius: bezelRadius, padding: bezel }}
        >
          {chrome ? (
            <div className="-mx-1 flex shrink-0 items-center justify-center gap-3 bg-black" style={{ height: chrome }}>
              <Lens size={8} />
              <span className="h-[6px] w-11 rounded-full bg-zinc-800" />
            </div>
          ) : null}

          {cutout ? <CutoutView cutout={cutout} bezel={bezel} /> : null}

          <div
            className="relative min-h-0 w-full flex-1 overflow-hidden bg-background"
            style={{ borderRadius: screenRadius }}
          >
            <Media src={src} videoSrc={videoSrc}>
              {children}
            </Media>
          </div>

          {chrome ? (
            <div className="-mx-1 flex shrink-0 items-center justify-center bg-black" style={{ height: chrome }}>
              <span className="flex size-11 items-center justify-center rounded-full bg-zinc-900 shadow-[inset_0_0_6px_rgba(255,255,255,0.08)]">
                <span className="size-3.5 rounded-[4px] bg-zinc-800" />
              </span>
            </div>
          ) : null}
        </div>
      </div>
    );
  },
);
Phone.displayName = "Phone";

function createMockup(name: string, spec: DeviceSpec) {
  const Mockup = React.forwardRef<HTMLDivElement, MockupProps>((props, ref) => (
    <Phone ref={ref} spec={spec} {...props} />
  ));
  Mockup.displayName = name;
  return Mockup;
}

export const Iphone16ProMockup = createMockup("Iphone16ProMockup", DEVICES.iphone16);
export const Iphone17ProMaxMockup = createMockup("Iphone17ProMaxMockup", DEVICES.iphone17);
export const Iphone14ProMaxMockup = createMockup("Iphone14ProMaxMockup", DEVICES.iphone14);
export const Iphone12ProMaxMockup = createMockup("Iphone12ProMaxMockup", DEVICES.iphone12);
export const Iphone5Mockup = createMockup("Iphone5Mockup", DEVICES.iphone5);
export const SamsungS24UltraMockup = createMockup("SamsungS24UltraMockup", DEVICES.samsung);
export const GooglePixel8Mockup = createMockup("GooglePixel8Mockup", DEVICES.pixel8);
export const GooglePixel10Mockup = createMockup("GooglePixel10Mockup", DEVICES.pixel10);

export const Iphone18ProMaxMockup = createMockup("Iphone18ProMaxMockup", DEVICES.iphone18);
export const SamsungS26UltraMockup = createMockup("SamsungS26UltraMockup", DEVICES.galaxyS26);
export const IpadProMockup = createMockup("IpadProMockup", DEVICES.ipad);
export const AndroidTabletMockup = createMockup("AndroidTabletMockup", DEVICES.androidTablet);

/* -------------------------------------------------------------------- fit */

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Shrinks one frame to the width it is given, so a 460px tablet still fits a
 * 360px screen. It never scales up, keeps the frame centred and reserves the
 * scaled height, so nothing below it overlaps.
 */
export function MockupFit({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);

  useIsoLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;
    const fit = () => {
      const scale = Math.min(1, outer.clientWidth / inner.offsetWidth);
      inner.style.transform = `translateX(-50%) scale(${scale})`;
      outer.style.height = `${inner.offsetHeight * scale}px`;
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(outer);
    observer.observe(inner);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={outerRef} className={cn("relative w-full", className)} {...props}>
      <div
        ref={innerRef}
        className="absolute left-0 top-0 w-max origin-top"
        style={{ left: "50%", transform: "translateX(-50%)" }}
      >
        {children}
      </div>
    </div>
  );
}
