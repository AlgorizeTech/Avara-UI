"use client";

import { useEffect, useRef } from "react";
import type React from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useBlurReveal } from "@/lib/animate";
import { CalendarIcon, CheckIcon, MessageCircleIcon, PaperclipIcon } from "@/components/custom/ui/animated-icons";
import {
  Arrow,
  CursorStage,
  watchPointer,
  RAISED_SHADOW,
  type LayerProps,
} from "@/components/custom/ui/cursor-stage";


export interface NameTagCursorProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Text on the tag that trails the pointer. */
  name?: string;
}

function NameTagLayer({ root, name }: LayerProps & { name: string }) {
  const arrow = useRef<HTMLDivElement>(null);
  const tag = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = root.current;
    const a = arrow.current;
    const t = tag.current;
    if (!host || !a || !t || prefersReducedMotion()) return;
    host.style.cursor = "none";

    let seen = false;
    const ctx = gsap.context(() => {
      gsap.set([a, t], { autoAlpha: 0 });
      gsap.set(t, { filter: "blur(8px)", scale: 0.7, transformOrigin: "0% 0%" });
      const ax = gsap.quickTo(a, "x", { duration: 0.14, ease: "power3.out" });
      const ay = gsap.quickTo(a, "y", { duration: 0.14, ease: "power3.out" });
      const tx = gsap.quickTo(t, "x", { duration: 0.6, ease: "power3.out" });
      const ty = gsap.quickTo(t, "y", { duration: 0.6, ease: "power3.out" });

      const hide = () => {
        seen = false;
        gsap.to(a, { autoAlpha: 0, duration: 0.25, overwrite: "auto" });
        gsap.to(t, { autoAlpha: 0, scale: 0.7, filter: "blur(8px)", duration: 0.3, overwrite: "auto" });
      };

      const stop = watchPointer(
        host,
        (pt, _target, native) => {
          if (native) return hide();
          if (!seen) {
            gsap.set(a, { x: pt.x, y: pt.y });
            gsap.set(t, { x: pt.x + 14, y: pt.y + 20 });
            gsap.to(a, { autoAlpha: 1, duration: 0.25, overwrite: "auto" });
            gsap.to(t, { autoAlpha: 1, scale: 1, filter: "blur(0px)", duration: 0.5, ease: "power3.out", overwrite: "auto" });
            seen = true;
          }
          ax(pt.x);
          ay(pt.y);
          tx(pt.x + 14);
          ty(pt.y + 20);
        },
        hide,
        (down) => gsap.to(a, { scale: down ? 0.88 : 1, transformOrigin: "0% 0%", duration: 0.2, ease: "power3.out" }),
      );
      return stop;
    }, host);

    return () => {
      ctx.revert();
      host.style.cursor = "";
    };
  }, [root]);

  return (
    <>
      <div ref={arrow} aria-hidden className="pointer-events-none invisible absolute left-0 top-0 z-30">
        <Arrow />
      </div>
      <div
        ref={tag}
        aria-hidden
        className={cn(
          "pointer-events-none invisible absolute left-0 top-0 z-30 whitespace-nowrap rounded-full rounded-tl-[4px] bg-primary px-3 py-1 text-xs font-medium text-primary-foreground",
          RAISED_SHADOW,
        )}
      >
        {name}
      </div>
    </>
  );
}

const TEAM = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
];

const TASKS = [
  { title: "Logo lockups", meta: "Done", done: true, icon: CheckIcon },
  { title: "Colour and type system", meta: "3 files", done: true, icon: PaperclipIcon },
  { title: "Homepage hero concepts", meta: "4 notes", done: false, icon: MessageCircleIcon },
];

function DefaultContent() {
  const ref = useRef<HTMLDivElement>(null);
  useBlurReveal(ref);

  return (
    <div ref={ref} data-reveal-root className="pointer-events-none relative z-10 w-full max-w-lg p-6">
      <div data-reveal className="flex items-center justify-between gap-4">
        <div className="min-w-0">
          <p className="truncate text-base font-semibold tracking-tight text-foreground">Brand refresh</p>
          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground">
            <CalendarIcon animated={false} className="size-3.5" />
            Due Friday · 6 of 9 done
          </p>
        </div>
        <div className="flex shrink-0 -space-x-2">
          {TEAM.map((src) => (
            <img key={src} src={src} alt="" draggable={false} className="size-9 rounded-full object-cover ring-2 ring-card" />
          ))}
          <span className="grid size-9 place-items-center rounded-full bg-[#F7F7F6] text-xs font-medium text-muted-foreground ring-2 ring-card dark:bg-background/50">
            +2
          </span>
        </div>
      </div>

      <div data-reveal className="mt-5 rounded-[1.25rem] bg-[#F7F7F6] p-4 dark:bg-background/50">
        <div className="flex items-center justify-between text-xs">
          <span className="font-medium text-foreground">Progress</span>
          <span className="text-muted-foreground">67%</span>
        </div>
        <div className="mt-2.5 h-2 overflow-hidden rounded-full bg-foreground/10">
          <div className="h-full w-[67%] rounded-full bg-primary" />
        </div>
      </div>

      <ul className="mt-3 space-y-1.5">
        {TASKS.map((task) => (
          <li
            key={task.title}
            data-reveal
            className="flex items-center gap-3 rounded-2xl bg-[#F7F7F6] px-3 py-2.5 dark:bg-background/50"
          >
            <span
              className={cn(
                "grid size-5 shrink-0 place-items-center rounded-full",
                task.done ? "bg-primary text-primary-foreground" : "bg-foreground/10",
              )}
            >
              {task.done && <CheckIcon animated={false} className="size-3" />}
            </span>
            <span
              className={cn(
                "min-w-0 flex-1 truncate text-sm font-medium",
                task.done ? "text-muted-foreground line-through decoration-muted-foreground/40" : "text-foreground",
              )}
            >
              {task.title}
            </span>
            <span className="flex shrink-0 items-center gap-1 rounded-full bg-card px-2 py-0.5 text-xs text-muted-foreground">
              <task.icon animated={false} className="size-3" />
              {task.meta}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * A pointer with a name tag that trails a beat behind. Soft and blurred in and out, mouse and pen only (touch does nothing
 * here), with plain fades or the system cursor under reduced motion.
 */
export function NameTagCursor({
  name = "Maya",
  children,
  className,
  ...props
}: NameTagCursorProps) {
  const root = useRef<HTMLDivElement>(null);

  return (
    <CursorStage ref={root} className={className} {...props}>
      {children ?? <DefaultContent />}
      <NameTagLayer root={root} name={name} />
    </CursorStage>
  );
}

export default NameTagCursor;
