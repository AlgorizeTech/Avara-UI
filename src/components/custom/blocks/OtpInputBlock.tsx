"use client";

import {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useHoverPill, useInView } from "@/lib/animate";
import {
  ArrowRightIcon,
  BadgeAlertIcon,
  CircleCheckIcon,
  HistoryIcon,
  LoaderCircleIcon,
  MailCheckIcon,
  RefreshCwIcon,
  SmartphoneNfcIcon,
} from "@/components/custom/ui/animated-icons";

// ==========================================
// A one-time-code input card: one real input under a row of soft boxes. The last digit
// starts the check, there is no confirm button. A right code turns the boxes
// green and the card glides into a confirmation; a wrong one shakes them red,
// then the digits drop away so the next try can start.
// ==========================================

export type OtpVariant = "default" | "underline";
export type OtpChannel = "email" | "phone";
type Status = "idle" | "checking" | "success" | "error";

/** Every line of text the card shows. Change one with the `copy` prop; the rest keep their defaults. */
export interface OtpCopy {
  /** The heading above the boxes, per channel. */
  title: Record<OtpChannel, string>;
  /** The line under the heading, before the destination. */
  subtitle: (length: number) => string;
  /** The screen-reader label of the code input. */
  inputLabel: (length: number) => string;
  checking: string;
  checked: string;
  wrongCode: string;
  resendIn: string;
  nothingArrived: string;
  resend: string;
  resent: string;
  /** The confirmation screen's heading. */
  doneTitle: string;
  /** The confirmation screen's line, per channel. */
  doneText: Record<OtpChannel, string>;
  confirmedAt: string;
  verified: string;
  trustTitle: string;
  trustOn: string;
  trustOff: string;
}

/** The copy and the sample destinations the card uses until you pass your own. */
const DEFAULT_COPY: OtpCopy = {
  title: { email: "Check your inbox", phone: "Check your phone" },
  subtitle: (length) => `Enter the ${length} digit code sent to`,
  inputLabel: (length) => `${length} digit verification code`,
  checking: "Verifying",
  checked: "Code confirmed",
  wrongCode: "That code isn't right. Try again.",
  resendIn: "Nothing arrived? Resend in",
  nothingArrived: "Nothing arrived?",
  resend: "Send a new code",
  resent: "New code sent",
  doneTitle: "You're all set",
  doneText: {
    email: "Your email is confirmed. Welcome back.",
    phone: "Your number is confirmed. Welcome back.",
  },
  confirmedAt: "Confirmed at",
  verified: "Verified",
  trustTitle: "Trust this device",
  trustOn: "No codes here for 30 days",
  trustOff: "Ask for a code every time",
};

const DEFAULT_DESTINATION: Record<OtpChannel, string> = {
  email: "jordan@lumen.app",
  phone: "+1 415 555 0182",
};

export interface OtpInputProps {
  /** The look of the boxes: soft rounded boxes, or a baseline rule under each digit. Default `"default"`. */
  variant?: OtpVariant;
  /** Number of digits, 3 to 8. Default `6`. */
  length?: number;
  /** Where the code was sent. Changes the icon and the copy. Default `"email"`. */
  channel?: OtpChannel;
  /** The email address or phone number the code went to. */
  destination?: string;
  /** Hide most of the destination, like `jo•••@lumen.app`. Default true. */
  maskDestination?: boolean;
  /** Split the boxes into two groups (3 and 3 for six digits). Default true. */
  split?: boolean;
  /** Show dots instead of the digits. Default false. */
  mask?: boolean;
  /** Seconds before a new code can be asked for. Default `30`. */
  resendAfter?: number;
  /** Checks a complete code and returns true when it is right. Default: a short wait, then every code passes (a demo). */
  verify?: (code: string) => boolean | Promise<boolean>;
  /** Called once a code passes. */
  onVerified?: (code: string) => void;
  /** Called when the person asks for a new code. */
  onResend?: () => void | Promise<void>;
  /** Called by the confirmation's main button. */
  onContinue?: () => void;
  /** Label of the confirmation's main button. Default `"Continue"`. */
  continueLabel?: string;
  /** Replaces any of the card's text (see `OtpCopy`). Missing keys keep their defaults. */
  copy?: Partial<OtpCopy>;
  /** Called when the Trust this device switch changes. */
  onRememberDevice?: (remember: boolean) => void;
  /** Focus the boxes when the card scrolls into view. Default false; turn it on for a page that is only this step. */
  autoFocus?: boolean;
  className?: string;
}

// ==========================================
// Look: tokens, shadows and the keyframes the motion runs on
// ==========================================

const GOOD = "#269a5a";
const BAD = "var(--destructive)";
const TRAY =
  "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const CHIP_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.06)]";

/** The boxes, by variant: shape, the three resting states, and the ring a result (right or wrong) draws. */
const BOXES: Record<
  OtpVariant,
  {
    card: string;
    cell: string;
    shape: string;
    idle: string;
    active: string;
    filled: string;
    /** A rule drawn as its own bar under the digit (a shadow leaks faint side edges at fractional pixels). */
    rule?: { idle: string; active: string; filled: string };
    result: (tone: string) => CSSProperties;
  }
> = {
  default: {
    card: "w-full max-w-[460px]",
    cell: "max-w-[64px]",
    shape: "rounded-2xl",
    idle: WELL,
    active:
      "bg-card shadow-[0_0_0_4px_color-mix(in_oklab,var(--ring)_22%,transparent),0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_35%,transparent)]",
    filled: "bg-card shadow-[0_0_0_1.5px_color-mix(in_oklab,var(--foreground)_30%,transparent)]",
    result: (tone) => ({
      boxShadow: `0 0 0 1.5px ${tone}`,
      backgroundColor: `color-mix(in oklab, ${tone} 6%, transparent)`,
    }),
  },
  underline: {
    card: "w-full max-w-[500px]",
    cell: "max-w-[72px]",
    shape: "rounded-none",
    idle: "bg-transparent",
    active: "bg-transparent",
    filled: "bg-transparent",
    rule: { idle: "bg-foreground/15", active: "bg-foreground/70", filled: "bg-foreground/40" },
    result: () => ({ backgroundColor: "transparent" }),
  },
};

const OTP_CSS = `
.ui-otp{--soft:cubic-bezier(.22,1,.36,1);--pop:cubic-bezier(.34,1.56,.64,1)}
.ui-otp[data-seen="false"]{opacity:0}
.ui-otp[data-seen="true"]{animation:ui-otp-card .6s var(--soft) backwards}
.ui-otp[data-seen="false"] [data-in]{opacity:0}
.ui-otp[data-seen="true"] [data-in="rise"]{animation:ui-otp-rise .45s var(--soft) backwards;animation-delay:var(--d,0s)}
.ui-otp[data-seen="true"] [data-in="tile"]{animation:ui-otp-tile .6s var(--pop) backwards;animation-delay:var(--d,0s)}
.ui-otp[data-seen="true"] [data-in="box"]{animation:ui-otp-box .5s var(--pop) backwards;animation-delay:var(--d,0s)}
.ui-otp-c{animation:ui-otp-rise .45s var(--soft) backwards;animation-delay:var(--d,0s)}
.ui-otp-fade{animation:ui-otp-fade .3s ease backwards;animation-delay:.5s}
.ui-otp-wave{animation:ui-otp-wave .85s ease-in-out infinite}
.ui-otp-caret{animation:ui-otp-caret 1s step-end infinite}
.ui-otp-digit{animation:ui-otp-digit .38s var(--pop) backwards}
.ui-otp-digit-out{animation:ui-otp-digit-out .25s ease both}
.ui-otp-in{animation:ui-otp-in .3s var(--soft) backwards}
.ui-otp-out{animation:ui-otp-out .2s ease both}
.ui-otp-roll-in{animation:ui-otp-roll-in .35s var(--soft) backwards}
.ui-otp-roll-out{animation:ui-otp-roll-out .35s var(--soft) both}
.ui-otp-chip{animation:ui-otp-chip .5s var(--pop) backwards;animation-delay:1.25s}
.ui-otp-disc{animation:ui-otp-disc .6s var(--pop) backwards;animation-delay:.55s}
.ui-otp-badge{animation:ui-otp-badge .65s cubic-bezier(.34,1.7,.64,1) backwards;animation-delay:.6s}
.ui-otp-ring{animation:ui-otp-ring 2.2s ease-out 2 forwards}
.ui-otp-check{stroke-dasharray:1;animation:ui-otp-check .5s ease-out backwards;animation-delay:1s}
@keyframes ui-otp-card{from{opacity:0;transform:translateY(20px) scale(.98);filter:blur(6px)}}
@keyframes ui-otp-rise{from{opacity:0;transform:translateY(12px);filter:blur(4px)}}
@keyframes ui-otp-fade{from{opacity:0}}
@keyframes ui-otp-tile{from{opacity:0;transform:scale(.5) rotate(-12deg)}}
@keyframes ui-otp-box{from{opacity:0;transform:scale(.8)}}
@keyframes ui-otp-wave{0%,70%,100%{transform:translateY(0)}35%{transform:translateY(-5px)}}
@keyframes ui-otp-caret{0%,50%{opacity:1}50.01%,100%{opacity:0}}
@keyframes ui-otp-digit{from{opacity:0;transform:translateY(12px) scale(.6);filter:blur(4px)}}
@keyframes ui-otp-digit-out{to{opacity:0;transform:translateY(14px);filter:blur(4px)}}
@keyframes ui-otp-in{from{opacity:0;transform:translateY(6px)}}
@keyframes ui-otp-out{to{opacity:0;transform:translateY(-6px)}}
@keyframes ui-otp-roll-in{from{opacity:0;transform:translateY(60%);filter:blur(4px)}}
@keyframes ui-otp-roll-out{to{opacity:0;transform:translateY(-60%);filter:blur(4px)}}
@keyframes ui-otp-chip{from{opacity:0;transform:scale(.6)}}
@keyframes ui-otp-disc{from{transform:scale(0)}}
@keyframes ui-otp-badge{from{transform:scale(0) rotate(-40deg)}}
@keyframes ui-otp-ring{0%{opacity:.55;transform:scale(.8)}72%,100%{opacity:0;transform:scale(1.55)}}
@keyframes ui-otp-check{from{stroke-dashoffset:1}}
@media (prefers-reduced-motion:reduce){
.ui-otp,.ui-otp *{animation:none!important;transition-duration:0s!important}
.ui-otp[data-seen="false"],.ui-otp[data-seen="false"] [data-in]{opacity:1}
.ui-otp-ring{opacity:0}
}
`;

// ==========================================
// Small private parts
// ==========================================

function maskEmail(value: string) {
  const [user = "", domain = ""] = value.split("@");
  return `${user.slice(0, 2)}•••@${domain}`;
}

function maskPhone(value: string) {
  const digits = value.replace(/\D/g, "");
  const tail = digits.slice(-4);
  const head = value.trim().startsWith("+")
    ? `+${digits.slice(0, digits.length > 10 ? digits.length - 10 : 1)} `
    : "";
  return `${head}••• ••• ${tail}`;
}

const wait = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Content that changes under a key: the old one leaves upward and the new one
 * rises in. `roll` blurs it, for words; the default is the plain slide.
 */
function Swap({
  id,
  children,
  roll = false,
  className,
}: {
  id: string;
  children: ReactNode;
  roll?: boolean;
  className?: string;
}) {
  const latest = useRef(children);
  useEffect(() => {
    latest.current = children;
  });
  const [shownId, setShownId] = useState(id);
  const [out, setOut] = useState<{ id: string; node: ReactNode } | null>(null);
  const [moved, setMoved] = useState(false);
  if (shownId !== id) {
    setShownId(id);
    setMoved(true);
    if (!prefersReducedMotion()) setOut({ id: shownId, node: latest.current });
  }
  const [enter, leave] = roll ? ["ui-otp-roll-in", "ui-otp-roll-out"] : ["ui-otp-in", "ui-otp-out"];
  return (
    <span className={cn("inline-grid justify-items-center", className)}>
      <span key={id} className={cn("col-start-1 row-start-1", moved && enter)}>
        {children}
      </span>
      {out && (
        <span
          key={`out-${out.id}`}
          aria-hidden
          className={cn("col-start-1 row-start-1", leave)}
          onAnimationEnd={(e) => e.target === e.currentTarget && setOut(null)}
        >
          {out.node}
        </span>
      )}
    </span>
  );
}

function Box({
  variant,
  index,
  char,
  active,
  status,
  mask,
  count,
  clearing,
}: {
  variant: OtpVariant;
  index: number;
  char: string;
  active: boolean;
  status: Status;
  mask: boolean;
  count: number;
  clearing: boolean;
}) {
  const filled = char !== "";
  const result = status === "success" || status === "error";
  const tone = status === "success" ? GOOD : status === "error" ? BAD : undefined;

  // A digit that was deleted leaves downward instead of vanishing.
  const [ghost, setGhost] = useState("");
  const previous = useRef(char);
  useEffect(() => {
    if (previous.current && !char && !clearing && !prefersReducedMotion()) setGhost(previous.current);
    previous.current = char;
  }, [char, clearing]);

  const stagger = `${index * 0.05}s`;
  const digitStyle: CSSProperties = {
    color: tone,
    transition: `color .3s ${stagger}`,
    animationDelay: clearing ? `${(count - 1 - index) * 0.04}s` : undefined,
  };

  return (
    <div
      data-in="box"
      style={{ "--d": `${0.35 + index * 0.05}s` } as CSSProperties}
      className={cn("min-w-0 flex-1", BOXES[variant].cell)}
    >
      <div
        className={cn(
          "relative grid h-14 w-full place-items-center text-2xl font-semibold tabular-nums text-foreground transition-[background-color,box-shadow] duration-300",
          BOXES[variant].shape,
          !result && (active ? BOXES[variant].active : filled ? BOXES[variant].filled : BOXES[variant].idle),
          status === "checking" && "ui-otp-wave",
        )}
        style={{
          animationDelay: status === "checking" ? `${index * 0.07}s` : undefined,
          ...(result
            ? { ...BOXES[variant].result(tone as string), transitionDelay: stagger }
            : null),
        }}
      >
        {filled && (
          <span
            key={`${index}-${char}`}
            className={cn("leading-none", clearing ? "ui-otp-digit-out" : "ui-otp-digit")}
            style={digitStyle}
          >
            {mask ? <span className="block size-2.5 rounded-full bg-current" /> : char}
          </span>
        )}
        {ghost && !filled && (
          <span
            aria-hidden
            className="ui-otp-digit-out absolute leading-none"
            onAnimationEnd={() => setGhost("")}
          >
            {mask ? <span className="block size-2.5 rounded-full bg-current" /> : ghost}
          </span>
        )}
        {BOXES[variant].rule && (
          <span
            aria-hidden
            className={cn(
              "absolute inset-x-0 bottom-0 h-0.5 rounded-full transition-colors duration-300",
              !result && (active ? BOXES[variant].rule.active : filled ? BOXES[variant].rule.filled : BOXES[variant].rule.idle),
            )}
            style={result ? { backgroundColor: tone, transitionDelay: stagger } : undefined}
          />
        )}
        {active && <span aria-hidden className="ui-otp-caret absolute h-6 w-0.5 rounded-full bg-foreground" />}
      </div>
    </div>
  );
}

/** The verified badge: a green disc that springs in, rings that ripple out twice, and a shield that draws its check. */
function Badge() {
  return (
    <span className="relative grid size-20 place-items-center">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          aria-hidden
          className="ui-otp-ring absolute inset-0 rounded-full opacity-0"
          style={{ boxShadow: `0 0 0 1.5px ${GOOD}`, animationDelay: `${0.75 + i * 0.35}s` }}
        />
      ))}
      <span aria-hidden className="ui-otp-disc absolute inset-2 rounded-full bg-[#269a5a]/15" />
      <span
        className="ui-otp-badge relative grid size-14 place-items-center rounded-full text-white shadow-[0_8px_20px_-8px_rgba(38,154,90,0.7)]"
        style={{ background: `linear-gradient(160deg, #34b06c, ${GOOD})` }}
      >
        <svg
          viewBox="0 0 24 24"
          className="size-7"
          fill="none"
          stroke="currentColor"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden
        >
          <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
          <path className="ui-otp-check" pathLength={1} d="m9 12 2 2 4-4" />
        </svg>
      </span>
    </span>
  );
}

/** A small spring switch. */
function Toggle({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={onChange}
      className={cn(
        "group relative h-6 w-10 shrink-0 cursor-pointer rounded-full outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-card",
        on ? "bg-[#269a5a]" : "bg-foreground/15",
      )}
    >
      <span
        className={cn(
          "absolute left-0.5 top-0.5 size-5 rounded-full bg-white shadow-[0_1px_3px_rgba(0,0,0,0.2)] transition-transform duration-500 ease-[cubic-bezier(0.34,1.4,0.64,1)] group-active:scale-x-110",
          on ? "translate-x-4" : "translate-x-0",
        )}
      />
    </button>
  );
}

/** What the card shows once the code passes. */
const Confirmation = forwardRef<
  HTMLDivElement,
  {
    channel: OtpChannel;
    where: string;
    at: Date | null;
    continueLabel: string;
    copy: OtpCopy;
    onContinue?: () => void;
    onRemember?: (remember: boolean) => void;
  }
>(function Confirmation({ channel, where, at, continueLabel, copy, onContinue, onRemember }, ref) {
  const id = useId();
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    const t = window.setTimeout(
      () => heading.current?.focus({ preventScroll: true }),
      prefersReducedMotion() ? 0 : 500,
    );
    return () => window.clearTimeout(t);
  }, []);

  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const [remember, setRemember] = useState(true);
  const arrow = useRef<HTMLSpanElement>(null);
  const Channel = channel === "email" ? MailCheckIcon : SmartphoneNfcIcon;
  const time = (at ?? new Date()).toLocaleTimeString(undefined, { hour: "numeric", minute: "2-digit" });

  const delay = (n: number) => ({ "--d": `${0.85 + n * 0.07}s` }) as CSSProperties;
  const row = "relative z-10 flex items-center gap-3 rounded-[20px] px-3 py-3 outline-none";
  const icon = cn("relative grid size-9 shrink-0 place-items-center rounded-full bg-card text-foreground", CHIP_SHADOW);

  const go = () => {
    onContinue?.();
    // The arrow slides out of the button and back in from the other side.
    if (prefersReducedMotion()) return;
    arrow.current?.animate(
      [
        { transform: "translateX(0)", opacity: 1 },
        { transform: "translateX(14px)", opacity: 0, offset: 0.45 },
        { transform: "translateX(-14px)", opacity: 0, offset: 0.46 },
        { transform: "translateX(0)", opacity: 1 },
      ],
      { duration: 600, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  };

  return (
    <div ref={ref} className="ui-otp-fade col-start-1 row-start-1 flex flex-col items-center self-start p-6 text-center">
      <div className="ui-otp-c" style={delay(0)}>
        <Badge />
      </div>
      <h3
        ref={heading}
        tabIndex={-1}
        className="ui-otp-c mt-4 text-2xl font-semibold tracking-tight outline-none"
        style={delay(1)}
      >
        {copy.doneTitle}
      </h3>
      <p className="ui-otp-c mt-1.5 text-sm text-muted-foreground" style={delay(2)}>
        {copy.doneText[channel]}
      </p>

      {/* One grouped panel: what was verified, and whether to trust this device. */}
      <div
        {...containerProps}
        className={cn("ui-otp-c relative mt-6 w-full rounded-3xl p-1.5 text-left", WELL)}
        style={delay(3)}
      >
        <span
          ref={pillRef}
          aria-hidden
          className={cn("pointer-events-none absolute left-0 top-0 rounded-[20px] bg-card opacity-0", CHIP_SHADOW)}
        />
        <div data-pill data-icon-host className={row}>
          <span className={icon}>
            <Channel className="size-[18px]" />
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span className="block truncate text-sm font-medium">{where}</span>
            <span className="mt-0.5 block whitespace-nowrap text-xs text-muted-foreground">{copy.confirmedAt} {time}</span>
          </span>
          <span className="ui-otp-chip flex shrink-0 items-center gap-1 rounded-full bg-[#269a5a]/10 px-2 py-1 text-xs font-medium text-[#269a5a]">
            <CircleCheckIcon className="size-3.5" />
            {/* A narrow card keeps the check and drops the word, so the address has room. */}
            <span className="@max-[18rem]:sr-only">{copy.verified}</span>
          </span>
        </div>
        <div className="mx-3 h-px bg-foreground/[0.07]" aria-hidden />
        <div data-pill data-icon-host className={row}>
          <span className={icon}>
            <HistoryIcon className="size-[18px]" />
          </span>
          <span className="min-w-0 flex-1 leading-tight">
            <span id={`${id}-trust`} className="block text-sm font-medium">
              {copy.trustTitle}
            </span>
            <span className="mt-0.5 block text-xs text-muted-foreground">
              <Swap id={remember ? "on" : "off"}>
                {remember ? copy.trustOn : copy.trustOff}
              </Swap>
            </span>
          </span>
          <Toggle
            on={remember}
            label={copy.trustTitle}
            onChange={() => {
              setRemember(!remember);
              onRemember?.(!remember);
            }}
          />
        </div>
      </div>

      <button
        type="button"
        onClick={go}
        className="ui-otp-c group mt-5 flex h-12 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground outline-none transition-transform duration-200 focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:ring-offset-2 focus-visible:ring-offset-card active:scale-[0.98]"
        style={delay(4)}
      >
        {continueLabel}
        <span ref={arrow} className="grid transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-[3px]">
          <ArrowRightIcon className="size-4" animated={false} />
        </span>
      </button>
    </div>
  );
});

// ==========================================
// The card
// ==========================================

export const OtpInput = forwardRef<HTMLDivElement, OtpInputProps>(function OtpInput(
  {
    variant = "default",
    length: lengthProp = 6,
    channel = "email",
    destination,
    maskDestination = true,
    split = true,
    mask = false,
    resendAfter = 30,
    verify,
    onVerified,
    onResend,
    onContinue,
    continueLabel = "Continue",
    copy: copyProp,
    onRememberDevice,
    autoFocus = false,
    className,
  },
  ref,
) {
  const length = Math.max(3, Math.min(8, Math.round(lengthProp)));
  const copy = useMemo(() => ({ ...DEFAULT_COPY, ...copyProp }), [copyProp]);
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  useImperativeHandle(ref, () => root.current as HTMLDivElement);
  const input = useRef<HTMLInputElement>(null);
  const row = useRef<HTMLDivElement>(null);
  const seen = useInView(root, { amount: 0.4, once: true });

  const [value, setValue] = useState("");
  const [focused, setFocused] = useState(false);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [clearing, setClearing] = useState(false);
  const [verifiedAt, setVerifiedAt] = useState<Date | null>(null);
  const done = status === "success";

  // Everything that is waiting (a check, a clean-up) belongs to one run, so a new
  // length, a resend or unmounting can cancel it.
  const run = useRef(0);
  const timers = useRef<number[]>([]);
  const later = useCallback((fn: () => void, ms: number) => {
    timers.current.push(window.setTimeout(fn, ms));
  }, []);
  const cancel = useCallback(() => {
    run.current += 1;
    timers.current.forEach(clearTimeout);
    timers.current = [];
  }, []);
  useEffect(() => cancel, [cancel]);

  // The card's height follows whichever view is showing, so the switch to the taller confirmation glides.
  const entry = useRef<HTMLDivElement>(null);
  const confirm = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();
  useEffect(() => {
    const el = done ? confirm.current : entry.current;
    if (!el) return;
    const measure = () => setHeight(el.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [done]);
  useEffect(() => {
    entry.current?.toggleAttribute("inert", done);
  }, [done]);

  // A new length starts over.
  useEffect(() => {
    cancel();
    setValue("");
    setStatus("idle");
    setError(null);
    setClearing(false);
  }, [length, cancel]);

  useEffect(() => {
    if (seen && autoFocus) input.current?.focus({ preventScroll: true });
  }, [seen, autoFocus]);

  const reset = useCallback(() => {
    setValue("");
    setStatus("idle");
    setError(null);
    input.current?.focus({ preventScroll: true });
  }, []);

  const check = useCallback(
    async (code: string) => {
      const mine = ++run.current;
      setStatus("checking");
      setError(null);
      const started = Date.now();
      let ok = false;
      try {
        ok = verify ? await verify(code) : (await wait(900), true);
      } catch {
        ok = false;
      }
      // Let the wave play at least a moment, however fast the answer was.
      const spent = Date.now() - started;
      if (spent < 700) await wait(700 - spent);
      if (mine !== run.current) return;

      if (ok) {
        setVerifiedAt(new Date());
        setStatus("success");
        onVerified?.(code);
        return;
      }
      setStatus("error");
      setError(copy.wrongCode);
      if (!prefersReducedMotion()) {
        row.current?.animate(
          [0, -10, 10, -8, 8, -4, 4, 0].map((x) => ({ transform: `translateX(${x}px)` })),
          { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
        );
      }
      // After a moment the digits drop away from the right and the boxes are ready again.
      const still = prefersReducedMotion();
      later(() => {
        if (!still) setClearing(true);
        later(reset, still ? 0 : length * 40 + 300);
      }, still ? 1200 : 1100);
    },
    [verify, onVerified, length, later, reset, copy.wrongCode],
  );

  const onChange = (raw: string) => {
    if (status !== "idle") return;
    const next = raw.replace(/\D/g, "").slice(0, length);
    setClearing(false);
    setValue(next);
    if (next.length === length) void check(next);
  };

  // Resend countdown.
  const [left, setLeft] = useState(resendAfter);
  const [spin, setSpin] = useState(false);
  const [sent, setSent] = useState(false);
  useEffect(() => setLeft(resendAfter), [resendAfter]);
  useEffect(() => {
    if (!seen || done || left <= 0) return;
    const t = window.setTimeout(() => setLeft((s) => s - 1), 1000);
    return () => window.clearTimeout(t);
  }, [left, seen, done]);

  const resend = async () => {
    if (spin) return;
    setSpin(true);
    await onResend?.();
    await wait(700);
    setSpin(false);
    setSent(true);
    setLeft(resendAfter);
    if (status === "idle") {
      setValue("");
      input.current?.focus({ preventScroll: true });
    }
    later(() => setSent(false), 2200);
  };

  const shown = destination ?? DEFAULT_DESTINATION[channel];
  const where = maskDestination ? (channel === "email" ? maskEmail(shown) : maskPhone(shown)) : shown;

  const first = split && length >= 4 ? Math.ceil(length / 2) : length;
  const chars = Array.from({ length }, (_, i) => value[i] ?? "");
  const activeIndex = focused && status === "idle" ? Math.min(value.length, length - 1) : -1;
  const box = (c: string, i: number) => (
    <Box
      key={i}
      variant={variant}
      index={i}
      char={c}
      active={activeIndex === i}
      status={status}
      mask={mask}
      count={length}
      clearing={clearing}
    />
  );

  const HeadIcon = channel === "email" ? MailCheckIcon : SmartphoneNfcIcon;
  const title = copy.title[channel];
  const sub = copy.subtitle(length);
  const mm = Math.floor(Math.max(0, left) / 60);
  const ss = String(Math.max(0, left) % 60).padStart(2, "0");
  const rise = (d: number) => ({ "data-in": "rise", style: { "--d": `${d}s` } as CSSProperties });

  return (
    <div
      ref={root}
      data-seen={seen}
      className={cn(
        "ui-otp @container relative max-w-full overflow-hidden rounded-[1.75rem] bg-card text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60",
        TRAY,
        BOXES[variant].card,
        className,
      )}
    >
      <style>{OTP_CSS}</style>
      {/* Both views share one grid cell; the card eases to whichever is showing. */}
      <div
        className="overflow-hidden transition-[height] duration-[450ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ height }}
      >
        <div className="grid grid-cols-[minmax(0,1fr)]">
          {/* Code entry. Once the code passes, the boxes go green for a beat and
              this whole view softens away for the confirmation. */}
          <div
            ref={entry}
            aria-hidden={done || undefined}
            className={cn(
              "col-start-1 row-start-1 self-start p-6 transition-[opacity,transform,filter] duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]",
              done && "scale-[0.97] opacity-0 blur-[6px] [transition-delay:450ms]",
            )}
          >
            <div className="flex flex-col items-center text-center">
              <span
                data-in="tile"
                style={{ "--d": "0.1s" } as CSSProperties}
                className={cn("grid size-14 place-items-center rounded-2xl text-foreground", WELL)}
              >
                <HeadIcon className="size-6" />
              </span>
              <h3 {...rise(0.18)} className="mt-5 text-2xl font-semibold tracking-tight">
                <Swap id={title} roll>
                  {title}
                </Swap>
              </h3>
              <p {...rise(0.25)} id={`${id}-sub`} className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                <Swap id={sub} roll>
                  {sub}
                </Swap>
                <br />
                <span className="font-medium text-foreground">{where}</span>
              </p>
            </div>

            {/* The boxes are for show: one real input over them takes typing, paste and autofill. */}
            <div ref={row} className="relative mt-7" onPointerDown={() => input.current?.focus({ preventScroll: true })}>
              <input
                ref={input}
                id={`${id}-code`}
                value={value}
                onChange={(e) => onChange(e.target.value)}
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                inputMode="numeric"
                autoComplete="one-time-code"
                pattern="[0-9]*"
                maxLength={length}
                readOnly={status !== "idle"}
                disabled={done}
                aria-label={copy.inputLabel(length)}
                aria-describedby={`${id}-sub${error ? ` ${id}-error` : ""}`}
                aria-invalid={status === "error" || undefined}
                className="absolute inset-0 z-10 size-full cursor-text opacity-0"
                style={{ caretColor: "transparent" }}
              />
              <div className="flex items-center justify-center gap-2" aria-hidden>
                {chars.slice(0, first).map((c, i) => box(c, i))}
                {first < length && <span className="mx-1 h-0.5 w-3 shrink-0 rounded-full bg-foreground/20" />}
                {chars.slice(first).map((c, j) => box(c, first + j))}
              </div>
            </div>

            {/* Status line */}
            <div className="mt-4 flex h-5 items-center justify-center text-sm" aria-live="polite">
              <Swap id={status === "checking" ? "checking" : status === "success" ? "ok" : error ? "error" : "none"}>
                {status === "checking" ? (
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <LoaderCircleIcon className="size-4 animate-spin motion-reduce:animate-none" animated={false} />
                    {copy.checking}
                  </span>
                ) : status === "success" ? (
                  <span className="flex items-center gap-2 font-medium" style={{ color: GOOD }}>
                    {copy.checked}
                  </span>
                ) : error ? (
                  <span id={`${id}-error`} className="flex items-center gap-2 text-destructive">
                    <BadgeAlertIcon className="size-4" animateOnMount />
                    {error}
                  </span>
                ) : null}
              </Swap>
            </div>

            {/* Resend, under a hairline that runs edge to edge */}
            <div {...rise(0.35 + length * 0.05)} className="-mx-6 mt-5">
              <div className="h-px bg-foreground/[0.07]" aria-hidden />
              <div className="flex items-center justify-center px-6 pt-5 text-sm text-muted-foreground">
                <Swap id={sent ? "sent" : left > 0 ? "wait" : "resend"}>
                  {sent ? (
                    <span className="flex items-center gap-1.5 font-medium" style={{ color: GOOD }}>
                      <CircleCheckIcon className="size-4" animateOnMount />
                      {copy.resent}
                    </span>
                  ) : left > 0 ? (
                    <span>
                      {copy.resendIn}{" "}
                      <span className="font-medium tabular-nums text-foreground">
                        {mm}:{ss}
                      </span>
                    </span>
                  ) : (
                    <span className="flex items-center gap-1">
                      {copy.nothingArrived}
                      <button
                        type="button"
                        onClick={resend}
                        disabled={spin}
                        className="flex cursor-pointer items-center gap-1.5 rounded-full px-2 py-1 font-medium text-foreground outline-none transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-foreground/[0.05] focus-visible:ring-2 focus-visible:ring-ring/40 active:scale-95 disabled:cursor-wait"
                      >
                        <RefreshCwIcon
                          className={cn("size-3.5", spin && "animate-spin motion-reduce:animate-none")}
                          animated={!spin}
                        />
                        {copy.resend}
                      </button>
                    </span>
                  )}
                </Swap>
              </div>
            </div>
          </div>

          {done && (
            <Confirmation
              ref={confirm}
              channel={channel}
              where={where}
              at={verifiedAt}
              continueLabel={continueLabel}
              copy={copy}
              onContinue={onContinue}
              onRemember={onRememberDevice}
            />
          )}
        </div>
      </div>
    </div>
  );
});
