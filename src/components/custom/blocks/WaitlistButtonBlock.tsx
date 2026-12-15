"use client";

import * as React from "react";
import gsap from "gsap";
import {
  ArrowRightIcon as ArrowRight,
  CheckIcon as Check,
  Loader2Icon as Loader2,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import { useElementRadius } from "@/components/custom/ui/action-button-base";
import {
  CSS_OUT,
  CSS_TRAVEL,
  CSS_STANDARD,
  gEase,
  POP_FROM,
  usePrefersReducedMotion,
  transition,
  shake,
  Presence,
  PopIn,
  type TransitionPart,
} from "@/components/custom/ui/action-button-kit";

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

function OdometerDigit({
  digit,
  delay,
  reduce,
}: {
  digit: number;
  delay: number;
  reduce: boolean;
}) {
  const column = React.useRef<HTMLSpanElement>(null);
  React.useLayoutEffect(() => {
    const el = column.current;
    if (!el) return;
    // The column is ten digits tall, so a tenth of it is one digit.
    if (reduce) {
      gsap.set(el, { yPercent: -digit * 10 });
      return;
    }
    const tween = gsap.fromTo(
      el,
      { yPercent: 0 },
      { yPercent: -digit * 10, duration: 0.9, delay, ease: gEase.out },
    );
    return () => {
      tween.kill();
    };
  }, [digit, delay, reduce]);
  return (
    <span className="flex flex-col" ref={column}>
      {Array.from({ length: 10 }, (_, d) => (
        <span key={d} className="block h-[1em] leading-none">
          {d}
        </span>
      ))}
    </span>
  );
}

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
            <OdometerDigit
              digit={n}
              delay={delay + order * 0.07}
              reduce={reduce}
            />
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
    const reduce = usePrefersReducedMotion();
    const scope = React.useRef<HTMLDivElement>(null);
    const box = React.useRef<HTMLDivElement>(null);
    const radius = useElementRadius(box);
    const idleButton = React.useRef<HTMLButtonElement>(null);
    const submitButton = React.useRef<HTMLButtonElement>(null);
    const input = React.useRef<HTMLInputElement>(null);
    const mounted = React.useRef(true);
    const inputId = React.useId();
    const messageId = React.useId();

    React.useImperativeHandle(ref, () => scope.current as HTMLDivElement, []);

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
    const travelMs = reduce ? 0 : 550;

    const fade = (
      visible: boolean,
      delay: number,
      ...extra: TransitionPart[]
    ): React.CSSProperties => ({
      opacity: visible ? 1 : 0,
      ...transition(
        ["opacity", visible ? 240 : 120, CSS_OUT, visible && !reduce ? delay * 1000 : 0],
        ...extra,
      ),
    });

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
        if (!reduce) shake(scope.current, 4, 0.36);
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
        if (!reduce) shake(scope.current, 4, 0.36);
      }
    };

    const done = state === "done";
    const messageKey =
      error && !done ? `error:${error}` : done ? "done" : null;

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
                  <div
                    aria-hidden
                    className="absolute inset-0 rounded-full keep-rounded bg-background shadow-[inset_0_0_2px_rgba(0,0,0,0.05)] dark:shadow-[inset_0_0_2px_rgba(0,0,0,0.4)]"
                    style={{
                      clipPath: state === "idle" ? idleClip : fullClip,
                      ...transition(["clip-path", travelMs, CSS_TRAVEL]),
                    }}
                  />
                </div>
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute inset-y-0 keep-rounded border",
                    error
                      ? "border-red-500/60 dark:border-red-400/60"
                      : "border-black/[0.06] group-has-[input:focus]:border-black/20 dark:border-white/[0.07] dark:group-has-[input:focus]:border-white/25",
                  )}
                  style={{
                    left: state === "idle" ? side : 0,
                    width: state === "idle" ? size.idle : size.box,
                    borderRadius: r,
                    ...transition(
                      ["left", travelMs, CSS_TRAVEL],
                      ["width", travelMs, CSS_TRAVEL],
                      ["border-color", 150, CSS_STANDARD],
                    ),
                  }}
                />
              </>
            )}

            <input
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
              className="absolute inset-y-0 left-0 w-full bg-transparent pl-3.5 text-sm font-normal text-foreground outline-none placeholder:text-muted-foreground disabled:cursor-default"
              style={{
                paddingRight: size.submit + WAITLIST_INSET * 2 + 8,
                ...fade(open, 0.28),
              }}
            />

            {measured && (
              <div className="pointer-events-none absolute inset-0 [filter:drop-shadow(0_0_1px_rgba(0,0,0,0.08))_drop-shadow(0_0_2px_rgba(0,0,0,0.04))] dark:[filter:none]">
                <div
                  aria-hidden
                  className="absolute inset-0 rounded-full keep-rounded bg-primary bg-[linear-gradient(to_bottom,rgba(255,255,255,0.10),rgba(255,255,255,0)_55%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-1px_0_rgba(0,0,0,0.08)] dark:bg-[linear-gradient(to_bottom,rgba(255,255,255,0),rgba(0,0,0,0.06))] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(0,0,0,0.08)]"
                  style={{
                    clipPath: inkClip,
                    ...transition(["clip-path", travelMs, CSS_TRAVEL]),
                  }}
                />
              </div>
            )}

            <button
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
              className={cn(
                "absolute inset-y-0 left-1/2 flex -translate-x-1/2 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full keep-rounded text-primary-foreground",
                "hover:bg-primary-foreground/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background",
                !measured && "bg-primary",
                state !== "idle" && "pointer-events-none",
              )}
              style={{
                paddingInline: WAITLIST_IDLE_PAD,
                ...fade(state === "idle", 0.32, [
                  "background-color",
                  150,
                  CSS_STANDARD,
                ]),
              }}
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
            </button>

            <button
              ref={submitButton}
              type="submit"
              tabIndex={open ? 0 : -1}
              disabled={state !== "open"}
              className={cn(
                "absolute top-1 right-1 bottom-1 flex cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full keep-rounded text-primary-foreground",
                "hover:bg-primary-foreground/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                !open && "pointer-events-none",
              )}
              style={{
                paddingInline: WAITLIST_SUBMIT_PAD,
                ...fade(open, 0.44, ["background-color", 150, CSS_STANDARD]),
              }}
            >
              {submitLabel}
              <span
                aria-hidden
                className="inline-block"
                style={{ width: WAITLIST_ICON }}
              />
            </button>

            {measured && (
              <span
                aria-hidden
                className="pointer-events-none absolute top-1/2 left-0 -mt-2 grid size-4 text-primary-foreground"
                style={{
                  transform: `translateX(${arrowX}px)`,
                  opacity: done ? 0 : 1,
                  ...transition(
                    ["transform", travelMs, CSS_TRAVEL],
                    ["opacity", 150, CSS_OUT],
                  ),
                }}
              >
                <span
                  className="col-start-1 row-start-1 [[data-hover=true]_&]:translate-x-0.5"
                  style={{
                    opacity: state === "sending" ? 0 : 1,
                    transform: `scale(${state === "sending" ? 0.6 : 1})`,
                    ...transition(
                      ["opacity", 180, CSS_OUT],
                      ["transform", 180, CSS_OUT],
                      ["translate", 200, CSS_OUT],
                    ),
                  }}
                >
                  <ArrowRight className="size-4" />
                </span>
                <span
                  className="col-start-1 row-start-1"
                  style={{
                    opacity: state === "sending" ? 1 : 0,
                    transform: `scale(${state === "sending" ? 1 : 0.6})`,
                    ...transition(
                      ["opacity", 180, CSS_OUT],
                      ["transform", 180, CSS_OUT],
                    ),
                  }}
                >
                  <Loader2 className="size-4 animate-spin [animation-duration:700ms]" />
                </span>
              </span>
            )}

            <div
              aria-hidden={!done}
              className="pointer-events-none absolute inset-0 flex items-center justify-center gap-2 text-primary-foreground"
              style={fade(done, 0.34)}
            >
              <PopIn
                active={done}
                reduce={reduce}
                delay={0.38}
                from={POP_FROM}
                className="inline-flex"
              >
                <Check aria-hidden className="size-4" strokeWidth={2.5} />
              </PopIn>
              {done && position !== null ? (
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
            </div>
          </div>

          <div
            id={messageId}
            aria-live="polite"
            className="relative mt-2.5 h-5 text-center text-[13px] leading-5"
          >
            <Presence
              id={messageKey}
              as="p"
              className={cn(
                "absolute inset-x-0",
                done
                  ? "truncate text-muted-foreground"
                  : "text-red-600 dark:text-red-400",
              )}
              from={{ opacity: 0, y: reduce ? 0 : -2 }}
              to={{
                opacity: 1,
                y: 0,
                duration: done ? 0.3 : 0.24,
                delay: done && !reduce ? 0.9 : 0,
                ease: gEase.out,
                clearProps: "transform",
              }}
              out={{ opacity: 0, duration: 0.12 }}
            >
              {done ? successMessage(email) : error}
            </Presence>
          </div>
        </form>
      </div>
    );
  },
);
WaitlistButton.displayName = "WaitlistButton";
