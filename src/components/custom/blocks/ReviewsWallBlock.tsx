"use client";

import { cn } from "@/lib/utils";
import { ChevronDownIcon } from "@/components/custom/ui/animated-icons";
import { FOCUS, SETTLE_CLASS, WELL, WELL_HOVER } from "@/components/custom/ui/overlay";
import { Face, REVIEW_SURFACE, Reveal, ReviewsIntro, Stars } from "@/components/custom/ui/review-parts";
import { Fragment, useState } from "react";

export type ReviewPostSource = "x" | "linkedin" | "web";

/** One post or review on the wall. Only `id`, `name` and `message` are required. */
export interface ReviewPost {
  id: string;
  name: string;
  message: string;
  /** Where it was posted. Sets the icon. Default "web". */
  source?: ReviewPostSource;
  /** The author's handle on X, without the @. */
  handle?: string;
  avatar?: string;
  /** 0 to 5. Leave it out for a post without a rating. */
  rating?: number;
  /** Link to the original post. The whole card opens it. */
  url?: string;
  /** Link to the author's profile. Opens from the name. */
  profile?: string;
}

export interface ReviewsWallProps {
  title?: string;
  subtitle?: string;
  posts?: ReviewPost[];
  /** A word or name to pick out in bold wherever a message mentions it. */
  highlight?: string;
  /** How many posts show before "Show more". Default 6. */
  initialCount?: number;
  className?: string;
}

const AVATAR = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill";

export const DEFAULT_POSTS: ReviewPost[] = [
  {
    id: "noor",
    name: "Noor Haque",
    source: "x",
    handle: "noorbuilds",
    avatar: `${AVATAR}/v1790145139/pexels-photo-1036623-1790145143487.jpg`,
    message: "Swapped our whole settings area to Northkit last night. The dialogs open out of the button that triggered them and it feels so good. Two hours, zero custom CSS.",
    url: "https://example.com/posts/noor",
    profile: "https://example.com/noorbuilds",
  },
  {
    id: "daniel",
    name: "Daniel Reyes",
    source: "linkedin",
    avatar: `${AVATAR}/v1790145142/pexels-photo-2043590-1790145143488.jpg`,
    rating: 5,
    message: "We evaluated four component libraries for our design system. Northkit was the only one where dark mode, keyboard support and motion were already finished. We went live in the same sprint.",
    url: "https://example.com/posts/daniel",
  },
  {
    id: "mara",
    name: "Mara Jade",
    source: "web",
    avatar: `${AVATAR}/v1790145139/pexels-photo-1587009-1790145143488.jpg`,
    rating: 5,
    message: "Installing a single component with the CLI and finding it already themed to my brand colours is the first time a UI kit has felt like it was made for me.",
  },
  {
    id: "leo",
    name: "Leo Silva",
    source: "x",
    handle: "leosilva_dev",
    avatar: `${AVATAR}/v1790145139/pexels-photo-3775534-1790145143488.jpg`,
    message: "Northkit's pricing table is the nicest I've shipped. The toggle morphs the numbers instead of swapping them. Clients keep asking how we did it.",
    url: "https://example.com/posts/leo",
  },
  {
    id: "june",
    name: "June Carter",
    source: "linkedin",
    avatar: `${AVATAR}/v1790082180/pexels-photo-1520760-1790082180553.jpg`,
    message: "As a designer who codes a little, I can finally hand over a Figma file and get back something that looks the same. The tokens do the work.",
    url: "https://example.com/posts/june",
  },
  {
    id: "ana",
    name: "Ana Watson",
    source: "web",
    avatar: `${AVATAR}/v1790145141/pexels-photo-6311475-1790145143489.jpg`,
    rating: 4,
    message: "Great docs, and every example is copy-and-paste ready. I would love a few more chart types, but everything else in our dashboard came straight from here.",
  },
  {
    id: "omar",
    name: "Omar Farouk",
    source: "x",
    handle: "omar_ships",
    message: "Moved a Vite app over from another kit in a weekend. Not one Next.js import in the source, which is exactly what I needed.",
    url: "https://example.com/posts/omar",
  },
  {
    id: "priya",
    name: "Priya Nair",
    source: "linkedin",
    rating: 5,
    message: "Our support team's favourite part: the accessible focus states. We stopped getting keyboard bug reports the week we switched.",
    url: "https://example.com/posts/priya",
  },
];

const SOURCE_LABEL: Record<ReviewPostSource, string> = { x: "X", linkedin: "LinkedIn", web: "Web" };

function XIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452z" />
    </svg>
  );
}

function WebIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className={className} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </svg>
  );
}

const SOURCE_ICON = { x: XIcon, linkedin: LinkedInIcon, web: WebIcon };

const TOKEN = /(https?:\/\/[^\s]+|@[A-Za-z0-9_]{1,15})/g;

/** Plain text with links and, on X, @mentions turned into real links, and `highlight` in bold. */
function Message({ text, source, highlight }: { text: string; source: ReviewPostSource; highlight?: string }) {
  const brand = highlight ? new RegExp(`(${highlight.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi") : null;
  const withBrand = (part: string, key: string) =>
    brand
      ? part.split(brand).map((piece, i) =>
          i % 2 === 1 ? (
            <strong key={`${key}-${i}`} className="font-semibold text-foreground">
              {piece}
            </strong>
          ) : (
            <Fragment key={`${key}-${i}`}>{piece}</Fragment>
          ),
        )
      : part;

  return (
    <p className="text-pretty text-[15px] leading-relaxed text-foreground/85 [overflow-wrap:anywhere]">
      {text.split(TOKEN).map((part, i) => {
        if (i % 2 === 0) return <Fragment key={i}>{withBrand(part, String(i))}</Fragment>;
        const isUrl = part.startsWith("http");
        if (!isUrl && source !== "x") return <Fragment key={i}>{part}</Fragment>;
        return (
          <a
            key={i}
            href={isUrl ? part : `https://x.com/${part.slice(1)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 text-primary underline-offset-2 hover:underline"
          >
            {isUrl ? part.replace(/^https?:\/\/(www\.)?/, "") : part}
          </a>
        );
      })}
    </p>
  );
}

function PostCard({ post, highlight }: { post: ReviewPost; highlight?: string }) {
  const source = post.source ?? "web";
  const Icon = SOURCE_ICON[source];
  const sub = post.handle ? `@${post.handle}` : SOURCE_LABEL[source];
  const author = (
    <>
      <span className="block truncate text-sm font-medium text-foreground">{post.name}</span>
      <span className="block truncate text-xs text-muted-foreground">{sub}</span>
    </>
  );

  return (
    <article
      className={cn(
        REVIEW_SURFACE,
        "group relative flex flex-col gap-4 p-5 transition-transform duration-500 hover:-translate-y-px motion-reduce:transition-none sm:p-6",
        SETTLE_CLASS,
      )}
    >
      {typeof post.rating === "number" && <Stars rating={post.rating} />}
      <Message text={post.message} source={source} highlight={highlight} />
      <footer className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <Face name={post.name} src={post.avatar} className="size-9" />
          {post.profile ? (
            <a
              href={post.profile}
              target="_blank"
              rel="noopener noreferrer"
              className={cn("relative z-10 block min-w-0 rounded-md leading-tight", FOCUS)}
            >
              {author}
            </a>
          ) : (
            <span className="block min-w-0 leading-tight">{author}</span>
          )}
        </div>
        {post.url ? (
          <a
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Read ${post.name}'s post on ${SOURCE_LABEL[source]}`}
            className={cn(
              "flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors duration-500 group-hover:text-foreground after:absolute after:inset-0 after:rounded-[1.75rem]",
              SETTLE_CLASS,
              WELL,
              "outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring/50",
            )}
          >
            <Icon className="size-3.5" />
          </a>
        ) : (
          <span className={cn("flex size-8 shrink-0 items-center justify-center rounded-full text-muted-foreground", WELL)}>
            <Icon className="size-3.5" />
          </span>
        )}
      </footer>
    </article>
  );
}

/**
 * A masonry wall of posts and reviews from X, LinkedIn and the web. Every field but the name and message is optional, and a
 * card simply drops the row it has no data for.
 */
export function ReviewsWall({
  title = "What builders are saying",
  subtitle = "Posts and reviews from developers and designers shipping with Northkit.",
  posts = DEFAULT_POSTS,
  highlight,
  initialCount = 6,
  className,
}: ReviewsWallProps) {
  const [expanded, setExpanded] = useState(false);

  const shown = expanded ? posts : posts.slice(0, initialCount);
  const hidden = posts.length - shown.length;

  return (
    <section className={cn("flex w-full flex-col gap-8 sm:gap-10", className)}>
      <Reveal className="flex flex-col items-center">
        <ReviewsIntro title={title} subtitle={subtitle} />
      </Reveal>

      <div key={String(expanded)} className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {shown.map((post, i) => (
          <Reveal key={post.id} delay={(i % 3) * 60} className="mb-4 break-inside-avoid">
            <PostCard post={post} highlight={highlight} />
          </Reveal>
        ))}
      </div>

      {hidden > 0 && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className={cn(
            "mx-auto inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-6 text-sm font-medium text-foreground transition-colors duration-500 active:scale-[0.98]",
            SETTLE_CLASS,
            FOCUS,
            WELL,
            WELL_HOVER,
          )}
        >
          Show {hidden} more
          <ChevronDownIcon className="size-4" />
        </button>
      )}
    </section>
  );
}
