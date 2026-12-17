"use client";

import { useRef } from "react";
import { cn } from "@/lib/utils";
import { useBlurReveal } from "@/lib/animate";
import { VerifyBadge } from "./VerifyBadgeBlock";
import {
  DEFAULT_PROFILE,
  ProfileActions,
  ProfileAvatar,
  ProfileMeta,
  ProfileStats,
  ProfileStatus,
  ProfileTabs,
  type ProfileActionsProps,
  type ProfileData,
  type ProfileTabsProps,
} from "./profile-page-parts";

export interface ProfilePageSplitProps extends Pick<ProfileActionsProps, "onFollowChange" | "onMessage" | "onShare"> {
  /** The person. Without it the page shows a finished sample profile. */
  profile?: ProfileData;
  /** Which tab opens first. */
  defaultTab?: ProfileTabsProps["defaultTab"];
  className?: string;
}

/**
 * A profile in one soft card: a white identity card inset on the left, the tabs
 * on the card's own ground on the right. The identity card stays in view on a
 * wide screen while the tabs scroll; on a phone it stacks above them.
 */
export function ProfilePageSplit({
  profile = DEFAULT_PROFILE,
  defaultTab,
  onFollowChange,
  onMessage,
  onShare,
  className,
}: ProfilePageSplitProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  useBlurReveal(rootRef);

  return (
    <div
      ref={rootRef}
      data-reveal-root
      className={cn(
        "grid w-full items-start gap-2 rounded-[2rem] bg-[#F7F7F6] p-2 dark:bg-background/50 lg:grid-cols-[19rem_minmax(0,1fr)] lg:gap-4",
        "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
        className,
      )}
    >
      <aside className="space-y-5 rounded-[1.5rem] bg-card p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] sm:p-6 lg:sticky lg:top-2">
        <div data-reveal className="flex items-center gap-4 lg:block">
          <ProfileAvatar
            name={profile.name}
            src={profile.avatar}
            className="size-20 text-2xl ring-0 sm:size-24 sm:text-3xl lg:size-28 lg:text-4xl"
          />
          <div className="min-w-0 lg:mt-4">
            <h1 className="flex flex-wrap items-center gap-x-2 gap-y-1 text-lg font-semibold tracking-tight text-balance sm:text-xl">
              {profile.name}
              {profile.verified ? <VerifyBadge size="md" aria-label="Verified" /> : null}
            </h1>
            <p className="text-sm text-muted-foreground">@{profile.handle}</p>
          </div>
        </div>

        <div data-reveal className="space-y-1.5">
          <p className="text-sm font-medium">
            {profile.role}
            {profile.company ? <span className="font-normal text-muted-foreground"> at {profile.company}</span> : null}
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">{profile.bio}</p>
        </div>

        <div data-reveal>
          <ProfileActions block onFollowChange={onFollowChange} onMessage={onMessage} onShare={onShare} />
        </div>

        <div data-reveal className="space-y-4">
          {profile.status ? <ProfileStatus label={profile.status} /> : null}
          <ProfileMeta profile={profile} className="flex-col gap-y-2" />
          <ProfileStats stats={profile.stats} />
        </div>
      </aside>

      <div data-reveal className="min-w-0 px-2 pb-3 pt-2 sm:px-4 lg:py-4 lg:pr-4">
        <ProfileTabs profile={profile} defaultTab={defaultTab} bare />
      </div>
    </div>
  );
}
