"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import {
  ActivityIcon,
  ArrowUpRightIcon,
  CalendarIcon,
  CheckIcon,
  FileTextIcon,
  FolderIcon,
  GitBranchIcon,
  GlobeIcon,
  LayoutGridIcon,
  LayersIcon,
  MailIcon,
  MapPinIcon,
  MessageCircleIcon,
  PaletteIcon,
  RocketIcon,
  Share2Icon,
  SmartphoneIcon,
  SparklesIcon,
  StarIcon,
  UserPlusIcon,
} from "@/components/custom/ui/animated-icons";
import { Tabs, type TabItem } from "./Tabs";

// ==========================================
// TYPES
// ==========================================
type IconComponent = React.ElementType;

export interface ProfileStat {
  label: string;
  value: string;
}

export interface ProfileLink {
  label: string;
  href: string;
  /** Short note on the right, such as a handle or a count. */
  meta?: string;
  /** Any icon component. Pass one from `ui-animated-icons` and it plays on hover. */
  icon?: IconComponent;
}

export interface ProfileProject {
  title: string;
  summary: string;
  /** Short tag under the summary: `Released`, `4.1k subscribers`. */
  status: string;
  /** 0 to 360. Tints the tile's thumbnail. */
  hue: number;
  icon?: IconComponent;
  href?: string;
}

export interface ProfileActivityItem {
  text: string;
  when: string;
  icon?: IconComponent;
}

export interface ProfileData {
  name: string;
  handle: string;
  /** `Staff product designer`. */
  role: string;
  company?: string;
  /** One or two sentences under the name. */
  bio: string;
  /** The longer text on the Overview tab. Falls back to `bio`. */
  about?: string;
  /** A photo URL. Without one (or when it fails to load) the initials show on a colour taken from the name. */
  avatar?: string;
  /** A banner image URL. Without one the cover is a soft gradient from the theme colour. */
  cover?: string;
  verified?: boolean;
  /** `Open to new projects`. Shows a pulsing green dot. */
  status?: string;
  location?: string;
  website?: { label: string; href: string };
  joined?: string;
  stats: ProfileStat[];
  skills: string[];
  links: ProfileLink[];
  projects: ProfileProject[];
  activity: ProfileActivityItem[];
}

// ==========================================
// LOOKUP TABLES
// ==========================================
/** Soft settle, the house curve for anything that glides. */
const SOFT = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
/** The soft gray well and its hover step. */
export const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
export const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** A realistic profile, so `<ProfilePage />` renders a finished page with no props. */
export const DEFAULT_PROFILE: ProfileData = {
  name: "Amara Okonkwo",
  handle: "amara",
  role: "Staff product designer",
  company: "Northwind",
  bio: "I design calm, fast products and the systems behind them. Currently leading design systems at Northwind.",
  about:
    "Eight years turning messy workflows into interfaces people stop noticing. I lead the design system at Northwind, mentor first-time designers, and write a small newsletter about motion, accessibility and the craft of shipping.",
  avatar:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_256,h_256,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  verified: true,
  status: "Open to new projects",
  location: "Lisbon, Portugal",
  website: { label: "amara.design", href: "https://amara.design" },
  joined: "Joined March 2021",
  stats: [
    { value: "12.8k", label: "Followers" },
    { value: "340", label: "Following" },
    { value: "48", label: "Projects" },
  ],
  skills: ["Design systems", "Prototyping", "Accessibility", "Motion", "User research", "Figma", "React"],
  links: [
    { label: "Portfolio", href: "https://amara.design", meta: "amara.design", icon: GlobeIcon },
    { label: "Open source tokens", href: "https://github.com", meta: "github.com/amara", icon: GitBranchIcon },
    { label: "Shots and case studies", href: "https://dribbble.com", meta: "dribbble.com/amara", icon: PaletteIcon },
    { label: "Field Notes newsletter", href: "https://amara.design/notes", meta: "4.1k readers", icon: MailIcon },
  ],
  projects: [
    {
      title: "Northwind design system",
      summary: "240 components, one token set and a dark theme shared by six product teams.",
      status: "Released v3",
      hue: 265,
      icon: LayersIcon,
      href: "#",
    },
    {
      title: "Orbit mobile banking",
      summary: "A full redesign of onboarding and transfers. Support tickets fell by a third.",
      status: "Case study, 14 min read",
      hue: 160,
      icon: SmartphoneIcon,
      href: "#",
    },
    {
      title: "Field Notes",
      summary: "A monthly letter on motion, accessibility and the small details of shipping.",
      status: "4.1k subscribers",
      hue: 35,
      icon: MailIcon,
      href: "#",
    },
    {
      title: "Motion principles handbook",
      summary: "How easing, timing and blur make an interface feel calm instead of busy.",
      status: "In progress",
      hue: 330,
      icon: SparklesIcon,
      href: "#",
    },
  ],
  activity: [
    { text: "Published the Orbit case study", when: "2h ago", icon: FileTextIcon },
    { text: "Shipped v3 of the Northwind design tokens", when: "Yesterday", icon: RocketIcon },
    { text: "Replied to a thread on focus states in dialogs", when: "2 days ago", icon: MessageCircleIcon },
    { text: "Speaking at Config on motion in design systems", when: "Next Tuesday", icon: CalendarIcon },
    { text: "Starred the Radix primitives repository", when: "Last week", icon: StarIcon },
  ],
};

// ==========================================
// SMALL PRIVATE HELPERS
// ==========================================
function hueFor(name: string) {
  let hue = 0;
  for (const char of name) hue = (hue * 31 + char.charCodeAt(0)) % 360;
  return hue;
}

function initialsOf(name: string) {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}

/** A list whose rows share one highlight that slides to the row under the pointer. */
function PillList({ children, className }: { children: React.ReactNode; className?: string }) {
  const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();
  return (
    <ul {...containerProps} className={cn("relative", className)}>
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0"
      />
      {children}
    </ul>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h3 className="text-sm font-semibold tracking-tight">{title}</h3>
      {children}
    </section>
  );
}

// ==========================================
// PARTS (exported so a page can be rebuilt from them)
// ==========================================
/** A round photo, or initials on a colour that stays the same for the same name. */
export function ProfileAvatar({ name, src, className }: { name: string; src?: string; className?: string }) {
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(src) && !failed;
  return (
    <span
      className={cn(
        "relative grid shrink-0 place-items-center overflow-hidden rounded-full bg-card ring-4 ring-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_14px_28px_-14px_rgba(0,0,0,0.35)]",
        className,
      )}
      style={showPhoto ? undefined : { background: `oklch(0.62 0.15 ${hueFor(name)})` }}
    >
      {showPhoto ? (
        <img src={src} alt={name} decoding="async" onError={() => setFailed(true)} className="size-full object-cover" />
      ) : (
        <span aria-hidden className="font-semibold text-white">
          {initialsOf(name)}
        </span>
      )}
    </span>
  );
}

/** The soft gradient used when a profile has no cover image. */
export function ProfileCover({ src, className }: { src?: string; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn("relative overflow-hidden bg-muted", className)}
      style={
        src
          ? { backgroundImage: `url(${src})`, backgroundSize: "cover", backgroundPosition: "center" }
          : {
              backgroundColor: "color-mix(in oklab, var(--primary) 14%, var(--card))",
              backgroundImage: [
                "radial-gradient(70% 130% at 8% 0%, color-mix(in oklab, var(--primary) 62%, white) 0%, transparent 62%)",
                "radial-gradient(60% 120% at 96% 10%, oklch(0.86 0.09 210) 0%, transparent 60%)",
                "radial-gradient(80% 110% at 62% 118%, oklch(0.9 0.08 60) 0%, transparent 62%)",
              ].join(", "),
            }
      }
    />
  );
}

export function ProfileStatus({ label }: { label: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-foreground/80", WELL)}>
      <span className="relative flex size-2">
        <span className="absolute inset-0 rounded-full bg-emerald-500/40 animate-ping motion-reduce:animate-none" />
        <span className="relative size-2 rounded-full bg-emerald-500" />
      </span>
      {label}
    </span>
  );
}

export function ProfileMeta({ profile, className }: { profile: ProfileData; className?: string }) {
  const rows: { key: string; icon: IconComponent; node: React.ReactNode }[] = [];
  if (profile.location) rows.push({ key: "location", icon: MapPinIcon, node: profile.location });
  if (profile.website) {
    rows.push({
      key: "website",
      icon: GlobeIcon,
      node: (
        <a
          href={profile.website.href}
          className={cn("rounded-sm transition-colors hover:text-foreground", SOFT, FOCUS)}
        >
          {profile.website.label}
        </a>
      ),
    });
  }
  if (profile.joined) rows.push({ key: "joined", icon: CalendarIcon, node: profile.joined });
  return (
    <ul className={cn("flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-muted-foreground sm:text-sm", className)}>
      {rows.map(({ key, icon: Icon, node }) => (
        <li key={key} className="inline-flex items-center gap-1.5">
          <Icon className="size-3.5 shrink-0 sm:size-4" animated={false} />
          {node}
        </li>
      ))}
    </ul>
  );
}

export function ProfileStats({ stats, className }: { stats: ProfileStat[]; className?: string }) {
  return (
    <dl className={cn("flex flex-wrap gap-x-5 gap-y-1 text-sm", className)}>
      {stats.map((stat) => (
        <div key={stat.label} className="flex items-baseline gap-1.5">
          <dd className="order-1 font-semibold tabular-nums text-foreground">{stat.value}</dd>
          <dt className="order-2 text-xs text-muted-foreground sm:text-sm">{stat.label}</dt>
        </div>
      ))}
    </dl>
  );
}

export interface ProfileActionsProps {
  defaultFollowing?: boolean;
  onFollowChange?: (following: boolean) => void;
  onMessage?: () => void;
  onShare?: () => void;
  /** Stretches Follow and Message to share the full width, for a narrow column. */
  block?: boolean;
  className?: string;
}

/** Follow (a toggle whose label blurs between states), Message and Share. */
export function ProfileActions({
  defaultFollowing = false,
  onFollowChange,
  onMessage,
  onShare,
  block = false,
  className,
}: ProfileActionsProps) {
  const [following, setFollowing] = useState(defaultFollowing);
  const toggle = () => {
    setFollowing(!following);
    onFollowChange?.(!following);
  };
  const face = (on: boolean) =>
    cn(
      "col-start-1 row-start-1 inline-flex items-center justify-center gap-1.5 whitespace-nowrap transition-[opacity,filter,transform]",
      SOFT,
      on ? "opacity-100 blur-0 translate-y-0" : "pointer-events-none opacity-0 blur-[6px] -translate-y-1",
    );
  return (
    <div className={cn("flex items-center gap-2", block && "flex-wrap", className)}>
      <button
        type="button"
        aria-pressed={following}
        onClick={toggle}
        className={cn(
          "group grid h-9 place-items-center rounded-full px-4 text-[13px] font-medium transition-[background-color,color,transform]",
          "active:scale-[0.98] sm:h-10 sm:text-sm",
          SOFT,
          FOCUS,
          block ? "basis-full" : "min-w-[6.5rem]",
          following ? cn(WELL, WELL_HOVER, "text-foreground") : "bg-primary text-primary-foreground hover:bg-primary/90",
        )}
      >
        <span className={face(!following)} aria-hidden={following}>
          <UserPlusIcon className="size-4" /> Follow
        </span>
        <span className={face(following)} aria-hidden={!following}>
          <CheckIcon className="size-4" /> Following
        </span>
      </button>
      <button
        type="button"
        onClick={onMessage}
        aria-label="Message"
        className={cn(
          "group inline-flex h-9 items-center justify-center gap-1.5 rounded-full px-3 text-[13px] font-medium text-foreground transition-[background-color,transform] sm:h-10 sm:px-4 sm:text-sm",
          "active:scale-[0.98]",
          WELL,
          WELL_HOVER,
          SOFT,
          FOCUS,
          block && "flex-1 whitespace-nowrap",
        )}
      >
        <MessageCircleIcon className="size-4" />
        <span className={block ? undefined : "hidden min-[440px]:inline"}>Message</span>
      </button>
      <button
        type="button"
        onClick={onShare}
        aria-label="Share profile"
        className={cn(
          "group inline-flex size-9 shrink-0 items-center justify-center rounded-full text-foreground transition-[background-color,transform] sm:size-10",
          "active:scale-[0.98]",
          WELL,
          WELL_HOVER,
          SOFT,
          FOCUS,
        )}
      >
        <Share2Icon className="size-4" />
      </button>
    </div>
  );
}

// ==========================================
// TAB PANELS
// ==========================================
function OverviewPanel({ profile }: { profile: ProfileData }) {
  return (
    <div className="space-y-6">
      <Section title="About">
        <p className="max-w-[68ch] text-sm leading-relaxed text-muted-foreground sm:text-[15px]">
          {profile.about ?? profile.bio}
        </p>
        <ul className="flex flex-wrap gap-2">
          {profile.skills.map((skill) => (
            <li key={skill} className={cn("rounded-full px-3 py-1 text-xs font-medium text-foreground/80", WELL)}>
              {skill}
            </li>
          ))}
        </ul>
      </Section>
      <Section title="Elsewhere">
        <PillList className="-mx-2">
          {profile.links.map(({ label, href, meta, icon: Icon = GlobeIcon }) => (
            <li key={label} data-pill className="relative z-10 rounded-2xl">
              <a
                href={href}
                className={cn("group flex items-center gap-3 rounded-2xl px-2 py-2 sm:py-2.5", FOCUS)}
              >
                <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-foreground/70", WELL)}>
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium">{label}</span>
                  {meta ? <span className="block truncate text-xs text-muted-foreground">{meta}</span> : null}
                </span>
                <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground" />
              </a>
            </li>
          ))}
        </PillList>
      </Section>
    </div>
  );
}

function WorkPanel({ projects }: { projects: ProfileProject[] }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2">
      {projects.map(({ title, summary, status, hue, icon: Icon = FolderIcon, href }) => (
        <li key={title}>
          <a
            href={href ?? "#"}
            className={cn(
              "group flex h-full flex-col gap-3 rounded-[1.25rem] p-3 transition-colors",
              WELL,
              WELL_HOVER,
              SOFT,
              FOCUS,
            )}
          >
            <span
              aria-hidden
              className="grid h-20 place-items-center rounded-2xl text-foreground/70 sm:h-24"
              style={{
                backgroundImage: `linear-gradient(135deg, color-mix(in oklab, oklch(0.8 0.12 ${hue}) 42%, var(--card)), color-mix(in oklab, oklch(0.78 0.13 ${(hue + 40) % 360}) 26%, var(--card)))`,
              }}
            >
              <Icon className="size-6 sm:size-7" />
            </span>
            <span className="space-y-1 px-1">
              <span className="block text-sm font-semibold leading-snug">{title}</span>
              <span className="block text-xs leading-relaxed text-muted-foreground">{summary}</span>
            </span>
            <span className="mt-auto px-1 pb-1 text-xs font-medium text-foreground/70">{status}</span>
          </a>
        </li>
      ))}
    </ul>
  );
}

function ActivityPanel({ items }: { items: ProfileActivityItem[] }) {
  return (
    <PillList className="-mx-2">
      {items.map(({ text, when, icon: Icon = ActivityIcon }) => (
        <li key={text} data-pill className="relative z-10 flex items-center gap-3 rounded-2xl px-2 py-2.5">
          <span className={cn("grid size-9 shrink-0 place-items-center rounded-full text-foreground/70", WELL)}>
            <Icon className="size-4" animated={false} />
          </span>
          <p className="min-w-0 flex-1 text-sm leading-snug">{text}</p>
          <span className="shrink-0 text-xs text-muted-foreground">{when}</span>
        </li>
      ))}
    </PillList>
  );
}

export interface ProfileTabsProps {
  profile: ProfileData;
  defaultTab?: "overview" | "work" | "activity";
  /** `bare` shows only the panel content, for a page that already sits on a card. */
  bare?: boolean;
  className?: string;
}

/** Overview, Work and Activity under the house sliding-pill tabs. */
export function ProfileTabs({ profile, defaultTab = "overview", bare = false, className }: ProfileTabsProps) {
  const tabs: TabItem[] = [
    { id: "overview", label: "Overview", icon: LayoutGridIcon, content: <OverviewPanel profile={profile} /> },
    {
      id: "work",
      label: "Work",
      icon: FolderIcon,
      badge: profile.projects.length,
      content: <WorkPanel projects={profile.projects} />,
    },
    { id: "activity", label: "Activity", icon: ActivityIcon, content: <ActivityPanel items={profile.activity} /> },
  ];
  return (
    <Tabs
      tabs={tabs}
      variant="pill"
      defaultActiveId={defaultTab}
      bare={bare}
      className={className}
      contentClassName={bare ? "pt-5" : "sm:p-6"}
    />
  );
}
