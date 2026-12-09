"use client";

import {
  ScrollStack,
  type ScrollStackLayout,
  type StackItem,
} from "@/components/custom/blocks/ScrollStackBlock";
import {
  ArrowDownIcon,
  CheckIcon,
  DatabaseIcon,
  GlobeIcon,
  LayersIcon,
  LayoutGridIcon,
  LockIcon,
  ServerIcon,
  ShieldCheckIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";

const surface =
  "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const chip =
  "rounded-full bg-[#F7F7F6] dark:bg-background/50 px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground";

const items: StackItem[] = [
  {
    id: "sync",
    title: "Real-time synchronization",
    description:
      "State stays identical on every client. Conflicts are resolved on the server, so you never write WebSocket glue.",
    icon: ZapIcon,
    content: (
      <div className="flex w-full flex-col justify-center gap-3 p-5">
        <div className={`${surface} rounded-[1.25rem] p-2`}>
          <p className="px-3 pb-1 pt-2 text-xs text-muted-foreground">Connected · 3</p>
          {[
            { name: "Web app", where: "Berlin", ms: "12 ms" },
            { name: "iOS app", where: "Austin", ms: "18 ms" },
            { name: "Edge worker", where: "Tokyo", ms: "9 ms" },
          ].map((row) => (
            <div key={row.name} className="flex items-center gap-3 rounded-2xl px-3 py-2">
              <span className="relative flex size-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-emerald-500/40 motion-reduce:animate-none" />
                <span className="relative size-2 rounded-full bg-emerald-500" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium leading-tight">{row.name}</p>
                <p className="text-xs text-muted-foreground">{row.where}</p>
              </div>
              <span className={chip}>{row.ms}</span>
            </div>
          ))}
        </div>
        <div className={`${surface} flex items-center justify-between rounded-2xl px-4 py-3`}>
          <span className="text-xs text-muted-foreground">Streaming</span>
          <span className="text-sm font-medium tabular-nums">1.4k ops/sec</span>
        </div>
      </div>
    ),
  },
  {
    id: "layers",
    title: "Layered architecture",
    description:
      "Separate concerns, then swap the database or the auth provider without rewriting the core.",
    icon: LayersIcon,
    content: (
      <div className="flex w-full flex-col justify-center gap-2.5 p-5">
        {[
          { icon: GlobeIcon, name: "Presentation", note: "GraphQL and REST", tag: "200 OK", active: false },
          { icon: ServerIcon, name: "Business logic", note: "Decoupled domain engine", tag: "Core", active: true },
          { icon: DatabaseIcon, name: "Persistence", note: "Postgres and Redis", tag: "0.4 ms", active: false },
        ].map((layer) => (
          <div
            key={layer.name}
            className={`${surface} flex items-center gap-3 rounded-[1.25rem] px-4 py-3.5 ${layer.active ? "ring-2 ring-primary/25" : ""}`}
          >
            <span
              className={`flex size-9 items-center justify-center rounded-full ${layer.active ? "bg-primary text-primary-foreground" : "bg-[#F7F7F6] dark:bg-background/50 text-muted-foreground"}`}
            >
              <layer.icon className="size-4" animated={false} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-sm font-medium leading-tight">{layer.name}</p>
              <p className="text-xs text-muted-foreground">{layer.note}</p>
            </div>
            <span className={chip}>{layer.tag}</span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "blocks",
    title: "Composable UI blocks",
    description:
      "Accessible, themed blocks that drop into any codebase. Install one, own the source, change what you need.",
    icon: LayoutGridIcon,
    content: (
      <div className="flex w-full flex-col justify-center gap-3 p-5">
        <div className="grid grid-cols-2 gap-3">
          {["Card", "Tabs", "Dialog", "Table"].map((name) => (
            <div key={name} className={`${surface} flex flex-col gap-3 rounded-[1.25rem] p-4`}>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">{name}</span>
                <span className="flex size-5 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400">
                  <CheckIcon className="size-3" animated={false} />
                </span>
              </div>
              <div className="space-y-1.5">
                <div className="h-1.5 w-3/4 rounded-full bg-foreground/10" />
                <div className="h-1.5 w-1/2 rounded-full bg-foreground/[0.06]" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex items-center justify-between rounded-2xl bg-primary px-4 py-3 text-primary-foreground">
          <span className="text-sm font-medium">42 blocks installed</span>
          <span className="text-xs opacity-80">100% Tailwind</span>
        </div>
      </div>
    ),
  },
  {
    id: "security",
    title: "Security built in",
    description:
      "Encryption, role-based access and an audit trail come on by default, not as a later add-on.",
    icon: ShieldCheckIcon,
    content: (
      <div className="flex w-full flex-col items-center justify-center gap-4 p-5">
        <span className="flex size-16 items-center justify-center rounded-full bg-card text-primary shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]">
          <ShieldCheckIcon className="size-7" animated={false} />
        </span>
        <div className={`${surface} w-full rounded-[1.25rem] p-2`}>
          {[
            { label: "Encryption at rest", value: "AES-256" },
            { label: "Role-based access", value: "Enforced" },
            { label: "Audit log", value: "400 days" },
          ].map((row) => (
            <div key={row.label} className="flex items-center gap-3 rounded-2xl px-3 py-2">
              <LockIcon className="size-4 text-muted-foreground" animated={false} />
              <span className="flex-1 text-sm">{row.label}</span>
              <span className={chip}>{row.value}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
];

export default function ScrollStackExample({
  layout = "stack",
}: {
  layout?: ScrollStackLayout;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        {/* The stack scrolls inside this box. On a full page, drop the box and the window drives it. */}
        <div className="h-[560px] w-full overflow-y-auto overflow-x-hidden rounded-[1.75rem] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          <div className="flex h-24 items-center justify-center gap-2 text-sm text-muted-foreground">
            <span>Scroll to stack the cards</span>
            <ArrowDownIcon className="size-4" />
          </div>
          <ScrollStack items={items} layout={layout} cardGap={52} />
        </div>
      </div>
    </div>
  );
}
