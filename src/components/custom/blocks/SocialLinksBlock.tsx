"use client";

import { blurIn, arriveIn, useHoverPill } from "@/lib/animate";
import { ArrowUpRightIcon, CheckIcon, CopyIcon, MailIcon, Share2Icon, XIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import React, { useCallback, useEffect, useId, useImperativeHandle, useRef, useState } from "react";

// ==========================================
// SOCIAL LINKS — a row of brand marks that link out
// ==========================================
// Parts, one set of brand marks (each in its brand colour unless you ask for `tone="mono"`):
//   SocialLinks         a row of icons (footers, bylines, "follow us" strips)
//   SocialLinkList      a card of rows with name, handle and an arrow ("Connect")
//   SocialSharePopover  a bubble with a tail above any trigger: a list of apps or a row of icons
//   SocialShareFan      a round button that fans its links out on an arc
//   SocialCopyField     a read-only link field with a copy button

/**
 * Brand marks as inline SVG.
 *
 * lucide dropped its brand icons, so importing them breaks the whole file on
 * any current version. Inlining the paths keeps this component working
 * regardless of which icon set — or which version of it — you have installed.
 */
type MarkProps = { className?: string; /** Paint the mark in its own colours (Instagram gets its gradient). */ brand?: boolean };

const X = ({ className }: MarkProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const GitHub = ({ className }: MarkProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M12 .297a12 12 0 0 0-3.794 23.386c.6.111.82-.26.82-.577v-2.234c-3.338.726-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.745.083-.73.083-.73 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.605-2.665-.3-5.467-1.332-5.467-5.93 0-1.31.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.5 11.5 0 0 1 12 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.625-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.218.694.825.576A12 12 0 0 0 12 .297" />
  </svg>
);

const LinkedIn = ({ className }: MarkProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124M7.119 20.452H3.555V9h3.564zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z" />
  </svg>
);

const YouTube = ({ className }: MarkProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M23.498 6.186a3.02 3.02 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.02 3.02 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.02 3.02 0 0 0 2.121 2.136c1.872.505 9.377.505 9.377.505s7.505 0 9.377-.505a3.02 3.02 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814M9.545 15.568V8.432L15.818 12z" />
  </svg>
);

const Instagram = ({ className, brand }: MarkProps) => {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      {brand && (
        <defs>
          <linearGradient id={id} x1="2" y1="22" x2="22" y2="2" gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#FEDA75" />
            <stop offset="0.25" stopColor="#FA7E1E" />
            <stop offset="0.5" stopColor="#D62976" />
            <stop offset="0.75" stopColor="#962FBF" />
            <stop offset="1" stopColor="#4F5BD5" />
          </linearGradient>
        </defs>
      )}
      <path fill={brand ? `url(#${id})` : "currentColor"} d="M12 0C8.74 0 8.333.015 7.053.072 5.775.132 4.905.333 4.14.63c-.789.306-1.459.717-2.126 1.384S.935 3.35.63 4.14C.333 4.905.131 5.775.072 7.053.012 8.333 0 8.74 0 12s.015 3.667.072 4.947c.06 1.277.261 2.148.558 2.913a5.9 5.9 0 0 0 1.384 2.126A5.9 5.9 0 0 0 4.14 23.37c.766.296 1.636.499 2.913.558C8.333 23.988 8.74 24 12 24s3.667-.015 4.947-.072c1.277-.06 2.148-.262 2.913-.558a5.9 5.9 0 0 0 2.126-1.384 5.9 5.9 0 0 0 1.384-2.126c.296-.765.499-1.636.558-2.913.06-1.28.072-1.687.072-4.947s-.015-3.667-.072-4.947c-.06-1.277-.262-2.149-.558-2.913a5.9 5.9 0 0 0-1.384-2.126A5.9 5.9 0 0 0 19.86.63c-.765-.297-1.636-.499-2.913-.558C15.667.012 15.26 0 12 0m0 2.16c3.203 0 3.585.016 4.85.071 1.17.055 1.805.249 2.227.415.562.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.057 1.266.07 1.646.07 4.85s-.015 3.585-.074 4.85c-.061 1.17-.256 1.805-.421 2.227a3.8 3.8 0 0 1-.899 1.382 3.74 3.74 0 0 1-1.38.896c-.42.164-1.065.36-2.235.413-1.274.057-1.649.07-4.859.07s-3.586-.015-4.859-.074c-1.171-.061-1.816-.256-2.236-.421a3.7 3.7 0 0 1-1.379-.899 3.64 3.64 0 0 1-.9-1.38c-.165-.42-.359-1.065-.42-2.235-.045-1.26-.061-1.649-.061-4.844s.016-3.586.061-4.861c.061-1.17.255-1.814.42-2.234.21-.57.479-.96.9-1.381.419-.419.81-.689 1.379-.898.42-.166 1.051-.361 2.221-.421 1.275-.045 1.65-.06 4.859-.06zm0 3.678a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324M12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8m7.846-10.405a1.441 1.441 0 0 1-2.88 0 1.44 1.44 0 0 1 2.88 0" />
    </svg>
  );
};

const Facebook = ({ className }: MarkProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.41c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.97H15.83c-1.491 0-1.956.93-1.956 1.886v2.267h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073" />
  </svg>
);

const Discord = ({ className }: MarkProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M20.317 4.37a19.8 19.8 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.3 18.3 0 0 0-5.487 0 12.6 12.6 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.7 19.7 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.08.08 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13 13 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.127 12.3 12.3 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.8 19.8 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 0 0-.031-.03M8.02 15.33c-1.182 0-2.157-1.085-2.157-2.419s.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418m7.975 0c-1.183 0-2.157-1.085-2.157-2.419s.955-2.419 2.157-2.419c1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418" />
  </svg>
);

const Dribbble = ({ className }: MarkProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12m10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308a10.2 10.2 0 0 0 4.392-6.87m-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4a10.16 10.16 0 0 0 6.29 2.166c1.42 0 2.77-.29 4-.814zm-11.62-2.58c.232-.4 3.045-5.055 8.332-6.765.135-.045.27-.084.405-.12-.26-.585-.54-1.167-.832-1.74C7.17 11.775 2.206 11.71 1.756 11.7l-.004.312c0 2.633.998 5.037 2.634 6.855zm-2.42-8.955c.46.008 4.683.026 9.477-1.248-1.698-3.018-3.53-5.558-3.8-5.928-2.868 1.35-5.01 3.99-5.676 7.17zM9.6 2.052c.282.38 2.145 2.914 3.822 6 3.645-1.365 5.19-3.44 5.373-3.702a10.2 10.2 0 0 0-9.195-2.298m10.335 3.483c-.218.29-1.935 2.493-5.724 4.04.24.49.47.985.68 1.486.08.18.15.36.22.53 3.41-.43 6.8.26 7.14.33-.02-2.42-.88-4.64-2.31-6.38z" />
  </svg>
);

const Gmail = ({ className }: MarkProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
  </svg>
);

const WhatsApp = ({ className }: MarkProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
  </svg>
);

const Telegram = ({ className }: MarkProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
  </svg>
);

export type SocialNetwork =
  | "x"
  | "github"
  | "linkedin"
  | "youtube"
  | "instagram"
  | "facebook"
  | "discord"
  | "dribbble"
  | "whatsapp"
  | "telegram"
  | "gmail"
  | "email";

const Mail = ({ className }: MarkProps) => <MailIcon className={className} aria-hidden />;

const NETWORKS: Record<SocialNetwork, { label: string; Mark: React.ComponentType<MarkProps> }> = {
  x: { label: "X", Mark: X },
  github: { label: "GitHub", Mark: GitHub },
  linkedin: { label: "LinkedIn", Mark: LinkedIn },
  youtube: { label: "YouTube", Mark: YouTube },
  instagram: { label: "Instagram", Mark: Instagram },
  facebook: { label: "Facebook", Mark: Facebook },
  discord: { label: "Discord", Mark: Discord },
  dribbble: { label: "Dribbble", Mark: Dribbble },
  whatsapp: { label: "WhatsApp", Mark: WhatsApp },
  telegram: { label: "Telegram", Mark: Telegram },
  gmail: { label: "Gmail", Mark: Gmail },
  email: { label: "Email", Mark: Mail },
};

export interface SocialLink {
  network: SocialNetwork;
  href: string;
  /** Accessible name. Defaults to the network's name, e.g. "GitHub". */
  label?: string;
  /** Shown under the name in `SocialLinkList`, e.g. `@avaraui`. */
  handle?: string;
}

export type SocialLinksVariant = "pill" | "tile" | "ghost" | "solid";
/** `brand` (the default) paints each mark in its own colour; `mono` draws every mark in the text colour. */
export type SocialTone = "mono" | "brand";
export type SocialLinksSize = "sm" | "md" | "lg";

interface LinkBehaviour {
  /**
   * The element used for links. Defaults to a plain `a`. In Next.js, pass
   * `next/link` to keep client-side navigation for internal hrefs.
   */
  linkComponent?: React.ElementType;
  /** Open absolute `http(s)` links in a new tab. On by default: these point off-site. `mailto:`, `#` and relative hrefs are exempt. */
  external?: boolean;
}

// ==========================================
// Shared tables and helpers
// ==========================================

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const TRAY_SHADOW = "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const PILL_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

const SIZES: Record<SocialLinksSize, { item: string; mark: string }> = {
  sm: { item: "size-8", mark: "size-3.5" },
  md: { item: "size-9 sm:size-10", mark: "size-4" },
  lg: { item: "size-10 sm:size-12", mark: "size-[1.125rem] sm:size-5" },
};

/** Brand colour of each mark. X and GitHub are black, so they follow the text colour and stay visible in dark mode. */
const BRAND: Record<SocialNetwork, string> = {
  x: "text-foreground",
  github: "text-foreground",
  linkedin: "text-[#0A66C2]",
  youtube: "text-[#FF0000]",
  instagram: "text-foreground",
  facebook: "text-[#1877F2]",
  discord: "text-[#5865F2]",
  dribbble: "text-[#EA4C89]",
  whatsapp: "text-[#25D366]",
  telegram: "text-[#26A5E4]",
  gmail: "text-[#EA4335]",
  email: "text-foreground",
};

/** The `solid` look: a round fill in the brand colour with a white mark. X and GitHub follow the theme so they stay visible in dark mode. */
const BRAND_FILL: Record<SocialNetwork, string> = {
  x: "bg-foreground text-background",
  github: "bg-foreground text-background",
  linkedin: "bg-[#0A66C2] text-white",
  youtube: "bg-[#FF0000] text-white",
  instagram: "bg-gradient-to-tr from-[#FEDA75] via-[#D62976] to-[#4F5BD5] text-white",
  facebook: "bg-[#1877F2] text-white",
  discord: "bg-[#5865F2] text-white",
  dribbble: "bg-[#EA4C89] text-white",
  whatsapp: "bg-[#25D366] text-white",
  telegram: "bg-[#26A5E4] text-white",
  gmail: "bg-[#EA4335] text-white",
  email: `${WELL} text-foreground`,
};

/** Text colour of a mark: its brand colour, or the quiet default that darkens on hover. */
const markColor = (network: SocialNetwork, tone: SocialTone) =>
  tone === "brand" ? BRAND[network] : "text-muted-foreground hover:text-foreground";

/** One lookup per skin: the track the row sits on, each item, and the sliding hover pill (if any). */
const SURFACES: Record<SocialLinksVariant, { track: string; item: string; hover: string | null }> = {
  pill: {
    track: `inline-flex max-w-full flex-wrap items-center rounded-[1.5rem] p-1 ${WELL}`,
    item: "rounded-full",
    hover: `bg-card ${PILL_SHADOW}`,
  },
  tile: {
    track: "flex flex-wrap items-center gap-2",
    item: `rounded-xl bg-card ${SURFACE_SHADOW} hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgba(0,0,0,0.05),0_16px_32px_-14px_rgba(0,0,0,0.24)]`,
    hover: null,
  },
  ghost: {
    track: "flex flex-wrap items-center gap-1",
    item: "rounded-full",
    hover: "bg-foreground/[0.06]",
  },
  solid: {
    track: "flex flex-wrap items-start gap-3",
    item: "rounded-full",
    hover: null,
  },
};

/** Copies text and reports it for a moment, so a button can turn its icon into a check. */
function useCopy(getText: () => string) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(getText());
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the button simply does nothing */
    }
  };
  return { copied, copy };
}

/** While `open`, an outside press or Escape closes it (Escape also returns focus to the trigger). */
function useDismiss(
  open: boolean,
  close: () => void,
  rootRef: React.RefObject<HTMLElement | null>,
  triggerRef: React.RefObject<HTMLElement | null>,
) {
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      close();
      triggerRef.current?.focus();
    };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close, rootRef, triggerRef]);
}

/** One arriving cell: it blurs and scales in `i` steps after the surface starts to open, and leaves at once. */
const reveal = (open: boolean, i: number, start = 160, step = 40) => ({
  style: { transitionDelay: open ? `${start + i * step}ms` : "0ms" },
  className: cn(
    "transition-[opacity,filter,transform] duration-500 motion-reduce:transition-none",
    SOFT,
    open ? "scale-100 opacity-100 [filter:none]" : "scale-75 opacity-0 [filter:blur(6px)]",
  ),
});

/** The two icons of a toggle, one blurring out as the other blurs in. */
const SWAP = "absolute transition-[opacity,filter,transform] duration-500 motion-reduce:transition-none";
const swapIn = (on: boolean) => (on ? "opacity-100 [filter:none]" : "scale-75 opacity-0 [filter:blur(4px)]");

function linkProps({ network, href, label }: SocialLink, external: boolean) {
  const name = label ?? NETWORKS[network].label;
  return {
    href,
    "aria-label": name,
    ...(external && /^https?:\/\//.test(href) ? { target: "_blank", rel: "noopener noreferrer" } : {}),
  };
}

const keyOf = ({ network, href }: SocialLink) => `${network}-${href}`;

// ==========================================
// SocialLinks: a row of icons
// ==========================================

export interface SocialLinksProps extends React.HTMLAttributes<HTMLDivElement>, LinkBehaviour {
  links: SocialLink[];
  /** `pill` sits on one soft track with a pill that slides to the hovered icon, `tile` is a row of separate cards, `ghost` has no fill until hover, `solid` is a round fill in each brand colour with a white mark. */
  variant?: SocialLinksVariant | "outline";
  size?: SocialLinksSize;
  tone?: SocialTone;
  /** Write each network's name under its icon. Meant for `solid`. */
  labels?: boolean;
}

export const SocialLinks = React.forwardRef<HTMLDivElement, SocialLinksProps>(
  ({ links, variant = "pill", size = "md", tone = "brand", labels = false, linkComponent: Link = "a", external = true, className, ...props }, ref) => {
    const rootRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
    const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
    // `outline` was a bordered look; borders are gone, the pill track replaces it.
    const surface = SURFACES[variant === "outline" ? "pill" : variant];
    const s = SIZES[size];

    // First load: the icons blur in one after another, once.
    useEffect(() => {
      const root = rootRef.current;
      if (root) blurIn(Array.from(root.querySelectorAll<HTMLElement>("[data-pill]")), 55, 0, 1.7);
    }, []);
    useEffect(() => hide(), [links.length, hide]);

    return (
      <div
        ref={rootRef}
        {...(surface.hover ? containerProps : {})}
        className={cn("relative", surface.track, className)}
        {...props}
      >
        {surface.hover && (
          <span
            ref={pillRef}
            aria-hidden
            className={cn("pointer-events-none absolute left-0 top-0 opacity-0", surface.item, surface.hover)}
          />
        )}
        {links.map((link) => {
          const { label: name, Mark } = NETWORKS[link.network];
          if (variant === "solid") {
            return (
              <Link
                key={keyOf(link)}
                data-pill=""
                {...linkProps(link, external)}
                className={cn(
                  "group relative z-10 inline-flex shrink-0 flex-col items-center gap-2 rounded-2xl transition-transform duration-500 active:scale-[0.98]",
                  SOFT,
                  FOCUS,
                  labels && "w-16",
                )}
              >
                <span
                  className={cn(
                    "inline-flex items-center justify-center transition-transform duration-500 group-hover:-translate-y-0.5",
                    SOFT,
                    s.item,
                    surface.item,
                    tone === "brand" ? BRAND_FILL[link.network] : `${WELL} text-foreground`,
                  )}
                >
                  <Mark className={s.mark} />
                </span>
                {labels && (
                  <span className={cn("max-w-full truncate text-xs text-muted-foreground transition-colors duration-500 group-hover:text-foreground", SOFT)}>
                    {link.label ?? name}
                  </span>
                )}
              </Link>
            );
          }
          return (
            <Link
              key={keyOf(link)}
              data-pill=""
              {...linkProps(link, external)}
              className={cn(
                "group relative z-10 inline-flex shrink-0 items-center justify-center transition-[color,transform,box-shadow] duration-500 active:scale-[0.98]",
                SOFT,
                markColor(link.network, tone),
                FOCUS,
                s.item,
                surface.item,
              )}
            >
              <Mark brand={tone === "brand"} className={cn(s.mark, "transition-transform duration-500 group-hover:scale-110", SOFT)} />
            </Link>
          );
        })}
      </div>
    );
  },
);
SocialLinks.displayName = "SocialLinks";

// ==========================================
// SocialLinkList: a card of rows with a handle
// ==========================================

export interface SocialLinkListProps extends React.HTMLAttributes<HTMLDivElement>, LinkBehaviour {
  links: SocialLink[];
  /** A small group label above the rows, e.g. "Find us". */
  title?: string;
  tone?: SocialTone;
}

export const SocialLinkList = React.forwardRef<HTMLDivElement, SocialLinkListProps>(
  ({ links, title, tone = "brand", linkComponent: Link = "a", external = true, className, ...props }, ref) => {
    const rootRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
    const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();

    // First load: label, then each row's chip, name and arrow, top to bottom.
    useEffect(() => {
      if (rootRef.current) arriveIn(rootRef.current, 0, "", 1.7);
    }, []);
    useEffect(() => hide(), [links.length, hide]);

    return (
      <div
        ref={rootRef}
        {...containerProps}
        className={cn(
          "relative w-full rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] dark:ring-border/60",
          TRAY_SHADOW,
          className,
        )}
        {...props}
      >
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.05] opacity-0"
        />
        {title && (
          <p data-arrive="" className="px-3 pb-1 pt-2 text-xs text-muted-foreground">
            {title}
          </p>
        )}
        {links.map((link) => {
          const { label: name, Mark } = NETWORKS[link.network];
          return (
            <Link
              key={keyOf(link)}
              data-pill=""
              data-row=""
              {...linkProps(link, external)}
              className={cn(
                "group relative z-10 flex items-center gap-3 rounded-[1.25rem] px-2 py-1.5 text-foreground",
                FOCUS,
              )}
            >
              <span
                data-arrive=""
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-full",
                  WELL,
                  tone === "brand" ? BRAND[link.network] : "text-foreground",
                )}
              >
                <Mark brand={tone === "brand"} className="size-4" />
              </span>
              <span data-arrive="" className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium">{link.label ?? name}</span>
                {link.handle && <span className="block truncate text-xs text-muted-foreground">{link.handle}</span>}
              </span>
              <span
                data-arrive=""
                className={cn(
                  "text-muted-foreground transition-colors duration-500 group-hover:text-foreground",
                  SOFT,
                )}
              >
                <ArrowUpRightIcon className="size-4" aria-hidden />
              </span>
            </Link>
          );
        })}
      </div>
    );
  },
);
SocialLinkList.displayName = "SocialLinkList";

// ==========================================
// SocialSharePopover: a bubble with a tail above a trigger
// ==========================================

export interface SocialSharePopoverTrigger {
  open: boolean;
  /** Spread these on your own button: the ref, the toggle and the ARIA state. */
  triggerProps: {
    ref: React.RefObject<HTMLButtonElement | null>;
    onClick: () => void;
    "aria-expanded": boolean;
    "aria-haspopup": "true";
  };
}

export interface SocialSharePopoverProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "children">, LinkBehaviour {
  links: SocialLink[];
  /** `list` is a card of rows (mark, name, copy, open); `row` is a capsule of icons. */
  layout?: "list" | "row";
  /** Where the bubble sits over the trigger. The tail always points at the trigger's middle. */
  align?: "start" | "center" | "end";
  tone?: SocialTone;
  /** Add copy buttons: one per row in `list`, one at the end of the capsule in `row`. */
  copyLink?: boolean;
  /** What the copy buttons copy. Defaults to the current page address. */
  url?: string;
  /** A quiet line at the foot of the `list`, such as "Anyone with this link". */
  note?: string;
  /** Open itself shortly after it mounts, so the opening animation plays as a visitor arrives. It still closes on Escape, an outside press or the trigger. */
  defaultOpen?: boolean;
  /** Accessible name of the built-in round button. */
  label?: string;
  /** Your own trigger: a render function that receives `open` and the props for its button. Leave it out for the built-in round share button. */
  children?: (state: SocialSharePopoverTrigger) => React.ReactNode;
}

// `start` and `end` put the tail 14px in, which is the middle of the 40px built-in button.
const ALIGN = {
  start: { bubble: "left-0", tail: "left-3.5" },
  center: { bubble: "left-1/2 -translate-x-1/2", tail: "left-1/2 -translate-x-1/2" },
  end: { bubble: "right-0", tail: "right-3.5" },
} as const;

export const SocialSharePopover = React.forwardRef<HTMLDivElement, SocialSharePopoverProps>(
  (
    { links, layout = "list", align = "center", tone = "brand", copyLink = true, url, note, defaultOpen = false, label = "Share", linkComponent: Link = "a", external = true, className, children, ...props },
    ref,
  ) => {
    const rootRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [open, setOpen] = useState(false);
    const { copied, copy } = useCopy(() => url ?? window.location.href);
    const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
    const close = useCallback(() => setOpen(false), []);
    const a = ALIGN[align];

    // Start closed and open a beat later, so the transition plays instead of the end state just appearing.
    useEffect(() => {
      if (!defaultOpen) return;
      const t = window.setTimeout(() => setOpen(true), 600);
      return () => window.clearTimeout(t);
    }, [defaultOpen]);
    const list = layout === "list";

    useDismiss(open, close, rootRef, triggerRef);
    useEffect(() => {
      if (!open) hide();
    }, [open, hide]);

    return (
      <div ref={rootRef} className={cn("relative inline-flex", className)} {...props}>
        {(() => {
          const triggerProps = { ref: triggerRef, onClick: () => setOpen((v) => !v), "aria-expanded": open, "aria-haspopup": "true" as const };
          if (children) return children({ open, triggerProps });
          return (
            <button
              type="button"
              aria-label={label}
              {...triggerProps}
              className={cn(
                "group relative inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-card text-foreground transition-transform duration-500 active:scale-[0.98] motion-reduce:transition-none",
                SURFACE_SHADOW,
                SOFT,
                FOCUS,
              )}
            >
              <Share2Icon aria-hidden className={cn("size-4", SWAP, SOFT, open ? "scale-75 opacity-0 [filter:blur(4px)]" : "opacity-100 [filter:none]")} />
              <XIcon aria-hidden className={cn("size-4", SWAP, SOFT, swapIn(open))} />
            </button>
          );
        })()}

        {/* The bubble fades and blurs as one piece, so its shadow never pops on its own. */}
        <div
          inert={!open}
          className={cn(
            "absolute bottom-full z-20 mb-3 origin-bottom transition-[opacity,filter,transform] duration-500 motion-reduce:transition-none",
            SOFT,
            a.bubble,
            open ? "translate-y-0 scale-100 opacity-100 [filter:none]" : "pointer-events-none translate-y-2 scale-95 opacity-0 [filter:blur(6px)]",
          )}
        >
          <div
            {...containerProps}
            className={cn(
              "relative bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60",
              TRAY_SHADOW,
              list ? "w-[min(19rem,calc(100vw-3rem))] rounded-[1.75rem] p-2" : "flex w-max max-w-[calc(100vw-2rem)] items-center gap-1 rounded-full p-2",
            )}
          >
            <span
              ref={pillRef}
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
            />
            {links.map((link, i) => {
              const { label: name, Mark } = NETWORKS[link.network];
              const r = reveal(open, i, 120, 45);
              if (!list) {
                return (
                  <span key={keyOf(link)} data-pill="" style={r.style} className={cn("relative z-10 inline-flex", r.className)}>
                    <Link
                      {...linkProps(link, external)}
                      className={cn("group inline-flex size-11 items-center justify-center rounded-full transition-colors duration-300", markColor(link.network, tone), FOCUS)}
                    >
                      <Mark brand={tone === "brand"} className={cn("size-6 transition-transform duration-500 group-hover:scale-110", SOFT)} />
                    </Link>
                  </span>
                );
              }
              return (
                <div
                  key={keyOf(link)}
                  data-pill=""
                  style={r.style}
                  className={cn("group relative z-10 flex items-center gap-3 rounded-full py-1.5 pl-3 pr-2", r.className)}
                >
                  <Link
                    {...linkProps(link, external)}
                    className={cn(
                      "flex min-w-0 flex-1 items-center gap-3 rounded-full text-sm font-medium text-foreground after:absolute after:inset-0 after:rounded-full",
                      FOCUS,
                    )}
                  >
                    <Mark brand={tone === "brand"} className={cn("size-5 shrink-0", tone === "brand" ? BRAND[link.network] : "text-foreground")} />
                    <span className="truncate">{link.label ?? name}</span>
                  </Link>
                  {copyLink && (
                    <button
                      type="button"
                      onClick={copy}
                      aria-label={copied ? "Link copied" : `Copy link for ${link.label ?? name}`}
                      className={cn(
                        "relative z-10 inline-flex size-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-500 group-hover:bg-card group-hover:text-foreground",
                        WELL,
                        SOFT,
                        FOCUS,
                      )}
                    >
                      <CopyIcon aria-hidden className={cn("size-3.5", SWAP, SOFT, copied ? "scale-75 opacity-0 [filter:blur(4px)]" : "opacity-100 [filter:none]")} />
                      <CheckIcon aria-hidden className={cn("size-3.5", SWAP, SOFT, "text-emerald-500", swapIn(copied))} />
                    </button>
                  )}
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none inline-flex size-7 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-500 group-hover:bg-primary group-hover:text-primary-foreground",
                      WELL,
                      SOFT,
                    )}
                  >
                    <ArrowUpRightIcon className="size-3.5" aria-hidden />
                  </span>
                </div>
              );
            })}
            {list && (note || copyLink) && (
              <div style={reveal(open, links.length, 120, 45).style} className={cn("flex items-center justify-between gap-3 px-3 pb-1 pt-3", reveal(open, links.length, 120, 45).className)}>
                <span className="truncate text-xs text-muted-foreground">{note}</span>
                {copyLink && (
                  <button
                    type="button"
                    onClick={copy}
                    className={cn(
                      "inline-flex h-7 shrink-0 items-center rounded-full px-3 text-xs text-muted-foreground transition-colors duration-500 hover:text-foreground active:scale-[0.98]",
                      WELL,
                      "hover:bg-[#EFEFED] dark:hover:bg-background/70",
                      SOFT,
                      FOCUS,
                    )}
                  >
                    {copied ? "Copied" : "Copy link"}
                  </button>
                )}
              </div>
            )}
            {!list && copyLink && (
              <span data-pill="" style={reveal(open, links.length, 120, 45).style} className={cn("relative z-10 inline-flex", reveal(open, links.length, 120, 45).className)}>
                <button
                  type="button"
                  onClick={copy}
                  aria-label={copied ? "Link copied" : "Copy link"}
                  className={cn("relative inline-flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors duration-300 hover:text-foreground", FOCUS)}
                >
                  <CopyIcon aria-hidden className={cn("size-5", SWAP, SOFT, copied ? "scale-75 opacity-0 [filter:blur(4px)]" : "opacity-100 [filter:none]")} />
                  <CheckIcon aria-hidden className={cn("size-5", SWAP, SOFT, "text-emerald-500", swapIn(copied))} />
                </button>
              </span>
            )}
          </div>
          <span aria-hidden className={cn("absolute -bottom-1.5 size-3 rotate-45 rounded-[3px] bg-card", a.tail)} />
        </div>
        <span className="sr-only" role="status">
          {copied ? "Link copied" : ""}
        </span>
      </div>
    );
  },
);
SocialSharePopover.displayName = "SocialSharePopover";

// ==========================================
// SocialShareFan: a round button that fans its links out on an arc
// ==========================================

export type SocialFanDirection = "up-left" | "up-right" | "down-left" | "down-right";

export interface SocialShareFanProps extends React.HTMLAttributes<HTMLDivElement>, LinkBehaviour {
  links: SocialLink[];
  /** Which corner the arc opens towards. Leave room on that side. */
  fanDirection?: SocialFanDirection;
  /** Distance from the button's centre to each link's centre, in px. */
  radius?: number;
  tone?: SocialTone;
  /** Accessible name of the button. */
  label?: string;
}

/** The quarter circle each direction spans, in degrees clockwise from the right-hand side. */
const FAN_ARC: Record<SocialFanDirection, [number, number]> = {
  "up-left": [180, 270],
  "up-right": [270, 360],
  "down-left": [90, 180],
  "down-right": [0, 90],
};

export const SocialShareFan = React.forwardRef<HTMLDivElement, SocialShareFanProps>(
  ({ links, fanDirection = "up-left", radius = 92, tone = "brand", label = "Share", linkComponent: Link = "a", external = true, className, ...props }, ref) => {
    const rootRef = useRef<HTMLDivElement>(null);
    useImperativeHandle(ref, () => rootRef.current as HTMLDivElement);
    const triggerRef = useRef<HTMLButtonElement>(null);
    const [open, setOpen] = useState(false);
    const close = useCallback(() => setOpen(false), []);
    const [from, to] = FAN_ARC[fanDirection];
    useDismiss(open, close, rootRef, triggerRef);

    return (
      <div ref={rootRef} className={cn("relative inline-flex size-16", className)} {...props}>
        {links.map((link, i) => {
          const { Mark } = NETWORKS[link.network];
          const angle = ((links.length === 1 ? (from + to) / 2 : from + ((to - from) * i) / (links.length - 1)) * Math.PI) / 180;
          const x = Math.round(Math.cos(angle) * radius);
          const y = Math.round(Math.sin(angle) * radius);
          return (
            <span
              key={keyOf(link)}
              inert={!open}
              style={{
                transform: open ? `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))` : "translate(-50%, -50%) scale(0.4)",
                transitionDelay: open ? `${80 + i * 55}ms` : `${(links.length - 1 - i) * 30}ms`,
              }}
              className={cn(
                "absolute left-1/2 top-1/2 inline-flex transition-[transform,opacity,filter] duration-700 motion-reduce:transition-none",
                SOFT,
                open ? "opacity-100 [filter:none]" : "pointer-events-none opacity-0 [filter:blur(6px)]",
              )}
            >
              <Link
                {...linkProps(link, external)}
                className={cn(
                  "group inline-flex size-12 items-center justify-center rounded-full bg-card transition-transform duration-500 hover:-translate-y-0.5 active:scale-[0.98]",
                  SURFACE_SHADOW,
                  SOFT,
                  markColor(link.network, tone),
                  FOCUS,
                )}
              >
                <Mark brand={tone === "brand"} className={cn("size-5 transition-transform duration-500 group-hover:scale-110", SOFT)} />
              </Link>
            </span>
          );
        })}
        <button
          ref={triggerRef}
          type="button"
          aria-label={label}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className={cn(
            "group relative z-10 inline-flex size-16 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-500 active:scale-[0.98] motion-reduce:transition-none",
            SURFACE_SHADOW,
            SOFT,
            FOCUS,
          )}
        >
          <Share2Icon aria-hidden className={cn("size-6", SWAP, SOFT, open ? "scale-75 opacity-0 [filter:blur(4px)]" : "opacity-100 [filter:none]")} />
          <XIcon aria-hidden className={cn("size-7", SWAP, SOFT, swapIn(open))} />
        </button>
      </div>
    );
  },
);
SocialShareFan.displayName = "SocialShareFan";

// ==========================================
// SocialCopyField: a read-only link with a copy button
// ==========================================

export interface SocialCopyFieldProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The link to show and copy. */
  url: string;
  /** Accessible name of the field. */
  label?: string;
}

export const SocialCopyField = React.forwardRef<HTMLDivElement, SocialCopyFieldProps>(
  ({ url, label = "Link", className, ...props }, ref) => {
    const { copied, copy } = useCopy(() => url);
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-2 rounded-full p-1.5 pl-5 transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30",
          WELL,
          SOFT,
          className,
        )}
        {...props}
      >
        <input
          readOnly
          value={url}
          aria-label={label}
          onFocus={(e) => e.currentTarget.select()}
          className="min-w-0 flex-1 truncate bg-transparent text-sm text-foreground outline-none"
        />
        <button
          type="button"
          onClick={copy}
          className={cn(
            "relative inline-flex h-9 shrink-0 items-center gap-1.5 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-500 hover:opacity-90 active:scale-[0.98]",
            SOFT,
            FOCUS,
          )}
        >
          {copied ? <CheckIcon aria-hidden className="size-4" /> : <CopyIcon aria-hidden className="size-4" />}
          {copied ? "Copied" : "Copy"}
        </button>
        <span className="sr-only" role="status">
          {copied ? "Link copied" : ""}
        </span>
      </div>
    );
  },
);
SocialCopyField.displayName = "SocialCopyField";

export default SocialLinks;
