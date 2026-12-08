---
title: "Shadcn Stepper"
description: "A step tracker on a soft well, with one pill that glides to the active step, brand logos for markers and panels that blur in. Free shadcn/ui Stepper component."
url: https://avaraui.com/docs/nextjs/stepper
---

# Shadcn Stepper

A step tracker on a soft well, with one pill that glides to the active step, brand logos for markers and panels that blur in.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/stepper.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/stepper
```

## Update information

A profile wizard. Next is blocked until the step's required fields are filled, and Save shows a pending state.

- Pass `steps` as `{ id, title, logo?, description?, content? }[]`; `logo` takes an image URL or any node.
- `onStepChange` turns the steps into arrow-key tabs. Check your own validation before moving forward, as the demo does.

```tsx
"use client";

import { Stepper, StepperContent, type Step } from "@/components/custom/blocks/StepperBlock";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from "@/components/custom/ui/animated-icons";
import { BrandMark } from "@/components/custom/ui/brand-marks";
import { cn } from "@/lib/utils";
import { useState } from "react";

type Example = "update" | "checkout" | "tracking";

const SOFT = "[transition-timing-function:cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const BTN = `inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,opacity,transform] duration-500 ${SOFT} active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55`;
const BTN_WELL = `${BTN} ${WELL} text-foreground hover:bg-[#EFEFED] dark:hover:bg-background/70`;
const BTN_PRIMARY = `${BTN} bg-primary text-primary-foreground hover:opacity-90`;

/** A labelled input on a well. Errors show under it and use the destructive token. */
function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
  type?: string;
  error?: string;
}) {
  return (
    <label data-arrive className="flex min-w-0 flex-col gap-1.5">
      <span className="text-xs font-medium text-foreground">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className={cn(
          "h-11 w-full rounded-full px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground",
          `${WELL} transition-shadow duration-500 ${SOFT} focus-visible:ring-2 focus-visible:ring-ring/30`,
          error && "ring-2 ring-destructive/30",
        )}
      />
      {error && (
        <span role="alert" className="text-xs text-destructive">
          {error}
        </span>
      )}
    </label>
  );
}

/** A row of exclusive choices. */
function Choice({ options, value, onChange }: { options: string[]; value: string; onChange: (next: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          data-arrive
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={cn(
            `h-10 cursor-pointer rounded-full px-4 text-xs font-medium transition-[background-color,color,transform] duration-500 ${SOFT} active:scale-[0.98] sm:text-sm`,
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            value === option
              ? "bg-primary text-primary-foreground"
              : `${WELL} text-muted-foreground hover:bg-[#EFEFED] hover:text-foreground dark:hover:bg-background/70`,
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function Panel({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="px-1 pt-5 pb-1">
      <h3 data-arrive className="text-base font-semibold text-foreground sm:text-lg">
        {title}
      </h3>
      <p data-arrive className="mt-1 text-xs text-muted-foreground sm:text-sm">
        {text}
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">{children}</div>
    </div>
  );
}

/** A message from a person on the order: a rider, a packer. */
function Note({ who, role, time, text }: { who: string; role: string; time: string; text: string }) {
  const hue = [...who].reduce((sum, ch) => (sum * 31 + ch.charCodeAt(0)) % 360, 7);
  return (
    <div data-arrive className={cn("col-span-full flex items-start gap-3 rounded-[1.25rem] p-3 sm:p-4", WELL)}>
      <span
        aria-hidden
        className="grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold text-white"
        style={{ background: `oklch(0.62 0.15 ${hue})` }}
      >
        {who.split(" ").map((w) => w[0]).join("")}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">
          {who} <span className="font-normal text-muted-foreground">· {role} · {time}</span>
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">{text}</p>
      </div>
    </div>
  );
}

/** Label and value rows, with an optional total. */
function Items({ rows, total }: { rows: [string, string][]; total?: string }) {
  return (
    <dl data-arrive className={cn("col-span-full grid gap-2 rounded-[1.25rem] p-3 text-xs sm:p-4 sm:text-sm", WELL)}>
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-center justify-between gap-3">
          <dt className="min-w-0 truncate text-muted-foreground">{k}</dt>
          <dd className="shrink-0 font-medium text-foreground">{v}</dd>
        </div>
      ))}
      {total && (
        <div className="flex items-center justify-between gap-3 pt-1 font-semibold text-foreground">
          <dt>Total</dt>
          <dd>{total}</dd>
        </div>
      )}
    </dl>
  );
}

function Summary({ rows }: { rows: [string, string][] }) {
  return (
    <dl data-arrive className={cn("col-span-full grid grid-cols-2 gap-3 rounded-[1.25rem] p-4 text-xs", WELL)}>
      {rows.map(([k, v]) => (
        <div key={k} className="min-w-0">
          <dt className="text-muted-foreground">{k}</dt>
          <dd className="truncate text-sm font-medium text-foreground">{v || "Not set"}</dd>
        </div>
      ))}
    </dl>
  );
}

function Nav({
  step,
  last,
  onBack,
  onNext,
  nextLabel,
  busy,
}: {
  step: number;
  last: number;
  onBack: () => void;
  onNext: () => void;
  nextLabel: string;
  busy?: boolean;
}) {
  return (
    <div className="mt-2 flex items-center justify-between gap-2 px-1 pb-1">
      <button type="button" onClick={onBack} disabled={step === 0 || busy} className={BTN_WELL}>
        <ArrowLeftIcon className="size-4" />
        Back
      </button>
      <button type="button" onClick={onNext} disabled={busy} className={BTN_PRIMARY}>
        {busy ? "Saving…" : nextLabel}
        {step === last ? <CheckIcon className="size-4" /> : <ArrowRightIcon className="size-4" />}
      </button>
    </div>
  );
}

export default function StepperDemo({ example = "update" }: { example?: Example }) {
  const [step, setStep] = useState(example === "tracking" ? 2 : 0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [f, setF] = useState({
    name: "",
    email: "",
    company: "",
    role: "Designer",
    password: "",
    confirm: "",
    plan: "Pro",
    address: "",
    city: "",
    card: "Visa",
    phone: "",
    title: "",
    visibility: "My team",
    site: "",
    size: "2 to 10",
    twofa: "Authenticator app",
    postcode: "",
    country: "",
    vat: "",
    holder: "",
    number: "",
    expiry: "",
    cvc: "",
  });
  const set = (key: keyof typeof f) => (next: string) => setF((p) => ({ ...p, [key]: next }));

  // Required fields per step. A blocked step says why instead of failing silently.
  const rules: Record<Example, Record<number, [keyof typeof f, string][]>> = {
    update: {
      0: [["name", "Enter your name"], ["email", "Enter your email"]],
      1: [["company", "Enter your company"]],
      2: [["password", "Choose a password"]],
    },
    checkout: { 1: [["address", "Enter your address"], ["city", "Enter your city"]] },
    tracking: {},
  };
  const validate = (at: number) => {
    const next: Record<string, string> = {};
    (rules[example][at] ?? []).forEach(([key, message]) => {
      if (!f[key].trim()) next[key] = message;
    });
    if (example === "update" && at === 2 && f.password && f.password !== f.confirm) next.confirm = "Passwords do not match";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const flows: Record<Example, Step[]> = {
    update: [
      {
        id: "profile",
        title: "Profile",
        description: "Your details",
        content: (
          <Panel title="Update your information" text="This is how teammates see you across the workspace.">
            <Field label="Full name" value={f.name} onChange={set("name")} placeholder="Alex Rivera" error={errors.name} />
            <Field label="Work email" type="email" value={f.email} onChange={set("email")} placeholder="alex@company.com" error={errors.email} />
            <Field label="Phone" type="tel" value={f.phone} onChange={set("phone")} placeholder="+49 30 1234 5678" />
            <Field label="Job title" value={f.title} onChange={set("title")} placeholder="Product designer" />
            <div className="col-span-full flex flex-col gap-1.5">
              <span data-arrive className="text-xs font-medium text-foreground">Who can see your profile</span>
              <Choice options={["Everyone", "My team", "Only me"]} value={f.visibility} onChange={set("visibility")} />
            </div>
          </Panel>
        ),
      },
      {
        id: "workspace",
        title: "Workspace",
        description: "Company and role",
        content: (
          <Panel title="Workspace" text="Tell us where you work so we can tailor your dashboard.">
            <Field label="Company" value={f.company} onChange={set("company")} placeholder="Acme Inc." error={errors.company} />
            <Field label="Website" value={f.site} onChange={set("site")} placeholder="acme.com" />
            <div className="col-span-full flex flex-col gap-1.5">
              <span data-arrive className="text-xs font-medium text-foreground">Role</span>
              <Choice options={["Designer", "Developer", "Founder", "Marketer"]} value={f.role} onChange={set("role")} />
            </div>
            <div className="col-span-full flex flex-col gap-1.5">
              <span data-arrive className="text-xs font-medium text-foreground">Team size</span>
              <Choice options={["Just me", "2 to 10", "11 to 50", "50+"]} value={f.size} onChange={set("size")} />
            </div>
          </Panel>
        ),
      },
      {
        id: "security",
        title: "Security",
        description: "Password",
        content: (
          <Panel title="Change your password" text="Use at least 8 characters, and avoid one you use elsewhere.">
            <Field label="New password" type="password" value={f.password} onChange={set("password")} placeholder="••••••••" error={errors.password} />
            <Field label="Confirm password" type="password" value={f.confirm} onChange={set("confirm")} placeholder="••••••••" error={errors.confirm} />
            <div className="col-span-full flex flex-col gap-1.5">
              <span data-arrive className="text-xs font-medium text-foreground">Two-step sign in</span>
              <Choice options={["Off", "Authenticator app", "Text message"]} value={f.twofa} onChange={set("twofa")} />
              <p data-arrive className="text-xs text-muted-foreground">We will ask for a code whenever you sign in on a new device.</p>
            </div>
          </Panel>
        ),
      },
      {
        id: "review",
        title: "Review",
        description: "Save changes",
        content: (
          <Panel title={done ? "Changes saved" : "Review and save"} text={done ? "Your information is up to date. We emailed you a confirmation." : "Check everything before you save."}>
            <Summary
              rows={[
                ["Name", f.name],
                ["Email", f.email],
                ["Phone", f.phone],
                ["Job title", f.title],
                ["Company", f.company],
                ["Role", f.role],
                ["Team size", f.size],
                ["Two-step sign in", f.twofa],
              ]}
            />
          </Panel>
        ),
      },
    ],
    checkout: [
      {
        id: "plan",
        title: "Plan",
        description: "Pick a plan",
        logo: <BrandMark name="pro" className="size-5" />,
        content: (
          <Panel title="Choose your plan" text="Billed monthly. Change or cancel any time.">
            <div className="col-span-full"><Choice options={["Starter", "Pro", "Team"]} value={f.plan} onChange={set("plan")} /></div>
            <Items
              rows={
                f.plan === "Starter"
                  ? [["Projects", "3"], ["Seats", "1"], ["Support", "Community"]]
                  : f.plan === "Pro"
                    ? [["Projects", "Unlimited"], ["Seats", "5"], ["Support", "Email, 24h"]]
                    : [["Projects", "Unlimited"], ["Seats", "25"], ["Support", "Priority chat"]]
              }
              total={f.plan === "Starter" ? "$9 / mo" : f.plan === "Pro" ? "$29 / mo" : "$79 / mo"}
            />
          </Panel>
        ),
      },
      {
        id: "billing",
        title: "Billing",
        description: "Address",
        logo: <BrandMark name="bank" className="size-5" />,
        content: (
          <Panel title="Billing address" text="Used for your invoice and any local tax.">
            <Field label="Address" value={f.address} onChange={set("address")} placeholder="21 Market Street" error={errors.address} />
            <Field label="City" value={f.city} onChange={set("city")} placeholder="Berlin" error={errors.city} />
            <Field label="Postcode" value={f.postcode} onChange={set("postcode")} placeholder="10115" />
            <Field label="Country" value={f.country} onChange={set("country")} placeholder="Germany" />
            <Field label="VAT number (optional)" value={f.vat} onChange={set("vat")} placeholder="DE123456789" />
          </Panel>
        ),
      },
      {
        id: "payment",
        title: "Payment",
        description: "Pay by card",
        logo: <BrandMark name="visa" className="size-6" />,
        content: (
          <Panel title="Payment method" text="Your card is charged after you confirm.">
            <div className="col-span-full"><Choice options={["Visa", "Mastercard", "PayPal"]} value={f.card} onChange={set("card")} /></div>
            <Field label="Name on card" value={f.holder} onChange={set("holder")} placeholder="Alex Rivera" />
            <Field label="Card number" value={f.number} onChange={set("number")} placeholder="4242 4242 4242 4242" />
            <Field label="Expiry" value={f.expiry} onChange={set("expiry")} placeholder="MM / YY" />
            <Field label="CVC" value={f.cvc} onChange={set("cvc")} placeholder="123" />
          </Panel>
        ),
      },
      {
        id: "confirm",
        title: "Confirm",
        description: "Place order",
        logo: <BrandMark name="team" className="size-5" />,
        content: (
          <Panel title={done ? "Order placed" : "Confirm your order"} text={done ? "A receipt is on its way to your inbox." : "Nothing is charged until you confirm."}>
            <Items
              rows={[
                [`${f.plan} plan, monthly`, f.plan === "Starter" ? "$9.00" : f.plan === "Pro" ? "$29.00" : "$79.00"],
                ["Tax (19%)", f.plan === "Starter" ? "$1.71" : f.plan === "Pro" ? "$5.51" : "$15.01"],
                ["Pay with", f.card],
                ["Bill to", [f.address, f.city].filter(Boolean).join(", ") || "Not set"],
              ]}
              total={f.plan === "Starter" ? "$10.71" : f.plan === "Pro" ? "$34.51" : "$94.01"}
            />
          </Panel>
        ),
      },
    ],
    tracking: [
      {
        id: "placed",
        title: "Placed",
        description: "Mar 4, 09:12",
        logo: <BrandMark name="starter" className="size-5" />,
        content: (
          <Panel title="Order #4821 placed" text="Paid with Visa ending 4242. A receipt was emailed to you.">
            <Items rows={[["Linen overshirt, sand (M)", "$89.00"], ["Canvas tote", "$24.00"], ["Shipping", "Free"]]} total="$113.00" />
          </Panel>
        ),
      },
      {
        id: "packed",
        title: "Packed",
        description: "Mar 4, 15:40",
        logo: <BrandMark name="json" className="size-5" />,
        content: (
          <Panel title="Packed at the Berlin hub" text="Two items in one box, ready for pickup.">
            <Note who="Lena K." role="Warehouse" time="Mar 4, 15:40" text="Gift wrapped the tote as you asked. The overshirt had a loose tag, so I swapped it for a fresh one." />
          </Panel>
        ),
      },
      {
        id: "shipped",
        title: "Shipped",
        description: "Mar 5, 08:05",
        logo: <BrandMark name="vite" className="size-5" />,
        content: (
          <Panel title="Out for delivery" text="Arriving today between 4 and 6 pm.">
            <Note who="Marco D." role="Your rider" time="Mar 5, 08:05" text="Picked up your parcel. I will call when I am about 10 minutes away, so please keep your phone close." />
            <Items rows={[["Courier", "Swift Parcel"], ["Tracking no.", "SP 7731 0482"], ["Stops before you", "3"]]} />
          </Panel>
        ),
      },
      {
        id: "delivered",
        title: "Delivered",
        description: "Expected Mar 5",
        logo: <BrandMark name="pro" className="size-5" />,
        content: (
          <Panel title="Delivered" text="Signed for by Sam at the front desk.">
            <Note who="Marco D." role="Your rider" time="Mar 5, 16:52" text="Nobody answered the bell, so I left it with the front desk. Sam signed for it and put it behind the counter." />
          </Panel>
        ),
      },
    ],
  };

  const steps = flows[example];
  const last = steps.length - 1;
  const labels: Record<Example, string> = { update: "Save changes", checkout: "Place order", tracking: "Next update" };

  const next = () => {
    if (!validate(step)) return;
    if (step < last) return setStep(step + 1);
    if (example === "tracking") return setStep(2);
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setDone(true);
    }, 1100);
  };

  const body = (
    <>
      <StepperContent steps={steps} currentStep={step} className="min-h-[19rem]" />
      {example === "tracking" ? (
        <div className="mt-2 flex justify-end px-1 pb-1">
          <button type="button" onClick={() => setStep((s) => (s + 1) % steps.length)} className={BTN_PRIMARY}>
            {labels.tracking}
            <ArrowRightIcon className="size-4" />
          </button>
        </div>
      ) : (
        <Nav
          step={step}
          last={last}
          busy={busy}
          onBack={() => setStep(step - 1)}
          onNext={next}
          nextLabel={step === last ? (done ? "Done" : labels[example]) : "Continue"}
        />
      )}
    </>
  );

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-8">
        <div className="rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-4">
          {example === "tracking" ? (
            <div className="grid gap-4 sm:grid-cols-[13rem_1fr]">
              <Stepper steps={steps} currentStep={step} orientation="vertical" showProgress={false} />
              <div>{body}</div>
            </div>
          ) : (
            <>
              {/* Going forward needs a valid step; going back never does. */}
              <Stepper
                key={example}
                steps={steps}
                currentStep={step}
                onStepChange={(target) => {
                  if (target < step || validate(step)) setStep(target);
                }}
              />
              {body}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
```

## Checkout

Plan, billing, payment and confirm, with a brand logo on each step.

```tsx
"use client";

import { Stepper, StepperContent, type Step } from "@/components/custom/blocks/StepperBlock";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from "@/components/custom/ui/animated-icons";
import { BrandMark } from "@/components/custom/ui/brand-marks";
import { cn } from "@/lib/utils";
import { useState } from "react";

type Example = "update" | "checkout" | "tracking";

const SOFT = "[transition-timing-function:cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const BTN = `inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,opacity,transform] duration-500 ${SOFT} active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55`;
const BTN_WELL = `${BTN} ${WELL} text-foreground hover:bg-[#EFEFED] dark:hover:bg-background/70`;
const BTN_PRIMARY = `${BTN} bg-primary text-primary-foreground hover:opacity-90`;

/** A labelled input on a well. Errors show under it and use the destructive token. */
function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
  type?: string;
  error?: string;
}) {
  return (
    <label data-arrive className="flex min-w-0 flex-col gap-1.5">
      <span className="text-xs font-medium text-foreground">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className={cn(
          "h-11 w-full rounded-full px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground",
          `${WELL} transition-shadow duration-500 ${SOFT} focus-visible:ring-2 focus-visible:ring-ring/30`,
          error && "ring-2 ring-destructive/30",
        )}
      />
      {error && (
        <span role="alert" className="text-xs text-destructive">
          {error}
        </span>
      )}
    </label>
  );
}

/** A row of exclusive choices. */
function Choice({ options, value, onChange }: { options: string[]; value: string; onChange: (next: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          data-arrive
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={cn(
            `h-10 cursor-pointer rounded-full px-4 text-xs font-medium transition-[background-color,color,transform] duration-500 ${SOFT} active:scale-[0.98] sm:text-sm`,
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            value === option
              ? "bg-primary text-primary-foreground"
              : `${WELL} text-muted-foreground hover:bg-[#EFEFED] hover:text-foreground dark:hover:bg-background/70`,
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function Panel({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="px-1 pt-5 pb-1">
      <h3 data-arrive className="text-base font-semibold text-foreground sm:text-lg">
        {title}
      </h3>
      <p data-arrive className="mt-1 text-xs text-muted-foreground sm:text-sm">
        {text}
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">{children}</div>
    </div>
  );
}

/** A message from a person on the order: a rider, a packer. */
function Note({ who, role, time, text }: { who: string; role: string; time: string; text: string }) {
  const hue = [...who].reduce((sum, ch) => (sum * 31 + ch.charCodeAt(0)) % 360, 7);
  return (
    <div data-arrive className={cn("col-span-full flex items-start gap-3 rounded-[1.25rem] p-3 sm:p-4", WELL)}>
      <span
        aria-hidden
        className="grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold text-white"
        style={{ background: `oklch(0.62 0.15 ${hue})` }}
      >
        {who.split(" ").map((w) => w[0]).join("")}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">
          {who} <span className="font-normal text-muted-foreground">· {role} · {time}</span>
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">{text}</p>
      </div>
    </div>
  );
}

/** Label and value rows, with an optional total. */
function Items({ rows, total }: { rows: [string, string][]; total?: string }) {
  return (
    <dl data-arrive className={cn("col-span-full grid gap-2 rounded-[1.25rem] p-3 text-xs sm:p-4 sm:text-sm", WELL)}>
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-center justify-between gap-3">
          <dt className="min-w-0 truncate text-muted-foreground">{k}</dt>
          <dd className="shrink-0 font-medium text-foreground">{v}</dd>
        </div>
      ))}
      {total && (
        <div className="flex items-center justify-between gap-3 pt-1 font-semibold text-foreground">
          <dt>Total</dt>
          <dd>{total}</dd>
        </div>
      )}
    </dl>
  );
}

function Summary({ rows }: { rows: [string, string][] }) {
  return (
    <dl data-arrive className={cn("col-span-full grid grid-cols-2 gap-3 rounded-[1.25rem] p-4 text-xs", WELL)}>
      {rows.map(([k, v]) => (
        <div key={k} className="min-w-0">
          <dt className="text-muted-foreground">{k}</dt>
          <dd className="truncate text-sm font-medium text-foreground">{v || "Not set"}</dd>
        </div>
      ))}
    </dl>
  );
}

function Nav({
  step,
  last,
  onBack,
  onNext,
  nextLabel,
  busy,
}: {
  step: number;
  last: number;
  onBack: () => void;
  onNext: () => void;
  nextLabel: string;
  busy?: boolean;
}) {
  return (
    <div className="mt-2 flex items-center justify-between gap-2 px-1 pb-1">
      <button type="button" onClick={onBack} disabled={step === 0 || busy} className={BTN_WELL}>
        <ArrowLeftIcon className="size-4" />
        Back
      </button>
      <button type="button" onClick={onNext} disabled={busy} className={BTN_PRIMARY}>
        {busy ? "Saving…" : nextLabel}
        {step === last ? <CheckIcon className="size-4" /> : <ArrowRightIcon className="size-4" />}
      </button>
    </div>
  );
}

export default function StepperDemo({ example = "checkout" }: { example?: Example }) {
  const [step, setStep] = useState(example === "tracking" ? 2 : 0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [f, setF] = useState({
    name: "",
    email: "",
    company: "",
    role: "Designer",
    password: "",
    confirm: "",
    plan: "Pro",
    address: "",
    city: "",
    card: "Visa",
    phone: "",
    title: "",
    visibility: "My team",
    site: "",
    size: "2 to 10",
    twofa: "Authenticator app",
    postcode: "",
    country: "",
    vat: "",
    holder: "",
    number: "",
    expiry: "",
    cvc: "",
  });
  const set = (key: keyof typeof f) => (next: string) => setF((p) => ({ ...p, [key]: next }));

  // Required fields per step. A blocked step says why instead of failing silently.
  const rules: Record<Example, Record<number, [keyof typeof f, string][]>> = {
    update: {
      0: [["name", "Enter your name"], ["email", "Enter your email"]],
      1: [["company", "Enter your company"]],
      2: [["password", "Choose a password"]],
    },
    checkout: { 1: [["address", "Enter your address"], ["city", "Enter your city"]] },
    tracking: {},
  };
  const validate = (at: number) => {
    const next: Record<string, string> = {};
    (rules[example][at] ?? []).forEach(([key, message]) => {
      if (!f[key].trim()) next[key] = message;
    });
    if (example === "update" && at === 2 && f.password && f.password !== f.confirm) next.confirm = "Passwords do not match";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const flows: Record<Example, Step[]> = {
    update: [
      {
        id: "profile",
        title: "Profile",
        description: "Your details",
        content: (
          <Panel title="Update your information" text="This is how teammates see you across the workspace.">
            <Field label="Full name" value={f.name} onChange={set("name")} placeholder="Alex Rivera" error={errors.name} />
            <Field label="Work email" type="email" value={f.email} onChange={set("email")} placeholder="alex@company.com" error={errors.email} />
            <Field label="Phone" type="tel" value={f.phone} onChange={set("phone")} placeholder="+49 30 1234 5678" />
            <Field label="Job title" value={f.title} onChange={set("title")} placeholder="Product designer" />
            <div className="col-span-full flex flex-col gap-1.5">
              <span data-arrive className="text-xs font-medium text-foreground">Who can see your profile</span>
              <Choice options={["Everyone", "My team", "Only me"]} value={f.visibility} onChange={set("visibility")} />
            </div>
          </Panel>
        ),
      },
      {
        id: "workspace",
        title: "Workspace",
        description: "Company and role",
        content: (
          <Panel title="Workspace" text="Tell us where you work so we can tailor your dashboard.">
            <Field label="Company" value={f.company} onChange={set("company")} placeholder="Acme Inc." error={errors.company} />
            <Field label="Website" value={f.site} onChange={set("site")} placeholder="acme.com" />
            <div className="col-span-full flex flex-col gap-1.5">
              <span data-arrive className="text-xs font-medium text-foreground">Role</span>
              <Choice options={["Designer", "Developer", "Founder", "Marketer"]} value={f.role} onChange={set("role")} />
            </div>
            <div className="col-span-full flex flex-col gap-1.5">
              <span data-arrive className="text-xs font-medium text-foreground">Team size</span>
              <Choice options={["Just me", "2 to 10", "11 to 50", "50+"]} value={f.size} onChange={set("size")} />
            </div>
          </Panel>
        ),
      },
      {
        id: "security",
        title: "Security",
        description: "Password",
        content: (
          <Panel title="Change your password" text="Use at least 8 characters, and avoid one you use elsewhere.">
            <Field label="New password" type="password" value={f.password} onChange={set("password")} placeholder="••••••••" error={errors.password} />
            <Field label="Confirm password" type="password" value={f.confirm} onChange={set("confirm")} placeholder="••••••••" error={errors.confirm} />
            <div className="col-span-full flex flex-col gap-1.5">
              <span data-arrive className="text-xs font-medium text-foreground">Two-step sign in</span>
              <Choice options={["Off", "Authenticator app", "Text message"]} value={f.twofa} onChange={set("twofa")} />
              <p data-arrive className="text-xs text-muted-foreground">We will ask for a code whenever you sign in on a new device.</p>
            </div>
          </Panel>
        ),
      },
      {
        id: "review",
        title: "Review",
        description: "Save changes",
        content: (
          <Panel title={done ? "Changes saved" : "Review and save"} text={done ? "Your information is up to date. We emailed you a confirmation." : "Check everything before you save."}>
            <Summary
              rows={[
                ["Name", f.name],
                ["Email", f.email],
                ["Phone", f.phone],
                ["Job title", f.title],
                ["Company", f.company],
                ["Role", f.role],
                ["Team size", f.size],
                ["Two-step sign in", f.twofa],
              ]}
            />
          </Panel>
        ),
      },
    ],
    checkout: [
      {
        id: "plan",
        title: "Plan",
        description: "Pick a plan",
        logo: <BrandMark name="pro" className="size-5" />,
        content: (
          <Panel title="Choose your plan" text="Billed monthly. Change or cancel any time.">
            <div className="col-span-full"><Choice options={["Starter", "Pro", "Team"]} value={f.plan} onChange={set("plan")} /></div>
            <Items
              rows={
                f.plan === "Starter"
                  ? [["Projects", "3"], ["Seats", "1"], ["Support", "Community"]]
                  : f.plan === "Pro"
                    ? [["Projects", "Unlimited"], ["Seats", "5"], ["Support", "Email, 24h"]]
                    : [["Projects", "Unlimited"], ["Seats", "25"], ["Support", "Priority chat"]]
              }
              total={f.plan === "Starter" ? "$9 / mo" : f.plan === "Pro" ? "$29 / mo" : "$79 / mo"}
            />
          </Panel>
        ),
      },
      {
        id: "billing",
        title: "Billing",
        description: "Address",
        logo: <BrandMark name="bank" className="size-5" />,
        content: (
          <Panel title="Billing address" text="Used for your invoice and any local tax.">
            <Field label="Address" value={f.address} onChange={set("address")} placeholder="21 Market Street" error={errors.address} />
            <Field label="City" value={f.city} onChange={set("city")} placeholder="Berlin" error={errors.city} />
            <Field label="Postcode" value={f.postcode} onChange={set("postcode")} placeholder="10115" />
            <Field label="Country" value={f.country} onChange={set("country")} placeholder="Germany" />
            <Field label="VAT number (optional)" value={f.vat} onChange={set("vat")} placeholder="DE123456789" />
          </Panel>
        ),
      },
      {
        id: "payment",
        title: "Payment",
        description: "Pay by card",
        logo: <BrandMark name="visa" className="size-6" />,
        content: (
          <Panel title="Payment method" text="Your card is charged after you confirm.">
            <div className="col-span-full"><Choice options={["Visa", "Mastercard", "PayPal"]} value={f.card} onChange={set("card")} /></div>
            <Field label="Name on card" value={f.holder} onChange={set("holder")} placeholder="Alex Rivera" />
            <Field label="Card number" value={f.number} onChange={set("number")} placeholder="4242 4242 4242 4242" />
            <Field label="Expiry" value={f.expiry} onChange={set("expiry")} placeholder="MM / YY" />
            <Field label="CVC" value={f.cvc} onChange={set("cvc")} placeholder="123" />
          </Panel>
        ),
      },
      {
        id: "confirm",
        title: "Confirm",
        description: "Place order",
        logo: <BrandMark name="team" className="size-5" />,
        content: (
          <Panel title={done ? "Order placed" : "Confirm your order"} text={done ? "A receipt is on its way to your inbox." : "Nothing is charged until you confirm."}>
            <Items
              rows={[
                [`${f.plan} plan, monthly`, f.plan === "Starter" ? "$9.00" : f.plan === "Pro" ? "$29.00" : "$79.00"],
                ["Tax (19%)", f.plan === "Starter" ? "$1.71" : f.plan === "Pro" ? "$5.51" : "$15.01"],
                ["Pay with", f.card],
                ["Bill to", [f.address, f.city].filter(Boolean).join(", ") || "Not set"],
              ]}
              total={f.plan === "Starter" ? "$10.71" : f.plan === "Pro" ? "$34.51" : "$94.01"}
            />
          </Panel>
        ),
      },
    ],
    tracking: [
      {
        id: "placed",
        title: "Placed",
        description: "Mar 4, 09:12",
        logo: <BrandMark name="starter" className="size-5" />,
        content: (
          <Panel title="Order #4821 placed" text="Paid with Visa ending 4242. A receipt was emailed to you.">
            <Items rows={[["Linen overshirt, sand (M)", "$89.00"], ["Canvas tote", "$24.00"], ["Shipping", "Free"]]} total="$113.00" />
          </Panel>
        ),
      },
      {
        id: "packed",
        title: "Packed",
        description: "Mar 4, 15:40",
        logo: <BrandMark name="json" className="size-5" />,
        content: (
          <Panel title="Packed at the Berlin hub" text="Two items in one box, ready for pickup.">
            <Note who="Lena K." role="Warehouse" time="Mar 4, 15:40" text="Gift wrapped the tote as you asked. The overshirt had a loose tag, so I swapped it for a fresh one." />
          </Panel>
        ),
      },
      {
        id: "shipped",
        title: "Shipped",
        description: "Mar 5, 08:05",
        logo: <BrandMark name="vite" className="size-5" />,
        content: (
          <Panel title="Out for delivery" text="Arriving today between 4 and 6 pm.">
            <Note who="Marco D." role="Your rider" time="Mar 5, 08:05" text="Picked up your parcel. I will call when I am about 10 minutes away, so please keep your phone close." />
            <Items rows={[["Courier", "Swift Parcel"], ["Tracking no.", "SP 7731 0482"], ["Stops before you", "3"]]} />
          </Panel>
        ),
      },
      {
        id: "delivered",
        title: "Delivered",
        description: "Expected Mar 5",
        logo: <BrandMark name="pro" className="size-5" />,
        content: (
          <Panel title="Delivered" text="Signed for by Sam at the front desk.">
            <Note who="Marco D." role="Your rider" time="Mar 5, 16:52" text="Nobody answered the bell, so I left it with the front desk. Sam signed for it and put it behind the counter." />
          </Panel>
        ),
      },
    ],
  };

  const steps = flows[example];
  const last = steps.length - 1;
  const labels: Record<Example, string> = { update: "Save changes", checkout: "Place order", tracking: "Next update" };

  const next = () => {
    if (!validate(step)) return;
    if (step < last) return setStep(step + 1);
    if (example === "tracking") return setStep(2);
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setDone(true);
    }, 1100);
  };

  const body = (
    <>
      <StepperContent steps={steps} currentStep={step} className="min-h-[19rem]" />
      {example === "tracking" ? (
        <div className="mt-2 flex justify-end px-1 pb-1">
          <button type="button" onClick={() => setStep((s) => (s + 1) % steps.length)} className={BTN_PRIMARY}>
            {labels.tracking}
            <ArrowRightIcon className="size-4" />
          </button>
        </div>
      ) : (
        <Nav
          step={step}
          last={last}
          busy={busy}
          onBack={() => setStep(step - 1)}
          onNext={next}
          nextLabel={step === last ? (done ? "Done" : labels[example]) : "Continue"}
        />
      )}
    </>
  );

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-8">
        <div className="rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-4">
          {example === "tracking" ? (
            <div className="grid gap-4 sm:grid-cols-[13rem_1fr]">
              <Stepper steps={steps} currentStep={step} orientation="vertical" showProgress={false} />
              <div>{body}</div>
            </div>
          ) : (
            <>
              {/* Going forward needs a valid step; going back never does. */}
              <Stepper
                key={example}
                steps={steps}
                currentStep={step}
                onStepChange={(target) => {
                  if (target < step || validate(step)) setStep(target);
                }}
              />
              {body}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
```

## Order tracking

A vertical, read-only tracker. Leave out `onStepChange` and the steps become a status list.

```tsx
"use client";

import { Stepper, StepperContent, type Step } from "@/components/custom/blocks/StepperBlock";
import { ArrowLeftIcon, ArrowRightIcon, CheckIcon } from "@/components/custom/ui/animated-icons";
import { BrandMark } from "@/components/custom/ui/brand-marks";
import { cn } from "@/lib/utils";
import { useState } from "react";

type Example = "update" | "checkout" | "tracking";

const SOFT = "[transition-timing-function:cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const BTN = `inline-flex h-11 cursor-pointer items-center gap-2 rounded-full px-5 text-sm font-medium transition-[background-color,opacity,transform] duration-500 ${SOFT} active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55`;
const BTN_WELL = `${BTN} ${WELL} text-foreground hover:bg-[#EFEFED] dark:hover:bg-background/70`;
const BTN_PRIMARY = `${BTN} bg-primary text-primary-foreground hover:opacity-90`;

/** A labelled input on a well. Errors show under it and use the destructive token. */
function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
}: {
  label: string;
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
  type?: string;
  error?: string;
}) {
  return (
    <label data-arrive className="flex min-w-0 flex-col gap-1.5">
      <span className="text-xs font-medium text-foreground">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        className={cn(
          "h-11 w-full rounded-full px-4 text-sm text-foreground outline-none placeholder:text-muted-foreground",
          `${WELL} transition-shadow duration-500 ${SOFT} focus-visible:ring-2 focus-visible:ring-ring/30`,
          error && "ring-2 ring-destructive/30",
        )}
      />
      {error && (
        <span role="alert" className="text-xs text-destructive">
          {error}
        </span>
      )}
    </label>
  );
}

/** A row of exclusive choices. */
function Choice({ options, value, onChange }: { options: string[]; value: string; onChange: (next: string) => void }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => (
        <button
          key={option}
          data-arrive
          type="button"
          aria-pressed={value === option}
          onClick={() => onChange(option)}
          className={cn(
            `h-10 cursor-pointer rounded-full px-4 text-xs font-medium transition-[background-color,color,transform] duration-500 ${SOFT} active:scale-[0.98] sm:text-sm`,
            "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            value === option
              ? "bg-primary text-primary-foreground"
              : `${WELL} text-muted-foreground hover:bg-[#EFEFED] hover:text-foreground dark:hover:bg-background/70`,
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function Panel({ title, text, children }: { title: string; text: string; children?: React.ReactNode }) {
  return (
    <div className="px-1 pt-5 pb-1">
      <h3 data-arrive className="text-base font-semibold text-foreground sm:text-lg">
        {title}
      </h3>
      <p data-arrive className="mt-1 text-xs text-muted-foreground sm:text-sm">
        {text}
      </p>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">{children}</div>
    </div>
  );
}

/** A message from a person on the order: a rider, a packer. */
function Note({ who, role, time, text }: { who: string; role: string; time: string; text: string }) {
  const hue = [...who].reduce((sum, ch) => (sum * 31 + ch.charCodeAt(0)) % 360, 7);
  return (
    <div data-arrive className={cn("col-span-full flex items-start gap-3 rounded-[1.25rem] p-3 sm:p-4", WELL)}>
      <span
        aria-hidden
        className="grid size-9 shrink-0 place-items-center rounded-full text-xs font-semibold text-white"
        style={{ background: `oklch(0.62 0.15 ${hue})` }}
      >
        {who.split(" ").map((w) => w[0]).join("")}
      </span>
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">
          {who} <span className="font-normal text-muted-foreground">· {role} · {time}</span>
        </p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground sm:text-sm">{text}</p>
      </div>
    </div>
  );
}

/** Label and value rows, with an optional total. */
function Items({ rows, total }: { rows: [string, string][]; total?: string }) {
  return (
    <dl data-arrive className={cn("col-span-full grid gap-2 rounded-[1.25rem] p-3 text-xs sm:p-4 sm:text-sm", WELL)}>
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-center justify-between gap-3">
          <dt className="min-w-0 truncate text-muted-foreground">{k}</dt>
          <dd className="shrink-0 font-medium text-foreground">{v}</dd>
        </div>
      ))}
      {total && (
        <div className="flex items-center justify-between gap-3 pt-1 font-semibold text-foreground">
          <dt>Total</dt>
          <dd>{total}</dd>
        </div>
      )}
    </dl>
  );
}

function Summary({ rows }: { rows: [string, string][] }) {
  return (
    <dl data-arrive className={cn("col-span-full grid grid-cols-2 gap-3 rounded-[1.25rem] p-4 text-xs", WELL)}>
      {rows.map(([k, v]) => (
        <div key={k} className="min-w-0">
          <dt className="text-muted-foreground">{k}</dt>
          <dd className="truncate text-sm font-medium text-foreground">{v || "Not set"}</dd>
        </div>
      ))}
    </dl>
  );
}

function Nav({
  step,
  last,
  onBack,
  onNext,
  nextLabel,
  busy,
}: {
  step: number;
  last: number;
  onBack: () => void;
  onNext: () => void;
  nextLabel: string;
  busy?: boolean;
}) {
  return (
    <div className="mt-2 flex items-center justify-between gap-2 px-1 pb-1">
      <button type="button" onClick={onBack} disabled={step === 0 || busy} className={BTN_WELL}>
        <ArrowLeftIcon className="size-4" />
        Back
      </button>
      <button type="button" onClick={onNext} disabled={busy} className={BTN_PRIMARY}>
        {busy ? "Saving…" : nextLabel}
        {step === last ? <CheckIcon className="size-4" /> : <ArrowRightIcon className="size-4" />}
      </button>
    </div>
  );
}

export default function StepperDemo({ example = "tracking" }: { example?: Example }) {
  const [step, setStep] = useState(example === "tracking" ? 2 : 0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [f, setF] = useState({
    name: "",
    email: "",
    company: "",
    role: "Designer",
    password: "",
    confirm: "",
    plan: "Pro",
    address: "",
    city: "",
    card: "Visa",
    phone: "",
    title: "",
    visibility: "My team",
    site: "",
    size: "2 to 10",
    twofa: "Authenticator app",
    postcode: "",
    country: "",
    vat: "",
    holder: "",
    number: "",
    expiry: "",
    cvc: "",
  });
  const set = (key: keyof typeof f) => (next: string) => setF((p) => ({ ...p, [key]: next }));

  // Required fields per step. A blocked step says why instead of failing silently.
  const rules: Record<Example, Record<number, [keyof typeof f, string][]>> = {
    update: {
      0: [["name", "Enter your name"], ["email", "Enter your email"]],
      1: [["company", "Enter your company"]],
      2: [["password", "Choose a password"]],
    },
    checkout: { 1: [["address", "Enter your address"], ["city", "Enter your city"]] },
    tracking: {},
  };
  const validate = (at: number) => {
    const next: Record<string, string> = {};
    (rules[example][at] ?? []).forEach(([key, message]) => {
      if (!f[key].trim()) next[key] = message;
    });
    if (example === "update" && at === 2 && f.password && f.password !== f.confirm) next.confirm = "Passwords do not match";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const flows: Record<Example, Step[]> = {
    update: [
      {
        id: "profile",
        title: "Profile",
        description: "Your details",
        content: (
          <Panel title="Update your information" text="This is how teammates see you across the workspace.">
            <Field label="Full name" value={f.name} onChange={set("name")} placeholder="Alex Rivera" error={errors.name} />
            <Field label="Work email" type="email" value={f.email} onChange={set("email")} placeholder="alex@company.com" error={errors.email} />
            <Field label="Phone" type="tel" value={f.phone} onChange={set("phone")} placeholder="+49 30 1234 5678" />
            <Field label="Job title" value={f.title} onChange={set("title")} placeholder="Product designer" />
            <div className="col-span-full flex flex-col gap-1.5">
              <span data-arrive className="text-xs font-medium text-foreground">Who can see your profile</span>
              <Choice options={["Everyone", "My team", "Only me"]} value={f.visibility} onChange={set("visibility")} />
            </div>
          </Panel>
        ),
      },
      {
        id: "workspace",
        title: "Workspace",
        description: "Company and role",
        content: (
          <Panel title="Workspace" text="Tell us where you work so we can tailor your dashboard.">
            <Field label="Company" value={f.company} onChange={set("company")} placeholder="Acme Inc." error={errors.company} />
            <Field label="Website" value={f.site} onChange={set("site")} placeholder="acme.com" />
            <div className="col-span-full flex flex-col gap-1.5">
              <span data-arrive className="text-xs font-medium text-foreground">Role</span>
              <Choice options={["Designer", "Developer", "Founder", "Marketer"]} value={f.role} onChange={set("role")} />
            </div>
            <div className="col-span-full flex flex-col gap-1.5">
              <span data-arrive className="text-xs font-medium text-foreground">Team size</span>
              <Choice options={["Just me", "2 to 10", "11 to 50", "50+"]} value={f.size} onChange={set("size")} />
            </div>
          </Panel>
        ),
      },
      {
        id: "security",
        title: "Security",
        description: "Password",
        content: (
          <Panel title="Change your password" text="Use at least 8 characters, and avoid one you use elsewhere.">
            <Field label="New password" type="password" value={f.password} onChange={set("password")} placeholder="••••••••" error={errors.password} />
            <Field label="Confirm password" type="password" value={f.confirm} onChange={set("confirm")} placeholder="••••••••" error={errors.confirm} />
            <div className="col-span-full flex flex-col gap-1.5">
              <span data-arrive className="text-xs font-medium text-foreground">Two-step sign in</span>
              <Choice options={["Off", "Authenticator app", "Text message"]} value={f.twofa} onChange={set("twofa")} />
              <p data-arrive className="text-xs text-muted-foreground">We will ask for a code whenever you sign in on a new device.</p>
            </div>
          </Panel>
        ),
      },
      {
        id: "review",
        title: "Review",
        description: "Save changes",
        content: (
          <Panel title={done ? "Changes saved" : "Review and save"} text={done ? "Your information is up to date. We emailed you a confirmation." : "Check everything before you save."}>
            <Summary
              rows={[
                ["Name", f.name],
                ["Email", f.email],
                ["Phone", f.phone],
                ["Job title", f.title],
                ["Company", f.company],
                ["Role", f.role],
                ["Team size", f.size],
                ["Two-step sign in", f.twofa],
              ]}
            />
          </Panel>
        ),
      },
    ],
    checkout: [
      {
        id: "plan",
        title: "Plan",
        description: "Pick a plan",
        logo: <BrandMark name="pro" className="size-5" />,
        content: (
          <Panel title="Choose your plan" text="Billed monthly. Change or cancel any time.">
            <div className="col-span-full"><Choice options={["Starter", "Pro", "Team"]} value={f.plan} onChange={set("plan")} /></div>
            <Items
              rows={
                f.plan === "Starter"
                  ? [["Projects", "3"], ["Seats", "1"], ["Support", "Community"]]
                  : f.plan === "Pro"
                    ? [["Projects", "Unlimited"], ["Seats", "5"], ["Support", "Email, 24h"]]
                    : [["Projects", "Unlimited"], ["Seats", "25"], ["Support", "Priority chat"]]
              }
              total={f.plan === "Starter" ? "$9 / mo" : f.plan === "Pro" ? "$29 / mo" : "$79 / mo"}
            />
          </Panel>
        ),
      },
      {
        id: "billing",
        title: "Billing",
        description: "Address",
        logo: <BrandMark name="bank" className="size-5" />,
        content: (
          <Panel title="Billing address" text="Used for your invoice and any local tax.">
            <Field label="Address" value={f.address} onChange={set("address")} placeholder="21 Market Street" error={errors.address} />
            <Field label="City" value={f.city} onChange={set("city")} placeholder="Berlin" error={errors.city} />
            <Field label="Postcode" value={f.postcode} onChange={set("postcode")} placeholder="10115" />
            <Field label="Country" value={f.country} onChange={set("country")} placeholder="Germany" />
            <Field label="VAT number (optional)" value={f.vat} onChange={set("vat")} placeholder="DE123456789" />
          </Panel>
        ),
      },
      {
        id: "payment",
        title: "Payment",
        description: "Pay by card",
        logo: <BrandMark name="visa" className="size-6" />,
        content: (
          <Panel title="Payment method" text="Your card is charged after you confirm.">
            <div className="col-span-full"><Choice options={["Visa", "Mastercard", "PayPal"]} value={f.card} onChange={set("card")} /></div>
            <Field label="Name on card" value={f.holder} onChange={set("holder")} placeholder="Alex Rivera" />
            <Field label="Card number" value={f.number} onChange={set("number")} placeholder="4242 4242 4242 4242" />
            <Field label="Expiry" value={f.expiry} onChange={set("expiry")} placeholder="MM / YY" />
            <Field label="CVC" value={f.cvc} onChange={set("cvc")} placeholder="123" />
          </Panel>
        ),
      },
      {
        id: "confirm",
        title: "Confirm",
        description: "Place order",
        logo: <BrandMark name="team" className="size-5" />,
        content: (
          <Panel title={done ? "Order placed" : "Confirm your order"} text={done ? "A receipt is on its way to your inbox." : "Nothing is charged until you confirm."}>
            <Items
              rows={[
                [`${f.plan} plan, monthly`, f.plan === "Starter" ? "$9.00" : f.plan === "Pro" ? "$29.00" : "$79.00"],
                ["Tax (19%)", f.plan === "Starter" ? "$1.71" : f.plan === "Pro" ? "$5.51" : "$15.01"],
                ["Pay with", f.card],
                ["Bill to", [f.address, f.city].filter(Boolean).join(", ") || "Not set"],
              ]}
              total={f.plan === "Starter" ? "$10.71" : f.plan === "Pro" ? "$34.51" : "$94.01"}
            />
          </Panel>
        ),
      },
    ],
    tracking: [
      {
        id: "placed",
        title: "Placed",
        description: "Mar 4, 09:12",
        logo: <BrandMark name="starter" className="size-5" />,
        content: (
          <Panel title="Order #4821 placed" text="Paid with Visa ending 4242. A receipt was emailed to you.">
            <Items rows={[["Linen overshirt, sand (M)", "$89.00"], ["Canvas tote", "$24.00"], ["Shipping", "Free"]]} total="$113.00" />
          </Panel>
        ),
      },
      {
        id: "packed",
        title: "Packed",
        description: "Mar 4, 15:40",
        logo: <BrandMark name="json" className="size-5" />,
        content: (
          <Panel title="Packed at the Berlin hub" text="Two items in one box, ready for pickup.">
            <Note who="Lena K." role="Warehouse" time="Mar 4, 15:40" text="Gift wrapped the tote as you asked. The overshirt had a loose tag, so I swapped it for a fresh one." />
          </Panel>
        ),
      },
      {
        id: "shipped",
        title: "Shipped",
        description: "Mar 5, 08:05",
        logo: <BrandMark name="vite" className="size-5" />,
        content: (
          <Panel title="Out for delivery" text="Arriving today between 4 and 6 pm.">
            <Note who="Marco D." role="Your rider" time="Mar 5, 08:05" text="Picked up your parcel. I will call when I am about 10 minutes away, so please keep your phone close." />
            <Items rows={[["Courier", "Swift Parcel"], ["Tracking no.", "SP 7731 0482"], ["Stops before you", "3"]]} />
          </Panel>
        ),
      },
      {
        id: "delivered",
        title: "Delivered",
        description: "Expected Mar 5",
        logo: <BrandMark name="pro" className="size-5" />,
        content: (
          <Panel title="Delivered" text="Signed for by Sam at the front desk.">
            <Note who="Marco D." role="Your rider" time="Mar 5, 16:52" text="Nobody answered the bell, so I left it with the front desk. Sam signed for it and put it behind the counter." />
          </Panel>
        ),
      },
    ],
  };

  const steps = flows[example];
  const last = steps.length - 1;
  const labels: Record<Example, string> = { update: "Save changes", checkout: "Place order", tracking: "Next update" };

  const next = () => {
    if (!validate(step)) return;
    if (step < last) return setStep(step + 1);
    if (example === "tracking") return setStep(2);
    setBusy(true);
    setTimeout(() => {
      setBusy(false);
      setDone(true);
    }, 1100);
  };

  const body = (
    <>
      <StepperContent steps={steps} currentStep={step} className="min-h-[19rem]" />
      {example === "tracking" ? (
        <div className="mt-2 flex justify-end px-1 pb-1">
          <button type="button" onClick={() => setStep((s) => (s + 1) % steps.length)} className={BTN_PRIMARY}>
            {labels.tracking}
            <ArrowRightIcon className="size-4" />
          </button>
        </div>
      ) : (
        <Nav
          step={step}
          last={last}
          busy={busy}
          onBack={() => setStep(step - 1)}
          onNext={next}
          nextLabel={step === last ? (done ? "Done" : labels[example]) : "Continue"}
        />
      )}
    </>
  );

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-8">
        <div className="rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-4">
          {example === "tracking" ? (
            <div className="grid gap-4 sm:grid-cols-[13rem_1fr]">
              <Stepper steps={steps} currentStep={step} orientation="vertical" showProgress={false} />
              <div>{body}</div>
            </div>
          ) : (
            <>
              {/* Going forward needs a valid step; going back never does. */}
              <Stepper
                key={example}
                steps={steps}
                currentStep={step}
                onStepChange={(target) => {
                  if (target < step || validate(step)) setStep(target);
                }}
              />
              {body}
            </>
          )}
        </div>
      </div>
    </div>
  );
}
```

## About Shadcn Stepper

**What it is.** `Stepper` is the track of steps and `StepperContent` shows the active step's panel. Both read the same `steps` array and a zero-indexed `currentStep` that you own.

**How it is built.** Plain CSS transitions and the Web Animations API, with no animation library. The active pill is sized to one cell and moved by whole cells, so it never needs measuring. A second pill follows the pointer through `useHoverPill`. Markers use `LogoPlate`, `BrandMark` and the animated check from `ui-animated-icons`, and every colour is a theme token. Reduced motion shows the end state.

**When to use it.** Onboarding, checkout and setup flows with 3 to 6 known steps. Under 640 px the horizontal labels are hidden and the markers stay, so keep titles short.

## For AI agents

**When to use**

- Multi-step forms and setup flows with a visible progress track
- A read-only progress indicator (omit `onStepChange`)

**When not to**

- Full-screen one-question-at-a-time flows: use [Wizard](https://avaraui.com/docs/nextjs/wizard)
- Scroll-driven feature walkthroughs: use [Split Stepper](https://avaraui.com/docs/nextjs/split-stepper)

**Agent notes**

- Named exports: `Stepper`, `StepperContent`, `type Step` from `@/components/custom/blocks/StepperBlock`
- `Step.logo` is an image URL or a node such as `<BrandMark name="vite" className="size-5" />`. Mark elements inside `content` with `data-arrive` to stagger them in.

## Props Reference

### Stepper

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| `steps` | `Step[]` | Required | The sequence. |
| `currentStep` | `number` | Required | Zero-indexed active step. |
| `onStepChange` | `(step: number) => void` | `undefined` | Makes steps clickable tabs. |
| `orientation` | `"horizontal" \| "vertical"` | `"horizontal"` | Direction of the track. |
| `showProgress` | `boolean` | `true` | The progress bar and "Step n of m" caption. |
| `className` | `string` | `undefined` | Classes for the outer wrapper. |

### StepperContent

| Prop | Type | Default | Description |
| :--- | :--- | :------ | :---------- |
| `steps` | `Step[]` | Required | The same array given to `Stepper`. |
| `currentStep` | `number` | Required | Picks the panel and the slide direction. |
| `className` | `string` | `undefined` | Classes for the wrapper. Set a `min-h-*` to stop the page jumping between panels. |

### Step

| Property | Type | Required | Description |
| :------- | :--- | :------- | :---------- |
| `id` | `string` | Yes | Stable key. |
| `title` | `string` | Yes | Label, truncated to one line. |
| `description` | `string` | No | One line under the title, from `sm` up. |
| `logo` | `string \| ReactNode` | No | Image URL or node for the marker. The step number shows without it. |
| `content` | `ReactNode` | No | The panel for `StepperContent`. |

## Works with other components

- Put [Input](https://avaraui.com/docs/nextjs/input) fields inside a step's `content`.
- Finish with [Sonner](https://avaraui.com/docs/nextjs/sonner) for a success toast.
- For tabs that own their own panels, use [Tabs](https://avaraui.com/docs/nextjs/vertical-tabs) instead.

## How do I build a multi-step form in React?

Give `Stepper` and `StepperContent` the same `steps` and a `currentStep` held in state, then change it from your own Back and Continue buttons.

## Do I need StepperContent?

No. `Stepper` works alone as a progress header. `StepperContent` only renders the active step's `content` and blurs it in on each change.

## How do I let users jump to a step?

Pass `onStepChange`. The steps become `role="tab"` buttons with arrow-key, Home and End movement. Gate it with your own validation, as the callback receives the index they asked for.

## Can I use my own logos?

Yes. Set `logo` to an image URL or any inline SVG. The built-in `BrandMark` names are `react`, `nextjs`, `vite`, `vue`, `typescript`, `tailwind` and `json`.

## How does it look on a phone?

Below 640 px the horizontal track shows markers only, with the title kept for screen readers, and the progress caption names the step count. The vertical track keeps its labels at a smaller size.

---

Live previews and every example: https://avaraui.com/docs/nextjs/stepper
