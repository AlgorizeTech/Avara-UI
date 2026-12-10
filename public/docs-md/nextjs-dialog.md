---
title: "Shadcn Dialog"
description: "A centred dialog that grows out of the button that opened it, and becomes a draggable bottom sheet on phones. Free shadcn/ui Dialog component."
url: https://avaraui.com/docs/nextjs/dialog
---

# Shadcn Dialog

A centred dialog that grows out of the button that opened it, and becomes a draggable bottom sheet on phones.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/dialog.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/dialog
```

## Delete workspace

A danger zone with a typed confirmation. The dialog stays up while the request runs.

- `variant="danger"` on `DialogTrigger` and `DialogClose` makes the destructive button red.
- `tone="danger"` on `DialogHeader` tints the icon well.
- `onOpenChange` also fires on Escape and a veil click, so refuse it there while work is in flight.

```tsx
"use client";

import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/custom/blocks/DialogBlock";
import { TriangleAlertIcon, Trash2Icon } from "@/components/custom/ui/animated-icons";
import { useState } from "react";

const WORKSPACE = "orbit";

const FIELD =
  "h-11 w-full rounded-full bg-[#F7F7F6] px-4 text-sm text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring dark:bg-background/50";

/** A danger zone, as it sits at the bottom of a settings page. */
export default function DeleteWorkspace() {
  const [open, setOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);

  // Stand-in for your own request.
  const deleteWorkspace = () => new Promise((resolve) => setTimeout(resolve, 1100));

  const confirm = async () => {
    setDeleting(true);
    await deleteWorkspace();
    setDeleting(false);
    setOpen(false);
  };

  return (
    <div className="flex min-h-[460px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="flex w-full max-w-xl flex-col gap-4 rounded-full bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:flex-row sm:items-center sm:justify-between pl-6">
        <div className="min-w-0">
          <h3 className="text-sm font-semibold text-foreground">Delete this workspace</h3>
        </div>

        {/* Reset the field on the way out, so reopening never starts half confirmed. */}
        <Dialog
          open={open}
          onOpenChange={(next) => {
            if (deleting) return;
            setOpen(next);
            if (!next) setTyped("");
          }}
        >
          <DialogTrigger variant="danger" className="shrink-0" aria-label="Delete workspace">
            <Trash2Icon className="size-4" /> <span className="hidden sm:inline">Delete workspace</span>
          </DialogTrigger>

          <DialogContent size="sm" closeButton={false}>
            <DialogHeader icon={<TriangleAlertIcon />} tone="danger">
              <DialogTitle>Delete Orbit?</DialogTitle>
              <DialogDescription>
                All 24 projects, 1,208 files and 9 members lose access immediately. This can’t be undone.
              </DialogDescription>
            </DialogHeader>

            <DialogBody className="grid gap-2">
              <label htmlFor="confirm-name" className="text-sm text-foreground">
                Type <span className="font-semibold">{WORKSPACE}</span> to confirm
              </label>
              <input
                id="confirm-name"
                data-autofocus
                autoComplete="off"
                value={typed}
                disabled={deleting}
                onChange={(e) => setTyped(e.target.value)}
                placeholder={WORKSPACE}
                className={FIELD}
              />
            </DialogBody>

            <DialogFooter>
              <DialogClose disabled={deleting}>Cancel</DialogClose>
              <DialogClose
                variant="danger"
                disabled={deleting || typed !== WORKSPACE}
                onClick={(e) => {
                  e.preventDefault(); // stay open while the request runs
                  confirm();
                }}
              >
                {deleting ? "Deleting…" : "Delete workspace"}
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
```

## Share

Invite by email and see who has access. One highlight slides to the row under the pointer.

- `data-autofocus` on a field says where focus lands when the dialog opens.
- `onClick` with `e.preventDefault()` on `DialogClose` keeps the dialog open, here to show "Link copied".

```tsx
"use client";

import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/custom/blocks/DialogBlock";
import { CheckIcon, Link2Icon, SendIcon, UsersIcon } from "@/components/custom/ui/animated-icons";
import { blurIn, useHoverPill } from "@/lib/animate";
import { useEffect, useRef, useState } from "react";

type Person = { name: string; email: string; role: string; pending?: boolean };

const PEOPLE: Person[] = [
  { name: "Maya Chen", email: "maya@orbit.co", role: "Owner" },
  { name: "Daniel Ortiz", email: "daniel@orbit.co", role: "Editor" },
  { name: "Priya Nair", email: "priya@orbit.co", role: "Viewer" },
];

/** A stable colour per name, so a person keeps their face everywhere. */
const hue = (name: string) => [...name].reduce((sum, ch) => sum * 31 + ch.charCodeAt(0), 7) % 360;

const initials = (name: string) =>
  name
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

function Face({ person }: { person: Person }) {
  return (
    <span
      data-arrive=""
      aria-hidden
      style={person.pending ? undefined : { background: `oklch(0.62 0.15 ${hue(person.name)})` }}
      className={
        person.pending
          ? "grid size-9 shrink-0 place-items-center rounded-full border border-dashed border-muted-foreground/50 text-xs font-medium text-muted-foreground"
          : "grid size-9 shrink-0 place-items-center rounded-full text-xs font-medium text-white"
      }
    >
      {initials(person.name)}
    </span>
  );
}

export default function ShareDialog() {
  const [people, setPeople] = useState(PEOPLE);
  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);
  const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();
  const list = useRef<HTMLUListElement>(null);
  const added = useRef(false);

  // A new invite blurs in like everything else that arrives.
  useEffect(() => {
    if (!added.current) return;
    added.current = false;
    const row = list.current?.querySelector<HTMLElement>("[data-new]");
    if (row) blurIn(Array.from(row.querySelectorAll<HTMLElement>("[data-arrive]")), 55);
  }, [people]);

  const invite = (e: React.FormEvent) => {
    e.preventDefault();
    const address = email.trim();
    if (!address || people.some((p) => p.email === address)) return;
    added.current = true;
    setPeople((current) => [...current, { name: address.split("@")[0], email: address, role: "Invited", pending: true }]);
    setEmail("");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText("https://orbit.co/p/redesign");
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex min-h-[620px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <Dialog>
        <DialogTrigger>
          <UsersIcon className="size-4" /> Share
        </DialogTrigger>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share Orbit redesign</DialogTitle>
            <DialogDescription>Invite people by email, or copy the link for your team.</DialogDescription>
          </DialogHeader>

          <DialogBody>
            <form
              onSubmit={invite}
              className="flex items-center gap-1 rounded-full bg-[#F7F7F6] p-1 focus-within:ring-2 focus-within:ring-ring dark:bg-background/50"
            >
              <input
                data-autofocus
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Add people by email"
                aria-label="Email address"
                className="h-9 min-w-0 flex-1 bg-transparent pl-4 text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                aria-label="Send invite"
                className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <SendIcon className="size-4" />
              </button>
            </form>

            <p className="px-2 pb-1.5 pt-4 text-xs text-muted-foreground">People with access · {people.length}</p>
            <ul
              {...containerProps}
              ref={list}
              className="relative max-h-56 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <span
                ref={pillRef}
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0"
              />
              {people.map((person) => (
                <li
                  key={person.email}
                  data-row=""
                  data-pill=""
                  data-new={person.pending ? "" : undefined}
                  className="relative z-10 flex items-center gap-3 rounded-2xl px-2 py-1.5"
                >
                  <Face person={person} />
                  <span data-arrive="" className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">{person.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">{person.email}</span>
                  </span>
                  <span data-arrive="" className="shrink-0 text-xs text-muted-foreground">
                    {person.role}
                  </span>
                </li>
              ))}
            </ul>
          </DialogBody>

          <DialogFooter className="sm:justify-between">
            <DialogClose
              onClick={(e) => {
                e.preventDefault(); // keep the dialog open so the confirmation is seen
                copyLink();
              }}
            >
              {copied ? <CheckIcon className="size-4" /> : <Link2Icon className="size-4" />}
              {copied ? "Link copied" : "Copy link"}
            </DialogClose>
            <DialogClose variant="primary">Done</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
```

## Settings

Tabs inside a dialog. One pill slides to the active tab.

- `size="lg"` widens the panel for tabs and two-column content.

```tsx
"use client";

import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/custom/blocks/DialogBlock";
import { SettingsIcon } from "@/components/custom/ui/animated-icons";
import { useHoverPill } from "@/lib/animate";
import { useRef, useState } from "react";

const TABS = [
  { id: "profile", label: "Profile" },
  { id: "alerts", label: "Alerts" },
  { id: "security", label: "Security" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const FIELD =
  "h-11 w-full rounded-full bg-[#F7F7F6] px-4 text-sm text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring dark:bg-background/50";

/** The house tab switch: a well track and one card pill that glides to the active tab. */
function TabSwitch({ value, onChange }: { value: TabId; onChange: (id: TabId) => void }) {
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const index = TABS.findIndex((tab) => tab.id === value);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = TABS[(index + step + TABS.length) % TABS.length].id;
    onChange(next);
    refs.current[next]?.focus();
  };

  return (
    <div
      {...containerProps}
      role="tablist"
      aria-label="Settings"
      onKeyDown={onKeyDown}
      className="relative grid grid-cols-3 rounded-full bg-[#F7F7F6] p-1 dark:bg-background/50"
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      <span
        aria-hidden
        style={{ transform: `translateX(${index * 100}%)` }}
        className={`pointer-events-none absolute bottom-1 left-1 top-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-transform duration-700 motion-reduce:transition-none ${SETTLE}`}
      />
      {TABS.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            ref={(node) => {
              refs.current[tab.id] = node;
            }}
            id={`settings-tab-${tab.id}`}
            role="tab"
            type="button"
            data-pill=""
            aria-selected={active}
            aria-controls="settings-panel"
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(tab.id)}
            className={`relative z-10 h-9 cursor-pointer rounded-full text-sm font-medium transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${SETTLE} ${
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}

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

/** A title and note on the left, a control on the right. No lines, no box. */
function Row({ label, note, children }: { label: string; note: string; children: React.ReactNode }) {
  return (
    <div
      className={`flex items-center justify-between gap-4 rounded-2xl px-2 py-2 transition-colors duration-500 hover:bg-muted/50 ${SETTLE}`}
    >
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{note}</p>
      </div>
      {children}
    </div>
  );
}

const Label = ({ children }: { children: React.ReactNode }) => (
  <p className="px-2 pb-1 text-xs text-muted-foreground">{children}</p>
);

function Field({ label, className, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className={`grid gap-1.5 ${className ?? ""}`}>
      <span className="px-2 text-xs text-muted-foreground">{label}</span>
      <input autoComplete="off" className={FIELD} {...props} />
    </label>
  );
}

function Session({ device, place, current }: { device: string; place: string; current?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4 rounded-2xl px-2 py-2">
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{device}</p>
        <p className="text-xs text-muted-foreground">{place}</p>
      </div>
      {current && (
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#F7F7F6] px-3 py-1 text-xs font-medium text-foreground dark:bg-background/50">
          <span className="relative flex size-1.5">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-60 motion-reduce:animate-none" />
            <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
          </span>
          This device
        </span>
      )}
    </div>
  );
}

export default function SettingsDialog() {
  const [tab, setTab] = useState<TabId>("profile");

  return (
    <div className="flex min-h-[560px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <Dialog>
        <DialogTrigger variant="soft">
          <SettingsIcon className="size-4" /> Account settings
        </DialogTrigger>

        <DialogContent size="md">
          <DialogHeader align="center">
            <DialogTitle>Account settings</DialogTitle>
            <DialogDescription>Manage your profile and how Orbit reaches you.</DialogDescription>
          </DialogHeader>

          <div className="shrink-0 px-6 pb-3 pt-1">
            <TabSwitch value={tab} onChange={setTab} />
          </div>

          <DialogBody
            swapKey={tab}
            id="settings-panel"
            role="tabpanel"
            aria-labelledby={`settings-tab-${tab}`}
            className="grid content-start gap-1 pt-2 [scrollbar-width:thin] sm:min-h-[300px] [&::-webkit-scrollbar]:block [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-foreground/20"
          >
            {tab === "profile" && (
              <>
                <div className="flex items-center gap-4 px-2 pb-3">
                  <span
                    aria-hidden
                    className="grid size-14 shrink-0 place-items-center rounded-full text-base font-semibold text-white"
                    style={{ background: "oklch(0.62 0.15 250)" }}
                  >
                    MC
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">Maya Chen</p>
                    <p className="text-xs text-muted-foreground">Owner of Orbit</p>
                  </div>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="First name" defaultValue="Maya" />
                  <Field label="Last name" defaultValue="Chen" />
                </div>
                <Field label="Email" type="email" defaultValue="maya@orbit.co" className="mt-2" />
              </>
            )}

            {tab === "alerts" && (
              <>
                <div>
                  <Label>Activity</Label>
                  <Row label="Mentions" note="When someone tags you in a thread">
                    <Switch label="Mentions" defaultChecked />
                  </Row>
                  <Row label="Replies" note="When someone answers your comment">
                    <Switch label="Replies" defaultChecked />
                  </Row>
                </div>
                <div className="mt-3">
                  <Label>Email</Label>
                  <Row label="Weekly digest" note="A summary every Monday morning">
                    <Switch label="Weekly digest" defaultChecked />
                  </Row>
                  <Row label="Product news" note="New features, a few times a year">
                    <Switch label="Product news" />
                  </Row>
                </div>
              </>
            )}

            {tab === "security" && (
              <>
                <div>
                  <Label>Sign in</Label>
                  <Row label="Two-step sign in" note="Ask for a code from an authenticator app">
                    <Switch label="Two-step sign in" defaultChecked />
                  </Row>
                  <Row label="Sign-in alerts" note="Email me about new devices">
                    <Switch label="Sign-in alerts" defaultChecked />
                  </Row>
                </div>
                <div className="mt-3">
                  <Label>Signed in on</Label>
                  <Session device="MacBook Pro" place="Dhaka, Bangladesh" current />
                  <Session device="iPhone 15" place="Dhaka, Bangladesh" />
                  <Session device="Chrome on Windows" place="Singapore" />
                </div>
              </>
            )}
          </DialogBody>

          <DialogFooter>
            <DialogClose>Cancel</DialogClose>
            <DialogClose variant="primary">Save changes</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
```

## Dialog inside a dialog

A customer picker opens on top of an invoice. Escape closes only the top one.

- `Dialog` is rendered inside another `DialogBody`. Nesting needs no extra API.

```tsx
"use client";

import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/custom/blocks/DialogBlock";
import { CheckIcon, FileTextIcon } from "@/components/custom/ui/animated-icons";
import { useHoverPill } from "@/lib/animate";
import { useState } from "react";

type Customer = { name: string; email: string };

const CUSTOMERS: Customer[] = [
  { name: "Northwind Traders", email: "ap@northwind.co" },
  { name: "Acme Robotics", email: "billing@acme.dev" },
  { name: "Blue Harbour Studio", email: "hello@blueharbour.io" },
];

const LINES = [
  ["Design sprint, 2 weeks", "$4,800.00"],
  ["Hosting and support", "$240.00"],
  ["Brand guidelines", "$1,200.00"],
];

/** A stable colour per name, so a customer keeps their face everywhere. */
const hue = (name: string) => [...name].reduce((sum, ch) => sum * 31 + ch.charCodeAt(0), 7) % 360;

const Face = ({ name }: { name: string }) => (
  <span
    data-arrive=""
    aria-hidden
    style={{ background: `oklch(0.62 0.15 ${hue(name)})` }}
    className="grid size-9 shrink-0 place-items-center rounded-full text-xs font-medium text-white"
  >
    {name.split(" ").slice(0, 2).map((word) => word[0]).join("")}
  </span>
);

export default function InvoiceDialog() {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [pickerOpen, setPickerOpen] = useState(false);
  const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();

  return (
    <div className="flex min-h-[620px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <Dialog>
        <DialogTrigger>
          <FileTextIcon className="size-4" /> New invoice
        </DialogTrigger>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>New invoice</DialogTitle>
            <DialogDescription>Invoice #1042, due in 14 days.</DialogDescription>
          </DialogHeader>

          <DialogBody className="grid gap-4">
            <div className="flex items-center gap-3 rounded-[1.25rem] bg-[#F7F7F6] p-3 dark:bg-background/50">
              {customer ? (
                <>
                  <Face name={customer.name} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium text-foreground">{customer.name}</p>
                    <p className="truncate text-xs text-muted-foreground">{customer.email}</p>
                  </div>
                </>
              ) : (
                <p className="min-w-0 flex-1 px-1 text-sm text-muted-foreground">Who is this invoice for?</p>
              )}

              {/* A second Dialog, rendered inside the first one's content. It opens on top,
                  and Escape or the veil only closes the dialog that is on top. */}
              <Dialog open={pickerOpen} onOpenChange={setPickerOpen}>
                <DialogTrigger variant="plain" className="h-9 shrink-0 cursor-pointer rounded-full bg-card px-4 text-sm font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-opacity duration-500 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
                  {customer ? "Change" : "Choose customer"}
                </DialogTrigger>

                <DialogContent size="sm">
                  <DialogHeader>
                    <DialogTitle>Select a customer</DialogTitle>
                    <DialogDescription>Saved customers from your last 90 days.</DialogDescription>
                  </DialogHeader>
                  <DialogBody className="pb-4">
                    <ul {...containerProps} className="relative">
                      <span
                        ref={pillRef}
                        aria-hidden
                        className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0"
                      />
                      {CUSTOMERS.map((option) => (
                        <li key={option.email} data-pill="" className="relative z-10 rounded-2xl">
                          <button
                            type="button"
                            data-row=""
                            onClick={() => {
                              setCustomer(option);
                              setPickerOpen(false); // closes the picker only
                            }}
                            className="flex w-full cursor-pointer items-center gap-3 rounded-2xl px-2 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                          >
                            <Face name={option.name} />
                            <span data-arrive="" className="min-w-0 flex-1">
                              <span className="block truncate text-sm font-medium text-foreground">{option.name}</span>
                              <span className="block truncate text-xs text-muted-foreground">{option.email}</span>
                            </span>
                            {customer?.email === option.email && <CheckIcon className="size-4 shrink-0 text-foreground" />}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </DialogBody>
                </DialogContent>
              </Dialog>
            </div>

            <div className="rounded-[1.25rem] bg-[#F7F7F6] p-4 dark:bg-background/50">
              {LINES.map(([label, amount]) => (
                <div key={label} className="flex items-center justify-between py-1.5 text-sm">
                  <span className="text-muted-foreground">{label}</span>
                  <span className="font-medium tabular-nums text-foreground">{amount}</span>
                </div>
              ))}
              <div className="mt-2 flex items-center justify-between border-t border-foreground/10 pt-3 text-sm">
                <span className="font-medium text-foreground">Total due</span>
                <span className="text-base font-semibold tabular-nums text-foreground">$6,240.00</span>
              </div>
            </div>
          </DialogBody>

          <DialogFooter>
            <DialogClose>Save draft</DialogClose>
            <DialogClose variant="primary" disabled={!customer}>
              Send invoice
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
```

## About Shadcn Dialog

**What it is.** A centred modal for decisions and focused tasks: confirming a delete, filling a short form, changing settings, watching a video. It floats over a soft, blurred veil, and under 640 px it becomes a bottom sheet with a handle.

**How it is built.** React and the Web Animations API, no animation library. A drop leaves the trigger and swells into the panel, its parts blur in top to bottom, and closing sinks it back into the button. It is a labelled modal dialog: focus moves in, Tab stays inside, Escape closes the top dialog and focus returns to the trigger. Page scroll is locked while it is open.

**When to use it.** Use it when the user must decide or finish something before going on. Use [Drawer](https://avaraui.com/docs/nextjs/drawer) for a panel that slides in from the edge, and [Popover](https://avaraui.com/docs/nextjs/popover) for light, non-blocking content.

## For AI agents

**When to use**

- Confirmations, destructive prompts, short forms, sharing, settings and announcements that must hold the user's attention

**When not to use**

- A side panel, menu or filter list: use [Drawer](https://avaraui.com/docs/nextjs/drawer)
- Non-blocking hints or small pickers: use [Popover](https://avaraui.com/docs/nextjs/popover)

**Agent notes**

- Named exports: `Dialog`, `DialogTrigger`, `DialogContent`, `DialogHeader`, `DialogTitle`, `DialogDescription`, `DialogBody`, `DialogFooter`, `DialogClose`
- One look, no variants. `size` is `sm`, `md` or `lg`; under 640 px it is always a bottom sheet
- Uncontrolled by default (`DialogTrigger` opens it); pass `open` and `onOpenChange` to control it
- Render `DialogTitle` and `DialogDescription` so the dialog is labelled
- Put `DialogClose` in the footer; call `e.preventDefault()` in its `onClick` to keep the dialog open while you work
- Honours `prefers-reduced-motion`

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `Dialog` | `open / defaultOpen` | `boolean` | `false` | Controlled or initial state. |
| `Dialog` | `onOpenChange` | `(open: boolean) => void` | - | Called on Escape, a veil click, the close button or a sheet drag. |
| `DialogContent` | `size` | `"sm" \| "md" \| "lg"` | `"md"` | Width on a wide screen: about 24, 32 or 42rem. |
| `DialogContent` | `closeButton` | `boolean` | `true` | The round close button in the corner. |
| `DialogHeader` | `icon / tone` | `ReactNode / "default" \| "danger" \| "success"` | `"default"` | An animated icon in a round well, tinted by the tone. |
| `DialogHeader` | `align` | `"start" \| "center"` | `"start"` | Centres the icon, title and description. |
| `DialogTrigger / DialogClose` | `variant` | `"primary" \| "soft" \| "danger" \| "plain"` | `"primary"` / `"soft"` | `plain` adds no styling, for your own button. |
| `DialogBody / DialogFooter` | `swapKey` | `Key` | - | Blurs the content in again when it changes. |

## Works with other components

- Put tabs in [Tabs](https://avaraui.com/docs/nextjs/vertical-tabs) (`variant="pill"`) inside `DialogBody` for settings.
- Use [Drawer](https://avaraui.com/docs/nextjs/drawer) for a panel from the edge and the dialog for a centred prompt.
- Confirm a finished action with [Sonner](https://avaraui.com/docs/nextjs/sonner) after the dialog closes.

## How do I keep the Dialog open while a request runs?

Control it with `open` and `onOpenChange`, and ignore `onOpenChange(false)` while the request is in flight. To keep it open from a footer button, call `e.preventDefault()` in the `DialogClose` `onClick`, then close it yourself.

## Can I open a Dialog inside a Dialog?

Yes. Render a second `Dialog` inside the first one's `DialogBody`. It opens on top, and Escape closes only the top one.

## Is it a bottom sheet on mobile?

Yes, automatically. Under 640 px the panel sits at the bottom with a handle: pull it down past 110 px, or flick it, to close.

## Does the Dialog trap focus and support the keyboard?

Yes. Focus moves to the first field (or the one marked `data-autofocus`), Tab stays inside, Escape closes the top dialog and focus returns to the trigger.

## What is the difference between Dialog and Modal?

[Modal](https://avaraui.com/docs/nextjs/modal) is a bare overlay you fill and drive yourself. `Dialog` is the finished look: veil, panel, header, footer and motion.

## Does the Dialog respect reduced motion?

Yes. With `prefers-reduced-motion` it appears and leaves at once and its parts show without the blur sequence.

---

Live previews and every example: https://avaraui.com/docs/nextjs/dialog
