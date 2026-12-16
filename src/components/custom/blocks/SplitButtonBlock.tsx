"use client";

import * as React from "react";
import gsap from "gsap";
import {
  CheckIcon as Check,
  ChevronDownIcon as ChevronDown,
  GitBranchIcon as GitBranch,
  Loader2Icon as Loader2,
  RocketIcon as Rocket,
  RotateCcwIcon as RotateCcw,
  type IconComponent,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import {
  CSS_OUT,
  gEase,
  usePrefersReducedMotion,
  transition,
  useGlide,
  Presence,
} from "@/components/custom/ui/action-button-kit";

/* -------------------------------------------------------------------------- */
/* 7. SplitButton                                                             */
/* -------------------------------------------------------------------------- */

export type SplitOption = {
  value: string;
  label: string;
  description?: string;
  icon?: IconComponent;
};

export type SplitButtonProps = {
  options?: SplitOption[];
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  onAction?: (value: string) => void | Promise<void>;
  menuLabel?: string;
  disabled?: boolean;
  className?: string;
};

const DEFAULT_SPLIT_OPTIONS: SplitOption[] = [
  {
    value: "production",
    label: "Deploy",
    description: "Build and release to production",
    icon: Rocket,
  },
  {
    value: "preview",
    label: "Deploy to preview",
    description: "A private URL for this branch",
    icon: GitBranch,
  },
  {
    value: "redeploy",
    label: "Redeploy",
    description: "Rebuild the live commit",
    icon: RotateCcw,
  },
];

export function SplitButton({
  options = DEFAULT_SPLIT_OPTIONS,
  value: controlled,
  defaultValue,
  onValueChange,
  onAction,
  menuLabel = "More deploy options",
  disabled,
  className,
}: SplitButtonProps) {
  const reduce = usePrefersReducedMotion();
  const [own, setOwn] = React.useState(defaultValue ?? options[0]?.value);
  const [open, setOpen] = React.useState(false);
  const [leaving, setLeaving] = React.useState(false);
  const [busy, setBusy] = React.useState<"idle" | "running" | "done">("idle");
  const [active, setActive] = React.useState(0);
  const root = React.useRef<HTMLDivElement>(null);
  const trigger = React.useRef<HTMLButtonElement>(null);
  const menu = React.useRef<HTMLDivElement>(null);
  const items = React.useRef<(HTMLButtonElement | null)[]>([]);
  const timer = React.useRef<number | undefined>(undefined);
  const mounted = React.useRef(true);
  const menuId = React.useId();

  const value = controlled ?? own;
  const current = options.find((o) => o.value === value) ?? options[0];
  const Icon = current?.icon;
  const group = useGlide<HTMLSpanElement>(current?.value, reduce);

  React.useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      window.clearTimeout(timer.current);
    };
  }, []);

  const hide = React.useCallback(() => {
    setOpen(false);
    setLeaving(true);
  }, []);

  React.useEffect(() => {
    if (!open) return;
    const onDown = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) hide();
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open, hide]);

  React.useEffect(() => {
    if (open) items.current[active]?.focus({ preventScroll: true });
  }, [open, active]);

  // The menu is mounted while open and while it fades out.
  React.useLayoutEffect(() => {
    const el = menu.current;
    if (!el) return;
    if (open) {
      const tween = gsap.fromTo(
        el,
        { opacity: 0, scale: reduce ? 1 : 0.96, y: reduce ? 0 : -4 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.18,
          ease: gEase.out,
          clearProps: "transform",
        },
      );
      return () => {
        tween.kill();
      };
    }
    if (leaving) {
      const tween = gsap.to(el, {
        opacity: 0,
        scale: reduce ? 1 : 0.97,
        duration: 0.12,
        ease: gEase.out,
        onComplete: () => setLeaving(false),
      });
      return () => {
        tween.kill();
      };
    }
  }, [open, leaving, reduce]);

  const openMenu = () => {
    setActive(Math.max(0, options.findIndex((o) => o.value === value)));
    setLeaving(false);
    setOpen(true);
  };

  const close = (refocus = true) => {
    hide();
    if (refocus) trigger.current?.focus({ preventScroll: true });
  };

  const choose = (next: string) => {
    if (controlled === undefined) setOwn(next);
    onValueChange?.(next);
    close();
  };

  const run = async () => {
    if (!current || busy === "running") return;
    setBusy("running");
    try {
      await onAction?.(current.value);
      if (!mounted.current) return;
      setBusy("done");
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(
        () => mounted.current && setBusy("idle"),
        1400,
      );
    } catch {
      if (mounted.current) setBusy("idle");
    }
  };

  const onMenuKey = (event: React.KeyboardEvent) => {
    const last = options.length - 1;
    if (event.key === "ArrowDown") setActive((i) => (i >= last ? 0 : i + 1));
    else if (event.key === "ArrowUp") setActive((i) => (i <= 0 ? last : i - 1));
    else if (event.key === "Home") setActive(0);
    else if (event.key === "End") setActive(last);
    else if (event.key === "Escape") close();
    else if (event.key === "Tab") close(false);
    else return;
    event.preventDefault();
  };

  const ink =
    "bg-primary text-primary-foreground bg-[linear-gradient(to_bottom,rgba(255,255,255,0.10),rgba(255,255,255,0)_55%)] dark:bg-[linear-gradient(to_bottom,rgba(255,255,255,0),rgba(0,0,0,0.06))]";
  const press =
    "cursor-pointer transition-[background-color,transform,scale] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-primary/95 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground/45 disabled:pointer-events-none";

  return (
    <div
      ref={root}
      className={cn(
        "relative inline-flex h-12 rounded-full keep-rounded text-[13px] font-medium",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-1px_0_rgba(0,0,0,0.08),0_0_1px_rgba(0,0,0,0.08),0_0_2px_rgba(0,0,0,0.04)] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(0,0,0,0.08)]",
        disabled && "opacity-50",
        className,
      )}
    >
      <button
        type="button"
        disabled={disabled}
        aria-busy={busy === "running"}
        onClick={run}
        className={cn(
          "relative inline-grid place-items-center rounded-l-full keep-rounded pr-3 pl-8",
          ink,
          press,
        )}
      >
        {options.map((o) => (
          <span
            key={o.value}
            aria-hidden
            className="invisible col-start-1 row-start-1 flex items-center gap-2 whitespace-nowrap"
          >
            <span className="size-4" />
            {o.label}
          </span>
        ))}
        <span className="absolute inset-0 flex items-center justify-center">
          <span ref={group} className="flex items-center gap-2">
            <span className="grid size-4 place-items-center">
              <Presence
                id={
                  busy === "running"
                    ? "spin"
                    : busy === "done"
                      ? "done"
                      : (current?.value ?? "none")
                }
                className="col-start-1 row-start-1 grid place-items-center"
                from={{ opacity: 0, scale: reduce ? 1 : 0.6 }}
                to={{
                  opacity: 1,
                  scale: 1,
                  duration: 0.2,
                  ease: gEase.out,
                  clearProps: "transform",
                }}
                out={{ opacity: 0, scale: reduce ? 1 : 0.6, duration: 0.12 }}
              >
                {busy === "running" ? (
                  <Loader2 className="size-4 animate-spin [animation-duration:700ms]" />
                ) : busy === "done" ? (
                  <Check className="size-4" strokeWidth={2.5} />
                ) : Icon ? (
                  <Icon className="size-4" />
                ) : null}
              </Presence>
            </span>
            <span className="relative grid whitespace-nowrap">
              <Presence
                id={current?.value ?? "none"}
                popLayout
                className="col-start-1 row-start-1"
                from={{ opacity: 0, y: reduce ? 0 : 3 }}
                to={{
                  opacity: 1,
                  y: 0,
                  duration: 0.22,
                  delay: reduce ? 0 : 0.06,
                  ease: gEase.out,
                  clearProps: "transform",
                }}
                out={{
                  opacity: 0,
                  y: reduce ? 0 : -3,
                  duration: 0.12,
                  ease: gEase.out,
                }}
              >
                {current?.label}
              </Presence>
            </span>
          </span>
        </span>
      </button>

      <span aria-hidden className="w-px bg-primary-foreground/[0.2]" />

      <button
        ref={trigger}
        type="button"
        disabled={disabled}
        aria-label={menuLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => (open ? close() : openMenu())}
        onKeyDown={(event) => {
          if (event.key === "ArrowDown" && !open) {
            event.preventDefault();
            openMenu();
          }
        }}
        className={cn("grid w-11 place-items-center rounded-r-full keep-rounded", ink, press)}
      >
        <span
          className="grid"
          style={{
            transform: `rotate(${open ? 180 : 0}deg)`,
            ...transition(["transform", reduce ? 0 : 240, CSS_OUT]),
          }}
        >
          <ChevronDown className="size-4" />
        </span>
      </button>

      {(open || leaving) && (
        <div
          ref={menu}
          id={menuId}
          role="menu"
          aria-label={menuLabel}
          onKeyDown={onMenuKey}
          style={{ transformOrigin: "top right" }}
          className="absolute top-full right-0 z-50 mt-1.5 w-[280px] rounded-lg border border-black/[0.045] bg-background p-1 text-foreground shadow-[0_0_0_1px_rgba(0,0,0,0.02),0_2px_4px_rgba(0,0,0,0.04),0_12px_28px_-12px_rgba(0,0,0,0.22)] dark:border-white/[0.06] dark:bg-zinc-900 dark:shadow-[0_12px_28px_-12px_rgba(0,0,0,0.7)]"
        >
          {options.map((o, i) => {
            const ItemIcon = o.icon;
            const selected = o.value === value;
            return (
              <button
                key={o.value}
                ref={(el) => {
                  items.current[i] = el;
                }}
                type="button"
                role="menuitemradio"
                aria-checked={selected}
                tabIndex={i === active ? 0 : -1}
                onClick={() => choose(o.value)}
                onPointerMove={() => setActive(i)}
                className={cn(
                  "flex w-full cursor-pointer items-start gap-2.5 rounded-md px-2.5 py-2 text-left outline-none transition-colors duration-100",
                  i === active
                    ? "bg-black/[0.045] dark:bg-white/[0.06]"
                    : "bg-transparent",
                )}
              >
                <span className="mt-px grid size-4 shrink-0 place-items-center text-muted-foreground">
                  {ItemIcon ? <ItemIcon className="size-4" /> : null}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[13px] leading-5 font-medium">
                    {o.label}
                  </span>
                  {o.description && (
                    <span className="block text-[12px] leading-4 text-muted-foreground">
                      {o.description}
                    </span>
                  )}
                </span>
                <span className="mt-0.5 grid size-4 shrink-0 place-items-center">
                  {selected && <Check className="size-4" strokeWidth={2.25} />}
                </span>
              </button>
            );
          })}
        </div>
      )}

      <span className="sr-only" aria-live="polite">
        {busy === "running" ? `${current?.label}…` : busy === "done" ? "Done" : ""}
      </span>
    </div>
  );
}
