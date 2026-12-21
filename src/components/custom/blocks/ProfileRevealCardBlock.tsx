"use client";

import React, { useEffect, useRef, useState } from "react";
import { BadgeCheck, FileText, User } from "lucide-react";
import { FollowButton } from "@/components/custom/blocks/FollowButtonBlock";
import { cn } from "@/lib/utils";

export interface ProfileRevealCardProps {
  name?: string;
  bio?: string;
  avatar?: string;
  followers?: number;
  projects?: number;
  verified?: boolean;
  themeColor?: string;
  className?: string;
}

export const DEFAULT_PROFILE_REVEAL = {
  name: "Sarah Swift",
  bio: "Product Designer who focuses on simplicity & usability.",
  avatar:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_640,c_limit/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  followers: 312,
  projects: 48,
  verified: true,
} as const;

function splitBioLines(text: string): [string, string | null] {
  if (text.includes("\n")) {
    const [first, ...rest] = text.split("\n");
    return [first, rest.join(" ").trim() || null];
  }
  const words = text.trim().split(/\s+/);
  if (words.length <= 3) return [text, null];
  const mid = Math.ceil(text.length / 2);
  let bestIdx = -1;
  let bestDist = Infinity;
  let len = 0;
  for (let i = 0; i < words.length - 1; i++) {
    len += words[i].length + (i > 0 ? 1 : 0);
    const dist = Math.abs(len - mid);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  }
  if (bestIdx === -1) return [text, null];
  return [
    words.slice(0, bestIdx + 1).join(" "),
    words.slice(bestIdx + 1).join(" "),
  ];
}

export function ProfileRevealCard({
  name = DEFAULT_PROFILE_REVEAL.name,
  bio = DEFAULT_PROFILE_REVEAL.bio,
  avatar = DEFAULT_PROFILE_REVEAL.avatar,
  followers = DEFAULT_PROFILE_REVEAL.followers,
  projects = DEFAULT_PROFILE_REVEAL.projects,
  verified = DEFAULT_PROFILE_REVEAL.verified,
  themeColor,
  className,
}: ProfileRevealCardProps) {
  const [following, setFollowing] = useState(false);
  const [entered, setEntered] = useState(false);
  const cardRef = useRef<HTMLElement | null>(null);
  const displayFollowers = following ? followers + 1 : followers;
  const [bioLine1, bioLine2] = splitBioLines(bio);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setEntered(true);
      return;
    }

    const node = cardRef.current;
    if (!node || typeof IntersectionObserver === "undefined") {
      const raf = requestAnimationFrame(() => setEntered(true));
      return () => cancelAnimationFrame(raf);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          requestAnimationFrame(() => setEntered(true));
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-label="Profile reveal card"
      className={cn(
        "flex w-full items-center justify-center rounded-[28px] bg-[#f3f3f4] px-5 py-12 sm:px-10 sm:py-16 dark:bg-[#111216]",
        className,
      )}
    >
      <article
        ref={cardRef}
        className="group relative h-[436px] w-full max-w-[304px] cursor-pointer overflow-hidden rounded-[34px] bg-white p-2.5 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:shadow-[0_32px_70px_-15px_rgba(15,23,42,0.18)] dark:bg-[#161618] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.5)]"
      >
        {/* Inner rounded frame with 4-sided padding */}
        <div className="relative flex h-full w-full flex-col justify-end overflow-hidden rounded-[24px] [--card-surface:#ffffff] dark:[--card-surface:#161618]">
          {/* Fixed full-bleed portrait image inside padded frame */}
          <img
            src={avatar}
            alt={name}
            className="absolute inset-0 size-full object-cover object-top"
          />

          {/* Bottom background panel: 0 height at rest (no color), smoothly grows up on hover with rounded photo bottom corners */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-0 bg-[var(--card-surface)] transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:h-[158px]"
          >
            <span
              className="absolute -top-[22px] left-0 size-[22px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(circle at 100% 0, transparent 22px, var(--card-surface) 22.5px)",
              }}
            />
            <span
              className="absolute -top-[22px] right-0 size-[22px] opacity-0 transition-opacity duration-300 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(circle at 0 0, transparent 22px, var(--card-surface) 22.5px)",
              }}
            />
          </div>

          {/* Content area */}
          <div className="relative z-10 overflow-hidden px-3.5 pt-3 pb-3.5">
            <div className="overflow-hidden">
              <div
                className={cn(
                  "flex items-center gap-1.5 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  entered
                    ? "translate-y-0 opacity-100"
                    : "translate-y-5 opacity-0",
                )}
                style={{ transitionDelay: "80ms" }}
              >
                <h3 className="text-[19px] font-semibold tracking-tight text-neutral-900 dark:text-white">
                  {name}
                </h3>
                {verified && (
                  <BadgeCheck
                    aria-label="Verified profile"
                    style={themeColor ? { color: themeColor } : undefined}
                    className={cn(
                      "size-[19px] shrink-0 fill-current text-[#15803d] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[#22c55e] [&>path:last-child]:stroke-white",
                    )}
                  />
                )}
              </div>
            </div>

            <p className="mt-1.5 text-[12.5px] leading-[1.45] text-neutral-600 transition-colors duration-500 group-hover:text-neutral-500 dark:text-neutral-300 dark:group-hover:text-neutral-400">
              <span className="block overflow-hidden">
                <span
                  className={cn(
                    "block truncate transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    entered
                      ? "translate-y-0 opacity-100"
                      : "translate-y-4 opacity-0",
                  )}
                  style={{ transitionDelay: "180ms" }}
                >
                  {bioLine1}
                </span>
              </span>
              {bioLine2 && (
                <span className="block overflow-hidden">
                  <span
                    className={cn(
                      "block truncate transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      entered
                        ? "translate-y-0 opacity-100"
                        : "translate-y-4 opacity-0",
                    )}
                    style={{ transitionDelay: "280ms" }}
                  >
                    {bioLine2}
                  </span>
                </span>
              )}
            </p>

            {/* Footer stats + Follow button */}
            <div className="mt-4 flex items-center justify-between gap-2 overflow-hidden">
              <div
                className={cn(
                  "flex items-center gap-3.5 text-[12.5px] font-semibold text-neutral-800 tabular-nums transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] dark:text-neutral-200",
                  entered
                    ? "translate-x-0 opacity-100"
                    : "-translate-x-8 opacity-0",
                )}
                style={{ transitionDelay: "360ms" }}
              >
                <span className="inline-flex items-center gap-1.5">
                  <User className="size-3.5 text-neutral-400 dark:text-neutral-500" />
                  <span>{displayFollowers}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FileText className="size-3.5 text-neutral-400 dark:text-neutral-500" />
                  <span>{projects}</span>
                </span>
              </div>

              <div
                className={cn(
                  "transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  entered
                    ? "translate-x-0 opacity-100"
                    : "translate-x-8 opacity-0",
                )}
                style={{
                  transitionDelay: "360ms",
                  ...(themeColor ? { "--primary": themeColor } : {}),
                } as React.CSSProperties}
              >
                <FollowButton
                  name={name}
                  following={following}
                  onFollowingChange={setFollowing}
                  className="h-9 px-3.5 text-[12.5px]"
                />
              </div>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
