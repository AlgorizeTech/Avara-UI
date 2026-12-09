"use client";

import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/custom/blocks/TooltipBlock";
import {
  BoldIcon,
  CalendarIcon,
  CircleHelpIcon,
  CodeIcon,
  HomeIcon,
  InboxIcon,
  ItalicIcon,
  LinkIcon,
  SettingsIcon,
  UnderlineIcon,
} from "@/components/custom/ui/animated-icons";
import { useHoverPill } from "@/lib/animate";

function Toolbar() {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const tools = [
    { label: "Bold", hint: "Make the selection heavier", keys: ["⌘", "B"], Icon: BoldIcon },
    { label: "Italic", hint: "Slant the selection", keys: ["⌘", "I"], Icon: ItalicIcon },
    { label: "Underline", hint: "Draw a line under it", keys: ["⌘", "U"], Icon: UnderlineIcon },
    { label: "Link", hint: "Attach a URL to the text", keys: ["⌘", "K"], Icon: LinkIcon },
    { label: "Code", hint: "Set it in monospace", keys: ["⌘", "E"], Icon: CodeIcon },
  ];

  return (
    <TooltipProvider>
      <div
        {...containerProps}
        className="relative flex items-center gap-0.5 rounded-full bg-card p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
      >
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
        />
        {tools.map(({ label, hint, keys, Icon }) => (
          <Tooltip key={label}>
            <TooltipTrigger asChild>
              <button
                type="button"
                data-pill
                aria-label={label}
                className="relative z-10 flex size-9 items-center justify-center rounded-full text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:size-10"
              >
                <Icon className="size-4 sm:size-[18px]" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom" title={label} description={hint} shortcut={keys} />
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}

function Team() {
  const people = [
    { name: "Amara Okafor", role: "Design lead", hue: 25, status: "Online now" },
    { name: "Jonas Weber", role: "Frontend engineer", hue: 155, status: "In a meeting" },
    { name: "Priya Nair", role: "Product manager", hue: 285, status: "Online now" },
    { name: "Mateo Silva", role: "Backend engineer", hue: 215, status: "Away" },
  ];

  return (
    <TooltipProvider>
      <div className="flex items-center rounded-full bg-card p-2 pr-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
        <div className="flex items-center">
          {people.map((p) => (
            <Tooltip key={p.name}>
              <TooltipTrigger className="-ml-2 first:ml-0">
                <span
                  className="flex size-9 items-center justify-center rounded-full text-xs font-medium text-white ring-2 ring-card"
                  style={{ background: `oklch(0.62 0.15 ${p.hue})` }}
                >
                  {p.name
                    .split(" ")
                    .map((w) => w[0])
                    .join("")}
                </span>
              </TooltipTrigger>
              <TooltipContent side="top" showArrow title={p.name} description={`${p.role} · ${p.status}`} />
            </Tooltip>
          ))}
        </div>
        <span className="ml-3 text-xs text-muted-foreground sm:text-sm">4 people editing</span>
      </div>
    </TooltipProvider>
  );
}

function Dock() {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const items = [
    { label: "Home", keys: ["G", "H"], Icon: HomeIcon },
    { label: "Inbox", keys: ["G", "I"], Icon: InboxIcon },
    { label: "Calendar", keys: ["G", "C"], Icon: CalendarIcon },
    { label: "Settings", keys: ["G", "S"], Icon: SettingsIcon },
  ];

  return (
    <TooltipProvider>
      <div
        {...containerProps}
        className="relative flex flex-col gap-1 rounded-[1.75rem] bg-card p-2 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]"
      >
        <span
          ref={pillRef}
          aria-hidden
          className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.06] opacity-0"
        />
        {items.map(({ label, keys, Icon }) => (
          <Tooltip key={label}>
            <TooltipTrigger asChild>
              <button
                type="button"
                data-pill
                aria-label={label}
                className="relative z-10 flex size-10 items-center justify-center rounded-[1.25rem] text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:size-11"
              >
                <Icon className="size-5" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="right" variant="inverted" sideOffset={12} title={label} shortcut={keys} />
          </Tooltip>
        ))}
      </div>
    </TooltipProvider>
  );
}

function FieldHelp() {
  const fields = [
    {
      label: "API key",
      value: "sk_live_4f9a…c21e",
      title: "Keep this secret",
      description: "It signs every server request. Rotate it from Settings if it ever leaks.",
    },
    {
      label: "Webhook URL",
      value: "https://acme.dev/hooks/billing",
      title: "Where events are sent",
      description: "We POST a signed JSON payload here within seconds of each event.",
    },
  ];

  return (
    <TooltipProvider>
      <div className="w-full max-w-sm space-y-3 rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] sm:p-5">
        {fields.map((f) => (
          <div key={f.label} className="space-y-1.5">
            <div className="flex items-center gap-1.5">
              <label className="text-xs font-medium text-foreground sm:text-sm">{f.label}</label>
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    type="button"
                    aria-label={`About ${f.label}`}
                    className="flex size-5 items-center justify-center rounded-full text-muted-foreground transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <CircleHelpIcon className="size-3.5" />
                  </button>
                </TooltipTrigger>
                <TooltipContent side="top" align="start" title={f.title} description={f.description} />
              </Tooltip>
            </div>
            <div className="truncate rounded-full bg-[#F7F7F6] px-4 py-2.5 font-mono text-xs text-muted-foreground dark:bg-background/50">
              {f.value}
            </div>
          </div>
        ))}
      </div>
    </TooltipProvider>
  );
}

export default function TooltipDemo({
  example = "toolbar",
}: {
  example?: "toolbar" | "team" | "dock" | "field-help";
}) {
  return (
    <div className="w-full">
      <div className="mx-auto flex min-h-[260px] w-full max-w-xl items-center justify-center p-4 sm:p-6 md:p-8">
        {example === "team" ? (
          <Team />
        ) : example === "dock" ? (
          <Dock />
        ) : example === "field-help" ? (
          <FieldHelp />
        ) : (
          <Toolbar />
        )}
      </div>
    </div>
  );
}
