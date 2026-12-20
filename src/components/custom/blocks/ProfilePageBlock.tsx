"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { useBlurReveal } from "@/lib/animate";
import { VerifyBadge } from "./VerifyBadgeBlock";
import {
  DEFAULT_PROFILE,
  ProfileActions,
  ProfileAvatar,
  ProfileCover,
  ProfileMeta,
  ProfileStats,
  ProfileStatus,
  ProfileTabs,
  type ProfileActionsProps,
  type ProfileData,
  type ProfileTabsProps,
} from "./profile-page-parts";

export type { ProfileData } from "./profile-page-parts";
export { DEFAULT_PROFILE } from "./profile-page-parts";

export interface ProfilePageProps extends Pick<ProfileActionsProps, "onFollowChange" | "onMessage" | "onShare"> {
  /** The person. Without it the page shows a finished sample profile. */
  profile?: ProfileData;
  /** Which tab opens first. */
  defaultTab?: ProfileTabsProps["defaultTab"];
  className?: string;
}

/**
 * A full-width profile page: a cover banner across the top, the avatar
 * overlapping it, and the content in a centred column with tabs below. The
 * layout of X, LinkedIn and Dribbble. Everything arrives top to bottom out
 * of a soft blur, and the tabs share one sliding pill.
 */
export function ProfilePage({
  profile = DEFAULT_PROFILE,
  defaultTab,
  onFollowChange,
  onMessage,
  onShare,
  className,
}: ProfilePageProps) {
  const rootRef = useRef<HTMLElement>(null);
  useBlurReveal(rootRef);

  return (
    <article ref={rootRef} data-reveal-root className={cn("w-full bg-background", className)}>
      <ProfileCover src={profile.cover} className="h-36 sm:h-56 lg:h-64" />

      <div className="mx-auto w-full max-w-4xl px-4 pb-10 sm:px-8 sm:pb-16">
        <div className="-mt-11 flex items-end justify-between gap-3 sm:-mt-16 lg:-mt-[4.5rem]">
          <div data-reveal>
            <ProfileAvatar
              name={profile.name}
              src={profile.avatar}
              className="size-[5.5rem] text-3xl sm:size-32 sm:text-4xl lg:size-36"
            />
          </div>
          <div data-reveal className="pb-1 sm:pb-2">
            <ProfileActions onFollowChange={onFollowChange} onMessage={onMessage} onShare={onShare} />
          </div>
        </div>

        <div data-reveal className="mt-4">
          <h1 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xl font-semibold tracking-tight text-balance sm:text-2xl">
            {profile.name}
            {profile.verified ? <VerifyBadge size="md" aria-label="Verified" /> : null}
          </h1>
          <p className="mt-0.5 text-sm text-muted-foreground">
            @{profile.handle}
            <span aria-hidden> · </span>
            {profile.role}
            {profile.company ? ` at ${profile.company}` : ""}
          </p>
        </div>

        <p data-reveal className="mt-3 max-w-[62ch] text-sm leading-relaxed text-foreground/80 sm:text-[15px]">
          {profile.bio}
        </p>

        <div data-reveal className="mt-4 space-y-3">
          <ProfileMeta profile={profile} />
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <ProfileStats stats={profile.stats} />
            {profile.status ? <ProfileStatus label={profile.status} /> : null}
          </div>
        </div>

        <div data-reveal className="mt-6">
          <ProfileTabs profile={profile} defaultTab={defaultTab} bare />
        </div>
      </div>
    </article>
  );
}
