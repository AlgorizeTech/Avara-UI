"use client";

import * as React from "react";
import {
  BookmarkIcon,
  CheckIcon,
  MapPinIcon,
  MessageCircleIcon,
  UserPlusIcon,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";

/**
 * Everything that moves here is plain CSS plus a little Web Animations API
 * (the FLIP helper) and a requestAnimationFrame count-up, so the block needs
 * no animation library. Entrances follow the house blur recipe: content comes
 * in from `blur + 14px down`, and `backwards` fill leaves no filter at rest.
 */
const PROFILE_CARD_CSS = `
@keyframes pc-card-in { from { opacity: 0; transform: translateY(10px); filter: blur(8px); } }
@keyframes pc-reveal { from { opacity: 0; transform: translateY(14px); filter: blur(10px); } }
@keyframes pc-pop { from { opacity: 0; transform: scale(0.5); filter: blur(6px); } }
@keyframes pc-swap-in { from { opacity: 0; transform: translateY(8px); filter: blur(6px); } }
@keyframes pc-skill-in { from { opacity: 0; transform: scale(0.7); filter: blur(4px); } }
@keyframes pc-ping-chip { from { transform: scale(1); opacity: 0.3; } to { transform: scale(2.6); opacity: 0; } }
@keyframes pc-ping-dot { from { transform: scale(1); opacity: 0.3; } to { transform: scale(2.2); opacity: 0; } }
@keyframes pc-drift-a { 0%, 100% { transform: translate(0, 0); } 33.3% { transform: translate(30px, 20px); } 66.7% { transform: translate(-10px, 10px); } }
@keyframes pc-drift-b { 0%, 100% { transform: translate(0, 0); } 33.3% { transform: translate(-24px, 16px); } 66.7% { transform: translate(12px, -8px); } }
@keyframes pc-bump { 0% { transform: scale(1); } 33% { transform: scale(1.3); } 66% { transform: scale(0.94); } 100% { transform: scale(1); } }
@keyframes pc-ring { from { transform: scale(0.8); opacity: 0.5; } to { transform: scale(1.6); opacity: 0; } }
@keyframes pc-badge { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }

.pc-card-in { animation: pc-card-in 0.7s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
.pc-reveal { animation: pc-reveal 0.5s cubic-bezier(0.22, 1, 0.36, 1) backwards; animation-delay: var(--d, 0s); }
.pc-pop { animation: pc-pop 0.55s cubic-bezier(0.22, 1, 0.36, 1) backwards; animation-delay: var(--d, 0s); }
.pc-swap-in { animation: pc-swap-in 0.35s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
.pc-skill-in { animation: pc-skill-in 0.45s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
.pc-ping-chip { animation: pc-ping-chip 1.8s ease-out infinite; }
.pc-ping-dot { animation: pc-ping-dot 2s ease-out infinite; }
.pc-drift-a { animation: pc-drift-a 14s ease-in-out infinite; }
.pc-drift-b { animation: pc-drift-b 16s ease-in-out infinite; }
.pc-bump { animation: pc-bump 0.5s cubic-bezier(0.22, 1, 0.36, 1); }
.pc-ring { animation: pc-ring 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
.pc-badge { stroke-dasharray: 1; animation: pc-badge 0.45s cubic-bezier(0.22, 1, 0.36, 1) 0.75s backwards; }

@media (prefers-reduced-motion: reduce) {
  .pc-card-in, .pc-reveal, .pc-pop, .pc-swap-in, .pc-skill-in, .pc-ping-chip, .pc-ping-dot,
  .pc-drift-a, .pc-drift-b, .pc-bump, .pc-ring, .pc-badge { animation: none !important; transition: none !important; }
}
`;

const TRAY =
  "rounded-[1.75rem] bg-card text-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const RING =
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const useIsoLayoutEffect =
  typeof window !== "undefined" ? React.useLayoutEffect : React.useEffect;

/** True while the visitor asks the OS for reduced motion. */
function useStill() {
  const [still, setStill] = React.useState(false);
  React.useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setStill(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  return still;
}

/** True once at least `amount` of the element has been on screen. */
function useSeenOnce(ref: React.RefObject<Element | null>, amount: number) {
  const [seen, setSeen] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: amount },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, amount]);
  return seen;
}

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}

/** Position and size inside `root`, ignoring any transform in flight. */
function boxIn(el: HTMLElement, root: HTMLElement): Box {
  let x = 0;
  let y = 0;
  let n: HTMLElement | null = el;
  while (n && n !== root) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

/**
 * After every commit, glide each `[data-flip]` element from where it was to
 * where it is now, so chips reflow smoothly when the skill list opens.
 */
function useFlip(root: React.RefObject<HTMLElement | null>, still: boolean) {
  const prev = React.useRef(new Map<string, Box>());
  useIsoLayoutEffect(() => {
    const host = root.current;
    if (!host) return;
    const next = new Map<string, Box>();
    host.querySelectorAll<HTMLElement>("[data-flip]").forEach((el) => {
      const key = el.dataset.flip!;
      const b = boxIn(el, host);
      next.set(key, b);
      const a = prev.current.get(key);
      if (!a || still) return;
      if (Math.abs(a.x - b.x) + Math.abs(a.y - b.y) < 0.5) return;
      el.getAnimations()
        .filter((n) => n.id === "pc-flip")
        .forEach((n) => n.cancel());
      const run = el.animate(
        [
          { transform: `translate(${a.x - b.x}px, ${a.y - b.y}px)` },
          { transform: "none" },
        ],
        { duration: 500, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
      );
      run.id = "pc-flip";
    });
    prev.current = next;
  });
}

export interface ProfileStat {
  label: string;
  value: number;
  /** Decimal places. Default `0`. */
  decimals?: number;
  /** Shorten thousands to "12.4k". Default `false`. */
  compact?: boolean;
}

export {
  AccountMenu,
  type AccountMenuProps,
  type AccountStatus,
  type AccountWorkspace,
} from "@/components/custom/blocks/AccountMenuBlock";

/** `aurora`: a pastel cover that drifts and follows the pointer. */
export type ProfileCardVariant = "aurora";

export interface ProfileCardProps {
  /** Visual style. Default `"aurora"`. */
  variant?: ProfileCardVariant;
  name?: string;
  role?: string;
  /** City or place, shown with a pin. Pass `null` to hide it. */
  location?: string | null;
  bio?: string;
  /** Portrait URL. Pass `null` to show the name's initials instead. */
  avatar?: string | null;
  /** Shows a verified badge by the name. Default `true`. */
  verified?: boolean;
  /** Shows the pulsing green online dot on the avatar. Default `true`. */
  active?: boolean;
  /** The status on the cover, as in `"Available"`. Pass `null` to hide it. */
  status?: string | null;
  /** Skill chips; the first three show, the rest open from a "+n" chip. */
  skills?: string[];
  /** Three numbers. The first one counts followers and ticks up on Follow. */
  stats?: ProfileStat[];
  /** The three pastel colours of the `aurora` cover. */
  cover?: [string, string, string];
  /** Following at first. Default `false`. */
  defaultFollowing?: boolean;
  onFollowChange?: (following: boolean) => void;
  onMessage?: () => void;
  onSaveChange?: (saved: boolean) => void;
  className?: string;
}

const SHOWN_SKILLS = 3;

const DEFAULT_STATS: ProfileStat[] = [
  { label: "Followers", value: 18420 },
  { label: "Projects", value: 64 },
  { label: "Rating", value: 4.9, decimals: 1 },
];

function formatStat(v: number, s: ProfileStat) {
  if (s.compact && Math.abs(v) >= 1000) {
    const k = v / 1000;
    return `${k.toFixed(k >= 100 ? 0 : 1)}k`;
  }
  return v.toLocaleString("en-US", {
    minimumFractionDigits: s.decimals ?? 0,
    maximumFractionDigits: s.decimals ?? 0,
  });
}

/** A stable hue per name, so a face keeps its colour everywhere. */
function hueOf(name: string) {
  let h = 0;
  for (const c of name) h = (h * 31 + c.charCodeAt(0)) % 360;
  return h;
}

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]!.toUpperCase())
    .join("");
}

function Stat({
  stat,
  value,
  run,
  still,
  delay,
  index,
}: {
  stat: ProfileStat;
  value: number;
  run: boolean;
  still: boolean;
  delay: number;
  index: number;
}) {
  const [n, setN] = React.useState(still ? value : 0);
  const cur = React.useRef(still ? value : 0);
  const first = React.useRef(true);
  React.useEffect(() => {
    if (!run) return;
    if (still) {
      cur.current = value;
      setN(value);
      return;
    }
    const from = cur.current;
    const ms = first.current ? 1200 : 500;
    const wait = first.current ? delay * 1000 : 0;
    first.current = false;
    let raf = 0;
    let t0 = 0;
    const step = (t: number) => {
      if (!t0) t0 = t + wait;
      const p = Math.min(1, Math.max(0, (t - t0) / ms));
      const v = from + (value - from) * (1 - Math.pow(1 - p, 4));
      cur.current = v;
      setN(v);
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value, run, still, delay]);
  return (
    <div
      style={{ "--d": `${delay}s` } as React.CSSProperties}
      className={cn(
        "min-w-0 flex-1 rounded-[1.25rem] px-1.5 py-2.5 text-center",
        WELL,
        run ? "pc-pop" : "opacity-0",
      )}
      data-stat={index}
    >
      <p className="truncate text-lg font-semibold tabular-nums tracking-tight @max-[18rem]:text-base">
        {formatStat(n, stat)}
      </p>
      <p className="truncate text-xs text-muted-foreground">{stat.label}</p>
    </div>
  );
}

const SEAL = (() => {
  const pts: string[] = [];
  for (let i = 0; i < 144; i++) {
    const t = (i / 144) * Math.PI * 2;
    const r = 8.7 + 0.8 * Math.cos(12 * t);
    pts.push(
      `${(10 + r * Math.cos(t)).toFixed(2)} ${(10 + r * Math.sin(t)).toFixed(2)}`,
    );
  }
  return `M${pts.join("L")}Z`;
})();

function VerifiedBadge({ shown }: { shown: boolean }) {
  return (
    <span
      role="img"
      aria-label="Verified"
      className="inline-grid size-[18px] shrink-0 place-items-center"
    >
      <svg viewBox="0 0 20 20" className="size-full">
        <path d={SEAL} fill="#2563eb" />
        <path
          d="M6.3 10.4 8.8 12.8 13.8 7.8"
          fill="none"
          stroke="#fff"
          strokeWidth={2}
          strokeLinecap="round"
          strokeLinejoin="round"
          pathLength={1}
          className={shown ? "pc-badge" : undefined}
          style={shown ? undefined : { strokeDasharray: 1, strokeDashoffset: 1 }}
        />
      </svg>
    </span>
  );
}

export const ProfileCard = React.forwardRef<HTMLDivElement, ProfileCardProps>(
  function ProfileCard(
    {
      variant = "aurora",
      name = "Nadia Karim",
      role = "Product & motion engineer",
      location = "United States",
      bio = "Building expressive interfaces, tactile micro-interactions, and resilient design systems for modern web apps.",
      avatar = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
      verified = true,
      active = true,
      status = "Available",
      skills = [
        "Design Systems",
        "Motion",
        "TypeScript",
        "React",
        "UI Craft",
        "Prototyping",
      ],
      stats = DEFAULT_STATS,
      cover = ["#a5f3fc", "#c4b5fd", "#fbcfe8"],
      defaultFollowing = false,
      onFollowChange,
      onMessage,
      onSaveChange,
      className,
    },
    forwardedRef,
  ) {
    const ref = React.useRef<HTMLDivElement>(null);
    React.useImperativeHandle(
      forwardedRef,
      () => ref.current as HTMLDivElement,
    );
    const inView = useSeenOnce(ref, 0.3);
    const still = useStill();
    const shown = still || inView;
    useFlip(ref, still);

    // The cover's glow and the card's soft spotlight follow the pointer; CSS
    // transitions give the lag, so no state changes on pointer move.
    const blob = React.useRef<HTMLSpanElement>(null);
    const [hover, setHover] = React.useState(false);
    const onMove = (e: React.PointerEvent<HTMLDivElement>) => {
      if (still) return;
      const r = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
      e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
      if (!blob.current) return;
      blob.current.style.left = `${10 + ((e.clientX - r.left) / r.width) * 80}%`;
      blob.current.style.top = `${20 + ((e.clientY - r.top) / r.height) * 60}%`;
    };
    const onLeave = () => {
      setHover(false);
      if (blob.current) {
        blob.current.style.left = "50%";
        blob.current.style.top = "50%";
      }
    };

    const [following, setFollowing] = React.useState(defaultFollowing);
    const [toggled, setToggled] = React.useState(false);
    const [saved, setSaved] = React.useState(false);
    const [more, setMore] = React.useState(false);

    const follow = () => {
      setToggled(true);
      setFollowing((f) => {
        onFollowChange?.(!f);
        return !f;
      });
    };
    const save = () => {
      setSaved((s) => {
        onSaveChange?.(!s);
        return !s;
      });
    };

    const extra = skills.length - SHOWN_SKILLS;
    const showSkills = more ? skills : skills.slice(0, SHOWN_SKILLS);
    /** Blur-in for a block, hidden until seen, then arriving after `at` seconds. */
    const arrive = (at: number, kind: "pc-reveal" | "pc-pop" = "pc-reveal") => ({
      style: { "--d": `${at}s` } as React.CSSProperties,
      className: shown ? kind : "opacity-0",
    });
    const hue = hueOf(name);
    const skillsEnd = 0.45 + 0.055 * SHOWN_SKILLS;
    const statsAt = skillsEnd + 0.05;
    const actionsAt = statsAt + 0.055 * 3 + 0.05;

    return (
      <div
        ref={ref}
        data-variant={variant}
        onPointerEnter={() => setHover(true)}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        className={cn(
          "@container relative w-[380px] max-w-full p-2",
          TRAY,
          shown ? "pc-card-in" : "opacity-0",
          className,
        )}
      >
        <style>{PROFILE_CARD_CSS}</style>

        {/* A faint spotlight that trails the pointer across the whole card. */}
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-700",
            SOFT,
            hover && !still ? "opacity-100" : "opacity-0",
          )}
          style={{
            background:
              "radial-gradient(240px circle at var(--mx, 50%) var(--my, 30%), color-mix(in oklab, var(--primary) 6%, transparent), transparent 70%)",
          }}
        />

        {/* Cover: drifts on its own, and flows toward the pointer on hover. */}
        <div
          className="relative h-32 overflow-hidden rounded-[1.25rem] bg-[#F3F3F1] dark:bg-background/60"
        >
          <span
            aria-hidden
            className="pc-drift-a absolute size-56 rounded-full blur-2xl"
            style={{ background: cover[0], left: "-10%", top: "-40%" }}
          />
          <span
            aria-hidden
            className="pc-drift-b absolute size-52 rounded-full blur-2xl"
            style={{ background: cover[2], right: "-15%", top: "-30%" }}
          />
          <span
            ref={blob}
            aria-hidden
            className="absolute size-48 -translate-x-1/2 -translate-y-1/2"
            style={{
              left: still ? "55%" : "50%",
              top: still ? "60%" : "50%",
              transition: still
                ? "none"
                : "left 0.7s cubic-bezier(0.22, 1, 0.36, 1), top 0.7s cubic-bezier(0.22, 1, 0.36, 1)",
            }}
          >
            <span
              className="block size-full rounded-full blur-2xl"
              style={{
                background: cover[1],
                transform: hover && !still ? "scale(1.15)" : "scale(1)",
                opacity: hover ? 1 : 0.85,
                transition:
                  "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.5s cubic-bezier(0.22, 1, 0.36, 1)",
              }}
            />
          </span>
          <span
            aria-hidden
            className="absolute inset-0 opacity-[0.18] mix-blend-overlay"
            style={{
              backgroundImage:
                "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/></filter><rect width='120' height='120' filter='url(%23n)' opacity='0.6'/></svg>\")",
            }}
          />
          {status && (
            <span
              {...arrive(0.22, "pc-pop")}
              className={cn(
                "absolute right-3 top-3 inline-flex h-7 items-center gap-1.5 rounded-full bg-card/80 px-2.5 text-xs font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] backdrop-blur-md",
                arrive(0.22, "pc-pop").className,
              )}
            >
              <span className="relative grid size-1.5 place-items-center">
                {!still && (
                  <span className="pc-ping-chip absolute inset-0 rounded-full bg-emerald-500" />
                )}
                <span className="relative size-1.5 rounded-full bg-emerald-500" />
              </span>
              {status}
            </span>
          )}
        </div>

        <div className="px-4 pb-4">
          {/* Avatar, overlapping the cover. */}
          <div
            {...arrive(0.12, "pc-pop")}
            className={cn(
              "relative -mt-10 size-20 rounded-full bg-card p-1 transition-transform duration-500 motion-safe:hover:-rotate-3 motion-safe:hover:scale-105",
              SOFT,
              arrive(0.12, "pc-pop").className,
            )}
          >
            {avatar ? (
              <img
                src={avatar}
                alt=""
                className="size-full rounded-full bg-[#F7F7F6] object-cover dark:bg-background/50"
                draggable={false}
              />
            ) : (
              <span
                aria-hidden
                className="grid size-full place-items-center rounded-full text-xl font-semibold text-white"
                style={{ background: `oklch(0.62 0.15 ${hue})` }}
              >
                {initialsOf(name)}
              </span>
            )}
            {active && (
              <span className="absolute bottom-1 right-1 grid size-4 place-items-center rounded-full bg-card">
                <span className="relative grid size-2.5 place-items-center">
                  {!still && (
                    <span className="pc-ping-dot absolute inset-0 rounded-full bg-emerald-500" />
                  )}
                  <span className="relative size-2.5 rounded-full bg-emerald-500" />
                </span>
              </span>
            )}
          </div>

          {/* Name, role and bio. */}
          <div
            {...arrive(0.3)}
            className={cn("mt-3 flex items-center gap-1.5", arrive(0.3).className)}
          >
            <h3 className="truncate text-xl font-semibold tracking-tight">
              {name}
            </h3>
            {verified && <VerifiedBadge shown={shown} />}
          </div>
          <p
            {...arrive(0.355)}
            className={cn(
              "mt-0.5 flex flex-wrap items-center gap-x-1.5 text-sm text-muted-foreground",
              arrive(0.355).className,
            )}
          >
            <span>{role}</span>
            {location && (
              <span className="inline-flex items-center gap-1 @max-[18rem]:basis-full">
                <span aria-hidden className="@max-[18rem]:hidden">
                  ·
                </span>
                <MapPinIcon className="size-3.5" strokeWidth={2.25} />
                {location}
              </span>
            )}
          </p>
          <p
            {...arrive(0.41)}
            className={cn(
              "mt-3 text-pretty text-sm leading-relaxed text-muted-foreground",
              arrive(0.41).className,
            )}
          >
            {bio}
          </p>

          {/* Skills: three show, the rest open from the +n chip. */}
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {showSkills.map((s, i) => (
              <li
                key={s}
                data-flip={`skill-${s}`}
                {...(i < SHOWN_SKILLS
                  ? arrive(0.45 + i * 0.055, "pc-pop")
                  : {})}
                className={cn(
                  "inline-flex h-7 items-center rounded-full px-3 text-xs font-medium",
                  WELL,
                  i < SHOWN_SKILLS
                    ? arrive(0.45 + i * 0.055, "pc-pop").className
                    : "pc-skill-in",
                )}
              >
                {s}
              </li>
            ))}
            {extra > 0 && (
              <li
                key="more"
                data-flip="more"
                {...arrive(skillsEnd, "pc-pop")}
                className={arrive(skillsEnd, "pc-pop").className}
              >
                <button
                  type="button"
                  aria-expanded={more}
                  onClick={() => setMore((m) => !m)}
                  className={cn(
                    "inline-flex h-7 items-center rounded-full px-3 text-xs font-medium text-muted-foreground transition-[background-color,color,transform] duration-500 hover:text-foreground active:scale-[0.98]",
                    SOFT,
                    WELL,
                    WELL_HOVER,
                    RING,
                  )}
                >
                  {more ? "Less" : `+${extra}`}
                </button>
              </li>
            )}
          </ul>

          {/* Stats. The first one is followers and ticks up on Follow. */}
          <div className="mt-4 flex gap-2">
            {stats.slice(0, 3).map((s, i) => (
              <Stat
                key={s.label}
                stat={s}
                index={i}
                value={
                  i === 0 && following !== defaultFollowing
                    ? s.value + (following ? 1 : -1)
                    : s.value
                }
                run={shown}
                still={still}
                delay={statsAt + i * 0.055}
              />
            ))}
          </div>

          {/* Actions: Follow, message and save. */}
          <div className="mt-4 flex items-center gap-2">
            <button
              type="button"
              aria-pressed={following}
              onClick={follow}
              {...arrive(actionsAt, "pc-pop")}
              className={cn(
                "inline-flex h-11 flex-1 items-center justify-center rounded-full text-sm font-medium transition-[background-color,color,transform] duration-500 active:scale-[0.98]",
                SOFT,
                RING,
                following
                  ? cn("text-foreground", WELL, WELL_HOVER)
                  : "bg-primary text-primary-foreground hover:bg-primary/90",
                arrive(actionsAt, "pc-pop").className,
              )}
            >
              <span
                key={following ? "on" : "off"}
                className={cn(
                  "inline-flex items-center gap-2",
                  toggled && "pc-swap-in",
                )}
              >
                {following ? (
                  <CheckIcon
                    className="size-4"
                    strokeWidth={2.5}
                    animateOnMount={toggled}
                  />
                ) : (
                  <UserPlusIcon className="size-4" strokeWidth={2.25} />
                )}
                {following ? "Following" : "Follow"}
              </span>
            </button>
            <button
              type="button"
              aria-label={`Message ${name}`}
              onClick={onMessage}
              {...arrive(actionsAt + 0.055, "pc-pop")}
              className={cn(
                "grid size-11 shrink-0 place-items-center rounded-full transition-[background-color,transform] duration-500 active:scale-[0.98]",
                SOFT,
                WELL,
                WELL_HOVER,
                RING,
                arrive(actionsAt + 0.055, "pc-pop").className,
              )}
            >
              <MessageCircleIcon className="size-[18px]" strokeWidth={2} />
            </button>
            <button
              type="button"
              aria-label={saved ? "Saved" : "Save profile"}
              aria-pressed={saved}
              onClick={save}
              {...arrive(actionsAt + 0.11, "pc-pop")}
              className={cn(
                "relative grid size-11 shrink-0 place-items-center rounded-full transition-[background-color,transform] duration-500 active:scale-[0.98]",
                SOFT,
                WELL,
                WELL_HOVER,
                RING,
                arrive(actionsAt + 0.11, "pc-pop").className,
              )}
            >
              <span className={cn(saved && "pc-bump [&_path]:fill-current")}>
                <BookmarkIcon className="size-[18px]" strokeWidth={2} />
              </span>
              {saved && !still && (
                <span
                  aria-hidden
                  className="pc-ring pointer-events-none absolute inset-0 rounded-full ring-2 ring-foreground/20"
                />
              )}
            </button>
          </div>
        </div>
      </div>
    );
  },
);

export default ProfileCard;
