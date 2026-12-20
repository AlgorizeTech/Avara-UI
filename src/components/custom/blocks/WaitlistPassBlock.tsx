"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  CheckIcon,
  LockIcon,
  MailIcon,
  MessageCircleIcon,
  RefreshCwIcon,
  Share2Icon,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import Button from "./Button";
import { InputBlock } from "./InputBlock";
import { AvatarStack } from "./AvatarStackBlock";
import { CopyButton } from "./CopyButtonBlock";
import { useCountUp } from "./progress-hooks";

// ==========================================
// WAITLIST PASS
// A referral waitlist in one card. Before sign-up it shows the pitch, the field
// and the ladder of rewards the reader can unlock; after sign-up the left side
// becomes the reader's place in line (a number that counts down as friends
// join), their invite link and one-tap share buttons, and the ladder fills as
// `referrals` grows. The reader can come back and check their spot with
// `onRefresh`. Motion is CSS only: one blurred, staggered arrival, a swap when
// the form resolves, and a ladder that fills with the Soft settle curve.
// ==========================================

export interface WaitlistTier {
  /** Reward name, e.g. "Priority access". */
  title: string;
  /** One line under the name. */
  description?: string;
  /** Friends the reader must invite to unlock it. */
  referrals: number;
}

/** What your server knows about one person on the list. */
export interface WaitlistMember {
  /** Place in line, 1 being the next in. */
  position: number;
  /** Friends who joined through this person's link. Default 0. */
  referrals?: number;
  /** This person's invite link. */
  shareUrl: string;
}

export interface WaitlistPassProps extends Omit<React.HTMLAttributes<HTMLElement>, "title" | "onSubmit"> {
  /** Small line over the title, shown with a live dot. */
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** The rewards, in the order they unlock. */
  tiers: WaitlistTier[];
  /**
   * Called with the email on submit. Resolve with the new member; throw an
   * Error to stay on the form with its message under the field.
   */
  onJoin: (email: string) => Promise<WaitlistMember>;
  /** Called by "Check my spot". Resolve with the member's current numbers. */
  onRefresh?: (member: WaitlistMember) => Promise<WaitlistMember>;
  /** Faces of people already in; shown with `proof`. */
  avatars?: string[];
  /** The line beside the faces, e.g. "4,120 people are in". */
  proof?: React.ReactNode;
  placeholder?: string;
  /** Button label. */
  action?: string;
  /** A small line under the field. */
  note?: string;
  /** Places gained per friend, shown under the position. Omit to hide the line. */
  placesPerReferral?: number;
  /** The message in the share links; the invite link is added to it. */
  shareText?: string;
  /** Accent for the button and the ladder; defaults to the theme's primary. */
  accent?: string;
  reveal?: "in-view" | "immediate";
}

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const TRAY =
  "rounded-[1.75rem] bg-card text-card-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

// Every `.wlp-item` arrives in turn (`--i` is its place): up from 14px and out
// of a blur, on the Soft settle curve. `backwards` fill leaves no filter behind.
const STYLES = `
@keyframes wlp-in { from { opacity: 0; transform: translateY(14px); filter: blur(10px); } }
@keyframes wlp-out { to { opacity: 0; transform: translateY(-4px); filter: blur(6px); } }
@keyframes wlp-pop { from { opacity: 0; transform: scale(0.5); filter: blur(6px); } }
@keyframes wlp-pulse {
  from { box-shadow: 0 0 0 0 color-mix(in oklab, #10b981 28%, transparent); }
  to { box-shadow: 0 0 0 9px color-mix(in oklab, #10b981 0%, transparent); }
}
@media (prefers-reduced-motion: no-preference) {
  .wlp:not([data-shown]) .wlp-item { opacity: 0; }
  .wlp[data-shown] .wlp-item {
    animation: wlp-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) calc(0.05s + var(--i, 0) * 0.07s) backwards;
  }
  .wlp-out { animation: wlp-out 0.18s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
  .wlp-pop { animation: wlp-pop 0.45s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
  .wlp-pulse { animation: wlp-pulse 2s ease-out infinite; }
}
`;

const friends = (n: number) => `${n} ${n === 1 ? "friend" : "friends"}`;
const clamp01 = (n: number) => Math.min(1, Math.max(0, n));

/** Each item rises in turn; `i` is its place in the sequence. */
const seq = (i: number) => ({ "--i": i }) as React.CSSProperties;

// ------------------------------------------
// Ladder — the rewards, locked until the reader invites enough friends
// ------------------------------------------
const START: WaitlistTier = {
  title: "On the list",
  description: "Your place in line is reserved.",
  referrals: 0,
};

function Ladder({ tiers, member, startIndex }: { tiers: WaitlistTier[]; member: WaitlistMember | null; startIndex: number }) {
  const rows = [START, ...tiers];
  const invited = member?.referrals ?? 0;
  const top = tiers.length ? tiers[tiers.length - 1].referrals : 0;
  const shown = Math.min(invited, top);

  return (
    <div className={cn("rounded-[1.25rem] p-4 sm:p-5", WELL)}>
      <div className="wlp-item flex items-baseline justify-between gap-3" style={seq(startIndex)}>
        <h3 className="text-sm font-semibold sm:text-[15px]">Invite friends, unlock more</h3>
        <span className="shrink-0 text-xs tabular-nums text-muted-foreground">
          {member ? `${shown} of ${top}` : `Up to ${top}`}
        </span>
      </div>
      <ol className="mt-4 sm:mt-5">
        {rows.map((tier, i) => {
          const last = i === rows.length - 1;
          const unlocked = !!member && invited >= tier.referrals;
          const next = rows[i + 1];
          const fill = member && next ? clamp01((invited - tier.referrals) / (next.referrals - tier.referrals)) : 0;
          return (
            <li
              key={tier.title}
              className="wlp-item relative flex gap-3 pb-5 last:pb-0"
              style={seq(startIndex + 1 + i)}
            >
              {!last && (
                <span aria-hidden className="absolute bottom-0 left-[13px] top-7 w-0.5 overflow-hidden rounded-full bg-foreground/[0.07] sm:left-[15px] sm:top-8">
                  <span
                    className={cn("absolute inset-0 origin-top bg-primary/70 transition-transform duration-700 motion-reduce:transition-none", SOFT)}
                    style={{ transform: `scaleY(${fill})`, transitionDelay: `${i * 90}ms` }}
                  />
                </span>
              )}
              <span
                className={cn(
                  "relative grid size-7 shrink-0 place-items-center rounded-full transition-[background-color,color] duration-500 sm:size-8",
                  SOFT,
                  unlocked ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground",
                )}
              >
                {unlocked ? <CheckIcon className="wlp-pop size-3.5" animateOnMount /> : <LockIcon className="size-3.5" />}
              </span>
              <div className="min-w-0 flex-1 pt-0.5">
                <div className="flex items-start justify-between gap-2">
                  <p className={cn("text-[13px] font-medium leading-snug transition-opacity duration-500 sm:text-sm", SOFT, !unlocked && member && "opacity-70")}>
                    {tier.title}
                    <span className="sr-only">{unlocked ? " (unlocked)" : " (locked)"}</span>
                  </p>
                  {i > 0 && (
                    <span className="shrink-0 rounded-full bg-card px-2 py-0.5 text-[11px] font-medium tabular-nums text-muted-foreground">
                      {friends(tier.referrals)}
                    </span>
                  )}
                </div>
                {tier.description && (
                  <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{tier.description}</p>
                )}
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

// ------------------------------------------
// Sign-up — the pitch and the field
// ------------------------------------------
function SignUp({
  eyebrow, title, description, avatars, proof, placeholder, action, note, onJoin, onDone, leaving,
}: Pick<WaitlistPassProps, "eyebrow" | "title" | "description" | "avatars" | "proof" | "placeholder" | "action" | "note"> & {
  onJoin: WaitlistPassProps["onJoin"];
  onDone: (member: WaitlistMember) => void;
  leaving: boolean;
}) {
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | undefined>();

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (busy) return;
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError("Enter a valid email address.");
      return;
    }
    setBusy(true);
    setError(undefined);
    try {
      onDone(await onJoin(email.trim()));
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Something went wrong. Please retry.");
      setBusy(false);
    }
  };

  return (
    <div className={cn("flex flex-col", leaving && "wlp-out")}>
      {eyebrow && (
        <p className="wlp-item inline-flex w-fit items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground bg-[#F7F7F6] dark:bg-background/50" style={seq(0)}>
          <span aria-hidden className="wlp-pulse size-1.5 rounded-full bg-emerald-500" />
          {eyebrow}
        </p>
      )}
      <h2 className="wlp-item mt-4 text-balance text-[1.625rem] font-semibold leading-[1.1] tracking-tight sm:text-3xl md:text-[2.125rem]" style={seq(1)}>
        {title}
      </h2>
      {description && (
        <p className="wlp-item mt-3 max-w-md text-pretty text-[13px] leading-relaxed text-muted-foreground sm:text-sm" style={seq(2)}>
          {description}
        </p>
      )}

      <form onSubmit={submit} noValidate className="wlp-item mt-6 sm:mt-7" style={seq(3)}>
        <div
          className={cn(
            "flex items-center gap-1 rounded-full p-1.5 transition-shadow duration-500",
            SOFT,
            WELL,
            "focus-within:ring-2 focus-within:ring-ring/30",
            error && "ring-2 ring-destructive/25",
          )}
        >
          <MailIcon className="ml-3 size-4 shrink-0 text-muted-foreground" />
          <InputBlock
            type="email"
            variant="bare"
            inputSize="md"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(undefined);
            }}
            placeholder={placeholder}
            aria-label="Email address"
            aria-invalid={error ? true : undefined}
            autoComplete="email"
            disabled={busy}
            className="min-w-0 flex-1"
          />
          <Button
            type="submit"
            variant="default"
            size="sm"
            loading={busy}
            className="h-10 shrink-0 rounded-full px-4 text-[13px] shadow-none sm:px-5"
          >
            {action}
          </Button>
        </div>
        {error && (
          <p role="alert" className="mt-2 pl-4 text-xs text-destructive">
            {error}
          </p>
        )}
        {note && !error && <p className="mt-2.5 pl-4 text-xs text-muted-foreground">{note}</p>}
      </form>

      {avatars && avatars.length > 0 && (
        <div className="wlp-item mt-6 flex items-center gap-3 text-xs font-medium text-muted-foreground sm:mt-7 sm:text-[13px]" style={seq(4)}>
          <AvatarStack size="sm" max={4} spreadOnHover={false} ringClassName="ring-card" className="m-0 p-0" avatars={avatars.map((src) => ({ src }))} />
          <span>{proof}</span>
        </div>
      )}
    </div>
  );
}

// ------------------------------------------
// Pass — the reader's place, link and share buttons
// ------------------------------------------
function Pass({
  member, title, shareText, placesPerReferral, onRefresh, onMember,
}: {
  member: WaitlistMember;
  title: string;
  shareText: string;
  placesPerReferral?: number;
  onRefresh?: WaitlistPassProps["onRefresh"];
  onMember: (member: WaitlistMember) => void;
}) {
  const [busy, setBusy] = useState(false);
  const [status, setStatus] = useState("");
  const position = useCountUp(member.position, { duration: 1100 });

  const refresh = async () => {
    if (!onRefresh || busy) return;
    setBusy(true);
    try {
      const next = await onRefresh(member);
      const moved = member.position - next.position;
      const gained = (next.referrals ?? 0) - (member.referrals ?? 0);
      setStatus(
        moved > 0
          ? `Up ${moved.toLocaleString()} ${moved === 1 ? "place" : "places"}${gained > 0 ? ` — ${friends(gained)} joined` : ""}.`
          : "No change yet. Invite a friend to move up.",
      );
      onMember(next);
    } catch {
      setStatus("Couldn't check just now. Try again in a moment.");
    } finally {
      setBusy(false);
    }
  };

  const text = encodeURIComponent(shareText);
  const url = encodeURIComponent(member.shareUrl);
  const chips = [
    { label: "Post", href: `https://twitter.com/intent/tweet?text=${text}&url=${url}`, icon: <Share2Icon className="size-4" /> },
    { label: "WhatsApp", href: `https://wa.me/?text=${text}%20${url}`, icon: <MessageCircleIcon className="size-4" /> },
    { label: "Email", href: `mailto:?subject=${encodeURIComponent(title)}&body=${text}%20${url}`, icon: <MailIcon className="size-4" /> },
  ];

  return (
    <div className="flex flex-col">
      <p className="wlp-item inline-flex w-fit items-center gap-2 rounded-full bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400" style={seq(0)}>
        <CheckIcon className="size-3.5" animateOnMount /> You&apos;re on the list
      </p>
      <p className="wlp-item mt-4 text-sm text-muted-foreground" style={seq(1)}>Your place in line</p>
      <p role="status" aria-label={`Number ${member.position} in line`} className="wlp-item mt-1 text-5xl font-semibold leading-none tracking-tight tabular-nums sm:text-6xl" style={seq(2)}>
        <span className="text-muted-foreground/60">#</span>
        {Math.round(position).toLocaleString()}
      </p>
      {placesPerReferral ? (
        <p className="wlp-item mt-3 text-[13px] leading-relaxed text-muted-foreground sm:text-sm" style={seq(3)}>
          Every friend who joins moves you up {placesPerReferral} places.
        </p>
      ) : null}

      <div className={cn("wlp-item mt-5 flex items-center gap-2 rounded-full py-1.5 pl-4 pr-1.5 sm:mt-6", WELL)} style={seq(4)}>
        <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground sm:text-[13px]" title={member.shareUrl}>
          {member.shareUrl.replace(/^https?:\/\//, "")}
        </span>
        <CopyButton value={member.shareUrl} label="Copy link" copiedLabel="Copied" variant="soft" size="sm" className="shrink-0 rounded-full" />
      </div>

      <div className="wlp-item mt-3 flex flex-wrap gap-2" style={seq(5)}>
        {chips.map((c) => (
          <a
            key={c.label}
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-[13px] font-medium transition-[background-color,transform] duration-500 active:scale-[0.98]",
              SOFT, WELL, WELL_HOVER, FOCUS,
            )}
          >
            {c.icon}
            {c.label}
          </a>
        ))}
        {onRefresh && (
          <button
            type="button"
            onClick={refresh}
            disabled={busy}
            className={cn(
              "inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-muted-foreground transition-[color,transform] duration-500 hover:text-foreground active:scale-[0.98] disabled:opacity-60",
              SOFT, FOCUS,
            )}
          >
            <RefreshCwIcon className={cn("size-4", busy && "animate-spin motion-reduce:animate-none")} animated={!busy} />
            Check my spot
          </button>
        )}
      </div>
      <p aria-live="polite" className="mt-3 min-h-4 text-xs text-muted-foreground">{status}</p>
    </div>
  );
}

// ------------------------------------------
// Root
// ------------------------------------------
export function WaitlistPass({
  eyebrow,
  title,
  description,
  tiers,
  onJoin,
  onRefresh,
  avatars,
  proof,
  placeholder = "name@email.com",
  action = "Join the list",
  note,
  placesPerReferral,
  shareText = "I just got on the waitlist. Join me:",
  accent,
  reveal = "in-view",
  className,
  style,
  ...props
}: WaitlistPassProps) {
  const ref = useRef<HTMLElement>(null);
  const [shown, setShown] = useState(false);
  const [member, setMember] = useState<WaitlistMember | null>(null);
  // The form plays out before the pass comes in.
  const [leaving, setLeaving] = useState(false);
  const [swapped, setSwapped] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || shown) return;
    if (reveal === "immediate") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        setShown(true);
        io.disconnect();
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reveal, shown]);

  const join = (m: WaitlistMember) => {
    setMember(m);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setSwapped(true);
      return;
    }
    setLeaving(true);
    window.setTimeout(() => setSwapped(true), 200);
  };

  const plainTitle = typeof title === "string" ? title : "Join the waitlist";

  return (
    <section
      ref={ref}
      data-shown={shown || undefined}
      className={cn("wlp relative mx-auto w-full max-w-4xl p-1.5 sm:p-2", TRAY, className)}
      style={accent ? ({ ...style, "--primary": accent } as React.CSSProperties) : style}
      {...props}
    >
      <style>{STYLES}</style>
      <div className="grid gap-2 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
        <div className="p-4 sm:p-6 md:p-8">
          {swapped && member ? (
            <Pass
              member={member}
              title={plainTitle}
              shareText={shareText}
              placesPerReferral={placesPerReferral}
              onRefresh={onRefresh}
              onMember={setMember}
            />
          ) : (
            <SignUp
              eyebrow={eyebrow}
              title={title}
              description={description}
              avatars={avatars}
              proof={proof}
              placeholder={placeholder}
              action={action}
              note={note}
              onJoin={onJoin}
              onDone={join}
              leaving={leaving}
            />
          )}
        </div>
        <Ladder tiers={tiers} member={member} startIndex={1} />
      </div>
    </section>
  );
}

export default WaitlistPass;
