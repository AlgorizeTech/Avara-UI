"use client";

import React from "react";
import {
  BoardingPassEnvelope,
  Envelope,
  EnvelopeBack,
  EnvelopeBadge,
  EnvelopeBand,
  EnvelopeBarcode,
  EnvelopeCard,
  EnvelopeEmblem,
  EnvelopeFront,
  EnvelopeLabel,
  EnvelopeLiveDot,
  EnvelopePerforation,
  EnvelopeSleeve,
  EnvelopeStatList,
  EnvelopeTitle,
  FolderEnvelope,
  SmartCardEnvelope,
  TrainTicketEnvelope,
  VoucherEnvelope,
  type BoardingPassEnvelopeProps,
  type FolderEnvelopeProps,
  type SmartCardEnvelopeProps,
  type TrainTicketEnvelopeProps,
  type VoucherEnvelopeProps,
} from "@/components/custom/blocks/SecureEnvelopeBlock";
import { CalendarDaysIcon, MailCheckIcon } from "@/components/custom/ui/animated-icons";
import { toBlockColor } from "@/lib/accent";

export type SecureEnvelopePreset =
  | "voucher"
  | "folder"
  | "smart-card"
  | "train-ticket"
  | "boarding-pass"
  | "custom";

type DemoProps = {
  /** Which ready-made design to show, or `custom` for the "Build your own" example. */
  preset?: SecureEnvelopePreset;
  color?: string;
  [key: string]: unknown;
};

/** The "Build your own" example: an invitation assembled from the envelope parts. */
function InviteEnvelope({ color }: { color?: string }) {
  return (
    <Envelope color={color} label="Product launch night">
      <EnvelopeSleeve tab="Invite">
        <EnvelopeBadge>You are invited</EnvelopeBadge>
        <EnvelopeEmblem>
          <MailCheckIcon className="size-[6em] text-[var(--se-ink)] opacity-50" />
        </EnvelopeEmblem>
        <EnvelopeTitle subtitle="Thursday, 7 pm · Rooftop terrace">Product launch night</EnvelopeTitle>
      </EnvelopeSleeve>
      <EnvelopeCard>
        <EnvelopeFront>
          <EnvelopeBand icon={<CalendarDaysIcon className="size-[1.6em]" />} aside="Admit 2">
            Event invitation
          </EnvelopeBand>
          <div className="flex min-h-0 flex-1 flex-col">
            <EnvelopeLabel>Guest of honour</EnvelopeLabel>
            <h3 className="mt-[0.2em] truncate text-[1.25em] font-semibold tracking-tight">
              Maya Okafor
            </h3>
            <EnvelopeStatList
              className="mt-[0.8em] bg-[#F7F7F6] dark:bg-background/50"
              items={[
                { label: "Date", value: "12 March" },
                { label: "Doors", value: "6:30 pm" },
                { label: "Dress", value: "Smart casual" },
              ]}
            />
            <EnvelopePerforation />
            <EnvelopeBarcode code="INV-2026-0312" className="mt-auto text-foreground" />
          </div>
        </EnvelopeFront>
        <EnvelopeBack tone="fill">
          <div className="flex h-full flex-col gap-[1em]">
            <EnvelopeLabel className="opacity-75">Please bring this card</EnvelopeLabel>
            <h3 className="text-balance text-[1.6em] font-semibold leading-tight tracking-tight">
              Show it at the door and skip the queue.
            </h3>
            <div className="mt-auto flex items-center gap-[0.7em] text-[0.72em] font-medium uppercase tracking-[0.12em] text-white/80">
              <EnvelopeLiveDot />
              Guest list confirmed
            </div>
          </div>
        </EnvelopeBack>
      </EnvelopeCard>
    </Envelope>
  );
}

export default function SecureEnvelopeDemo({ preset = "voucher", color = "primary", ...props }: DemoProps) {
  const c = toBlockColor(color);
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        {preset === "folder" ? (
          <FolderEnvelope color={c} {...(props as FolderEnvelopeProps)} />
        ) : preset === "smart-card" ? (
          <SmartCardEnvelope color={c} {...(props as SmartCardEnvelopeProps)} />
        ) : preset === "train-ticket" ? (
          <TrainTicketEnvelope color={c} {...(props as TrainTicketEnvelopeProps)} />
        ) : preset === "boarding-pass" ? (
          <BoardingPassEnvelope color={c} {...(props as BoardingPassEnvelopeProps)} />
        ) : preset === "custom" ? (
          <InviteEnvelope color={c} />
        ) : (
          <VoucherEnvelope color={c} {...(props as VoucherEnvelopeProps)} />
        )}
      </div>
    </div>
  );
}
