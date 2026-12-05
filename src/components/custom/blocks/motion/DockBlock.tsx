"use client";

import { cn } from "@/lib/utils";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  type MotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import React, { useEffect, useRef, useState } from "react";

export interface DockItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  onClick?: () => void;
  isActive?: boolean;
  badge?: string | number;
}

export interface DockProps extends React.HTMLAttributes<HTMLDivElement> {
  items: DockItem[];
  baseSize?: number;
  magnification?: number;
  distance?: number;
  containerHeight?: number | string;
  gap?: number;
}

export const Dock = React.forwardRef<HTMLDivElement, DockProps>(
  (
    {
      items,
      baseSize = 48,
      magnification = 80,
      distance = 140,
      containerHeight = 64,
      gap = 12,
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const mouseX = useMotionValue(Infinity);
    const [screenTier, setScreenTier] = useState<"desktop" | "tablet" | "mobile">("desktop");

    // Automatically detect small screens to scale down physics on touch devices
    useEffect(() => {
      const handleResize = () => {
        const w = window.innerWidth;
        if (w < 480) {
          setScreenTier("mobile");
        } else if (w < 640) {
          setScreenTier("tablet");
        } else {
          setScreenTier("desktop");
        }
      };
      handleResize();
      window.addEventListener("resize", handleResize);
      return () => window.removeEventListener("resize", handleResize);
    }, []);

    const isSmallMobile = screenTier === "mobile";
    const isTablet = screenTier === "tablet";
    const isMobile = isSmallMobile || isTablet;
    const isCrowded = items.length >= 7;

    // Responsive physics sizing fallbacks for mobile viewports
    const effectiveBaseSize = isSmallMobile && isCrowded
      ? Math.min(baseSize, 28)
      : isMobile
      ? Math.min(baseSize, isCrowded ? 34 : 36)
      : baseSize;

    const effectiveMagnification = isSmallMobile && isCrowded
      ? Math.min(magnification, 40)
      : isMobile
      ? Math.min(magnification, isCrowded ? 48 : 52)
      : magnification;

    const effectiveDistance = isSmallMobile && isCrowded
      ? Math.min(distance, 70)
      : isMobile
      ? Math.min(distance, 100)
      : distance;

    const effectiveGap = isSmallMobile && isCrowded
      ? Math.min(gap, 4)
      : isMobile
      ? Math.min(gap, 6)
      : gap;

    const dynamicHeight = typeof containerHeight === "number"
      ? `${
          isSmallMobile && isCrowded
            ? Math.min(containerHeight, 52)
            : isMobile
            ? Math.min(containerHeight, 60)
            : containerHeight
        }px`
      : containerHeight;

    return (
      <div
        ref={ref}
        onMouseMove={(e) => mouseX.set(e.clientX)}
        onMouseLeave={() => mouseX.set(Infinity)}
        style={{
          height: dynamicHeight,
          gap: `${effectiveGap}px`,
          ...style,
        }}
        className={cn(
          "mx-auto flex items-end justify-center rounded-[1.75rem] transition-[height,gap,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
          isSmallMobile && isCrowded
            ? "px-1.5 pt-1 pb-0.5"
            : "px-2 sm:px-4 pt-1 sm:pt-2.5 pb-0.5 sm:pb-2.5",
          "bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60",
          "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
          "w-fit max-w-[calc(100%-0.5rem)] sm:max-w-full overflow-visible",
          className,
        )}
        {...props}
      >
        {items.map((item) => (
          <DockIcon
            key={item.id}
            item={item}
            mouseX={mouseX}
            baseSize={effectiveBaseSize}
            magnification={effectiveMagnification}
            distance={effectiveDistance}
            isMobile={isMobile}
          />
        ))}
      </div>
    );
  },
);

Dock.displayName = "Dock";

interface DockIconProps {
  item: DockItem;
  mouseX: MotionValue<number>;
  baseSize: number;
  magnification: number;
  distance: number;
  isMobile: boolean;
}

const DockIcon: React.FC<DockIconProps> = ({
  item,
  mouseX,
  baseSize,
  magnification,
  distance,
}) => {
  const iconRef = useRef<HTMLButtonElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const distanceFromMouse = useTransform(mouseX, (val: number) => {
    const bounds = iconRef.current?.getBoundingClientRect() ?? {
      x: 0,
      width: 0,
    };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(
    distanceFromMouse,
    [-distance, 0, distance],
    [baseSize, magnification, baseSize],
  );

  const width = useSpring(widthSync, {
    mass: 0.1,
    stiffness: 150,
    damping: 12,
  });

  return (
    <div className="relative flex flex-col items-center shrink-0">
      {/* Floating Tooltip (Renders on all devices on hover/touch) */}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 5, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            className="absolute -top-6 sm:-top-9 px-2.5 py-1 rounded-full text-[10px] sm:text-xs font-medium whitespace-nowrap pointer-events-none bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] z-50"
          >
            {item.label}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Interactive Dock Button */}
      <motion.button
        ref={iconRef}
        style={{ width, height: width }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onClick={() => {
          if (item.onClick) item.onClick();
          setIsHovered(false);
        }}
        aria-label={item.label}
        className={cn(
          "relative flex items-center justify-center rounded-2xl transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer select-none shrink-0 motion-reduce:transition-none",
          "bg-[#F7F7F6] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70",
          "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          "text-foreground active:scale-[0.98]",
        )}
      >
        {/* Notification Badge */}
        {item.badge && (
          <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5 sm:h-4 sm:min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] sm:text-[10px] font-semibold text-primary-foreground ring-2 ring-card">
            <span aria-hidden className="absolute inset-0 rounded-full bg-primary/40 animate-ping motion-reduce:animate-none" />
            <span className="relative">{item.badge}</span>
          </span>
        )}

        {/* Scaled Icon Container */}
        <div className="flex items-center justify-center w-3/5 h-3/5 pointer-events-none">
          {item.icon}
        </div>
      </motion.button>

      {/* Active Dot Indicator */}
      <div className="h-1 sm:h-1.5 w-full flex items-center justify-center mt-1">
        {item.isActive && (
          <motion.div
            layoutId="active-dot"
            className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-primary"
          />
        )}
      </div>
    </div>
  );
};
