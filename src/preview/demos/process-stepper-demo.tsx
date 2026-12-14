"use client";

import React from "react";
import {
  LayersIcon,
  LockIcon,
  RocketIcon,
  TerminalIcon,
} from "@/components/custom/ui/animated-icons";
import {
  ProcessStepper,
  type ProcessStepperStep,
} from "@/components/custom/blocks/ProcessStepperBlock";
import { isDefaultAccent, resolveAccent } from "@/lib/accent";

const MOCK = "w-full max-w-xs rounded-2xl bg-card p-4 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

const STEPS: ProcessStepperStep[] = [
  {
    id: "project",
    stepNumber: "01",
    title: "Create a project",
    description: "Name it, pick a region and choose test or live mode. Everything else has a sensible default.",
    icon: LayersIcon,
    meta: "30 seconds",
    points: ["Test mode is free and unlimited", "Invite teammates by email"],
    visual: (
      <div className={MOCK}>
        <p className="text-[11px] font-medium text-muted-foreground">Project name</p>
        <div className="mt-1.5 rounded-xl bg-[#F7F7F6] px-3 py-2 text-sm text-foreground dark:bg-background/50">acme-checkout</div>
        <p className="mt-3 text-[11px] font-medium text-muted-foreground">Region</p>
        <div className="mt-1.5 flex gap-1.5">
          {["eu-west", "us-east", "ap-south"].map((region, i) => (
            <span
              key={region}
              className={`rounded-full px-2.5 py-1 text-[11px] ${i === 0 ? "bg-foreground text-background" : "bg-[#F7F7F6] text-muted-foreground dark:bg-background/50"}`}
            >
              {region}
            </span>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: "keys",
    stepNumber: "02",
    title: "Copy your API keys",
    description: "A publishable key for the browser and a secret key for your server. Rotate either one any time.",
    icon: LockIcon,
    meta: "1 minute",
    points: ["Keys are scoped per environment", "Secret keys are shown once"],
    visual: (
      <div className={`${MOCK} space-y-3 font-mono text-[11px]`}>
        <div>
          <p className="font-sans text-[11px] text-muted-foreground">Publishable key</p>
          <p className="mt-1 truncate rounded-lg bg-[#F7F7F6] px-2.5 py-1.5 text-foreground dark:bg-background/50">pk_test_51Nq8aXz0L3mV</p>
        </div>
        <div>
          <p className="font-sans text-[11px] text-muted-foreground">Secret key</p>
          <p className="mt-1 truncate rounded-lg bg-[#F7F7F6] px-2.5 py-1.5 text-foreground dark:bg-background/50">sk_test_••••••••••••••••</p>
        </div>
      </div>
    ),
  },
  {
    id: "request",
    stepNumber: "03",
    title: "Send your first request",
    description: "One call creates a payment. Use the SDK for your language or plain HTTP, the response is the same.",
    icon: TerminalIcon,
    meta: "5 minutes",
    points: ["SDKs for Node, Python and Go", "Idempotency keys built in"],
    visual: (
      <div className="w-full max-w-sm overflow-hidden rounded-2xl bg-zinc-900 p-4 font-mono text-[11px] leading-relaxed text-zinc-300 shadow-[0_18px_40px_-24px_rgb(0_0_0/0.4)] sm:text-xs">
        <p><span className="text-emerald-400">$</span> curl https://api.acme.dev/v1/payments \</p>
        <p className="pl-4">-u sk_test_••••: \</p>
        <p className="pl-4">-d amount=4900 -d currency=usd</p>
        <p className="mt-2 text-zinc-500">{"{ \"id\": \"pay_1Nq8\", \"status\": \"succeeded\" }"}</p>
      </div>
    ),
  },
  {
    id: "live",
    stepNumber: "04",
    title: "Go live",
    description: "Swap in your live keys. Webhooks, receipts and payouts switch on together, with nothing to redeploy.",
    icon: RocketIcon,
    meta: "Same day",
    points: ["Payouts to your bank in 2 days", "Live dashboard and alerts"],
    visual: (
      <div className={`${MOCK} space-y-2.5`}>
        {["Webhooks verified", "Receipts enabled", "Payouts connected"].map((label) => (
          <div key={label} className="flex items-center justify-between text-sm text-foreground">
            {label}
            <span className="size-2 rounded-full bg-emerald-500" />
          </div>
        ))}
        <p className="rounded-full bg-emerald-500/10 py-1.5 text-center text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
          Live in production
        </p>
      </div>
    ),
  },
];

export default function ProcessStepperDemo({
  highlightShape = "ribbon",
  themeColor,
  color,
}: {
  highlightShape?: "ribbon" | "wave" | "double" | "curve";
  themeColor?: string;
  color?: string;
}) {
  const chosen = color || themeColor;
  const accent = isDefaultAccent(chosen) ? undefined : (resolveAccent(chosen) ?? chosen);

  return (
    <ProcessStepper
      badgeText="How it works"
      title="Take your first payment in under ten minutes"
      highlightWord="ten minutes"
      highlightShape={highlightShape}
      subtitle="Four steps from sign-up to production. No sales call, no contract."
      steps={STEPS}
      themeColor={accent}
    />
  );
}
