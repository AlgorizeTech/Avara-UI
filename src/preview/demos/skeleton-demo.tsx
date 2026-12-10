"use client";

import { useEffect, useRef, useState } from "react";
import {
  Skeleton,
  SkeletonGroup,
  SkeletonSwap,
  SkeletonText,
} from "@/components/custom/blocks/SkeletonBlock";
import { Tabs } from "@/components/custom/blocks/Tabs";
import { RefreshCwIcon } from "@/components/custom/ui/animated-icons";

/**
 * Each example sits in a `#region`: the docs page cuts its usage code from here
 * (`extractSnippet`), so the code tab is exactly what the preview renders.
 */

// #region post
function PostSkeleton() {
  return (
    <SkeletonGroup
      label="Loading post"
      className="mx-auto w-full max-w-md rounded-[1.75rem] bg-card p-4 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-5"
    >
      <div className="flex items-center gap-3">
        <Skeleton className="size-10 shrink-0 rounded-full sm:size-11" />
        <div className="flex flex-1 flex-col gap-2">
          <Skeleton className="h-3 w-28 rounded-full sm:w-36" />
          <Skeleton className="h-2.5 w-16 rounded-full" />
        </div>
        <Skeleton className="size-8 rounded-full" />
      </div>
      <SkeletonText lines={3} className="mt-4" />
      <Skeleton className="mt-4 aspect-[16/10] w-full rounded-[1.25rem]" />
      <div className="mt-4 flex items-center gap-2">
        <Skeleton className="h-8 w-16 rounded-full" />
        <Skeleton className="h-8 w-16 rounded-full" />
        <Skeleton className="ml-auto size-8 rounded-full" />
      </div>
    </SkeletonGroup>
  );
}
// #endregion post

// #region products
function ProductGridSkeleton() {
  return (
    <SkeletonGroup
      label="Loading products"
      className="mx-auto grid w-full max-w-3xl grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4"
    >
      {Array.from({ length: 3 }, (_, i) => (
        <div
          key={i}
          className={`rounded-[1.25rem] bg-card p-2.5 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] dark:ring-border/60 sm:p-3 ${i === 2 ? "hidden sm:block" : ""}`}
        >
          <Skeleton className="aspect-square w-full rounded-2xl" />
          <div className="flex flex-col gap-2 px-1 pb-1 pt-3">
            <Skeleton className="h-3 w-4/5 rounded-full" />
            <Skeleton className="h-2.5 w-1/2 rounded-full" />
            <div className="flex items-center justify-between pt-2">
              <Skeleton className="h-4 w-12 rounded-full" />
              <Skeleton className="size-8 rounded-full" />
            </div>
          </div>
        </div>
      ))}
    </SkeletonGroup>
  );
}
// #endregion products

// #region profile
function ProfileSkeleton() {
  return (
    <SkeletonGroup
      label="Loading profile"
      className="mx-auto w-full max-w-sm rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-4"
    >
      <Skeleton className="h-24 w-full rounded-[1.25rem] sm:h-28" />
      <div className="px-2 sm:px-3">
        <Skeleton className="-mt-9 size-[72px] rounded-full ring-4 ring-card sm:-mt-10 sm:size-20" />
        <div className="mt-3 flex flex-col gap-2">
          <Skeleton className="h-4 w-36 rounded-full" />
          <Skeleton className="h-3 w-24 rounded-full" />
        </div>
        <SkeletonText lines={2} className="mt-4" />
        <div className="mt-4 grid grid-cols-3 gap-2">
          {Array.from({ length: 3 }, (_, i) => (
            <div key={i} className="flex flex-col items-center gap-2 rounded-2xl bg-[#F7F7F6] py-3 dark:bg-background/50">
              <Skeleton className="h-4 w-8 rounded-full" />
              <Skeleton className="h-2.5 w-12 rounded-full" />
            </div>
          ))}
        </div>
        <div className="mt-4 flex gap-2 pb-2">
          <Skeleton className="h-10 flex-1 rounded-full" />
          <Skeleton className="size-10 rounded-full" />
        </div>
      </div>
    </SkeletonGroup>
  );
}
// #endregion profile

// #region dashboard
function DashboardSkeleton() {
  const bars = [40, 62, 48, 78, 54, 88, 70, 44, 74, 58, 84, 50];
  return (
    <SkeletonGroup label="Loading dashboard" className="mx-auto flex w-full max-w-2xl flex-col gap-3 sm:gap-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        {Array.from({ length: 3 }, (_, i) => (
          <div
            key={i}
            className="flex flex-col gap-3 rounded-[1.25rem] bg-card p-4 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] dark:ring-border/60"
          >
            <Skeleton className="h-2.5 w-20 rounded-full" />
            <Skeleton className="h-7 w-24 rounded-full" />
            <Skeleton className="h-5 w-14 rounded-full" />
          </div>
        ))}
      </div>
      <div className="rounded-[1.75rem] bg-card p-4 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-5">
        <div className="flex items-center justify-between">
          <Skeleton className="h-3.5 w-32 rounded-full" />
          <Skeleton className="h-8 w-24 rounded-full" />
        </div>
        <div className="mt-5 flex h-36 items-end gap-1.5 sm:h-44 sm:gap-2">
          {bars.map((height, i) => (
            <Skeleton key={i} className="flex-1 rounded-b-md rounded-t-xl" style={{ height: `${height}%` }} />
          ))}
        </div>
      </div>
    </SkeletonGroup>
  );
}
// #endregion dashboard

// #region invoices
function InvoiceTableSkeleton() {
  return (
    <SkeletonGroup
      label="Loading invoices"
      className="mx-auto w-full max-w-2xl rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-3"
    >
      <div className="flex items-center justify-between px-3 py-3">
        <Skeleton className="h-4 w-28 rounded-full" />
        <Skeleton className="h-9 w-24 rounded-full" />
      </div>
      {Array.from({ length: 5 }, (_, i) => (
        <div key={i} className="flex items-center gap-3 rounded-2xl px-3 py-2.5 sm:gap-4">
          <Skeleton className="size-9 shrink-0 rounded-full sm:size-10" />
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <Skeleton className="h-3 w-3/5 rounded-full sm:w-40" />
            <Skeleton className="h-2.5 w-2/5 rounded-full sm:w-28" />
          </div>
          <Skeleton className="hidden h-6 w-16 rounded-full sm:block" />
          <Skeleton className="h-3 w-12 rounded-full sm:w-16" />
        </div>
      ))}
    </SkeletonGroup>
  );
}
// #endregion invoices

// #region chat
function ChatSkeleton() {
  return (
    <SkeletonGroup
      label="Loading conversation"
      className="mx-auto flex w-full max-w-md flex-col gap-4 rounded-[1.75rem] bg-card p-4 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-5"
    >
      <div className="flex items-end gap-2.5">
        <Skeleton className="size-8 shrink-0 rounded-full" />
        <Skeleton className="h-14 w-3/5 rounded-[1.25rem] rounded-bl-md" />
      </div>
      <div className="flex justify-end">
        <Skeleton className="h-10 w-2/5 rounded-[1.25rem] rounded-br-md" />
      </div>
      <div className="flex items-end gap-2.5">
        <Skeleton className="size-8 shrink-0 rounded-full" />
        <Skeleton className="h-24 w-4/5 rounded-[1.25rem] rounded-bl-md" />
      </div>
      <div className="flex justify-end">
        <Skeleton className="h-10 w-1/2 rounded-[1.25rem] rounded-br-md" />
      </div>
      <Skeleton className="mt-1 h-11 w-full rounded-full" />
    </SkeletonGroup>
  );
}
// #endregion chat

// #region activity
function ActivitySkeleton() {
  return (
    <SkeletonGroup
      label="Loading activity"
      className="mx-auto w-full max-w-md rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60"
    >
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="flex items-center gap-3 rounded-[1.25rem] px-3 py-3">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3 w-4/5 rounded-full" />
            <Skeleton className="h-2.5 w-1/3 rounded-full" />
          </div>
          <Skeleton className="h-2.5 w-8 rounded-full" />
        </div>
      ))}
    </SkeletonGroup>
  );
}
// #endregion activity

// #region activityPulse
function ActivityPulseSkeleton() {
  return (
    <SkeletonGroup
      animation="pulse"
      label="Loading activity"
      className="mx-auto w-full max-w-md rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60"
    >
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="flex items-center gap-3 rounded-[1.25rem] px-3 py-3">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3 w-4/5 rounded-full" />
            <Skeleton className="h-2.5 w-1/3 rounded-full" />
          </div>
          <Skeleton className="h-2.5 w-8 rounded-full" />
        </div>
      ))}
    </SkeletonGroup>
  );
}
// #endregion activityPulse

// #region activityStatic
function ActivityStaticSkeleton() {
  return (
    <SkeletonGroup
      animation="none"
      label="Loading activity"
      className="mx-auto w-full max-w-md rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60"
    >
      {Array.from({ length: 4 }, (_, i) => (
        <div key={i} className="flex items-center gap-3 rounded-[1.25rem] px-3 py-3">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3 w-4/5 rounded-full" />
            <Skeleton className="h-2.5 w-1/3 rounded-full" />
          </div>
          <Skeleton className="h-2.5 w-8 rounded-full" />
        </div>
      ))}
    </SkeletonGroup>
  );
}
// #endregion activityStatic

// #region team
function TeamDirectory() {
  const people = {
    members: [
      { name: "Ana Ruiz", role: "Design lead", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg" },
      { name: "Tom Müller", role: "Engineer", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg" },
      { name: "Mara Kim", role: "Product manager", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg" },
    ],
    guests: [
      { name: "Jonas Weber", role: "Contractor", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg" },
      { name: "Priya Nair", role: "Advisor", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790082180/pexels-photo-1520760-1790082180553.jpg" },
    ],
  };
  const [tab, setTab] = useState("members");
  const [loading, setLoading] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Stands in for your fetch: resolves after 1.6 s.
  const load = (next: string) => {
    setTab(next);
    setLoading(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setLoading(false), 1600);
  };
  useEffect(() => {
    load("members");
    return () => clearTimeout(timer.current);
  }, []);

  const rows = (list: typeof people.members) => (
    <SkeletonSwap
      loading={loading}
      label="Loading people"
      skeleton={Array.from({ length: list.length }, (_, i) => (
        <div key={i} className="flex items-center gap-3 rounded-2xl px-2 py-2">
          <Skeleton className="size-10 shrink-0 rounded-full" />
          <div className="flex flex-1 flex-col gap-2">
            <Skeleton className="h-3 w-28 rounded-full" />
            <Skeleton className="h-2.5 w-20 rounded-full" />
          </div>
        </div>
      ))}
    >
      {list.map((person) => (
        <div key={person.name} data-arrive className="flex items-center gap-3 rounded-2xl px-2 py-2">
          <img src={person.src} alt="" className="size-10 shrink-0 rounded-full object-cover" />
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-foreground">{person.name}</p>
            <p className="truncate text-xs text-muted-foreground">{person.role}</p>
          </div>
        </div>
      ))}
    </SkeletonSwap>
  );

  return (
    <div className="mx-auto w-full max-w-md rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-4">
      <div className="flex items-center justify-between gap-3 px-1 pb-3">
        <p className="text-sm font-medium text-foreground">Team</p>
        <button
          type="button"
          aria-label="Reload"
          onClick={() => load(tab)}
          className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-[#F7F7F6] text-muted-foreground transition-colors duration-500 hover:bg-[#EFEFED] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70"
        >
          <RefreshCwIcon className="size-4" />
        </button>
      </div>
      <Tabs
        variant="pill"
        bare
        activeId={tab}
        onActiveChange={load}
        tabs={[
          { id: "members", label: "Members", content: rows(people.members) },
          { id: "guests", label: "Guests", content: rows(people.guests) },
        ]}
      />
    </div>
  );
}
// #endregion team

const examples = {
  post: PostSkeleton,
  products: ProductGridSkeleton,
  profile: ProfileSkeleton,
  dashboard: DashboardSkeleton,
  invoices: InvoiceTableSkeleton,
  chat: ChatSkeleton,
  activity: ActivitySkeleton,
  activityPulse: ActivityPulseSkeleton,
  activityStatic: ActivityStaticSkeleton,
  team: TeamDirectory,
};

export default function SkeletonDemo({ example = "post" }: { example?: keyof typeof examples }) {
  const Example = examples[example] ?? PostSkeleton;
  return (
    <div className="w-full">
      <div className="p-4 sm:p-6 md:p-8">
        <Example />
      </div>
    </div>
  );
}
