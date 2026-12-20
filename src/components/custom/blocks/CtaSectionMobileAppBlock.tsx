"use client";

import { useRef, useEffect, useMemo, useCallback } from "react";
import {
  Sparkles,
  Star,
  Play,
  Signal,
  Wifi,
  Battery,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion } from "@/lib/animate";
import { Iphone16ProMockup } from "@/components/custom/blocks/MobileMockupBlock";
import {
  useIsomorphicLayoutEffect,
  resolveThemeColor,
  type CtaSectionProps,
} from "@/components/custom/ui/cta-section-kit";

// ==========================================
// MOBILE APP SHOWCASE CTA (IPHONE MOCKUP)
// Two-Section Transition: Section 1 (Center Phone) -> Section 2 (Left Phone + Right Content)
// Driven by Parent Scroll / Wheel / Touch / Stepper
// ==========================================
export type CtaSectionMobileAppProps = Omit<CtaSectionProps, "variant">;

/** Mobile app showcase: an iPhone mockup that moves from centre to a side panel on scroll. */
export function CtaSectionMobileApp({
  heading = "Aura Clearmind..\nYour partner in wellness.",
  headingAccent: _headingAccent = "Your partner",
  subheading = "Find and book your favorite yoga classes, guided meditation, and daily mindful wellness sessions from anywhere with our all-in-one mobile app, designed to bring balance, clarity, and peace to your life.",
  statement,
  badge = "Mobile App Available",
  appleStoreHref = "#",
  googlePlayHref = "#",
  showAppStoreBadges = true,
  userName = "Alicia Regis",
  userAvatar = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,c_limit/v1790145142/pexels-photo-2043590-1790145143488.jpg",
  featuredWorkoutTitle = "Wellness Workshops",
  featuredWorkoutImage = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
  workoutDuration = "10 Min",
  workoutCalories = "300 Kcal",
  color,
  scrollProgress,
  phonePosition = "left",
  cardBackground,
  rounded,
  className,
  style,
  ...props
}: CtaSectionMobileAppProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const phoneColRef = useRef<HTMLDivElement>(null);

  const bgRef = useRef<HTMLDivElement>(null);
  const discRef = useRef<HTMLDivElement>(null);
  const phoneRef = useRef<HTMLDivElement>(null);
  const copyRef = useRef<HTMLDivElement>(null);
  const initialProgress = scrollProgress !== undefined ? Math.max(0, Math.min(1, scrollProgress)) : 0;
  const targetRef = useRef(initialProgress);
  const currentRef = useRef(initialProgress);
  const shiftRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const activeAccent = resolveThemeColor(color, "var(--primary)");
  const descriptionText = subheading || statement;

  // Dynamic radius variables bound directly to global --radius token from the theme customizer sidebar
  const dynamicRadius =
    rounded !== undefined
      ? typeof rounded === "number"
        ? `${rounded}px`
        : rounded
      : "var(--radius, 1rem)";
  const containerRadius = dynamicRadius;
  const cardRadius = dynamicRadius;
  const buttonRadius = dynamicRadius;
  const pillRadius = dynamicRadius;
  const iconRadius = dynamicRadius;

  // Paint one frame straight onto the elements. Scrubbing never re-renders the
  // phone, so a wheel tick costs a handful of style writes instead of a React pass.
  const paint = useCallback(
    (p: number) => {
      const ease = 1 - Math.pow(1 - p, 3);
      const sec2 = Math.max(0, Math.min(1, (p - 0.12) / 0.88));
      const sec2Ease = 1 - Math.pow(1 - sec2, 3);
      if (phoneRef.current) {
        phoneRef.current.style.transform = `translate3d(${(shiftRef.current * (1 - ease)).toFixed(2)}px,0,0)`;
      }
      if (discRef.current) discRef.current.style.opacity = String(sec2Ease);
      if (bgRef.current) {
        bgRef.current.style.opacity = String(sec2Ease);
        bgRef.current.style.transform = `scale(${(0.96 + 0.04 * sec2Ease).toFixed(4)})`;
      }
      if (copyRef.current) {
        const dir = phonePosition === "left" ? 35 : -35;
        copyRef.current.style.transform = `translate3d(${((1 - sec2Ease) * dir).toFixed(2)}px,0,0)`;
        copyRef.current.style.pointerEvents = sec2 > 0.6 ? "auto" : "none";
        // Each part of the copy arrives on its own slice of the scroll, top to bottom.
        copyRef.current.querySelectorAll<HTMLElement>("[data-arrive]").forEach((el) => {
          const t = Math.max(0, Math.min(1, (sec2Ease - Number(el.dataset.arrive) * 0.12) / 0.5));
          const e = 1 - Math.pow(1 - t, 3);
          el.style.opacity = e.toFixed(3);
          el.style.transform = e >= 1 ? "" : `translate3d(0,${((1 - e) * 14).toFixed(1)}px,0)`;
          el.style.filter = e >= 1 ? "" : `blur(${((1 - e) * 10).toFixed(1)}px)`;
        });
      }
    },
    [phonePosition],
  );

  // Chase the target with a time-based ease, and stop the loop once it arrives.
  const chase = useCallback(() => {
    if (rafRef.current !== null) return;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const diff = targetRef.current - currentRef.current;
      if (Math.abs(diff) < 0.0005) {
        currentRef.current = targetRef.current;
        paint(currentRef.current);
        rafRef.current = null;
        return;
      }
      currentRef.current += diff * (1 - Math.exp(-dt * 10));
      paint(currentRef.current);
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, [paint]);

  const setTarget = useCallback(
    (value: number) => {
      targetRef.current = Math.max(0, Math.min(1, value));
      if (prefersReducedMotion()) currentRef.current = targetRef.current;
      chase();
    },
    [chase],
  );

  // The external prop wins when given.
  useEffect(() => {
    if (scrollProgress !== undefined) setTarget(scrollProgress);
  }, [scrollProgress, setTarget]);

  useEffect(
    () => () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    },
    [],
  );

  // Distance from the side column to the middle of the stage (desktop only).
  useIsomorphicLayoutEffect(() => {
    const update = () => {
      if (!stageRef.current || !phoneColRef.current) return;
      const stage = stageRef.current.getBoundingClientRect();
      const col = phoneColRef.current.getBoundingClientRect();
      const stageCenter = stage.left + stage.width / 2;
      const colCenter = col.left + col.width / 2;
      shiftRef.current = window.innerWidth >= 1024 ? Math.round(stageCenter - colCenter) : 0;
      paint(currentRef.current);
    };
    update();
    const observer = new ResizeObserver(update);
    if (stageRef.current) observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, [paint]);

  // Wheel and touch scrub the transition while it is part-way; once it is fully
  // open or closed the page scrolls as normal, so the section never traps it.
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let touchY = 0;

    const scrub = (step: number, event: Event) => {
      const t = targetRef.current;
      if ((step > 0 && t < 1) || (step < 0 && t > 0)) {
        if (event.cancelable) event.preventDefault();
        setTarget(t + step);
        return true;
      }
      return false;
    };

    const onWheel = (e: WheelEvent) => {
      if (scrollProgress !== undefined || Math.abs(e.deltaY) < 1) return;
      const unit = e.deltaMode === 1 ? 16 : 1;
      scrub(e.deltaY * unit * 0.0022, e);
    };
    const onTouchStart = (e: TouchEvent) => {
      touchY = e.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      if (scrollProgress !== undefined || e.touches.length === 0) return;
      const y = e.touches[0].clientY;
      const delta = touchY - y;
      touchY = y;
      if (Math.abs(delta) > 0) scrub(delta * 0.0035, e);
    };

    container.addEventListener("wheel", onWheel, { passive: false });
    container.addEventListener("touchstart", onTouchStart, { passive: true });
    container.addEventListener("touchmove", onTouchMove, { passive: false });
    return () => {
      container.removeEventListener("wheel", onWheel);
      container.removeEventListener("touchstart", onTouchStart);
      container.removeEventListener("touchmove", onTouchMove);
    };
  }, [scrollProgress, setTarget]);

  // Scrollbar, keyboard and drag scrolling never reach the wheel handler, so the
  // page position settles the transition at its ends instead of steering it.
  useEffect(() => {
    if (scrollProgress !== undefined) return;
    const onScroll = () => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.top > vh) setTarget(0);
      else if (rect.top + rect.height / 2 < vh * 0.4 && targetRef.current < 1) setTarget(1);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [scrollProgress, setTarget]);

  // Split heading into 2 clean lines: Upper line shorter width, Lower line wider width
  const heading2Lines = useMemo(() => {
    if (heading.includes("\n")) {
      const [l1, ...rest] = heading.split("\n");
      return { line1: l1.trim(), line2: rest.join(" ").trim() };
    }
    if (heading.includes(",")) {
      const idx = heading.indexOf(",");
      return {
        line1: heading.slice(0, idx + 1).trim(),
        line2: heading.slice(idx + 1).trim(),
      };
    }
    const words = heading.split(" ");
    const splitIndex = Math.max(1, Math.floor(words.length * 0.35));
    return {
      line1: words.slice(0, splitIndex).join(" "),
      line2: words.slice(splitIndex).join(" "),
    };
  }, [heading]);

  const isPhoneOnLeft = phonePosition === "left";

  // Copy starts hidden; paint() reveals each [data-arrive] part as the scroll advances.
  const arrive = (index: number) => ({
    "data-arrive": index,
    style: { opacity: initialProgress >= 1 ? 1 : 0 },
  });

  return (
    <div
      ref={containerRef}
      className={cn(
        "relative w-full max-w-6xl mx-auto select-none overflow-hidden min-h-[700px] sm:min-h-[720px] lg:min-h-[740px] flex items-center justify-center transition-colors border border-neutral-200/60 dark:border-white/10",
        className,
      )}
      style={{
        borderRadius: containerRadius,
        ...style,
      }}
      {...props}
    >
      {/* =========================================
          SECTION 2 (SHOWCASE PHASE: AUTHENTIC WELLNESS SAGE CARD)
          ========================================= */}
      <div
        ref={bgRef}
        className="absolute inset-0 pointer-events-none shadow-xl overflow-hidden"
        style={{
          opacity: initialProgress,
          borderRadius: containerRadius,
          background: cardBackground
            ? cardBackground
            : `linear-gradient(135deg, color-mix(in srgb, ${activeAccent} 80%, black) 0%, color-mix(in srgb, ${activeAccent} 52%, black) 100%)`,
        }}
        aria-hidden="true"
      >
        {/* Dark mode overlay so custom colors blend smoothly in dark mode */}
        <div
          className="absolute inset-0 hidden dark:block bg-black/60 pointer-events-none"
          style={{ borderRadius: containerRadius }}
        />

        {/* Soft Ambient Radial Lighting */}
        <div
          className="absolute -right-20 -bottom-20 w-[450px] h-[450px] rounded-full blur-[80px] opacity-30 pointer-events-none bg-white/20 dark:bg-white/5"
          aria-hidden="true"
        />
      </div>

      {/* =========================================
          STAGE CONTENT GRID
          ========================================= */}
      <div
        ref={stageRef}
        className="relative z-10 w-full h-full grid grid-cols-1 lg:grid-cols-12 items-center gap-8 p-6 sm:p-8 md:p-10 overflow-hidden"
      >
        {/* =========================================
            PHONE COLUMN (MOCKUP WITH SMOOTH GLIDE MOTION)
            Glides smoothly from Center (Section 1) to Side (Section 2)
            ========================================= */}
        <div
          ref={phoneColRef}
          className={cn(
            "flex justify-center items-center relative z-20 my-auto self-center",
            isPhoneOnLeft
              ? "lg:col-span-5 lg:order-1"
              : "lg:col-start-8 lg:col-span-5 lg:order-2",
          )}
        >
          {/* Circular backdrop disc behind the phone (matching screenshot) */}
          <div
            ref={discRef}
            className="absolute size-[360px] sm:size-[420px] rounded-full border border-white/20 dark:border-white/5 pointer-events-none shadow-inner"
            style={{
              opacity: initialProgress,
              backgroundColor: `color-mix(in srgb, ${activeAccent} 70%, white)`,
            }}
            aria-hidden="true"
          />

          {/* iPhone Mockup Container with Motion */}
          <div
            ref={phoneRef}
            style={{ willChange: "transform" }}
            className="relative flex items-center justify-center"
          >
            <div className="scale-[0.82] xs:scale-[0.88] sm:scale-[0.94] lg:scale-100 origin-center transition-transform">
              <Iphone16ProMockup
                className="w-[330px] h-[680px] shadow-[0_2px_4px_rgba(0,0,0,0.08),0_32px_64px_-20px_rgba(0,0,0,0.38)] dark:shadow-[0_2px_4px_rgba(0,0,0,0.4),0_32px_72px_-20px_rgba(0,0,0,0.85)]"
              >
                {/* Screen Content: Authentic Yoga & Wellness App Interface */}
                <div className="relative w-full h-full flex flex-col justify-between bg-white dark:bg-[#141418] text-neutral-900 dark:text-neutral-100 p-4 pt-11 pb-4 select-none font-sans overflow-hidden">
                  {/* Status Bar */}
                  <div className="absolute top-2.5 inset-x-0 px-6 flex items-center justify-between text-[11px] font-semibold text-neutral-800 dark:text-neutral-200 z-30 pointer-events-none">
                    <span>9:41</span>
                    <div className="flex items-center gap-1.5 text-neutral-700 dark:text-neutral-300">
                      <Signal size={11} />
                      <Wifi size={11} />
                      <Battery size={13} className="fill-current" />
                    </div>
                  </div>

                  {/* Main App Feed */}
                  <div className="space-y-3">
                    {/* Greeting & Avatar */}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-[10px] font-medium text-neutral-500 dark:text-neutral-400 block">
                          Hello
                        </span>
                        <h4 className="text-sm sm:text-base font-bold text-neutral-950 dark:text-white tracking-tight">
                          {userName}
                        </h4>
                      </div>
                      <div className="size-8 rounded-full bg-gradient-to-tr from-emerald-600 to-lime-500 p-0.5 shadow-sm">
                        <img
                          src={userAvatar}
                          alt={userName}
                          width={32}
                          height={32}
                          decoding="async"
                          className="size-full rounded-full object-cover"
                        />
                      </div>
                    </div>

                    {/* Level / Filter Pills */}
                    <div className="flex items-center gap-1.5">
                      {["Beginner", "Intermediate", "Advanced"].map((level, i) => (
                        <span
                          key={level}
                          style={{ borderRadius: pillRadius }}
                          className={cn(
                            "text-[9px] sm:text-[10px] font-medium px-2.5 py-1 transition-colors cursor-pointer",
                            i === 1
                              ? "bg-[#172e1b] text-white font-semibold shadow-xs"
                              : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700",
                          )}
                        >
                          {level}
                        </span>
                      ))}
                    </div>

                    {/* Popular Workouts Card */}
                    <div className="space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] sm:text-xs font-bold text-neutral-900 dark:text-white">
                          Popular Workouts
                        </span>
                        <span className="text-[9px] text-neutral-400 hover:text-neutral-900 dark:hover:text-white cursor-pointer">
                          See all
                        </span>
                      </div>

                      <div
                        className="relative w-full h-32 overflow-hidden shadow-sm group cursor-pointer"
                        style={{ borderRadius: cardRadius }}
                      >
                        <img
                          src={featuredWorkoutImage}
                          alt={featuredWorkoutTitle}
                          className="size-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent p-3 flex flex-col justify-between text-white">
                          <span className="text-[11px] sm:text-xs font-bold tracking-tight">
                            {featuredWorkoutTitle}
                          </span>
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-1.5 text-[9px] font-medium">
                              <span
                                style={{ borderRadius: pillRadius }}
                                className="px-2 py-0.5 bg-[#ebf071] text-[#172e1b] font-semibold"
                              >
                                {workoutDuration}
                              </span>
                              <span
                                style={{ borderRadius: pillRadius }}
                                className="px-2 py-0.5 bg-[#ebf071] text-[#172e1b] font-semibold"
                              >
                                {workoutCalories}
                              </span>
                            </div>
                            <div
                              style={{ borderRadius: pillRadius }}
                              className="size-6 bg-white text-black grid place-items-center shadow-md"
                            >
                              <Play size={10} className="fill-current translate-x-0.5" />
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Today's Plan Item */}
                    <div className="space-y-1">
                      <span className="text-[11px] sm:text-xs font-bold text-neutral-900 dark:text-white">
                        Today Plan
                      </span>
                      <div
                        style={{ borderRadius: cardRadius }}
                        className="flex items-center gap-2.5 p-2 bg-[#F7F7F6] dark:bg-background/50"
                      >
                        <div
                          style={{ borderRadius: iconRadius }}
                          className="size-8 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 grid place-items-center shrink-0"
                        >
                          <Sparkles size={14} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="block text-[10px] sm:text-[11px] font-semibold text-neutral-900 dark:text-white truncate">
                            Morning Mindfulness
                          </span>
                          <span className="block text-[8px] sm:text-[9px] text-neutral-500 dark:text-neutral-400">
                            15 mins · Guided Audio
                          </span>
                        </div>
                        <span className="text-[9px] sm:text-[10px] font-bold text-emerald-600 dark:text-emerald-400">
                          85%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </Iphone16ProMockup>
            </div>
          </div>
        </div>

        {/* =========================================
            EDITORIAL CONTENT COLUMN (SECTION 2 REVEAL)
            Reveals on the side as Section 2 emerges
            ========================================= */}
        <div
          className={cn(
            "flex flex-col items-start text-left z-10 max-w-xl",
            isPhoneOnLeft
              ? "lg:col-span-7 lg:order-2 lg:pl-4 xl:pl-8"
              : "lg:col-span-7 lg:order-1 lg:pr-4 xl:pr-8",
          )}
          ref={copyRef}
          style={{ pointerEvents: initialProgress > 0.6 ? "auto" : "none" }}
        >
          {/* Top Pill Badge */}
          {badge && (
            <div
              {...arrive(0)}
              style={{ borderRadius: pillRadius, ...arrive(0).style }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-white/75 dark:bg-white/10 backdrop-blur-md text-xs font-semibold text-neutral-900 dark:text-neutral-100 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] mb-5"
            >
              <span className="relative flex size-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-75" />
                <span className="relative inline-flex rounded-full size-2 bg-emerald-600 dark:bg-emerald-400" />
              </span>
              <span className="tracking-tight">{badge}</span>
            </div>
          )}

          {/* Main Editorial Headline: Bold, Large 2-Line High-Impact Typography */}
          <h2 {...arrive(1)} className="text-3xl xs:text-4xl sm:text-5xl lg:text-[44px] xl:text-[46px] font-bold tracking-tight text-white leading-[1.12] w-full">
            <span className="block whitespace-nowrap">{heading2Lines.line1}</span>
            <span className="block mt-1 sm:mt-1.5 whitespace-nowrap">{heading2Lines.line2}</span>
          </h2>

          {/* Subheading: Strictly in 2 Clean Balanced Lines */}
          {descriptionText && (
            <p {...arrive(2)} className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-[16px] text-white/85 leading-relaxed font-normal max-w-[560px] tracking-normal">
              {descriptionText}
            </p>
          )}

          {/* App Store & Google Play Store Badges */}
          {showAppStoreBadges && (
            <div {...arrive(3)} className="mt-6 sm:mt-8 flex flex-wrap items-center gap-3.5 w-full sm:w-auto">
              {/* Apple App Store Badge */}
              <a
                href={appleStoreHref}
                style={{ borderRadius: buttonRadius }}
                className="inline-flex items-center gap-3 px-4 sm:px-5 py-2.5 sm:py-3 bg-black text-white hover:bg-neutral-900 shadow-[0_1px_2px_rgba(0,0,0,0.2),0_12px_24px_-12px_rgba(0,0,0,0.5)] hover:shadow-[0_1px_2px_rgba(0,0,0,0.2),0_18px_30px_-12px_rgba(0,0,0,0.55)] hover:-translate-y-0.5 active:translate-y-0 transition-[transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer group"
                aria-label="Download on the App Store"
              >
                <svg className="size-5 sm:size-6 fill-current shrink-0 group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" viewBox="0 0 170 170" aria-hidden="true">
                  <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.03-7.61-7.79-11.73-14.28-5.88-9.25-10.4-19.46-13.56-30.64-3.17-11.18-4.75-21.84-4.75-31.98 0-14.18 3.65-26.06 10.96-35.63 7.3-9.58 16.5-14.48 27.59-14.72 5.02 0 10.44 1.25 16.27 3.75 5.82 2.5 9.77 3.78 11.83 3.83 1.85 0 5.96-1.33 12.33-3.98 6.37-2.66 11.96-3.88 16.78-3.67 12.56.63 22.84 5.38 30.84 14.25-11.04 6.72-16.43 15.93-16.18 27.63.26 9.38 3.84 17.29 10.74 23.72 6.9 6.43 15.11 10.15 24.63 11.16-2.22 6.84-4.88 13.7-7.98 20.59zM119.22 33.02c0-7.39 2.66-14.28 7.98-20.67 5.32-6.39 11.75-10.51 19.3-12.35 1.05 7.6-1.16 14.77-6.63 21.5-5.47 6.73-12.35 10.57-20.65 11.52z" />
                </svg>
                <div className="flex flex-col text-left leading-none">
                  <span className="text-[9px] sm:text-[10px] text-neutral-300 font-sans tracking-wide">Download on the</span>
                  <span className="text-xs sm:text-sm font-semibold tracking-tight text-white mt-0.5">App Store</span>
                </div>
              </a>

              {/* Google Play Store Badge */}
              <a
                href={googlePlayHref}
                style={{ borderRadius: buttonRadius }}
                className="inline-flex items-center gap-3 px-4 sm:px-5 py-2.5 sm:py-3 bg-black text-white hover:bg-neutral-900 shadow-[0_1px_2px_rgba(0,0,0,0.2),0_12px_24px_-12px_rgba(0,0,0,0.5)] hover:shadow-[0_1px_2px_rgba(0,0,0,0.2),0_18px_30px_-12px_rgba(0,0,0,0.55)] hover:-translate-y-0.5 active:translate-y-0 transition-[transform,background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer group"
                aria-label="Get it on Google Play"
              >
                <svg className="size-5 sm:size-6 shrink-0 group-hover:scale-105 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]" viewBox="0 0 24 24" aria-hidden="true">
                  <path fill="#EA4335" d="M3.6 1.48L14.07 12 3.6 22.52c-.37-.41-.6-.97-.6-1.61V3.09c0-.64.23-1.2.6-1.61z" />
                  <path fill="#FBBC04" d="M17.58 8.52L14.07 12l3.51 3.48 4.02-2.3c.7-.4.7-1.96 0-2.36l-4.02-2.3z" />
                  <path fill="#4285F4" d="M14.07 12L3.6 1.48C4.08 1.15 4.7 1.05 5.3 1.4l12.28 7.12L14.07 12z" />
                  <path fill="#34A853" d="M14.07 12l3.51 3.48L5.3 22.6c-.6.35-1.22.25-1.7-.08L14.07 12z" />
                </svg>
                <div className="flex flex-col text-left leading-none">
                  <span className="text-[9px] sm:text-[10px] text-neutral-300 font-sans tracking-wide uppercase">Get it on</span>
                  <span className="text-xs sm:text-sm font-semibold tracking-tight text-white mt-0.5">Google Play</span>
                </div>
              </a>
            </div>
          )}

          {/* Social Proof / Rating Trust Divider & Ratings */}
          <div {...arrive(4)} className="mt-6 sm:mt-8 pt-4 sm:pt-5 border-t border-white/20 flex flex-wrap items-center gap-2.5 sm:gap-3 text-xs text-white/85 w-full">
            <div className="flex items-center gap-1 text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={13} className="fill-current text-amber-500" />
              ))}
            </div>
            <span className="font-bold text-white tracking-tight">4.9 / 5.0</span>
            <span className="text-white/40">·</span>
            <span className="text-white/80">24k+ reviews</span>
            <span className="text-white/40">·</span>
            <span className="font-semibold text-white">100k+ Active Members</span>
          </div>
        </div>
      </div>
    </div>
  );
}


export default CtaSectionMobileApp;
