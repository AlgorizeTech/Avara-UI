"use client";

import * as React from "react";
import {
  RadioButtonGroup,
  type RadioButtonLayout,
  type RadioButtonOption,
} from "@/components/custom/blocks/RadioButtonBlock";
import { accentStyle } from "@/lib/accent";

const PLANS: RadioButtonOption[] = [
  { value: "starter", label: "Starter", logo: "starter", description: "For side projects and quick experiments.", meta: "$0", metaNote: "forever" },
  { value: "pro", label: "Pro", logo: "pro", badge: "Popular", description: "For teams shipping every week.", meta: "$24", metaNote: "per month" },
  { value: "team", label: "Team", logo: "team", description: "Roles, audit log and priority support.", meta: "$59", metaNote: "per month" },
];

const PAYMENT: RadioButtonOption[] = [
  { value: "visa", label: "Visa ending 4242", logo: "visa", description: "Expires 08/28" },
  { value: "mastercard", label: "Mastercard ending 8304", logo: "mastercard", description: "Expires 11/27" },
  { value: "paypal", label: "PayPal", logo: "paypal", description: "Pay with your balance" },
  { value: "bank", label: "Bank transfer", logo: "bank", description: "Arrives in 2 to 3 business days" },
];

const STACK: RadioButtonOption[] = [
  { value: "react", label: "React", logo: "react", description: "Component-driven UI." },
  { value: "nextjs", label: "Next.js", logo: "nextjs", description: "Server components and routing." },
  { value: "vite", label: "Vite", logo: "vite", description: "An instant dev server." },
  { value: "vue", label: "Vue", logo: "vue", description: "The progressive framework." },
];

const CARDS: RadioButtonOption[] = [
  { value: "visa", label: "Visa", logo: "visa" },
  { value: "mastercard", label: "Mastercard", logo: "mastercard" },
  { value: "paypal", label: "PayPal", logo: "paypal" },
];

type Scenario = "plans" | "payment" | "stack" | "cards" | "controlled" | "disabled";

const SCENARIOS: Record<
  Scenario,
  {
    label: string;
    description?: string;
    options: RadioButtonOption[];
    defaultValue: string;
    columns?: 2 | 3;
    disabled?: boolean;
  }
> = {
  plans: { label: "Choose a plan", description: "You can change it at any time.", options: PLANS, defaultValue: "pro" },
  payment: { label: "Payment method", options: PAYMENT, defaultValue: "visa" },
  stack: { label: "Pick your stack", options: STACK, defaultValue: "nextjs", columns: 2 },
  cards: { label: "Pay with", options: CARDS, defaultValue: "mastercard" },
  controlled: { label: "Choose a plan", options: PLANS, defaultValue: "pro" },
  disabled: {
    label: "Choose a plan",
    description: "Plan changes are paused while your invoice is processed.",
    options: PLANS,
    defaultValue: "pro",
    disabled: true,
  },
};

export default function RadioButtonDemo({
  layout = "list",
  scenario = "plans",
  color,
}: {
  layout?: RadioButtonLayout;
  scenario?: Scenario;
  color?: string;
}) {
  const config = SCENARIOS[scenario] ?? SCENARIOS.plans;
  const [picked, setPicked] = React.useState(config.defaultValue);

  return (
    <div className="w-full">
      <div style={accentStyle(color)} className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        {scenario === "controlled" ? (
          <div className="flex flex-col gap-3">
            <RadioButtonGroup
              layout={layout}
              label={config.label}
              options={config.options}
              value={picked}
              onValueChange={setPicked}
            />
            <p className="px-1 text-xs text-muted-foreground">Selected: {picked}</p>
          </div>
        ) : (
          <RadioButtonGroup
            layout={layout}
            columns={config.columns}
            label={config.label}
            description={config.description}
            options={config.options}
            defaultValue={config.defaultValue}
            disabled={config.disabled}
          />
        )}
      </div>
    </div>
  );
}
