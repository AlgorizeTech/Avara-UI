"use client";

import { cn } from "@/lib/utils";
import {
  ShieldCheckIcon,
} from "@/components/custom/ui/animated-icons";
import { ClassifiedSeal } from "@/components/custom/ui/envelope-seal";
import {
  WELL,
  SEAL,
  Envelope,
  EnvelopeSleeve,
  EnvelopeEmblem,
  EnvelopeTitle,
  EnvelopeCard,
  EnvelopeFront,
  EnvelopeBack,
  EnvelopeBarcode,
  EnvelopeLabel,
  EnvelopeStatList,
  EnvelopeLiveDot,
  splitFields,
  type PresetProps,
  type EnvelopeMetric,
} from "./EnvelopeBlock";

/** Sample copy: the keys are the field props of `VoucherEnvelope`. */
export const VOUCHER_DEFAULTS = {
  sleeveTitle: "Designed to endure",
  sleeveSubtitle: "Crafted for those who value timeless clarity.",
  frontBadge: "Special offer",
  frontSerial: "VOUCHER // 2026-X",
  frontTitle: "Exclusive Access",
  frontSubtitle: "Limited edition membership and premium reward voucher.",
  frontStamp: "VERIFIED",
  stampSuffix: "// VIP PASS",
  barcodeText: "COUPON // APEX-07-CORE",
  clearanceLevel: "Reward status: active",
  cardCategory: "Coupon voucher",
  cardDate: "VALID // 2026",
  cardTitle: "The Art of Craft",
  cardSubtitle: "Foundational reward tier for premium members.",
  statement:
    "Redeem this exclusive voucher across any tier. Every detail is crafted with perfection to bring maximum value to your workflow.",
  highlightQuote: "Unlock 50% off on all annual pro plans.",
  authorText: "Pro membership",
} as const;

export const VOUCHER_METRICS: EnvelopeMetric[] = [
  { label: "Discount", value: "50% off" },
  { label: "Tier", value: "VIP Elite" },
  { label: "Status", value: "Active" },
];

export type VoucherEnvelopeProps = PresetProps<typeof VOUCHER_DEFAULTS>;

export function VoucherEnvelope({
  metrics = VOUCHER_METRICS,
  centerIcon,
  cardClassName,
  ...props
}: VoucherEnvelopeProps) {
  const [f, envelope] = splitFields(VOUCHER_DEFAULTS, props);
  return (
    <Envelope label={f.sleeveTitle} {...envelope}>
      <EnvelopeSleeve>
        <EnvelopeEmblem>{centerIcon ?? <ClassifiedSeal className={SEAL} />}</EnvelopeEmblem>
        <EnvelopeTitle subtitle={f.sleeveSubtitle}>{f.sleeveTitle}</EnvelopeTitle>
      </EnvelopeSleeve>
      <EnvelopeCard className={cardClassName}>
        <EnvelopeFront>
          <ClassifiedSeal
            size={200}
            strokeWidth={1.2}
            className="absolute -bottom-[3em] -right-[3em] size-[16em] text-[var(--se-accent)] opacity-[0.08]"
          />
          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between gap-[0.8em]">
              <span
                className={cn(
                  WELL,
                  "inline-flex items-center gap-[0.5em] rounded-full px-[0.9em] py-[0.45em] text-[0.72em] font-medium uppercase tracking-[0.1em]",
                )}
              >
                <span className="size-[0.55em] rounded-full bg-[var(--se-accent)]" />
                {f.frontBadge}
              </span>
              <span className="truncate font-mono text-[0.68em] tracking-wider text-muted-foreground">
                {f.frontSerial}
              </span>
            </div>
            <div className="my-auto">
              <h3 className="text-balance text-[2.15em] font-semibold leading-[1.05] tracking-tight">
                {f.frontTitle}
              </h3>
              <p className="mt-[0.7em] max-w-[17em] text-[0.9em] leading-snug text-muted-foreground">
                {f.frontSubtitle}
              </p>
            </div>
            <div className="space-y-[1.1em]">
              <span className="inline-flex items-center gap-[0.5em] rounded-full bg-[color-mix(in_oklab,var(--se-accent)_12%,transparent)] px-[0.9em] py-[0.45em] text-[0.72em] font-semibold uppercase tracking-[0.1em] text-[var(--se-ink)]">
                <ShieldCheckIcon className="size-[1.2em]" />
                {f.frontStamp} {f.stampSuffix}
              </span>
              <EnvelopeBarcode code={f.barcodeText} className="text-foreground" />
              <div className="flex items-center gap-[0.7em] text-[0.72em] font-medium uppercase tracking-[0.12em] text-muted-foreground">
                <EnvelopeLiveDot />
                {f.clearanceLevel}
              </div>
            </div>
          </div>
        </EnvelopeFront>
        <EnvelopeBack>
          <div className="flex h-full flex-col gap-[0.9em]">
            <span
              className={cn(
                WELL,
                "w-fit whitespace-nowrap rounded-full px-[0.9em] py-[0.45em] text-[0.72em] font-medium uppercase tracking-[0.1em]",
              )}
            >
              {f.cardCategory}
            </span>
            <div>
              <span className="block font-mono text-[0.68em] tracking-wider text-muted-foreground">
                {f.cardDate}
              </span>
              <h3 className="mt-[0.3em] text-balance text-[1.6em] font-semibold leading-tight tracking-tight">
                {f.cardTitle}
              </h3>
            </div>
            <p className="line-clamp-2 shrink-0 text-[0.82em] leading-relaxed text-muted-foreground">
              {f.statement}
            </p>
            <div className={cn(WELL, "rounded-[1.1em] p-[1em]")}>
              <p className="text-[0.92em] font-medium leading-snug">&ldquo;{f.highlightQuote}&rdquo;</p>
              <EnvelopeLabel className="mt-[0.6em] flex items-center gap-[0.5em]">
                <ShieldCheckIcon className="size-[1.2em] text-[var(--se-accent)]" />
                {f.authorText}
              </EnvelopeLabel>
            </div>
            <EnvelopeStatList items={metrics} className={cn(WELL, "mt-auto")} />
          </div>
        </EnvelopeBack>
      </EnvelopeCard>
    </Envelope>
  );
}

export default VoucherEnvelope;
