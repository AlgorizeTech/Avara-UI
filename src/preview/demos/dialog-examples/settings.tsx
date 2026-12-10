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
