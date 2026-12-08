"use client";

import { useRef, useState } from "react";
import {
  ScrollArea,
  ScrollAreaTabs,
  type ScrollAreaProps,
} from "@/components/custom/blocks/ScrollAreaBlock";
import { useSwapBlur } from "@/lib/animate";

type Scene = "list" | "tabs" | "snap" | "grid";

const logo = (slug: string, hex: string) => `https://cdn.simpleicons.org/${slug}/${hex}`;

const apps = [
  { name: "Stripe", note: "Payments and invoices", logo: logo("stripe", "635BFF"), on: true },
  { name: "Figma", note: "Design files and tokens", logo: logo("figma", "F24E1E"), on: true },
  { name: "Notion", note: "Docs and wikis", logo: logo("notion", "000000"), on: false },
  { name: "Linear", note: "Issues and cycles", logo: logo("linear", "5E6AD2"), on: true },
  { name: "Discord", note: "Team messaging", logo: logo("discord", "5865F2"), on: true },
  { name: "GitHub", note: "Repos and pull requests", logo: logo("github", "181717"), on: true },
  { name: "Vercel", note: "Deploys and previews", logo: logo("vercel", "000000"), on: false },
  { name: "Shopify", note: "Storefront and orders", logo: logo("shopify", "7AB55C"), on: false },
  { name: "Supabase", note: "Database and auth", logo: logo("supabase", "3FCF8E"), on: true },
  { name: "Framer", note: "Sites and prototypes", logo: logo("framer", "0055FF"), on: false },
];

const tabs = [
  { value: "stripe", label: "Stripe", logo: logo("stripe", "635BFF") },
  { value: "figma", label: "Figma", logo: logo("figma", "F24E1E") },
  { value: "linear", label: "Linear", logo: logo("linear", "5E6AD2") },
  { value: "discord", label: "Discord", logo: logo("discord", "5865F2") },
  { value: "github", label: "GitHub", logo: logo("github", "181717") },
  { value: "supabase", label: "Supabase", logo: logo("supabase", "3FCF8E") },
  { value: "vercel", label: "Vercel", logo: logo("vercel", "000000") },
  { value: "framer", label: "Framer", logo: logo("framer", "0055FF") },
];

const about: Record<string, string> = {
  stripe: "Charge cards, send invoices and reconcile payouts without leaving the dashboard.",
  figma: "Pull colours, type and spacing tokens straight from your design files.",
  linear: "Turn feedback into issues and keep cycles in step with what ships.",
  discord: "Post deploys, alerts and approvals to the channels your team already reads.",
  github: "Link pull requests to tasks and watch checks land in real time.",
  supabase: "Query your database and manage auth users from one place.",
  vercel: "Open a preview for every branch and promote it with one click.",
  framer: "Publish marketing pages that stay in sync with your product.",
};

const releases = [
  { name: "Stripe", version: "v14.2", note: "Billing portal links", logo: logo("stripe", "635BFF") },
  { name: "Figma", version: "v9.0", note: "Variables sync", logo: logo("figma", "F24E1E") },
  { name: "Linear", version: "v3.8", note: "Cycle reports", logo: logo("linear", "5E6AD2") },
  { name: "Discord", version: "v5.1", note: "Threaded alerts", logo: logo("discord", "5865F2") },
  { name: "GitHub", version: "v2.7", note: "Check annotations", logo: logo("github", "181717") },
  { name: "Supabase", version: "v1.9", note: "Row level previews", logo: logo("supabase", "3FCF8E") },
];

const columns = ["Free", "Starter", "Pro", "Team", "Business", "Enterprise"];
const rows = [
  { name: "Projects", cells: ["3", "10", "50", "200", "1,000", "Unlimited"] },
  { name: "Members", cells: ["1", "3", "10", "25", "100", "Unlimited"] },
  { name: "Storage", cells: ["1 GB", "10 GB", "100 GB", "500 GB", "2 TB", "Custom"] },
  { name: "Integrations", cells: ["2", "5", "15", "40", "All", "All"] },
  { name: "History", cells: ["7 days", "30 days", "90 days", "1 year", "3 years", "Custom"] },
  { name: "Support", cells: ["Docs", "Email", "Email", "Priority", "Priority", "Dedicated"] },
];

function Tile({ src }: { src: string }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-8px_rgba(0,0,0,0.18)]">
      <img src={src} alt="" className="size-5 object-contain" />
    </span>
  );
}

function ListScene(props: ScrollAreaProps) {
  return (
    <div className="rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      <div className="px-3 pb-2 pt-3">
        <p className="text-sm font-medium text-foreground">Connected apps</p>
        <p className="text-xs text-muted-foreground">{apps.filter((a) => a.on).length} of {apps.length} on</p>
      </div>
      <ScrollArea hoverPill className="h-[320px] rounded-[1.25rem]" contentClassName="px-1 pb-1" {...props}>
        {apps.map((app) => (
          <div
            key={app.name}
            data-reveal
            data-pill
            className="relative z-10 flex items-center gap-3 rounded-2xl px-2 py-2"
          >
            <Tile src={app.logo} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{app.name}</p>
              <p className="truncate text-xs text-muted-foreground">{app.note}</p>
            </div>
            <span
              className={
                app.on
                  ? "inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F6] px-2.5 py-1 text-xs text-foreground dark:bg-background/50"
                  : "inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F6] px-2.5 py-1 text-xs text-muted-foreground opacity-60 dark:bg-background/50"
              }
            >
              <span className={app.on ? "size-1.5 rounded-full bg-emerald-500" : "size-1.5 rounded-full bg-muted-foreground/50"} />
              {app.on ? "On" : "Off"}
            </span>
          </div>
        ))}
      </ScrollArea>
    </div>
  );
}

function TabsScene() {
  const [value, setValue] = useState("stripe");
  const panel = useRef<HTMLDivElement>(null);
  useSwapBlur(panel, value);
  const current = tabs.find((t) => t.value === value)!;
  return (
    <div className="rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-4">
      <ScrollAreaTabs tabs={tabs} value={value} onValueChange={setValue} aria-label="Integrations" />
      <div ref={panel} className="flex items-start gap-3 px-1 pb-1 pt-5">
        <span data-swap><Tile src={current.logo} /></span>
        <div className="min-w-0">
          <p data-swap className="text-sm font-medium text-foreground">{current.label}</p>
          <p data-swap className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">{about[value]}</p>
        </div>
      </div>
    </div>
  );
}

function SnapScene(props: ScrollAreaProps) {
  return (
    <div className="rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      <p className="px-3 pb-2 pt-3 text-sm font-medium text-foreground">Latest releases</p>
      <ScrollArea
        orientation="horizontal"
        snap
        className="rounded-[1.25rem]"
        contentClassName="flex gap-2 px-1 pb-5"
        {...props}
      >
      {releases.map((r) => (
        <article
          key={r.name}
          data-reveal
          className="w-[12rem] shrink-0 snap-start rounded-[1.25rem] bg-[#F7F7F6] p-4 dark:bg-background/50 sm:w-[14rem]"
        >
          <Tile src={r.logo} />
          <p className="mt-4 text-sm font-medium text-foreground">{r.name}</p>
          <p className="text-xs text-muted-foreground">{r.note}</p>
          <span className="mt-4 inline-flex rounded-full bg-card px-2.5 py-1 text-xs text-foreground">
            {r.version}
          </span>
        </article>
      ))}
      </ScrollArea>
    </div>
  );
}

function GridScene(props: ScrollAreaProps) {
  return (
    <ScrollArea
      orientation="both"
      className="h-[300px] rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60"
      contentClassName="p-3"
      {...props}
    >
      <table className="w-max min-w-full border-separate border-spacing-0 text-left text-xs sm:text-sm">
        <thead>
          <tr>
            <th className="px-3 py-2 font-normal text-muted-foreground">Plan</th>
            {columns.map((c) => (
              <th key={c} className="px-4 py-2 font-medium text-foreground">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.name} data-reveal>
              <td className="whitespace-nowrap rounded-l-2xl px-3 py-3 text-muted-foreground">{row.name}</td>
              {row.cells.map((cell, i) => (
                <td key={columns[i]} className="whitespace-nowrap px-4 py-3 text-foreground">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollArea>
  );
}

export default function ScrollAreaDemo({ scene = "list", ...props }: { scene?: Scene } & ScrollAreaProps) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-lg p-4 sm:p-6 md:p-8">
        {scene === "list" && <ListScene {...props} />}
        {scene === "tabs" && <TabsScene />}
        {scene === "snap" && <SnapScene {...props} />}
        {scene === "grid" && <GridScene {...props} />}
      </div>
    </div>
  );
}
