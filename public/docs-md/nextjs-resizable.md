---
title: "Shadcn Resizable"
description: "Soft split panels you drag, collapse and glide between, with a pill grip, nested groups and keyboard control. Free shadcn/ui Resizable component."
url: https://avaraui.com/docs/nextjs/resizable
---

# Shadcn Resizable

Soft split panels you drag, collapse and glide between, with a pill grip, nested groups and keyboard control.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/resizable.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/resizable
```

## Inbox

A three-pane mail client: folders, searchable messages and a reading pane.

- `collapsible` on a panel snaps it shut when dragged past half of `minSize`. Drag back to open it.
- `withHandle` on the handle raises a round grip chip on the divider.

```tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/custom/blocks/ResizableBlock";
import {
  ArchiveIcon,
  FileTextIcon,
  InboxIcon,
  PaperclipIcon,
  PencilIcon,
  SearchIcon,
  SendIcon,
  StarIcon,
  Trash2Icon,
} from "@/components/custom/ui/animated-icons";
import { useActivePill, useHoverPill } from "@/lib/animate";

const IMG = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill";
const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";

type Folder = "inbox" | "starred" | "sent" | "drafts" | "archive";
interface Mail {
  id: string;
  folder: Exclude<Folder, "starred">;
  name: string;
  photo?: string;
  subject: string;
  time: string;
  unread: boolean;
  starred: boolean;
  label?: string;
  attachment?: string;
  thread: { me?: boolean; text: string }[];
}

const INITIAL: Mail[] = [
  {
    id: "ana", folder: "inbox", name: "Ana Ribeiro", photo: `${IMG}/v1790145139/pexels-photo-1036623-1790145143487.jpg`,
    subject: "Q3 launch checklist", time: "9:41", unread: true, starred: true, label: "Work", attachment: "launch-plan.pdf",
    thread: [
      { text: "Hi team, the launch checklist is almost done. Pricing page copy is approved and the changelog draft is ready for review." },
      { text: "Can someone confirm the rollout window with support? I would like to announce on Thursday morning." },
    ],
  },
  {
    id: "tom", folder: "inbox", name: "Tom Mercer", photo: `${IMG}/v1790145142/pexels-photo-2043590-1790145143488.jpg`,
    subject: "Invoice 2041 paid", time: "8:15", unread: true, starred: false, label: "Billing", attachment: "receipt-2041.pdf",
    thread: [{ text: "Thanks for the quick turnaround. Invoice 2041 was paid this morning and the receipt is attached. We will send the next batch of assets on Monday." }],
  },
  {
    id: "mara", folder: "inbox", name: "Mara Kowalski", photo: `${IMG}/v1790145139/pexels-photo-1587009-1790145143488.jpg`,
    subject: "New brand illustrations", time: "Mon", unread: false, starred: false, label: "Design",
    thread: [{ text: "The new illustration set is in the shared folder. I kept the palette soft so it sits well on the card surfaces. Let me know which ones you want as a pack." }],
  },
  {
    id: "leo", folder: "inbox", name: "Leo Santos", photo: `${IMG}/v1790145139/pexels-photo-3775534-1790145143488.jpg`,
    subject: "Standup moved to 10:30", time: "Mon", unread: false, starred: false,
    thread: [{ text: "Heads up, tomorrow's standup moves to 10:30 because of the design review." }],
  },
  {
    id: "ivy", folder: "inbox", name: "Ivy Chen", photo: `${IMG}/v1790082180/pexels-photo-1520760-1790082180553.jpg`,
    subject: "Interview notes from Friday", time: "Sun", unread: false, starred: true, label: "Work",
    thread: [{ text: "Notes from the three customer calls are in the doc. The common thread is that teams stall before they invite anyone." }],
  },
  {
    id: "sent1", folder: "sent", name: "To: Ana Ribeiro", photo: `${IMG}/v1790145139/pexels-photo-1036623-1790145143487.jpg`,
    subject: "Re: Pricing page copy", time: "Fri", unread: false, starred: false,
    thread: [{ me: true, text: "Looks great. I approved the copy and moved the Pro plan to the first column." }],
  },
  {
    id: "draft1", folder: "drafts", name: "Draft", subject: "Roadmap update", time: "Thu", unread: false, starred: false,
    thread: [{ me: true, text: "Quick update on the roadmap. We are focusing the quarter on onboarding and" }],
  },
];

const FOLDERS: { id: Folder; label: string; icon: React.ElementType }[] = [
  { id: "inbox", label: "Inbox", icon: InboxIcon },
  { id: "starred", label: "Starred", icon: StarIcon },
  { id: "sent", label: "Sent", icon: SendIcon },
  { id: "drafts", label: "Drafts", icon: FileTextIcon },
  { id: "archive", label: "Archive", icon: ArchiveIcon },
];

const inFolder = (m: Mail, f: Folder) => (f === "starred" ? m.starred && m.folder !== "archive" : m.folder === f);

function Avatar({ mail, className = "size-8" }: { mail: Mail; className?: string }) {
  return mail.photo ? (
    <img src={mail.photo} alt="" className={`${className} shrink-0 rounded-full object-cover`} />
  ) : (
    <span className={`${className} grid shrink-0 place-items-center rounded-full ${WELL} text-[11px] font-medium text-muted-foreground`}>
      {mail.name[0]}
    </span>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`grid size-8 place-items-center rounded-full text-muted-foreground transition-[color,background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-foreground/[0.06] hover:text-foreground active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
    >
      {children}
    </button>
  );
}

export default function Inbox() {
  const [mails, setMails] = useState(INITIAL);
  const [folder, setFolder] = useState<Folder>("inbox");
  const [selectedId, setSelectedId] = useState<string | null>("ana");
  const [query, setQuery] = useState("");
  const [composing, setComposing] = useState(false);
  const [reply, setReply] = useState("");
  const folderPill = useHoverPill<HTMLUListElement>();
  const listPill = useHoverPill<HTMLDivElement>();
  const folderActive = useActivePill();
  const listActive = useActivePill();

  const unreadCount = mails.filter((m) => m.folder === "inbox" && m.unread).length;
  const visible = useMemo(
    () =>
      mails.filter(
        (m) =>
          inFolder(m, folder) &&
          `${m.name} ${m.subject} ${m.thread.map((t) => t.text).join(" ")}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [mails, folder, query],
  );
  const selected = mails.find((m) => m.id === selectedId && inFolder(m, folder)) ?? null;

  // The list reshuffles under the pointer, so the hover pill steps aside.
  useEffect(() => listPill.hide(), [folder, query, mails.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const update = (id: string, patch: Partial<Mail>) =>
    setMails((all) => all.map((m) => (m.id === id ? { ...m, ...patch } : m)));

  const open = (m: Mail) => {
    setComposing(false);
    setSelectedId(m.id);
    if (m.unread) update(m.id, { unread: false });
  };

  const leave = (id: string, patch?: Partial<Mail>) => {
    const next = visible.find((m) => m.id !== id);
    setMails((all) => (patch ? all.map((m) => (m.id === id ? { ...m, ...patch } : m)) : all.filter((m) => m.id !== id)));
    setSelectedId(next?.id ?? null);
  };

  const sendReply = () => {
    if (!selected || !reply.trim()) return;
    update(selected.id, { thread: [...selected.thread, { me: true, text: reply.trim() }] });
    setReply("");
  };

  // The reading pane blurs in whenever the message changes.
  const readerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    readerRef.current?.animate(
      [
        { opacity: 0, filter: "blur(10px)", transform: "translateY(14px)" },
        { opacity: 1, filter: "blur(0px)", transform: "none" },
      ],
      { duration: 420, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
    );
  }, [selectedId, composing]);

  const list = (rows: Mail[]) =>
    rows.length === 0 ? (
      <p className="px-3 py-10 text-center text-xs text-muted-foreground">Nothing here.</p>
    ) : (
      <div {...listPill.containerProps} className="relative space-y-0.5">
        <span ref={listPill.pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0" />
        <span ref={listActive} aria-hidden className={`pointer-events-none absolute left-0 top-0 rounded-2xl bg-card opacity-0 ${SURFACE}`} />
        {rows.map((m) => (
          <div
            key={m.id}
            data-pill
            data-active={m.id === selectedId}
            role="button"
            tabIndex={0}
            onClick={() => open(m)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open(m))}
            className={`relative z-10 flex cursor-pointer items-start gap-2.5 rounded-2xl px-2 py-2 transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
          >
            <Avatar mail={m} />
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2">
                <span className={`truncate text-xs text-foreground sm:text-sm ${m.unread ? "font-medium" : ""}`}>{m.name}</span>
                <span className="shrink-0 text-[11px] text-muted-foreground">{m.time}</span>
              </span>
              <span className={`block truncate text-[11px] sm:text-xs ${m.unread ? "text-foreground" : "text-foreground/70"}`}>{m.subject}</span>
            </span>
            <span className="flex shrink-0 flex-col items-center gap-1.5 pt-0.5">
              {m.unread ? <span className="size-1.5 rounded-full bg-primary" /> : <span className="size-1.5" />}
              <button
                type="button"
                aria-label={m.starred ? "Unstar" : "Star"}
                onClick={(e) => (e.stopPropagation(), update(m.id, { starred: !m.starred }))}
                className={`transition-colors duration-500 ${m.starred ? "text-amber-500" : "text-muted-foreground/60 hover:text-foreground"}`}
              >
                <StarIcon className={`size-3.5 ${m.starred ? "fill-current" : ""}`} />
              </button>
            </span>
          </div>
        ))}
      </div>
    );

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <div className="h-[500px] sm:h-[540px]">
          <ResizablePanelGroup direction="horizontal">
            <ResizablePanel defaultSize={19} minSize={14} maxSize={30} collapsible>
              <div className="flex h-full flex-col p-2 sm:p-3">
                <button
                  type="button"
                  onClick={() => (setComposing(true), setSelectedId(null))}
                  className="mb-3 flex h-9 items-center justify-center gap-2 rounded-full bg-primary px-3 text-xs font-medium text-primary-foreground transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <PencilIcon className="size-3.5" />
                  <span className="truncate">Compose</span>
                </button>
                <ul {...folderPill.containerProps} className="relative space-y-0.5">
                  <span ref={folderPill.pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-xl bg-foreground/[0.06] opacity-0" />
                  <span ref={folderActive} aria-hidden className={`pointer-events-none absolute left-0 top-0 rounded-xl bg-card opacity-0 ${SURFACE}`} />
                  {FOLDERS.map((f) => {
                    const Icon = f.icon;
                    const active = f.id === folder && !composing;
                    return (
                      <li key={f.id} data-pill data-active={active} className="relative z-10">
                        <button
                          type="button"
                          onClick={() => (setFolder(f.id), setComposing(false), setSelectedId(mails.find((m) => inFolder(m, f.id))?.id ?? null))}
                          className={`flex w-full items-center gap-2 rounded-xl px-2 py-1.5 text-left text-xs transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm ${
                            active ? "font-medium text-foreground" : "text-muted-foreground"
                          }`}
                        >
                          <Icon className="size-4 shrink-0" />
                          <span className="flex-1 truncate">{f.label}</span>
                          {f.id === "inbox" && unreadCount > 0 && <span className="text-[11px] text-muted-foreground">{unreadCount}</span>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-auto px-2 pt-4">
                  <div className="mb-1.5 h-1 overflow-hidden rounded-full bg-foreground/10">
                    <div className="h-full w-[22%] rounded-full bg-primary/70" />
                  </div>
                  <p className="text-[11px] text-muted-foreground">22% of your plan used</p>
                </div>
              </div>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize={40} minSize={28}>
              <div className="flex h-full flex-col p-2 sm:p-3">
                <label className={`mb-2 flex h-9 items-center gap-2 rounded-full bg-card ${SURFACE} px-3 text-muted-foreground transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30`}>
                  <SearchIcon className="size-4 shrink-0" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search mail"
                    className="min-w-0 flex-1 bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground sm:text-sm"
                  />
                </label>
                <div className="min-h-0 flex-1 overflow-auto">
                  {list(visible)}
                </div>
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={41} minSize={30}>
              <div ref={readerRef} className="flex h-full flex-col">
                {composing ? (
                  <Compose
                    onCancel={() => setComposing(false)}
                    onSend={(subject, text) => {
                      const id = `new-${Date.now()}`;
                      setMails((all) => [{ id, folder: "sent", name: "To: Team", subject: subject || "(no subject)", time: "Now", unread: false, starred: false, thread: [{ me: true, text }] }, ...all]);
                      setFolder("sent");
                      setComposing(false);
                      setSelectedId(id);
                    }}
                  />
                ) : selected ? (
                  <>
                    <div className="flex items-center justify-between gap-2 px-3 pt-3 sm:px-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Avatar mail={selected} className="size-9" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-foreground">{selected.name}</p>
                          <p className="text-[11px] text-muted-foreground sm:text-xs">{selected.time}</p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center">
                        <IconButton label={selected.starred ? "Unstar" : "Star"} onClick={() => update(selected.id, { starred: !selected.starred })}>
                          <StarIcon className={`size-4 ${selected.starred ? "fill-current text-amber-500" : ""}`} />
                        </IconButton>
                        <IconButton label="Archive" onClick={() => leave(selected.id, { folder: "archive" })}>
                          <ArchiveIcon className="size-4" />
                        </IconButton>
                        <IconButton label="Delete" onClick={() => leave(selected.id)}>
                          <Trash2Icon className="size-4" />
                        </IconButton>
                      </div>
                    </div>
                    <div className="min-h-0 flex-1 overflow-auto px-3 pt-3 sm:px-4">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-medium text-foreground sm:text-base">{selected.subject}</h3>
                        {selected.label && <span className={`rounded-full ${WELL} px-2 py-0.5 text-[11px] text-muted-foreground`}>{selected.label}</span>}
                      </div>
                      <div className="space-y-2.5">
                        {selected.thread.map((t, i) => (
                          <p
                            key={i}
                            className={
                              t.me
                                ? `ml-6 rounded-2xl ${WELL} px-3 py-2 text-xs leading-relaxed text-foreground sm:text-sm`
                                : "text-xs leading-relaxed text-muted-foreground sm:text-sm"
                            }
                          >
                            {t.text}
                          </p>
                        ))}
                      </div>
                      {selected.attachment && (
                        <div className={`mt-3 inline-flex items-center gap-2 rounded-full ${WELL} py-1.5 pl-2.5 pr-3 text-[11px] text-foreground sm:text-xs`}>
                          <PaperclipIcon className="size-3.5 text-muted-foreground" />
                          {selected.attachment}
                        </div>
                      )}
                    </div>
                    <div className="p-2 sm:p-3">
                      <div className={`flex items-center gap-2 rounded-full bg-card ${SURFACE} py-1 pl-4 pr-1 transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30`}>
                        <input
                          value={reply}
                          onChange={(e) => setReply(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && sendReply()}
                          placeholder={`Reply to ${selected.name.replace("To: ", "").split(" ")[0]}`}
                          className="min-w-0 flex-1 bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground sm:text-sm"
                        />
                        <button
                          type="button"
                          aria-label="Send reply"
                          onClick={sendReply}
                          disabled={!reply.trim()}
                          className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-[opacity,transform] duration-500 active:scale-[0.98] disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          <SendIcon className="size-4" />
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="m-auto text-center">
                    <InboxIcon className="mx-auto mb-2 size-6 text-muted-foreground/60" animated={false} />
                    <p className="text-xs text-muted-foreground">Select a message to read it</p>
                  </div>
                )}
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </div>
    </div>
  );
}

function Compose({ onSend, onCancel }: { onSend: (subject: string, text: string) => void; onCancel: () => void }) {
  const [subject, setSubject] = useState("Quick sync on the Q3 launch");
  const [text, setText] = useState(["Hi team,", "Can we do a quick sync tomorrow to go over the launch checklist? I will share the notes beforehand.", "Thanks!"].join("\n\n"));
  return (
    <div className="flex h-full flex-col gap-2 p-3 sm:p-4">
      <p className="text-sm font-medium text-foreground">New message</p>
      <div className={`rounded-full bg-card ${SURFACE} px-4 py-2 text-xs text-muted-foreground sm:text-sm`}>To: team@nexus.app</div>
      <input
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder="Subject"
        className={`rounded-full bg-card ${SURFACE} px-4 py-2 text-xs text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/30 sm:text-sm`}
      />
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your message"
        className={`min-h-0 flex-1 resize-none rounded-2xl bg-card ${SURFACE} px-4 py-3 text-xs text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/30 sm:text-sm`}
      />
      <div className="flex gap-2">
        <button type="button" disabled={!text.trim()} onClick={() => onSend(subject, text.trim())} className="h-9 rounded-full bg-primary px-4 text-xs font-medium text-primary-foreground transition-[opacity,transform] duration-200 active:scale-[0.98] disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          Send
        </button>
        <button type="button" onClick={onCancel} className={`h-9 rounded-full bg-card px-4 text-xs font-medium text-foreground ${SURFACE} transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}>
          Discard
        </button>
      </div>
    </div>
  );
}
```

## Code workspace

Nested groups with a file tree, tabs and a terminal. A ref glides the sidebar shut and open.

- `ref` on the group gives `setLayout`, `getLayout` and `reset`. Layout changes glide and blur in.

```tsx
"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  type ResizablePanelGroupHandle,
} from "@/components/custom/blocks/ResizableBlock";
import {
  ChevronRightIcon,
  FolderIcon,
  GitBranchIcon,
  PanelLeftCloseIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import { BrandMark, type BrandMarkName } from "@/components/custom/ui/brand-marks";
import { useActivePill, useHoverPill } from "@/lib/animate";

const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface File { id: string; name: string; mark: BrandMarkName; path: string; code: string }
interface Dir { id: string; name: string; children: (Dir | File)[] }
const isDir = (n: Dir | File): n is Dir => "children" in n;

const PAGE: File = {
  id: "page", name: "page.tsx", mark: "react", path: "src/app/page.tsx",
  code: `import { Hero } from "@/components/hero";
import { PricingCard } from "@/components/pricing-card";

// The landing page: a hero and two plans.
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <Hero title="Ship faster" />
      <PricingCard plan="Pro" price={24} />
    </main>
  );
}`,
};
const TREE: (Dir | File)[] = [
  {
    id: "src", name: "src", children: [
      {
        id: "app", name: "app", children: [
          PAGE,
          { id: "layout", name: "layout.tsx", mark: "nextjs", path: "src/app/layout.tsx",
            code: `import "./globals.css";

export const metadata = { title: "Nexus Studio" };

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}` },
          { id: "css", name: "globals.css", mark: "tailwind", path: "src/app/globals.css",
            code: `@import "tailwindcss";

:root {
  --radius: 1.25rem;
  --primary: oklch(0.21 0 0);
}

body {
  font-family: var(--font-sans);
}` },
        ],
      },
      {
        id: "components", name: "components", children: [
          { id: "hero", name: "hero.tsx", mark: "react", path: "src/components/hero.tsx",
            code: `export function Hero({ title }: { title: string }) {
  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl font-semibold">{title}</h1>
      <p className="mt-3 text-muted-foreground">
        Build calm, soft interfaces.
      </p>
    </section>
  );
}` },
          { id: "pricing", name: "pricing-card.tsx", mark: "typescript", path: "src/components/pricing-card.tsx",
            code: `type Props = { plan: string; price: number };

export function PricingCard({ plan, price }: Props) {
  return (
    <div className="rounded-3xl bg-card p-6 shadow-sm">
      <p className="font-medium">{plan}</p>
      <p className="text-2xl">\${price} per month</p>
    </div>
  );
}` },
        ],
      },
    ],
  },
  { id: "pkg", name: "package.json", mark: "json", path: "package.json",
    code: `{
  "name": "nexus-studio",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build"
  },
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0"
  }
}` },
];

const flat = (nodes: (Dir | File)[]): File[] => nodes.flatMap((n) => (isDir(n) ? flat(n.children) : [n]));
const FILES = flat(TREE);

// A tiny highlighter: keywords take the primary colour, strings go green, comments fade.
const TOKEN = /(\/\/.*|"[^"]*"|\b(?:import|from|export|default|function|return|const|type)\b|<\/?[A-Za-z]+)/g;
function Highlight({ line }: { line: string }) {
  return (
    <>
      {line.split(TOKEN).map((part, i) => {
        if (!part) return null;
        if (part.startsWith("//")) return <span key={i} className="italic text-muted-foreground/70">{part}</span>;
        if (part.startsWith('"')) return <span key={i} className="text-emerald-600 dark:text-emerald-400">{part}</span>;
        if (/^(import|from|export|default|function|return|const|type)$/.test(part)) return <span key={i} className="text-primary">{part}</span>;
        if (part.startsWith("<")) return <span key={i} className="font-medium text-foreground">{part}</span>;
        return part;
      })}
    </>
  );
}

function Tree({ nodes, depth, open, active, onToggle, onOpen }: {
  nodes: (Dir | File)[]; depth: number; open: Set<string>; active: string;
  onToggle: (id: string) => void; onOpen: (id: string) => void;
}) {
  return (
    <>
      {nodes.map((n) => {
        const expanded = isDir(n) && open.has(n.id);
        return (
          <li key={n.id} className="contents">
            <button
              type="button"
              data-pill
              data-active={!isDir(n) && n.id === active}
              onClick={() => (isDir(n) ? onToggle(n.id) : onOpen(n.id))}
              style={{ paddingLeft: 8 + depth * 12 }}
              className={`relative z-10 flex w-full items-center gap-1.5 rounded-xl py-1.5 pr-2 text-left text-xs transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm ${
                !isDir(n) && n.id === active ? "font-medium text-foreground" : "text-muted-foreground"
              }`}
            >
              {isDir(n) ? (
                <>
                  <ChevronRightIcon className={`size-3.5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${expanded ? "rotate-90" : ""}`} animated={false} />
                  <FolderIcon className="size-4 shrink-0" />
                </>
              ) : (
                <BrandMark name={n.mark} className="ml-3.5 size-4 shrink-0" />
              )}
              <span className="truncate">{n.name}</span>
            </button>
            {isDir(n) && expanded && (
              <ul className="contents">
                <Tree nodes={n.children} depth={depth + 1} open={open} active={active} onToggle={onToggle} onOpen={onOpen} />
              </ul>
            )}
          </li>
        );
      })}
    </>
  );
}

function Explorer({ open, active, onToggle, onOpen }: { open: Set<string>; active: string; onToggle: (id: string) => void; onOpen: (id: string) => void }) {
  const { containerProps, pillRef, hide } = useHoverPill<HTMLUListElement>();
  const activePill = useActivePill();
  // Expanding a folder moves rows under the pointer, so the pill steps aside.
  useEffect(() => hide(), [open, hide]);
  return (
    <div className="p-2 sm:p-3">
      <p className="mb-2 px-2 text-[11px] text-muted-foreground sm:text-xs">Explorer</p>
      <ul {...containerProps} className="relative">
        <span ref={pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-xl bg-foreground/[0.06] opacity-0" />
        <span ref={activePill} aria-hidden className={`pointer-events-none absolute left-0 top-0 rounded-xl bg-card opacity-0 ${SURFACE}`} />
        <Tree nodes={TREE} depth={0} open={open} active={active} onToggle={onToggle} onOpen={onOpen} />
      </ul>
    </div>
  );
}

function EditorTabs({ tabs, active, onSelect, onClose }: { tabs: File[]; active: string; onSelect: (id: string) => void; onClose: (id: string) => void }) {
  const refs = useRef<Record<string, HTMLDivElement | null>>({});
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const measure = () => {
    const el = refs.current[active];
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  };
  useIsoLayoutEffect(measure, [active, tabs.length]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div role="tablist" className="relative flex gap-0.5 rounded-full bg-[#F7F7F6] p-1 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:bg-background/50">
      <span
        aria-hidden
        style={{ left: pill.left, width: pill.width }}
        className="pointer-events-none absolute bottom-1 top-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[left,width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      />
      {tabs.map((t) => (
        <div
          key={t.id}
          ref={(el) => { refs.current[t.id] = el; }}
          role="tab"
          aria-selected={t.id === active}
          tabIndex={t.id === active ? 0 : -1}
          onClick={() => onSelect(t.id)}
          onKeyDown={(e) => e.key === "Enter" && onSelect(t.id)}
          className={`relative z-10 flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full py-1.5 pl-3 pr-1.5 text-xs transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm ${
            t.id === active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <BrandMark name={t.mark} className="size-4 shrink-0" />
          <span className="whitespace-nowrap font-medium">{t.name}</span>
          <button
            type="button"
            aria-label={`Close ${t.name}`}
            onClick={(e) => (e.stopPropagation(), onClose(t.id))}
            className="grid size-5 place-items-center rounded-full text-muted-foreground transition-colors duration-300 hover:bg-foreground/[0.08] hover:text-foreground"
          >
            <XIcon className="size-3" />
          </button>
        </div>
      ))}
    </div>
  );
}

function Editor({ file, line, onLine }: { file: File | undefined; line: number; onLine: (n: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  // Switching files blurs the code in, like focus pulling onto it.
  useEffect(() => {
    ref.current?.animate(
      [{ opacity: 0, filter: "blur(8px)", transform: "translateY(8px)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }],
      { duration: 380, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
    );
  }, [file?.id]);
  if (!file) return <p className="m-auto py-16 text-center text-xs text-muted-foreground">Open a file from the explorer</p>;
  return (
    <div ref={ref}>
      <p className="mb-2 px-1 text-[11px] text-muted-foreground sm:text-xs">{file.path.split("/").join("  ›  ")}</p>
      <pre className="font-mono text-[11px] leading-6 sm:text-xs">
        {file.code.split("\n").map((l, i) => (
          <div
            key={i}
            onClick={() => onLine(i + 1)}
            className={`flex cursor-text rounded-lg transition-colors duration-300 ${line === i + 1 ? "bg-foreground/[0.05]" : "hover:bg-foreground/[0.03]"}`}
          >
            <span className="w-8 shrink-0 select-none pr-3 text-right text-muted-foreground/60">{i + 1}</span>
            <span className="whitespace-pre text-foreground/90"><Highlight line={l} /></span>
          </div>
        ))}
      </pre>
    </div>
  );
}

const COMMANDS: Record<string, string[]> = {
  help: ["help, ls, git status, npm run dev, clear"],
  ls: ["package.json  src/"],
  "git status": ["On branch main", "nothing to commit, working tree clean"],
  "npm run dev": ["Next.js 15 ready on http://localhost:3000", "Compiled / in 84 ms"],
};

function Terminal() {
  const [lines, setLines] = useState<{ cmd?: string; out: string[] }[]>([{ out: ["Type help to see what works."] }]);
  const [value, setValue] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => { scroller.current?.scrollTo({ top: scroller.current.scrollHeight }); }, [lines]);

  const run = () => {
    const cmd = value.trim();
    setValue("");
    if (!cmd) return;
    if (cmd === "clear") return setLines([]);
    setLines((l) => [...l, { cmd, out: COMMANDS[cmd] ?? [`command not found: ${cmd}`] }]);
  };

  return (
    <div className="flex h-full flex-col font-mono text-[11px] sm:text-xs" onClick={(e) => (e.currentTarget.querySelector("input") as HTMLInputElement | null)?.focus()}>
      <div className="flex items-center justify-between px-3 pb-1 pt-2.5 font-sans text-[11px] text-muted-foreground sm:px-4 sm:text-xs">
        <span>Terminal</span>
        <span>zsh</span>
      </div>
      <div ref={scroller} className="min-h-0 flex-1 overflow-auto px-3 pb-2 leading-relaxed sm:px-4">
        {lines.map((l, i) => (
          <div key={i}>
            {l.cmd && <p className="text-foreground"><span className="text-primary">~/nexus </span>{l.cmd}</p>}
            {l.out.map((o) => <p key={o} className="text-muted-foreground">{o}</p>)}
          </div>
        ))}
        <label className="flex text-foreground">
          <span className="shrink-0 text-primary">~/nexus&nbsp;</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && run()}
            aria-label="Terminal input"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent outline-none"
          />
        </label>
      </div>
    </div>
  );
}

export default function Workspace() {
  const layout = useRef<ResizablePanelGroupHandle>(null);
  const [open, setOpen] = useState(() => new Set(["src", "app"]));
  const [tabs, setTabs] = useState<string[]>(["page", "hero"]);
  const [active, setActive] = useState("page");
  const [line, setLine] = useState(1);

  const file = FILES.find((f) => f.id === active);
  const openTabs = tabs.map((id) => FILES.find((f) => f.id === id)!);

  const openFile = (id: string) => {
    setTabs((t) => (t.includes(id) ? t : [...t, id]));
    setActive(id);
    setLine(1);
  };
  const closeTab = (id: string) => {
    const next = tabs.filter((t) => t !== id);
    setTabs(next);
    if (id === active) setActive(next[Math.max(0, tabs.indexOf(id) - 1)] ?? "");
  };
  const toggleDir = (id: string) => setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });

  // setLayout glides every panel to the new sizes, so the sidebar eases shut and open.
  const toggleSidebar = () => {
    const shown = (layout.current?.getLayout()[0] ?? 0) > 1;
    layout.current?.setLayout(shown ? [0, 100] : [26, 74]);
  };

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-medium text-foreground">nexus-studio</p>
          <button
            type="button"
            onClick={toggleSidebar}
            className={`inline-flex h-9 items-center gap-2 rounded-full bg-card px-3.5 text-xs font-medium text-foreground ${SURFACE} transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
          >
            <PanelLeftCloseIcon className="size-4" />
            Sidebar
          </button>
        </div>
        <div className="h-[460px] sm:h-[500px]">
          <ResizablePanelGroup ref={layout} direction="horizontal">
            <ResizablePanel defaultSize={26} minSize={18} maxSize={40} collapsible>
              <Explorer open={open} active={active} onToggle={toggleDir} onOpen={openFile} />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={74}>
              <ResizablePanelGroup direction="vertical">
                <ResizablePanel defaultSize={68} minSize={30}>
                  <div className="flex h-full flex-col gap-2 p-2 sm:p-3">
                    <EditorTabs tabs={openTabs} active={active} onSelect={(id) => (setActive(id), setLine(1))} onClose={closeTab} />
                    <div className="min-h-0 flex-1 overflow-auto"><Editor file={file} line={line} onLine={setLine} /></div>
                  </div>
                </ResizablePanel>
                <ResizableHandle />
                <ResizablePanel defaultSize={32} minSize={16} collapsible>
                  <Terminal />
                </ResizablePanel>
              </ResizablePanelGroup>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
        <div className="mt-3 flex items-center justify-between px-3 text-[11px] text-muted-foreground sm:text-xs">
          <span className="inline-flex items-center gap-1.5"><GitBranchIcon className="size-3.5" />main</span>
          <span>{file ? `Ln ${line}, Col 1  ·  ${file.name.endsWith("json") ? "JSON" : file.name.endsWith("css") ? "CSS" : "TypeScript"}` : "No file open"}</span>
        </div>
      </div>
    </div>
  );
}
```

## Revenue dashboard

A chart over a payments list, split vertically.

- `direction="vertical"` stacks the panels and turns the divider into a horizontal pill.

```tsx
"use client";

import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/custom/blocks/ResizableBlock";
import { BrandMark, type BrandMarkName } from "@/components/custom/ui/brand-marks";
import { useHoverPill } from "@/lib/animate";

const PAYMENTS: { name: string; method: string; mark: BrandMarkName; amount: string }[] = [
  { name: "Northwind Studio", method: "Visa 4242", mark: "visa", amount: "$1,240.00" },
  { name: "Acme Labs", method: "Mastercard 8812", mark: "mastercard", amount: "$860.00" },
  { name: "Helio Co.", method: "PayPal", mark: "paypal", amount: "$420.00" },
  { name: "Orbit Works", method: "Visa 1019", mark: "visa", amount: "$2,100.00" },
];

const POINTS = [18, 26, 22, 34, 30, 44, 40, 52, 48, 62, 58, 70];

function Chart() {
  const w = 300;
  const h = 90;
  const step = w / (POINTS.length - 1);
  const y = (v: number) => h - (v / 80) * h;
  const line = POINTS.map((v, i) => `${i === 0 ? "M" : "L"}${i * step},${y(v)}`).join(" ");
  return (
    <svg viewBox={`0 0 ${w} ${h}`} preserveAspectRatio="none" className="h-full w-full text-primary" aria-hidden>
      <defs>
        <linearGradient id="rz-area" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.22" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={`${line} L${w},${h} L0,${h} Z`} fill="url(#rz-area)" />
      <path d={line} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

function Payments() {
  const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();
  return (
    <div className="p-2.5 sm:p-3">
      <p className="mb-1 px-2 text-[11px] text-muted-foreground sm:text-xs">Recent payments</p>
      <ul {...containerProps} className="relative">
        <span ref={pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-xl bg-foreground/[0.06] opacity-0" />
        {PAYMENTS.map((p) => (
          <li key={p.name} data-pill className="relative z-10 flex items-center gap-3 rounded-xl px-2 py-1.5">
            <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
              <BrandMark name={p.mark} className="size-6" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block truncate text-xs font-medium text-foreground sm:text-sm">{p.name}</span>
              <span className="block truncate text-[11px] text-muted-foreground sm:text-xs">{p.method}</span>
            </span>
            <span className="text-xs font-medium tabular-nums text-foreground sm:text-sm">{p.amount}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <div className="h-[500px]">
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize={44} minSize={28}>
              <div className="flex h-full flex-col p-3 sm:p-4">
                <p className="text-[11px] text-muted-foreground sm:text-xs">Revenue · last 12 weeks</p>
                <div className="mt-1 flex items-baseline gap-2">
                  <p className="text-xl font-medium tabular-nums text-foreground sm:text-2xl">$48,290</p>
                  <span className="rounded-full bg-card px-2 py-0.5 text-[11px] font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06)]">+12.4%</span>
                </div>
                <div className="mt-3 min-h-0 flex-1">
                  <Chart />
                </div>
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={56} minSize={30} collapsible>
              <Payments />
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </div>
    </div>
  );
}
```

## Notes

A flat notes app: a searchable list and an editable note on one surface.

- `variant="seamless"` drops the well behind each panel and leaves one flat surface split by the grips.

```tsx
"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/custom/blocks/ResizableBlock";
import { PencilIcon, SearchIcon, StarIcon, Trash2Icon } from "@/components/custom/ui/animated-icons";
import { useActivePill, useHoverPill } from "@/lib/animate";

const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";

interface Task {
  text: string;
  done: boolean;
}
interface Note {
  id: string;
  title: string;
  date: string;
  tag: string;
  pinned: boolean;
  body: string;
  tasks: Task[];
}

const INITIAL: Note[] = [
  {
    id: "roadmap", title: "Roadmap review", date: "Today", tag: "Planning", pinned: true,
    body: "Focus the quarter on onboarding and team invites. Billing cleanup can wait until the next cycle, and the mobile app stays in beta.",
    tasks: [
      { text: "Share the draft with design", done: true },
      { text: "Book two more customer interviews", done: true },
      { text: "Decide on the Pro price", done: false },
    ],
  },
  {
    id: "interviews", title: "Customer interviews", date: "Yesterday", tag: "Research", pinned: false,
    body: "Three calls this week. Teams stall before they invite anyone, and the empty state does not explain what to do first.",
    tasks: [
      { text: "Tag the transcripts", done: true },
      { text: "Write up the invite drop-off", done: false },
    ],
  },
  {
    id: "pricing", title: "Pricing ideas", date: "Mon", tag: "Planning", pinned: false,
    body: "Keep three plans. Move the team plan to per-seat pricing and give new workspaces a 14 day trial of Pro.",
    tasks: [{ text: "Model seat pricing in the sheet", done: false }],
  },
  {
    id: "copy", title: "Onboarding copy", date: "Last week", tag: "Writing", pinned: false,
    body: "Shorter welcome message, one clear first step and a link to the sample workspace instead of a tour.",
    tasks: [
      { text: "Rewrite the welcome email", done: true },
      { text: "Review with support", done: false },
    ],
  },
];

export default function Notes() {
  const [notes, setNotes] = useState(INITIAL);
  const [selectedId, setSelectedId] = useState<string | null>("roadmap");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const pill = useHoverPill<HTMLUListElement>();
  const activePill = useActivePill();

  const visible = useMemo(
    () =>
      notes
        .filter((n) => `${n.title} ${n.body} ${n.tag}`.toLowerCase().includes(query.toLowerCase()))
        .sort((a, b) => Number(b.pinned) - Number(a.pinned)),
    [notes, query],
  );
  const note = notes.find((n) => n.id === selectedId) ?? null;
  const done = note ? note.tasks.filter((t) => t.done).length : 0;

  useEffect(() => pill.hide(), [query, notes.length]); // eslint-disable-line react-hooks/exhaustive-deps

  // The document blurs in whenever another note opens.
  const docRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    docRef.current?.animate(
      [
        { opacity: 0, filter: "blur(10px)", transform: "translateY(14px)" },
        { opacity: 1, filter: "blur(0px)", transform: "none" },
      ],
      { duration: 420, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
    );
  }, [selectedId]);

  const patch = (id: string, p: Partial<Note>) =>
    setNotes((all) => all.map((n) => (n.id === id ? { ...n, ...p } : n)));

  const create = () => {
    const id = `note-${Date.now()}`;
    setNotes((all) => [{ id, title: "Untitled note", date: "Now", tag: "Draft", pinned: false, body: "", tasks: [] }, ...all]);
    setQuery("");
    setSelectedId(id);
  };

  const remove = (id: string) => {
    const next = visible.find((n) => n.id !== id);
    setNotes((all) => all.filter((n) => n.id !== id));
    setSelectedId(next?.id ?? null);
  };

  const addTask = () => {
    if (!note || !draft.trim()) return;
    patch(note.id, { tasks: [...note.tasks, { text: draft.trim(), done: false }] });
    setDraft("");
  };

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        <div className="h-[440px] sm:h-[460px]">
          <ResizablePanelGroup direction="horizontal" variant="seamless">
            <ResizablePanel defaultSize={36} minSize={26} maxSize={50}>
              <div className={`flex h-full flex-col rounded-[1.25rem] ${WELL} p-2 sm:p-3`}>
                <div className="mb-2 flex items-center gap-2">
                  <label className={`flex h-9 min-w-0 flex-1 items-center gap-2 rounded-full bg-card ${SURFACE} px-3 text-muted-foreground transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30`}>
                    <SearchIcon className="size-4 shrink-0" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search notes"
                      className="min-w-0 flex-1 bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground sm:text-sm"
                    />
                  </label>
                  <button
                    type="button"
                    aria-label="New note"
                    title="New note"
                    onClick={create}
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <PencilIcon className="size-4" />
                  </button>
                </div>
                {visible.length === 0 ? (
                  <p className="px-3 py-10 text-center text-xs text-muted-foreground">No notes found.</p>
                ) : (
                  <ul {...pill.containerProps} className="relative min-h-0 flex-1 space-y-0.5 overflow-auto">
                    <span ref={pill.pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0" />
                    <span ref={activePill} aria-hidden className={`pointer-events-none absolute left-0 top-0 rounded-2xl bg-card opacity-0 ${SURFACE}`} />
                    {visible.map((n) => (
                      <li key={n.id} data-pill data-active={n.id === selectedId} className="relative z-10">
                        <button
                          type="button"
                          onClick={() => setSelectedId(n.id)}
                          className={`block w-full rounded-2xl px-3 py-2 text-left transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
                        >
                          <span className="flex items-center justify-between gap-2">
                            <span className="truncate text-xs font-medium text-foreground sm:text-sm">{n.title}</span>
                            <span className="flex shrink-0 items-center gap-1.5 text-[11px] text-muted-foreground">
                              {n.pinned && <StarIcon className="size-3 fill-current text-amber-500" animated={false} />}
                              {n.date}
                            </span>
                          </span>
                          <span className="mt-0.5 block truncate text-[11px] text-muted-foreground sm:text-xs">
                            {n.body || "No content yet"}
                          </span>
                          <span className={`mt-1.5 inline-block rounded-full ${WELL} px-2 py-0.5 text-[10px] text-muted-foreground`}>{n.tag}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={64} minSize={40}>
              <div ref={docRef} className="flex h-full flex-col">
                {note ? (
                  <>
                    <div className="flex items-center justify-between gap-2 px-3 pt-3 sm:px-5 sm:pt-4">
                      <span className={`rounded-full ${WELL} px-2.5 py-1 text-[11px] text-muted-foreground`}>
                        {note.tag} · edited {note.date.toLowerCase()}
                      </span>
                      <div className="flex items-center">
                        <button
                          type="button"
                          aria-label={note.pinned ? "Unpin" : "Pin"}
                          title={note.pinned ? "Unpin" : "Pin"}
                          onClick={() => patch(note.id, { pinned: !note.pinned })}
                          className="grid size-8 place-items-center rounded-full text-muted-foreground transition-[color,background-color] duration-500 hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          <StarIcon className={`size-4 ${note.pinned ? "fill-current text-amber-500" : ""}`} />
                        </button>
                        <button
                          type="button"
                          aria-label="Delete note"
                          title="Delete note"
                          onClick={() => remove(note.id)}
                          className="grid size-8 place-items-center rounded-full text-muted-foreground transition-[color,background-color] duration-500 hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          <Trash2Icon className="size-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex min-h-0 flex-1 flex-col gap-2 px-3 pt-2 sm:px-5">
                      <input
                        value={note.title}
                        onChange={(e) => patch(note.id, { title: e.target.value })}
                        aria-label="Note title"
                        className="bg-transparent text-base font-medium text-foreground outline-none sm:text-lg"
                      />
                      <textarea
                        value={note.body}
                        onChange={(e) => patch(note.id, { body: e.target.value })}
                        aria-label="Note body"
                        placeholder="Start writing"
                        className="min-h-[3.5rem] flex-1 resize-none bg-transparent text-xs leading-relaxed text-muted-foreground outline-none placeholder:text-muted-foreground/70 sm:text-sm"
                      />
                      <div className="pb-1">
                        <p className="mb-1.5 text-[11px] text-muted-foreground sm:text-xs">
                          Checklist · {done} of {note.tasks.length}
                        </p>
                        <ul className="max-h-28 space-y-0.5 overflow-auto">
                          {note.tasks.map((t, i) => (
                            <li key={i}>
                              <button
                                type="button"
                                onClick={() =>
                                  patch(note.id, { tasks: note.tasks.map((x, j) => (j === i ? { ...x, done: !x.done } : x)) })
                                }
                                className="flex w-full items-center gap-2.5 rounded-xl px-1 py-1 text-left text-xs text-foreground transition-colors duration-300 hover:bg-foreground/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
                              >
                                <span
                                  className={`grid size-4 shrink-0 place-items-center rounded-full transition-colors duration-500 ${
                                    t.done ? "bg-primary text-primary-foreground" : `${WELL} ring-1 ring-foreground/10`
                                  }`}
                                >
                                  {t.done && (
                                    <svg viewBox="0 0 12 12" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                      <path d="M2.5 6.5 5 9l4.5-5.5" />
                                    </svg>
                                  )}
                                </span>
                                <span className={t.done ? "text-muted-foreground line-through" : ""}>{t.text}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="p-2 sm:p-3">
                      <input
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && addTask()}
                        placeholder="Add a task and press Enter"
                        className={`w-full rounded-full ${WELL} px-4 py-2 text-xs text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/30 sm:text-sm`}
                      />
                    </div>
                  </>
                ) : (
                  <div className="m-auto text-center">
                    <p className="text-xs text-muted-foreground">Select a note or create a new one</p>
                  </div>
                )}
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </div>
    </div>
  );
}
```

## About Shadcn Resizable

**What it is.** `ResizablePanelGroup`, `ResizablePanel` and `ResizableHandle` compose horizontal, vertical and nested split layouts. Panels take `defaultSize`, `minSize`, `maxSize` and `collapsible`, and the group exposes `setLayout`, `getLayout` and `reset` through a ref.

**How it is built.** Dragging writes `flex-grow` straight to the panels, so there are no React re-renders while you drag. Programmatic changes (a ref call, a double-click, Enter, Home or End) glide over 0.7 s on a soft ease with a light blur. Colours come from theme tokens and `prefers-reduced-motion` shows the end state at once. The grip icon is an animated icon that ships with it.

**When to use it.** Use it for IDE panes, split previews, inbox layouts and adjustable sidebars. Give the group a bounded height, because a group fills its parent.

## For AI agents

**When to use**

- User-resizable split panes, nested layouts and collapsible sidebars

**When not to**

- Static card grids. Use [Masonry Grid](https://avaraui.com/docs/nextjs/masonry-grid) or [Glass Panel](https://avaraui.com/docs/nextjs/glass-panel)

**Agent notes**

- Named exports `ResizablePanelGroup`, `ResizablePanel`, `ResizableHandle` from `@/components/custom/blocks/ResizableBlock`
- Sizes are percentages of the group. The group needs a parent with a set height
- Ask the user whether they want `variant="cards"` (wells with gutters) or `"seamless"` (one flat surface)

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `ResizablePanelGroup` | `direction` | `"horizontal" \| "vertical"` | `"horizontal"` | Axis of the panels and of every handle inside. |
| `ResizablePanelGroup` | `variant` | `"cards" \| "seamless"` | `"cards"` | Soft wells with gutters, or one flat surface. Nested groups inherit it. |
| `ResizablePanelGroup` | `onLayout` | `(sizes: number[]) => void` | none | Called when a drag, key press or ref call settles. |
| `ResizablePanelGroup` | `ref` | `ResizablePanelGroupHandle` | none | `getLayout()`, `setLayout(sizes)` and `reset()`. |
| `ResizablePanel` | `defaultSize` | `number` | `50` | Starting size as a percentage of the group. |
| `ResizablePanel` | `minSize` | `number` | `0` (`10` if collapsible) | Smallest size, as a percentage. |
| `ResizablePanel` | `maxSize` | `number` | `100` | Largest size, as a percentage. |
| `ResizablePanel` | `collapsible` | `boolean` | `false` | Snaps shut when dragged past half of `minSize`. |
| `ResizablePanel` | `collapsedSize` | `number` | `0` | Size a collapsed panel rests at. |
| `ResizableHandle` | `withHandle` | `boolean` | `false` | Raises a grip chip on the divider. |
| All | `className` | `string` | none | Merged last, so it overrides the variant's classes. |

## Works with other components

- Put [Vertical Tabs](https://avaraui.com/docs/nextjs/vertical-tabs) in a panel for open files, as the Inbox example does.
- Use [Scroll Area](https://avaraui.com/docs/nextjs/scroll-area) inside a panel that holds long content.
- Pick [Drawer](https://avaraui.com/docs/nextjs/drawer) instead when a side panel should overlay the page, not share it.

## How do I make a resizable split layout in React?

Wrap panels in a `ResizablePanelGroup`, put a `ResizableHandle` between each pair and give the group a parent with a height. Set `direction` on the group and a `defaultSize` percentage on each panel.

## How do I make a panel collapse?

Add `collapsible` to the panel and give it a `minSize`. Dragging past half of `minSize` snaps it shut, dragging back past that point opens it, and Enter on the handle toggles it.

## How do I change the layout from code?

Hold a `ref` of type `ResizablePanelGroupHandle` and call `setLayout([24, 76])`, one number per panel. The panels glide there instead of jumping. `reset()` returns to every `defaultSize`, and `onLayout` reports the final sizes.

## Does Resizable support keyboard resizing?

Yes. Each handle is a focusable `role="separator"` with `aria-valuenow`. Arrow keys move 2%, Shift plus an arrow moves 10%, Home and End go to the limits and Enter toggles a collapsible neighbour. Double-click resets the two panels beside it.

## Why does dragging stay smooth?

A drag writes `flex-grow` directly on the panel elements through pointer capture, so React never re-renders. The only dependency is the bundled animated grip icon, and there are no `next/*` imports, so it also runs in Vite.

---

Live previews and every example: https://avaraui.com/docs/nextjs/resizable
