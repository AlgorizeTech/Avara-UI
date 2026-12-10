"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { LiquidTabs } from "@/components/custom/blocks/LiquidTabs";
import type { TabItem } from "@/components/custom/blocks/Tabs";
import { RadioButtonGroup } from "@/components/custom/blocks/RadioButtonBlock";
import {
  BellIcon,
  PaletteIcon,
  ShieldIcon,
  UserIcon,
} from "@/components/custom/ui/animated-icons";

const SPRING = "ease-[cubic-bezier(0.34,1.56,0.64,1)]";
const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** A switch: the knob springs across and stretches while pressed. */
function Switch({ checked, onChange, label }: { checked: boolean; onChange: (next: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "group relative h-7 w-12 shrink-0 cursor-pointer rounded-full transition-colors duration-300",
        SOFT,
        FOCUS,
        checked ? "bg-primary" : "bg-foreground/15",
      )}
    >
      <span
        className={cn(
          "absolute left-0.5 top-0.5 h-6 w-6 rounded-full bg-white shadow-[0_1px_3px_rgb(0_0_0/0.25)] transition-[transform,width] duration-500 group-active:w-7 motion-reduce:transition-none",
          SPRING,
          checked ? "translate-x-5 group-active:translate-x-4" : "translate-x-0",
        )}
      />
    </button>
  );
}

/** A check field: the box fills and the tick draws itself in. */
function Check({ checked, onChange, label }: { checked: boolean; onChange: (next: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={cn(
        "grid size-6 shrink-0 cursor-pointer place-items-center rounded-lg transition-[background-color,transform] duration-300 active:scale-90 motion-reduce:transition-none",
        SPRING,
        FOCUS,
        checked ? "bg-primary text-primary-foreground" : "bg-foreground/10 text-transparent",
      )}
    >
      <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path
          d="M5 12.5l4.5 4.5L19 7.5"
          style={{
            strokeDasharray: 24,
            strokeDashoffset: checked ? 0 : 24,
            transition: `stroke-dashoffset 320ms cubic-bezier(0.22,1,0.36,1) ${checked ? "80ms" : "0ms"}`,
          }}
        />
      </svg>
    </button>
  );
}

function Row({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <li className="flex items-center justify-between gap-4 rounded-2xl px-3 py-3 transition-colors hover:bg-foreground/[0.03]">
      <div className="min-w-0">
        <p className="truncate text-sm font-medium text-foreground">{title}</p>
        <p className="truncate text-xs text-muted-foreground">{note}</p>
      </div>
      {children}
    </li>
  );
}

function Heading({ title, description }: { title: string; description: string }) {
  return (
    <>
      <h3 className="text-base font-semibold text-foreground">{title}</h3>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
    </>
  );
}

export default function OrbSettings() {
  // State lives here, above the tabs, so a choice survives switching away and back.
  const [alerts, setAlerts] = useState({ updates: true, digest: true, mentions: false, marketing: false });
  const [privacy, setPrivacy] = useState({ profile: true, search: false, usage: true });
  const [account, setAccount] = useState({ twoFactor: true, receipts: true });
  const [theme, setTheme] = useState("system");
  const [density, setDensity] = useState("comfortable");

  const tabs: TabItem[] = [
    {
      id: "notifications",
      label: "Notifications",
      icon: BellIcon,
      content: (
        <div>
          <Heading title="Notifications" description="Choose what reaches your inbox." />
          <ul className="mt-4 space-y-1">
            <Row title="Product updates" note="New features and releases">
              <Switch label="Product updates" checked={alerts.updates} onChange={(v) => setAlerts({ ...alerts, updates: v })} />
            </Row>
            <Row title="Weekly digest" note="A Monday morning summary">
              <Switch label="Weekly digest" checked={alerts.digest} onChange={(v) => setAlerts({ ...alerts, digest: v })} />
            </Row>
            <Row title="Mentions" note="When someone tags you">
              <Switch label="Mentions" checked={alerts.mentions} onChange={(v) => setAlerts({ ...alerts, mentions: v })} />
            </Row>
            <Row title="Marketing" note="Offers and event invitations">
              <Switch label="Marketing" checked={alerts.marketing} onChange={(v) => setAlerts({ ...alerts, marketing: v })} />
            </Row>
          </ul>
        </div>
      ),
    },
    {
      id: "privacy",
      label: "Privacy",
      icon: ShieldIcon,
      content: (
        <div>
          <Heading title="Privacy" description="Decide what other people can see." />
          <ul className="mt-4 space-y-1">
            <Row title="Public profile" note="Anyone with the link can view it">
              <Check label="Public profile" checked={privacy.profile} onChange={(v) => setPrivacy({ ...privacy, profile: v })} />
            </Row>
            <Row title="Search engines" note="Let Google index your profile">
              <Check label="Search engines" checked={privacy.search} onChange={(v) => setPrivacy({ ...privacy, search: v })} />
            </Row>
            <Row title="Usage data" note="Help improve the product with anonymous stats">
              <Check label="Usage data" checked={privacy.usage} onChange={(v) => setPrivacy({ ...privacy, usage: v })} />
            </Row>
          </ul>
        </div>
      ),
    },
    {
      id: "appearance",
      label: "Appearance",
      icon: PaletteIcon,
      content: (
        <div className="space-y-6">
          <div>
            <Heading title="Appearance" description="How the workspace looks on this device." />
            <div className="mt-4">
              <RadioButtonGroup
                layout="inline"
                ariaLabel="Theme"
                value={theme}
                onValueChange={setTheme}
                options={[
                  { value: "light", label: "Light" },
                  { value: "dark", label: "Dark" },
                  { value: "system", label: "System" },
                ]}
              />
            </div>
          </div>
          <RadioButtonGroup
            label="Density"
            value={density}
            onValueChange={setDensity}
            options={[
              { value: "comfortable", label: "Comfortable", description: "More room around every row" },
              { value: "compact", label: "Compact", description: "Fit more on the screen" },
            ]}
          />
        </div>
      ),
    },
    {
      id: "account",
      label: "Account",
      icon: UserIcon,
      content: (
        <div>
          <Heading title="Account" description="Sign-in and billing preferences." />
          <ul className="mt-4 space-y-1">
            <Row title="Two-factor authentication" note="Ask for a code from your authenticator app">
              <Switch label="Two-factor authentication" checked={account.twoFactor} onChange={(v) => setAccount({ ...account, twoFactor: v })} />
            </Row>
            <Row title="Email me receipts" note="Sent to maya@northwind.studio">
              <Check label="Email me receipts" checked={account.receipts} onChange={(v) => setAccount({ ...account, receipts: v })} />
            </Row>
          </ul>
        </div>
      ),
    },
  ];

  return <LiquidTabs tabs={tabs} variant="orb" />;
}
