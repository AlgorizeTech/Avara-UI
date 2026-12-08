"use client";

import { useEffect, useRef, useState } from "react";
import { LiquidFillButton } from "@/components/custom/blocks/LiquidFillButton";
import { SelectBlock } from "@/components/custom/blocks/SelectBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";
import { CheckIcon } from "@/components/custom/ui/animated-icons";
import { blurIn } from "@/lib/animate";
import { cn } from "@/lib/utils";

type Mode = "default" | "searchable" | "multiple" | "card" | "states";

const plans = [
  { label: "Starter", value: "starter", description: "For side projects · Free", leading: <BrandMark name="starter" /> },
  { label: "Pro", value: "pro", description: "For growing teams · $12 per seat", leading: <BrandMark name="pro" /> },
  { label: "Team", value: "team", description: "SSO and audit logs · $24 per seat", leading: <BrandMark name="team" /> },
];

function Payment() {
  const [method, setMethod] = useState("visa");

  return (
    <SelectBlock
      label="Payment method"
      helperText="You can change this any time."
      value={method}
      onChange={setMethod}
      options={[
        { label: "Visa", value: "visa", description: "•••• 4242 · Expires 08/27", leading: <BrandMark name="visa" /> },
        { label: "Mastercard", value: "mastercard", description: "•••• 5100 · Expires 11/26", leading: <BrandMark name="mastercard" /> },
        { label: "PayPal", value: "paypal", description: "alex@studio.co", leading: <BrandMark name="paypal" /> },
        { label: "Bank transfer", value: "bank", description: "ACH · 2 to 3 business days", leading: <BrandMark name="bank" /> },
      ]}
    />
  );
}

function Stack() {
  const [tool, setTool] = useState("");

  return (
    <SelectBlock
      searchable
      label="Framework"
      placeholder="Search your stack"
      value={tool}
      onChange={setTool}
      options={[
        { label: "React", value: "react", group: "Frameworks", leading: <BrandMark name="react" /> },
        { label: "Next.js", value: "nextjs", group: "Frameworks", leading: <BrandMark name="nextjs" /> },
        { label: "Vue", value: "vue", group: "Frameworks", leading: <BrandMark name="vue" /> },
        { label: "Vite", value: "vite", group: "Tooling", leading: <BrandMark name="vite" /> },
        { label: "Tailwind CSS", value: "tailwind", group: "Tooling", leading: <BrandMark name="tailwind" /> },
        { label: "TypeScript", value: "typescript", group: "Tooling", leading: <BrandMark name="typescript" /> },
      ]}
    />
  );
}

function Tools() {
  const [tools, setTools] = useState<string[]>(["react", "nextjs", "vue", "vite", "tailwind"]);

  return (
    <SelectBlock
      multiple
      label="Your stack"
      placeholder="Add tools"
      value={tools}
      onChange={setTools}
      options={[
        { label: "React", value: "react", leading: <BrandMark name="react" /> },
        { label: "Next.js", value: "nextjs", leading: <BrandMark name="nextjs" /> },
        { label: "Vue", value: "vue", leading: <BrandMark name="vue" /> },
        { label: "Vite", value: "vite", leading: <BrandMark name="vite" /> },
        { label: "Tailwind CSS", value: "tailwind", leading: <BrandMark name="tailwind" /> },
        { label: "TypeScript", value: "typescript", leading: <BrandMark name="typescript" /> },
      ]}
    />
  );
}

function Upgraded({ plan, onBack }: { plan: string; onBack: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) blurIn(Array.from(ref.current.querySelectorAll<HTMLElement>("[data-part]")), 70, 0, 1.7);
  }, []);

  return (
    <div ref={ref} className="flex flex-col items-center py-4 text-center">
      <span
        data-part
        className="relative mb-4 grid size-14 place-items-center rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
      >
        <span
          aria-hidden
          className="absolute inset-0 animate-ping rounded-full bg-emerald-500/20 [animation-iteration-count:2] motion-reduce:animate-none"
        />
        <CheckIcon animateOnMount className="relative size-7" />
      </span>
      <p data-part className="text-base font-semibold">You are on {plan}</p>
      <p data-part className="mt-1 max-w-[16rem] text-sm text-muted-foreground">
        Your workspace has been upgraded. A receipt is on its way to your inbox.
      </p>
      <button
        data-part
        type="button"
        onClick={onBack}
        className="mt-5 h-10 cursor-pointer rounded-full bg-[#F7F7F6] px-5 text-sm font-medium transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70"
      >
        Back
      </button>
    </div>
  );
}

function PlanCard() {
  const [plan, setPlan] = useState("");
  const [done, setDone] = useState(false);

  return (
    <div className="rounded-[1.75rem] bg-card p-5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] dark:ring-border/60">
      {done ? (
        <Upgraded plan={plans.find((p) => p.value === plan)?.label ?? ""} onBack={() => { setDone(false); setPlan(""); }} />
      ) : (
        <>
          <p className="mb-4 text-sm font-medium">Upgrade your workspace</p>
          <SelectBlock
            variant="well"
            label="Plan"
            placeholder="Choose a plan"
            value={plan}
            onChange={setPlan}
            options={plans}
          />
          <div
            inert={!plan}
            className={cn(
              "grid transition-[grid-template-rows,opacity,filter,margin] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
              plan ? "mt-4 grid-rows-[1fr] opacity-100" : "mt-0 grid-rows-[0fr] opacity-0 blur-[6px]",
            )}
          >
            <div className="-m-1 min-h-0 overflow-hidden p-1">
              <LiquidFillButton
                className="w-full"
                loadingText="Upgrading…"
                doneText="Upgraded"
                holdMs={700}
                action={() => new Promise((resolve) => setTimeout(resolve, 1400))}
                onDone={() => setDone(true)}
              >
                Proceed
              </LiquidFillButton>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function States() {
  const [method, setMethod] = useState("");
  const [plan, setPlan] = useState("");

  return (
    <div className="flex flex-col gap-6">
      <SelectBlock
        label="Payment method"
        value={method}
        onChange={setMethod}
        error={method ? undefined : "Choose a payment method to continue."}
        options={[
          { label: "Visa", value: "visa", leading: <BrandMark name="visa" /> },
          { label: "PayPal", value: "paypal", leading: <BrandMark name="paypal" /> },
        ]}
      />
      <SelectBlock
        label="Plan"
        placeholder={method ? "Choose a plan" : "Pick a payment method first"}
        disabled={!method}
        value={plan}
        onChange={setPlan}
        options={plans}
      />
    </div>
  );
}

const MODES: Record<Mode, () => React.JSX.Element> = {
  default: Payment,
  searchable: Stack,
  multiple: Tools,
  card: PlanCard,
  states: States,
};

export default function SelectDemo({ mode = "default" }: { mode?: Mode }) {
  const Example = MODES[mode] ?? Payment;

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-md p-4 sm:p-6 md:p-8">
        <Example />
      </div>
    </div>
  );
}
