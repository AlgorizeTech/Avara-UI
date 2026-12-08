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
