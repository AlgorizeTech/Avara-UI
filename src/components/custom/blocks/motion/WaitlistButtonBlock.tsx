"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useAnimate,
  useReducedMotion,
} from "motion/react";
import {
  ArrowRight,
  Check,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE_OUT, TRAVEL, useElementRadius } from "@/components/custom/ui/action-button-base";

/* -------------------------------------------------------------------------- */
/* 2. WaitlistButton                                                          */
/* -------------------------------------------------------------------------- */

type WaitlistState = "idle" | "open" | "sending" | "done";
export type WaitlistResult = void | { position?: number };

export type WaitlistButtonProps = {
  action?: (email: string) => Promise<WaitlistResult>;
  label?: string;
  submitLabel?: string;
  placeholder?: string;
  successLabel?: string;
  successMessage?: (email: string) => string;
  invalidMessage?: string;
  errorMessage?: string;
  className?: string;
};

const WAITLIST_HEIGHT = 48;
const WAITLIST_INSET = 4;
const WAITLIST_ICON = 16;
const WAITLIST_IDLE_PAD = 32;
const WAITLIST_SUBMIT_PAD = 14;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function WaitlistOdometer({
  value,
  delay,
  reduce,
}: {
  value: number;
  delay: number;
  reduce: boolean;
}) {
  const chars = value.toLocaleString("en-US").split("");
  let digit = 0;
  return (
    <span className="inline-flex tabular-nums" aria-hidden>
      {chars.map((char, index) => {
        if (!/\d/.test(char)) {
          return (
            <span key={index} className="inline-block">
              {char}
            </span>
          );
        }
        const n = Number(char);
        const order = digit++;
        return (
          <span
            key={index}
            className="relative inline-block h-[1em] overflow-clip"
          >
            <motion.span
              className="flex flex-col"
              initial={reduce ? false : { y: "0em" }}
              animate={{ y: `-${n}em` }}
              transition={{
                duration: 0.9,
                delay: delay + order * 0.07,
                ease: EASE_OUT,
              }}
            >
              {Array.from({ length: 10 }, (_, d) => (
                <span key={d} className="block h-[1em] leading-none">
                  {d}
                </span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

export const WaitlistButton = React.forwardRef<
  HTMLDivElement | null,
  WaitlistButtonProps
>(
  (
    {
      action,
      label = "Join the waitlist",
      submitLabel = "Join",
      placeholder = "you@company.com",
      successLabel = "You're on the list",
      successMessage = (email) =>
        `We'll email ${email} when your spot opens.`,
      invalidMessage = "Enter a valid email address.",
      errorMessage = "Couldn't save that. Try again.",
      className,
    },
    ref,
  ) => {
    const [state, setState] = React.useState<WaitlistState>("idle");
    const [email, setEmail] = React.useState("");
    const [position, setPosition] = React.useState<number | null>(null);
    const [error, setError] = React.useState<string | null>(null);
    const [hover, setHover] = React.useState(false);
    const [size, setSize] = React.useState({ box: 0, idle: 0, submit: 0 });
    const reduce = Boolean(useReducedMotion());
    const [scope, animateScope] = useAnimate<HTMLDivElement>();
    const box = React.useRef<HTMLDivElement>(null);
    const radius = useElementRadius(box);
    const idleButton = React.useRef<HTMLButtonElement>(null);
    const submitButton = React.useRef<HTMLButtonElement>(null);
    const input = React.useRef<HTMLInputElement>(null);
    const mounted = React.useRef(true);
    const inputId = React.useId();
    const messageId = React.useId();

    React.useImperativeHandle(ref, () => scope.current, [scope]);

    React.useEffect(() => {
      mounted.current = true;
      return () => {
        mounted.current = false;
      };
    }, []);

    React.useEffect(() => {
      const measure = () =>
        setSize({
          box: box.current?.offsetWidth ?? 0,
          idle: idleButton.current?.offsetWidth ?? 0,
          submit: submitButton.current?.offsetWidth ?? 0,
        });
      measure();
      const observer = new ResizeObserver(measure);
      [box, idleButton, submitButton].forEach(
        (r) => r.current && observer.observe(r.current),
      );
      return () => observer.disconnect();
    }, []);

    React.useEffect(() => {
      if (state === "open") input.current?.focus({ preventScroll: true });
    }, [state]);

    const measured = size.box > 0 && size.idle > 0 && size.submit > 0;
    const side = Math.max(0, (size.box - size.idle) / 2);
    const submitLeft = Math.max(0, size.box - WAITLIST_INSET - size.submit);
    const r = Math.min(radius, WAITLIST_HEIGHT / 2);
    const innerR = Math.max(0, r - 2);
    const idleClip = `inset(0px ${side}px 0px ${side}px round ${r}px)`;
    const fullClip = `inset(0px 0px 0px 0px round ${r}px)`;
    const submitClip = `inset(${WAITLIST_INSET}px ${WAITLIST_INSET}px ${WAITLIST_INSET}px ${submitLeft}px round ${innerR}px)`;
    const open = state === "open" || state === "sending";

    const inkClip =
      state === "idle" ? idleClip : state === "done" ? fullClip : submitClip;
    const arrowX =
      state === "idle"
        ? side + size.idle - WAITLIST_IDLE_PAD - WAITLIST_ICON
        : size.box - WAITLIST_INSET - WAITLIST_SUBMIT_PAD - WAITLIST_ICON;
    const travel = { duration: reduce ? 0 : 0.55, ease: TRAVEL };

    const shake = () => {
      if (reduce || !scope.current) return;
      animateScope(
        scope.current,
        { x: [0, -4, 4, -3, 3, 0] },
        { duration: 0.36, ease: "easeOut" },
      );
    };

    const close = () => {
      setError(null);
      setState("idle");
      requestAnimationFrame(() =>
        idleButton.current?.focus({ preventScroll: true }),
      );
    };

    const submit = async (event: React.FormEvent) => {
      event.preventDefault();
      if (state !== "open") return;
      const value = email.trim();
      if (!EMAIL_REGEX.test(value)) {
        setError(invalidMessage);
        shake();
        input.current?.focus();
        return;
      }
      setError(null);
      setState("sending");
      try {
        const result = await action?.(value);
        if (!mounted.current) return;
        setEmail(value);
        setPosition(
          result && typeof result.position === "number"
            ? result.position
            : null,
        );
        setState("done");
      } catch {
        if (!mounted.current) return;
        setError(errorMessage);
        setState("open");
        shake();
      }
    };

    const fade = (visible: boolean, delay = 0) => ({
      opacity: visible ? 1 : 0,
      transition: visible
        ? { duration: 0.24, delay: reduce ? 0 : delay, ease: EASE_OUT }
        : { duration: 0.12, ease: EASE_OUT },
    });

    return (
      <div ref={scope} className={cn("w-[360px] max-w-full", className)}>
        <form
          noValidate
          onSubmit={submit}
          onKeyDown={(event) => {
            if (event.key === "Escape" && open && state !== "sending") close();
          }}
          onBlur={(event) => {
            const next = event.relatedTarget as Node | null;
            if (
              state === "open" &&
              !email.trim() &&
              !event.currentTarget.contains(next)
            ) {
              setError(null);
              setState("idle");
            }
          }}
        >
          <div
            ref={box}
            data-hover={hover && state === "idle"}
            className="group relative rounded-full keep-rounded text-sm font-medium transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] has-[[data-slot=idle]:active]:scale-[0.98]"
            style={{ height: WAITLIST_HEIGHT }}
          >
            {measured && (
              <>
                <div className="absolute inset-0 [filter:drop-shadow(0_0_1px_rgba(0,0,0,0.04))]">
                  <motion.div
                    aria-hidden
                    initial={false}
                    animate={{
                      clipPath: state === "idle" ? idleClip : fullClip,
                    }}
                    transition={travel}
                    className="absolute inset-0 rounded-full keep-rounded bg-background shadow-[inset_0_0_2px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_0_2px_rgba(0,0,0,0.4)]"
                  />
                </div>
                <svg
                  aria-hidden
                  width={size.box}
                  height={WAITLIST_HEIGHT}
                  className="pointer-events-none absolute inset-0 overflow-visible"
                >
                  <motion.rect
                    initial={false}
                    animate={{
                      x: state === "idle" ? side + 0.5 : 0.5,
                      width:
                        state === "idle"
                          ? Math.max(0, size.idle - 1)
                          : size.box - 1,
                    }}
                    transition={travel}
                    y={0.5}
                    height={WAITLIST_HEIGHT - 1}
                    rx={Math.max(0, r - 0.5)}
                    fill="none"
                    strokeWidth={1}
                    className={cn(
                      "transition-[stroke] duration-150",
                      error
                        ? "stroke-red-500/60 dark:stroke-red-400/60"
                        : "stroke-black/[0.06] group-has-[input:focus]:stroke-black/20 dark:stroke-white/[0.07] dark:group-has-[input:focus]:stroke-white/25",
                    )}
                  />
                </svg>
              </>
            )}

            <motion.input
              ref={input}
              id={inputId}
              type="email"
              name="email"
              inputMode="email"
              autoComplete="email"
              spellCheck={false}
              placeholder={placeholder}
              aria-label="Email address"
              aria-invalid={Boolean(error)}
              aria-describedby={messageId}
              value={email}
              onChange={(event) => {
                setEmail(event.target.value);
                if (error) setError(null);
              }}
              disabled={!open}
              tabIndex={open ? 0 : -1}
              initial={false}
              animate={fade(open, 0.28)}
              className="absolute inset-y-0 left-0 w-full bg-transparent pl-3.5 text-sm font-normal text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-default"
              style={{ paddingRight: size.submit + WAITLIST_INSET * 2 + 8 }}
            />

            {measured && (
              <div className="pointer-events-none absolute inset-0 [filter:drop-shadow(0_0_1px_rgba(0,0,0,0.08))_drop-shadow(0_0_2px_rgba(0,0,0,0.04))] dark:[filter:none]">
                <motion.div
                  aria-hidden
                  initial={false}
                  animate={{ clipPath: inkClip }}
                  transition={travel}
                  className="absolute inset-0 rounded-full keep-rounded bg-primary bg-[linear-gradient(to_bottom,rgba(255,255,255,0.10),rgba(255,255,255,0)_55%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-1px_0_rgba(0,0,0,0.08)] dark:bg-[linear-gradient(to_bottom,rgba(255,255,255,0),rgba(0,0,0,0.06))] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(0,0,0,0.08)]"
                />
              </div>
            )}

            <motion.button
              ref={idleButton}
              type="button"
              data-slot="idle"
              aria-expanded={open}
              aria-controls={inputId}
              onClick={() => state === "idle" && setState("open")}
              onPointerEnter={(event) =>
                event.pointerType === "mouse" && setHover(true)
              }
              onPointerLeave={() => setHover(false)}
              tabIndex={state === "idle" ? 0 : -1}
              initial={false}
              animate={fade(state === "idle", 0.32)}
              className={cn(
                "absolute inset-y-0 left-1/2 flex -translate-x-1/2 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full keep-rounded text-primary-foreground transition-colors duration-150",
                "hover:bg-primary-foreground/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                !measured && "bg-primary",
                state !== "idle" && "pointer-events-none",
              )}
              style={{ paddingInline: WAITLIST_IDLE_PAD }}
            >
              {label}
              {measured ? (
                <span
                  aria-hidden
                  className="inline-block"
                  style={{ width: WAITLIST_ICON }}
                />
              ) : (
                <ArrowRight aria-hidden className="size-4" />
              )}
            </motion.button>

            <motion.button
              ref={submitButton}
              type="submit"
              tabIndex={open ? 0 : -1}
              disabled={state !== "open"}
              initial={false}
              animate={fade(open, 0.44)}
              className={cn(
                "absolute top-1 right-1 bottom-1 flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full keep-rounded text-primary-foreground transition-colors duration-150",
                "hover:bg-primary-foreground/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                !open && "pointer-events-none",
              )}
              style={{ paddingInline: WAITLIST_SUBMIT_PAD }}
            >
              {submitLabel}
              <span
                aria-hidden
                className="inline-block"
                style={{ width: WAITLIST_ICON }}
              />
            </motion.button>

            {measured && (
              <motion.span
                aria-hidden
                initial={false}
                animate={{ x: arrowX, opacity: state === "done" ? 0 : 1 }}
                transition={{
                  x: travel,
                  opacity: { duration: 0.15, ease: EASE_OUT },
                }}
                className="pointer-events-none absolute top-1/2 left-0 -mt-2 grid size-4 text-primary-foreground"
              >
                <motion.span
                  className="col-start-1 row-start-1 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] [[data-hover=true]_&]:translate-x-0.5"
                  animate={{
                    opacity: state === "sending" ? 0 : 1,
                    scale: state === "sending" ? 0.6 : 1,
                  }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                >
                  <ArrowRight className="size-4" />
                </motion.span>
                <motion.span
                  className="col-start-1 row-start-1"
                  initial={false}
                  animate={{
                    opacity: state === "sending" ? 1 : 0,
                    scale: state === "sending" ? 1 : 0.6,
                  }}
                  transition={{ duration: 0.18, ease: EASE_OUT }}
                >
                  <Loader2 className="size-4 animate-spin [animation-duration:700ms]" />
                </motion.span>
              </motion.span>
            )}

            <motion.div
              aria-hidden={state !== "done"}
              initial={false}
              animate={fade(state === "done", 0.34)}
              className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 text-primary-foreground"
            >
              <motion.span
                initial={false}
                animate={
                  state === "done"
                    ? { scale: 1, rotate: 0 }
                    : { scale: 0.4, rotate: -30 }
                }
                transition={
                  state === "done" && !reduce
                    ? { type: "spring", stiffness: 420, damping: 24, delay: 0.38 }
                    : { duration: 0 }
                }
              >
                <Check aria-hidden className="size-4" strokeWidth={2.5} />
              </motion.span>
              {state === "done" && position !== null ? (
                <span className="flex items-center gap-[0.3em] leading-none">
                  You&apos;re
                  <span className="inline-flex">
                    #
                    <WaitlistOdometer
                      value={position}
                      delay={0.45}
                      reduce={reduce}
                    />
                  </span>
                  in line
                  <span className="sr-only">{`You're number ${position} in line`}</span>
                </span>
              ) : (
                successLabel
              )}
            </motion.div>
          </div>

          <div
            id={messageId}
            aria-live="polite"
            className="relative mt-2.5 h-5 text-center text-[13px] leading-5"
          >
            <AnimatePresence initial={false}>
              {error && state !== "done" && (
                <motion.p
                  key={error}
                  initial={{ opacity: 0, y: reduce ? 0 : -2 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: { duration: 0.24, ease: EASE_OUT },
                  }}
                  exit={{ opacity: 0, transition: { duration: 0.12 } }}
                  className="absolute inset-x-0 text-red-600 dark:text-red-400"
                >
                  {error}
                </motion.p>
              )}
              {state === "done" && (
                <motion.p
                  key="done"
                  initial={{ opacity: 0, y: reduce ? 0 : -2 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    transition: {
                      duration: 0.3,
                      delay: reduce ? 0 : 0.9,
                      ease: EASE_OUT,
                    },
                  }}
                  className="absolute inset-x-0 truncate text-muted-foreground"
                >
                  {successMessage(email)}
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </form>
      </div>
    );
  },
);
WaitlistButton.displayName = "WaitlistButton";
