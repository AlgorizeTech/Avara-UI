---
title: "Shadcn Modal"
description: "Shadcn Modal. A controlled modal that grows out of the button that opened it, with `standard`, `confirmation`, `form`, `fullscreen`."
url: https://avaraui.com/docs/nextjs/modal
---

# Shadcn Modal

A controlled modal that grows out of the button that opened it, with `standard`, `confirmation`, `form`, `fullscreen`, `glass` and `liquid-glass` presets, and becomes a draggable bottom sheet on phones.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/modal.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/modal
```

## Standard

A release prompt with a status chip, a short change list and two buttons.

- Pass `variant="standard"` for a title with a status chip, a description, with your content in between and the buttons below.

```tsx
"use client";

import { Modal } from "@/components/custom/blocks/ModalBlock";
import { FileTextIcon, SearchIcon, ShieldCheckIcon } from "@/components/custom/ui/animated-icons";
import { useRef, useState } from "react";

const CHANGES = [
  { icon: <SearchIcon />, title: "Search is 3× faster", note: "Results appear as you type, across every project." },
  { icon: <FileTextIcon />, title: "A rebuilt file viewer", note: "Open PDFs, sheets and images without leaving the page." },
  { icon: <ShieldCheckIcon />, title: "Two security fixes", note: "Patches for session handling and link previews." },
];

/** A product update prompt, as it appears when a new release is ready. */
export default function UpdateModal() {
  const [open, setOpen] = useState(false);
  const [installed, setInstalled] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <div className="flex min-h-[520px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="flex w-full max-w-xl flex-col gap-4 rounded-[1.75rem] bg-card p-3 pl-6 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 py-2">
          <p className="text-sm font-semibold text-foreground">Orbit 2.4.0</p>
          <p className="text-xs text-muted-foreground">
            {installed ? "Installed. You are up to date." : "A new version is ready to install."}
          </p>
        </div>
        <button
          ref={trigger}
          type="button"
          onClick={() => setOpen(true)}
          className="h-11 shrink-0 cursor-pointer rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98]"
        >
          {installed ? "View release notes" : "See what’s new"}
        </button>
      </div>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        triggerRef={trigger}
        variant="standard"
        badge="v2.4.0 Live"
        title="Orbit 2.4 is ready to install"
        description="Installing takes about a minute and keeps all your work."
        cancelText="Remind me later"
        confirmText={installed ? "Done" : "Install now"}
        onConfirm={() => {
          setInstalled(true);
          setOpen(false);
        }}
      >
        {CHANGES.map((change) => (
          <div key={change.title} className="flex items-center gap-3 rounded-2xl px-2 py-1.5">
            <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[#F7F7F6] text-muted-foreground dark:bg-background/50 [&_svg]:size-[18px]">
              {change.icon}
            </span>
            <div className="min-w-0">
              <p className="text-sm font-medium text-foreground">{change.title}</p>
              <p className="text-xs text-muted-foreground">{change.note}</p>
            </div>
          </div>
        ))}
      </Modal>
    </div>
  );
}
```

## Form

Invite a teammate: validated email, a role picker and a note.

- Pass `variant="form"` to get the header and footer with your fields as children. Keep the modal open from onConfirm until the form is valid.

```tsx
"use client";

import { Modal } from "@/components/custom/blocks/ModalBlock";
import { UserPlusIcon } from "@/components/custom/ui/animated-icons";
import { useHoverPill } from "@/lib/animate";
import { useRef, useState } from "react";

const ROLES = [
  { id: "Viewer", note: "Can read and comment" },
  { id: "Editor", note: "Can change projects" },
  { id: "Admin", note: "Manages people and billing" },
] as const;

const FIELD =
  "w-full bg-[#F7F7F6] px-4 text-sm text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/30 dark:bg-background/50";

/** Inviting a teammate: an email, a role and an optional note. */
export default function InviteModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<(typeof ROLES)[number]["id"]>("Editor");
  const index = ROLES.findIndex((r) => r.id === role);
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const [error, setError] = useState("");
  const [sent, setSent] = useState<string | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const send = () => {
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter a work email, like maya@orbit.co.");
      return;
    }
    setSent(email);
    setEmail("");
    setError("");
    setOpen(false);
  };

  const onRoleKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    setRole(ROLES[(index + step + ROLES.length) % ROLES.length].id);
  };

  return (
    <div className="flex min-h-[560px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="flex w-full max-w-xl flex-col items-center gap-4 text-center">
        <button
          ref={trigger}
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98]"
        >
          <UserPlusIcon className="size-4" /> Invite teammate
        </button>
        <p className="h-4 text-xs text-muted-foreground" aria-live="polite">
          {sent ? `Invite sent to ${sent}.` : "Orbit has 9 members."}
        </p>
      </div>

      <Modal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setError("");
        }}
        triggerRef={trigger}
        variant="form"
        title="Invite a teammate"
        description="They get an email with a link to join Orbit."
        cancelText="Cancel"
        confirmText="Send invite"
        onConfirm={send}
      >
        <label className="grid gap-1.5">
          <span className="px-2 text-xs text-muted-foreground">Work email</span>
          <input
            data-autofocus
            type="email"
            autoComplete="off"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="maya@orbit.co"
            aria-invalid={Boolean(error)}
            className={`${FIELD} h-11 rounded-full`}
          />
          {error && (
            <span role="alert" className="px-2 text-xs text-destructive">
              {error}
            </span>
          )}
        </label>

        <div className="grid gap-1.5">
          <span className="px-2 text-xs text-muted-foreground">Role</span>
          <div
            role="radiogroup"
            aria-label="Role"
            onKeyDown={onRoleKey}
            {...containerProps}
            className="relative grid w-full grid-cols-3 rounded-full bg-[#F7F7F6] p-1 dark:bg-background/50"
          >
            <span
              ref={pillRef}
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
            />
            <span
              aria-hidden
              style={{ transform: `translateX(${index * 100}%)` }}
              className="pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            />
            {ROLES.map((r) => {
              const active = r.id === role;
              return (
                <button
                  key={r.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  tabIndex={active ? 0 : -1}
                  data-pill
                  onClick={() => setRole(r.id)}
                  className={`relative z-10 h-9 cursor-pointer rounded-full text-sm font-medium transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {r.id}
                </button>
              );
            })}
          </div>
          <p className="px-2 text-xs text-muted-foreground">{ROLES[index].note}</p>
        </div>

        <label className="grid gap-1.5">
          <span className="px-2 text-xs text-muted-foreground">Note (optional)</span>
          <textarea rows={3} placeholder="Welcome aboard! Start with the Q3 launch board." className={`${FIELD} resize-none rounded-[1.25rem] py-3`} />
        </label>
      </Modal>
    </div>
  );
}
```

## Confirmation

Remove a person from a list. The modal grows out of the row's own button.

- Pass `variant="confirmation"` for a centred destructive prompt with a danger icon and no X. Point triggerRef at whichever button was pressed.

```tsx
"use client";

import { Modal } from "@/components/custom/blocks/ModalBlock";
import { Trash2Icon } from "@/components/custom/ui/animated-icons";
import { useRef, useState } from "react";

type Member = { name: string; role: string; projects: number };

const TEAM: Member[] = [
  { name: "Maya Chen", role: "Owner", projects: 24 },
  { name: "Daniel Ortiz", role: "Editor", projects: 12 },
  { name: "Priya Nair", role: "Viewer", projects: 5 },
];

/** A stable colour per name, so a person keeps their face everywhere. */
const hue = (name: string) => [...name].reduce((sum, ch) => sum * 31 + ch.charCodeAt(0), 7) % 360;
const initials = (name: string) => name.split(" ").map((part) => part[0]).join("");

/** Removing a person from a team: a destructive confirm that grows out of the row's own button. */
export default function RemoveMemberModal() {
  const [team, setTeam] = useState(TEAM);
  const [target, setTarget] = useState<Member | null>(null);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLElement | null>(null);
  const removed = useRef(false);

  // Stand-in for your own request. The modal holds until it settles, then shows "Deleted".
  const removeMember = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    removed.current = true;
  };

  // The row leaves once the modal has shrunk back into its button.
  const close = () => {
    setOpen(false);
    if (!removed.current) return;
    removed.current = false;
    setTimeout(() => setTeam((list) => list.filter((m) => m.name !== target?.name)), 500);
  };

  const ask = (member: Member, button: HTMLElement) => {
    trigger.current = button;
    setTarget(member);
    setOpen(true);
  };

  return (
    <div className="flex min-h-[520px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-xl rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
        <p className="px-3 pb-1 pt-2 text-xs text-muted-foreground">Members · {team.length}</p>
        {team.map((member) => (
          <div
            key={member.name}
            className="flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted/50"
          >
            <span
              aria-hidden
              className="grid size-10 shrink-0 place-items-center rounded-full text-xs font-semibold text-white"
              style={{ background: `oklch(0.62 0.15 ${hue(member.name)})` }}
            >
              {initials(member.name)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{member.name}</p>
              <p className="text-xs text-muted-foreground">
                {member.role} · {member.projects} projects
              </p>
            </div>
            {member.role !== "Owner" && (
              <button
                type="button"
                aria-label={`Remove ${member.name}`}
                onClick={(e) => ask(member, e.currentTarget)}
                className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-[#F7F7F6] text-muted-foreground transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-destructive/10 hover:text-destructive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] dark:bg-background/50"
              >
                <Trash2Icon className="size-4" />
              </button>
            )}
          </div>
        ))}
        {team.length < TEAM.length && (
          <button
            type="button"
            onClick={() => setTeam(TEAM)}
            className="mt-1 h-11 w-full cursor-pointer rounded-full bg-[#F7F7F6] text-sm font-medium text-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70"
          >
            Restore the team
          </button>
        )}
      </div>

      <Modal
        isOpen={open}
        onClose={close}
        triggerRef={trigger}
        variant="confirmation"
        title={`Remove ${target?.name ?? "member"}?`}
        description={`${target?.name.split(" ")[0] ?? "They"} loses access to ${target?.projects ?? 0} projects right away. Their files and comments stay with the team.`}
        cancelText="Keep member"
        confirmText="Remove"
        onConfirm={removeMember}
      />
    </div>
  );
}
```

## Fullscreen

A wide settings sheet with two columns and a delete action on the left of the footer.

- Pass `variant="fullscreen"` for the widest panel, with deleteText on the left of the footer.

```tsx
"use client";

import { Modal } from "@/components/custom/blocks/ModalBlock";
import { SettingsIcon } from "@/components/custom/ui/animated-icons";
import { useRef, useState } from "react";

const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const FIELD =
  "h-11 w-full rounded-full bg-[#F7F7F6] px-4 text-sm text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/30 dark:bg-background/50";

/** A round switch: a track and one card-coloured knob that glides across. */
function Switch({ label, defaultChecked = false }: { label: string; defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => setOn((value) => !value)}
      className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${SETTLE} ${
        on ? "bg-primary" : "bg-foreground/15"
      }`}
    >
      <span
        className={`absolute left-0.5 top-0.5 size-5 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.18)] transition-transform duration-500 ${SETTLE} ${
          on ? "translate-x-5" : ""
        }`}
      />
    </button>
  );
}

function Row({ label, note, children }: { label: string; note: string; children: React.ReactNode }) {
  return (
    <div className={`flex items-center justify-between gap-4 rounded-2xl px-2 py-2 transition-colors duration-500 hover:bg-muted/50 ${SETTLE}`}>
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{note}</p>
      </div>
      {children}
    </div>
  );
}

/** A wide settings sheet: two columns, a pinned header and a footer with a delete on the left. */
export default function ProjectSettingsModal() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [name, setName] = useState("Q3 launch");
  const trigger = useRef<HTMLButtonElement>(null);
  const removed = useRef(false);

  // Stand-in for your own request. The modal holds until it settles, then shows "Deleted".
  const deleteProject = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    removed.current = true;
  };

  const close = () => {
    setOpen(false);
    if (removed.current) setDeleted(true);
  };

  return (
    <div className="flex min-h-[600px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="flex w-full max-w-xl flex-col gap-4 rounded-[1.75rem] bg-card p-3 pl-6 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 py-2">
          <p className={`text-sm font-semibold text-foreground ${deleted ? "line-through opacity-55" : ""}`}>{name}</p>
          <p className="text-xs text-muted-foreground">{deleted ? "Project deleted" : "14 files · updated 2 hours ago"}</p>
        </div>
        <button
          ref={trigger}
          type="button"
          disabled={deleted}
          onClick={() => setOpen(true)}
          className={`inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#F7F7F6] px-6 text-sm font-medium text-foreground transition-[background-color,transform] duration-500 hover:bg-[#EFEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55 dark:bg-background/50 dark:hover:bg-background/70 ${SETTLE}`}
        >
          <SettingsIcon className="size-4" /> Project settings
        </button>
      </div>

      <Modal
        isOpen={open}
        onClose={close}
        triggerRef={trigger}
        variant="fullscreen"
        title="Project settings"
        description="Changes apply to everyone on the project."
        deleteText="Delete project"
        cancelText="Discard changes"
        confirmText="Save changes"
        onConfirm={() => setOpen(false)}
        onDelete={deleteProject}
      >
        <div className="grid gap-8 py-2 md:grid-cols-2">
          <div className="grid content-start gap-3">
            <p className="px-2 text-xs text-muted-foreground">General</p>
            <label className="grid gap-1.5">
              <span className="px-2 text-sm font-medium text-foreground">Project name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} className={FIELD} />
            </label>
            <label className="grid gap-1.5">
              <span className="px-2 text-sm font-medium text-foreground">Address</span>
              <span className="flex h-11 items-center rounded-full bg-[#F7F7F6] pl-4 text-sm text-muted-foreground focus-within:ring-2 focus-within:ring-ring/30 dark:bg-background/50">
                orbit.co/
                <input defaultValue="q3-launch" className="h-full min-w-0 flex-1 bg-transparent pr-4 text-foreground outline-none" />
              </span>
            </label>
            <label className="grid gap-1.5">
              <span className="px-2 text-sm font-medium text-foreground">Description</span>
              <textarea
                rows={3}
                defaultValue="Everything for the September launch: copy, assets and the rollout checklist."
                className="w-full resize-none rounded-[1.25rem] bg-[#F7F7F6] px-4 py-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/30 dark:bg-background/50"
              />
            </label>
          </div>

          <div className="grid content-start gap-1">
            <p className="px-2 pb-2 text-xs text-muted-foreground">Access and security</p>
            <Row label="Require two-step sign-in" note="Everyone confirms with an app code.">
              <Switch label="Require two-step sign-in" defaultChecked />
            </Row>
            <Row label="Share by link" note="Anyone with the link can view.">
              <Switch label="Share by link" />
            </Row>
            <Row label="Keep an audit log" note="Record every edit for 90 days.">
              <Switch label="Keep an audit log" defaultChecked />
            </Row>
            <Row label="Email me about changes" note="A daily digest, never per edit.">
              <Switch label="Email me about changes" defaultChecked />
            </Row>
          </div>
        </div>
      </Modal>
    </div>
  );
}
```

## Glass

Frosted glass over a photo, with a storage meter that fills in once the panel lands.

- Pass `variant="glass"` for a translucent, blurred panel that lets the page show through.

```tsx
"use client";

import { Modal } from "@/components/custom/blocks/ModalBlock";
import { CloudIcon } from "@/components/custom/ui/animated-icons";
import { useEffect, useRef, useState } from "react";

const PHOTO =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg";

const USAGE = [
  { label: "Photos", gb: 9.1, bar: "bg-primary" },
  { label: "Documents", gb: 3.6, bar: "bg-emerald-500" },
  { label: "Other", gb: 2.5, bar: "bg-foreground/30" },
];
const TOTAL = 16;
const USED = USAGE.reduce((sum, part) => sum + part.gb, 0);

/** A frosted-glass warning over a photo: storage is nearly full. */
export default function StorageModal() {
  const [open, setOpen] = useState(false);
  const [filled, setFilled] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  // The meter fills in once the panel has landed.
  useEffect(() => {
    if (!open) return setFilled(false);
    const timer = setTimeout(() => setFilled(true), 650);
    return () => clearTimeout(timer);
  }, [open]);

  return (
    <div className="relative flex min-h-[560px] w-full items-center justify-center overflow-hidden p-4 sm:p-6 md:p-8">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${PHOTO}")` }} />
      <div className="absolute inset-0 bg-black/25" />
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        className="relative inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-card/85 px-6 text-sm font-medium text-foreground shadow-[0_12px_32px_-16px_rgba(0,0,0,0.4)] backdrop-blur-md transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-card focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98]"
      >
        <CloudIcon className="size-4" /> Storage 95% full
      </button>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        triggerRef={trigger}
        variant="glass"
        badge="Almost full"
        title="Your storage is nearly full"
        description="New uploads will pause at 16 GB. Free up space or upgrade to keep syncing."
        cancelText="Free up space"
        confirmText="Upgrade to 2 TB"
      >
        <div className="rounded-[1.25rem] bg-foreground/[0.04] p-4">
          <div className="flex items-baseline justify-between">
            <p className="text-sm font-medium text-foreground">{USED.toFixed(1)} GB used</p>
            <p className="text-xs text-muted-foreground">of {TOTAL} GB</p>
          </div>
          <div className="mt-3 flex h-2 gap-0.5 overflow-hidden rounded-full bg-foreground/10">
            {USAGE.map((part) => (
              <span
                key={part.label}
                className={`h-full rounded-full transition-[width] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${part.bar}`}
                style={{ width: filled ? `${(part.gb / TOTAL) * 100}%` : "0%" }}
              />
            ))}
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1">
            {USAGE.map((part) => (
              <span key={part.label} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className={`size-1.5 rounded-full ${part.bar}`} />
                {part.label} · {part.gb} GB
              </span>
            ))}
          </div>
        </div>
      </Modal>
    </div>
  );
}
```

## Liquid Glass

An upgrade offer on refracted glass, with the photo bent behind the panel.

- Pass `variant="liquid-glass"` for real liquid glass refraction behind white text.

```tsx
"use client";

import { Modal } from "@/components/custom/blocks/ModalBlock";
import { CheckIcon, SparklesIcon } from "@/components/custom/ui/animated-icons";
import { useRef, useState } from "react";

const PHOTO =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg";

const PERKS = ["Unlimited projects and guests", "Version history for 1 year", "Priority support within 2 hours"];

/** An upgrade offer on real liquid glass: the photo refracts behind the panel. */
export default function UpgradeModal() {
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);

  return (
    <div className="relative flex min-h-[560px] w-full items-center justify-center overflow-hidden p-4 sm:p-6 md:p-8">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url("${PHOTO}")` }} />
      <div className="absolute inset-0 bg-black/25" />
      <button
        ref={trigger}
        type="button"
        onClick={() => setOpen(true)}
        className="relative inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-white/20 px-6 text-sm font-medium text-white shadow-[0_12px_32px_-16px_rgba(0,0,0,0.5)] backdrop-blur-md transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-white/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.98]"
      >
        <SparklesIcon className="size-4" /> {started ? "Trial started" : "Try Orbit Pro"}
      </button>

      <Modal
        isOpen={open}
        onClose={() => setOpen(false)}
        triggerRef={trigger}
        variant="liquid-glass"
        badge="Limited offer"
        title="Orbit Pro, free for 14 days"
        description="No card needed. Keep what you build if you decide to stay."
        cancelText="Not now"
        confirmText="Start free trial"
        onConfirm={() => {
          setStarted(true);
          setOpen(false);
        }}
      >
        {PERKS.map((perk) => (
          <div key={perk} className="flex items-center gap-3 px-2 py-1 text-sm text-white">
            <span className="grid size-6 shrink-0 place-items-center rounded-full bg-white/20">
              <CheckIcon className="size-3.5" />
            </span>
            {perk}
          </div>
        ))}
      </Modal>
    </div>
  );
}
```

## About Shadcn Modal

**What it is.** `Modal` is a preset-driven modal dialog supporting `standard`, `confirmation`, `form`, `fullscreen`, `glass`, and `liquid-glass` layouts, plus a `custom` mode, alongside `ModalHeader`, `ModalBody`, and `ModalFooter` subcomponents for custom compositions.

**How it is built.** It is a preset layer over [Dialog](https://avaraui.com/docs/nextjs/dialog), so it shares its motion: pass `triggerRef` and a drop of the panel leaves your button, swells into the modal and shrinks back on close; without one the panel blurs up from below. It closes on `Escape`, the X or a backdrop click, moves focus in and back to the trigger, and becomes a bottom sheet under 640 px. The open state is yours: `isOpen` and `onClose`. Icons are animated Lucide icons from `ui/animated-icons`.

**When to use it.** Use `Modal` when you want ready-made layout presets (`confirmation`, `form`, `fullscreen`, `liquid-glass`). For raw composable primitives with your own markup, use [Dialog](https://avaraui.com/docs/nextjs/dialog).

## For AI agents

**When to use**

- Opinionated modal presets (`standard`, `confirmation`, `form`, `fullscreen`, `glass`, `liquid-glass`) with built-in header/footer action wiring
- Custom modal compositions using `ModalHeader`, `ModalBody`, and `ModalFooter`

**When not to use**

- Bare composable dialog primitives: use [Dialog](https://avaraui.com/docs/nextjs/dialog)
- Edge-anchored slide-over sheets: use [Drawer](https://avaraui.com/docs/nextjs/drawer)

**Agent notes**

- Named exports from `@/components/custom/blocks/ModalBlock`: `Modal`, `ModalHeader`, `ModalBody`, `ModalFooter`, plus the `ModalProps` and `ModalVariant` types. There is no trigger component; keep `isOpen` in your own state and call `setIsOpen(false)` from `onClose`.
- Pass `triggerRef` (a ref to your own button) so the modal grows out of it. Without it the panel still opens, but with a blur-and-rise instead of the drop.
- Pass `variant` + `title` + `description` + action labels for zero-boilerplate modals. With no `variant` and none of `title`, `description`, `confirmText` or `cancelText`, the modal is `custom` and renders only your children, so compose `ModalHeader`/`ModalBody`/`ModalFooter` yourself.
- `confirmText`, `cancelText` and `deleteText` buttons close the modal by default. Pass `onConfirm`, `onCancel` or `onDelete` to run your own handler instead; the modal then stays open until your handler sets `isOpen` to `false`, which is how a form refuses to close on invalid input.
- The `title` is rendered in the dialog's labelled heading, so a plain string needs nothing extra; pass `ariaLabel` only for a `custom` modal with no heading.

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `Modal` | `isOpen` | `boolean` | required | The open state. Modal is fully controlled — it never holds this itself, so the same modal can be driven by a button, a route or the end of an async call. |
| `Modal` | `onClose` | `() => void` | required | Called when the user asks to close, by the built-in X, the `Escape` key, a backdrop click, or a button with no handler of its own. Set `isOpen` to `false` here; the exit animation then plays. |
| `Modal` | `variant` | `"standard" \| "confirmation" \| "form" \| "fullscreen" \| "glass" \| "liquid-glass" \| "custom"` | Derived | Pre-configured design variant. When omitted it is `"standard"` if you pass `title`, `description`, `confirmText` or `cancelText`, and `"custom"` (children only) otherwise. |
| `Modal` | `title` | `React.ReactNode` | `undefined` | Dialog headline or title. |
| `Modal` | `description` | `React.ReactNode` | `undefined` | Body copy or subtitle text. |
| `Modal` | `badge` | `React.ReactNode` | `undefined` | A status chip beside the title. A long title is cut with an ellipsis so the chip stays visible. |
| `Modal` | `icon` | `React.ReactNode` | `undefined` | Replaces the warning icon of a `confirmation` modal. Other variants start with the title and show no icon. |
| `Modal` | `confirmText` | `string` | `undefined` | Label for the primary confirmation button. |
| `Modal` | `cancelText` | `string` | `undefined` | Label for the secondary cancel/dismiss button. |
| `Modal` | `deleteText` | `string` | `undefined` | Label for destructive action button in fullscreen variant. |
| `Modal` | `onConfirm` | `() => void` | `undefined` | Callback when the confirm button is clicked. Defaults to closing the modal. |
| `Modal` | `onCancel` | `() => void` | `undefined` | Callback when the cancel button is clicked. Defaults to closing the modal. |
| `Modal` | `triggerRef` | `React.MutableRefObject<HTMLElement \| null>` | `undefined` | The button the modal grows out of and returns to. Set `ref.current` to the pressed button when several things can open the same modal. |
| `Modal` | `contentClassName` | `string` | `undefined` | Classes for the panel, merged with the variant's own. Use `sm:max-w-*` to change the width of a `custom` modal. |
| `Modal` | `hideCloseButton` | `boolean` | `false` | Removes the round X (on by default for `confirmation`). |
| `Modal` | `onDelete` | `() => void` | `undefined` | Callback when the delete button is clicked. Defaults to closing the modal. |
| `Modal` | `ariaLabel` | `string` | `undefined` | Labels a `custom` modal that has no heading. |
| `ModalHeader` | `title` | `React.ReactNode` | `undefined` | Heading for the header. A string is wrapped in an `h2`. The header also supplies the dialog's accessible name. |
| `ModalHeader / Body / Footer` | `children` | `React.ReactNode` | `undefined` | Optional subcomponents for building completely custom modal layouts. |

## Works with other components

- Pair `variant="form"` with [Input](https://avaraui.com/docs/nextjs/input) and [Select](https://avaraui.com/docs/nextjs/select) children.
- Use [Dialog](https://avaraui.com/docs/nextjs/dialog) when you want unstyled/minimal composable primitives, or [Drawer](https://avaraui.com/docs/nextjs/drawer) for slide-in panels.
- Use a destructive [Button](https://avaraui.com/docs/nextjs/button) or [Action Button](https://avaraui.com/docs/nextjs/action-buttons) to open a `confirmation` modal.

## When should I use Modal vs Dialog?

Use `Modal` when you want built-in layout presets (`confirmation`, `form`, `fullscreen`, `glass`, `liquid-glass`) with pre-wired header and footer buttons driven by props. Use [Dialog](https://avaraui.com/docs/nextjs/dialog) when you want raw composable primitives (`DialogHeader`, `DialogContent`, `DialogFooter`) and your own markup.

## How do I open and close a Modal?

`Modal` is fully controlled. Keep a boolean in state, pass it as `isOpen`, and set it to `false` inside `onClose`. `onClose` fires as soon as the user asks to close (the X, `Escape`, a backdrop click), and the exit animation plays once `isOpen` is `false`. Open it from any event by setting the state to `true`.

## How do I build a delete confirmation with Modal?

Set `variant="confirmation"` with a `title` and `description`. It shows a red icon with Cancel and Delete buttons, which you can relabel with `cancelText` and `confirmText`. The X is hidden for this variant. Run the deletion in `onConfirm`, then set `isOpen` to `false`.

## Does Modal trap focus or announce itself to screen readers?

It inherits both from [Dialog](https://avaraui.com/docs/nextjs/dialog). The panel has `role="dialog"` and `aria-modal="true"`, focus moves into it on open and returns to the trigger on close, `Escape` closes it, and the first element marked `data-autofocus` gets focus when you have one.

## Does the liquid-glass Modal variant load an external image?

Yes. The `liquid-glass` variant draws a Cloudinary photo behind an SVG displacement filter inside the panel, and only while that variant is open. For a self-hosted setup, replace the `PHOTO` URL at the top of `ModalBlock.tsx`. Other variants load no image.

## How does the modal grow out of my button?

Hold a ref on the button, pass it as `triggerRef` and give the button a corner radius (`rounded-full` or a fixed one). On open, a drop of the panel's surface leaves that button and swells into the modal; on close it shrinks back. If several buttons can open one modal, set `triggerRef.current` to the pressed one before setting `isOpen` to `true`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/modal
