"use client";

import { ToggleGroup, ToggleGroupItem } from "@/components/custom/blocks/ToggleGroupBlock";
import { AlignCenterIcon, AlignJustifyIcon, AlignLeftIcon, AlignRightIcon, BoldIcon, ItalicIcon, UnderlineIcon } from "@/components/custom/ui/animated-icons";
import { useSwapBlur } from "@/lib/animate";
import { BrandMark } from "@/components/custom/ui/brand-marks";
import { useRef, useState } from "react";

const ALIGN_CLASS: Record<string, string> = {
  left: "text-left",
  center: "text-center",
  right: "text-right",
  justify: "text-justify",
};

const STATS = {
  day: { label: "Today", visitors: "1,284", change: "+4.2%" },
  week: { label: "This week", visitors: "9,310", change: "+11.8%" },
  month: { label: "This month", visitors: "38,904", change: "+23.5%" },
};

type Range = keyof typeof STATS;

const PRICES = {
  monthly: { amount: "$24", note: "Billed monthly. Cancel any time." },
  yearly: { amount: "$19", note: "Billed $228 once a year." },
};

type Billing = keyof typeof PRICES;

const NOTES: Record<string, string> = {
  visa: "Charged instantly to your Visa card.",
  mastercard: "Charged instantly to your Mastercard.",
  paypal: "You will confirm the payment in PayPal.",
  bank: "Bank transfers can take 1 to 2 business days.",
};

export default function ToggleGroupDemo({ example = "alignment" }: { example?: "alignment" | "formatting" | "period" | "billing" | "checkout" | "stack" | "sizes" | "disabled" }) {
  const [align, setAlign] = useState("left");
  const [format, setFormat] = useState<string[]>(["bold"]);
  const [range, setRange] = useState<Range>("week");
  const panelReportingperiod = useRef<HTMLDivElement>(null);
  useSwapBlur(panelReportingperiod, range);
  const [billing, setBilling] = useState<Billing>("yearly");
  const panelBilling = useRef<HTMLDivElement>(null);
  useSwapBlur(panelBilling, billing);
  const [method, setMethod] = useState("visa");
  const [stack, setStack] = useState<string[]>(["react", "typescript"]);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
          {example === "alignment" && (
            <div className="flex w-full max-w-xs flex-col items-center gap-4">
              <ToggleGroup type="single" value={align} onValueChange={setAlign} aria-label="Text alignment">
                <ToggleGroupItem value="left" aria-label="Align left">
                  <AlignLeftIcon />
                </ToggleGroupItem>
                <ToggleGroupItem value="center" aria-label="Align center">
                  <AlignCenterIcon />
                </ToggleGroupItem>
                <ToggleGroupItem value="right" aria-label="Align right">
                  <AlignRightIcon />
                </ToggleGroupItem>
                <ToggleGroupItem value="justify" aria-label="Justify">
                  <AlignJustifyIcon />
                </ToggleGroupItem>
              </ToggleGroup>
              <p className={`w-full text-sm leading-6 text-muted-foreground ${ALIGN_CLASS[align]}`}>
                Great interfaces feel calm. Every change eases in, settles slowly and never snaps, so the whole page reads as one soft surface.
              </p>
            </div>
          )}
          {example === "formatting" && (
            <div className="flex w-full max-w-xs flex-col items-center gap-4">
              <ToggleGroup type="multiple" value={format} onValueChange={setFormat} aria-label="Text formatting">
                <ToggleGroupItem value="bold" aria-label="Bold">
                  <BoldIcon />
                </ToggleGroupItem>
                <ToggleGroupItem value="italic" aria-label="Italic">
                  <ItalicIcon />
                </ToggleGroupItem>
                <ToggleGroupItem value="underline" aria-label="Underline">
                  <UnderlineIcon />
                </ToggleGroupItem>
              </ToggleGroup>
              <p
                className={[
                  "text-base text-foreground",
                  format.includes("bold") && "font-bold",
                  format.includes("italic") && "italic",
                  format.includes("underline") && "underline",
                ]
                  .filter(Boolean)
                  .join(" ")}
              >
                Ship it on Friday.
              </p>
            </div>
          )}
          {example === "period" && (
            <div className="flex w-full max-w-sm flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-medium text-foreground">Visitors</p>
                <ToggleGroup
                  size="sm"
                  value={range}
                  onValueChange={(next) => setRange(next as Range)}
                  aria-label="Reporting period"
                >
                  <ToggleGroupItem value="day">Day</ToggleGroupItem>
                  <ToggleGroupItem value="week">Week</ToggleGroupItem>
                  <ToggleGroupItem value="month">Month</ToggleGroupItem>
                </ToggleGroup>
              </div>
              <div ref={panelReportingperiod}>
                <p data-swap className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                  {STATS[range].visitors}
                </p>
                <p data-swap className="mt-1 text-xs text-muted-foreground">
                  {STATS[range].label} ·{" "}
                  <span className="text-emerald-600 dark:text-emerald-400">{STATS[range].change}</span>
                </p>
              </div>
            </div>
          )}
          {example === "billing" && (
            <div className="flex w-full max-w-xs flex-col items-center gap-5">
              <ToggleGroup
                variant="solid"
                value={billing}
                onValueChange={(next) => setBilling(next as Billing)}
                aria-label="Billing period"
              >
                <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
                <ToggleGroupItem value="yearly">Yearly · save 20%</ToggleGroupItem>
              </ToggleGroup>
              <div ref={panelBilling} className="text-center">
                <p data-swap className="text-4xl font-semibold tracking-tight text-foreground">
                  {PRICES[billing].amount}
                  <span className="text-sm font-normal text-muted-foreground"> /month</span>
                </p>
                <p data-swap className="mt-1 text-xs text-muted-foreground">
                  {PRICES[billing].note}
                </p>
              </div>
            </div>
          )}
          {example === "checkout" && (
            <div className="flex w-full max-w-md flex-col gap-3">
              <p className="text-sm font-medium text-foreground">Pay with</p>
              <ToggleGroup variant="chips" value={method} onValueChange={setMethod} aria-label="Payment method">
                <ToggleGroupItem value="visa">
                  <BrandMark name="visa" />
                  Visa
                </ToggleGroupItem>
                <ToggleGroupItem value="mastercard">
                  <BrandMark name="mastercard" />
                  Mastercard
                </ToggleGroupItem>
                <ToggleGroupItem value="paypal">
                  <BrandMark name="paypal" />
                  PayPal
                </ToggleGroupItem>
                <ToggleGroupItem value="bank">
                  <BrandMark name="bank" />
                  Bank
                </ToggleGroupItem>
              </ToggleGroup>
              <p className="text-xs text-muted-foreground">{NOTES[method]}</p>
            </div>
          )}
          {example === "stack" && (
            <div className="flex w-full max-w-md flex-col gap-3">
              <p className="text-sm font-medium text-foreground">What are you building with?</p>
              <ToggleGroup type="multiple" variant="chips" value={stack} onValueChange={setStack} aria-label="Tech stack">
                <ToggleGroupItem value="react">
                  <BrandMark name="react" />
                  React
                </ToggleGroupItem>
                <ToggleGroupItem value="nextjs">
                  <BrandMark name="nextjs" />
                  Next.js
                </ToggleGroupItem>
                <ToggleGroupItem value="vite">
                  <BrandMark name="vite" />
                  Vite
                </ToggleGroupItem>
                <ToggleGroupItem value="vue">
                  <BrandMark name="vue" />
                  Vue
                </ToggleGroupItem>
                <ToggleGroupItem value="typescript">
                  <BrandMark name="typescript" />
                  TypeScript
                </ToggleGroupItem>
                <ToggleGroupItem value="tailwind">
                  <BrandMark name="tailwind" />
                  Tailwind
                </ToggleGroupItem>
              </ToggleGroup>
              <p className="text-xs text-muted-foreground">{stack.length} selected</p>
            </div>
          )}
          {example === "sizes" && (
            <div className="flex flex-col items-center gap-4">
              <ToggleGroup size="sm" defaultValue="week" aria-label="Small">
                <ToggleGroupItem value="day">Day</ToggleGroupItem>
                <ToggleGroupItem value="week">Week</ToggleGroupItem>
                <ToggleGroupItem value="month">Month</ToggleGroupItem>
              </ToggleGroup>
              <ToggleGroup size="md" defaultValue="week" aria-label="Medium">
                <ToggleGroupItem value="day">Day</ToggleGroupItem>
                <ToggleGroupItem value="week">Week</ToggleGroupItem>
                <ToggleGroupItem value="month">Month</ToggleGroupItem>
              </ToggleGroup>
              <ToggleGroup size="lg" defaultValue="week" aria-label="Large">
                <ToggleGroupItem value="day">Day</ToggleGroupItem>
                <ToggleGroupItem value="week">Week</ToggleGroupItem>
                <ToggleGroupItem value="month">Month</ToggleGroupItem>
              </ToggleGroup>
            </div>
          )}
          {example === "disabled" && (
            <div className="flex w-full max-w-sm flex-col items-center gap-3">
              <ToggleGroup defaultValue="pro" disabled aria-label="Plan">
                <ToggleGroupItem value="starter">
                  <BrandMark name="starter" />
                  Starter
                </ToggleGroupItem>
                <ToggleGroupItem value="pro">
                  <BrandMark name="pro" />
                  Pro
                </ToggleGroupItem>
                <ToggleGroupItem value="team">
                  <BrandMark name="team" />
                  Team
                </ToggleGroupItem>
              </ToggleGroup>
              <p className="text-center text-xs text-muted-foreground">Your plan is managed by your workspace admin.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
