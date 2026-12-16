"use client";

import type React from "react";
import { cn } from "@/lib/utils";
import {
  ArrowRightIcon,
  TrainFrontIcon,
} from "@/components/custom/ui/animated-icons";
import {
  WELL,
  SEAL,
  Envelope,
  EnvelopeSleeve,
  EnvelopeBadge,
  EnvelopeEmblem,
  EnvelopeTitle,
  EnvelopeCard,
  EnvelopeFront,
  EnvelopeBack,
  EnvelopeBarcode,
  EnvelopeLabel,
  EnvelopeStat,
  EnvelopeStatList,
  EnvelopeBand,
  EnvelopePerforation,
  splitRoute,
  splitFields,
  type PresetProps,
  type EnvelopeMetric,
} from "./EnvelopeBlock";

// ============================================================================
// HYPERBOLT EXPRESS BULLET TRAIN LOGO & WATERMARK SVGS
// ============================================================================
export function HyperboltTrainLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 56"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none pointer-events-none", className)}
    >
      {/* 5 Aerodynamic Speed Streak Fins */}
      <path d="M 0 32 L 62 32 L 65 28 L 5 28 Z" opacity="0.95" />
      <path d="M 10 24 L 68 24 L 71 20 L 15 20 Z" opacity="0.95" />
      <path d="M 22 16 L 76 16 L 79 12 L 28 12 Z" opacity="0.95" />
      <path d="M 38 8 L 84 8 L 87 4 L 44 4 Z" opacity="0.95" />
      <path d="M 54 2 L 92 2 L 94 0 L 58 0 Z" opacity="0.95" />

      {/* Main Bullet Locomotive Body */}
      <path
        d="M 65 32 L 115 32 C 128 32, 138 28, 144 22 C 147 19, 149 14, 145 11 C 137 3, 118 0, 92 0 L 58 0 L 65 32 Z"
      />

      {/* Cockpit Windshield */}
      <path
        d="M 120 14 C 130 14, 136 18, 138 20 C 133 22, 126 22, 120 22 Z"
        className="fill-background"
      />

      {/* Wheel Tracks & Undercarriage */}
      <rect x="72" y="34" width="7" height="2" rx="1" />
      <rect x="88" y="34" width="7" height="2" rx="1" />
      <rect x="106" y="34" width="7" height="2" rx="1" />
      <line x1="60" y1="38" x2="132" y2="38" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function TrainWatermark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 56"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none select-none", className)}
    >
      <path d="M 0 32 L 62 32 L 65 28 L 5 28 Z" />
      <path d="M 10 24 L 68 24 L 71 20 L 15 20 Z" />
      <path d="M 22 16 L 76 16 L 79 12 L 28 12 Z" />
      <path d="M 38 8 L 84 8 L 87 4 L 44 4 Z" />
      <path d="M 65 32 L 115 32 C 128 32, 138 28, 144 22 C 147 19, 149 14, 145 11 C 137 3, 118 0, 92 0 L 58 0 L 65 32 Z" />
    </svg>
  );
}

export function HyperboltSleeveSeal({
  className,
  style,
  size = 240,
}: {
  className?: string;
  style?: React.CSSProperties;
  size?: number | string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      width={size}
      height={size}
      style={style}
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none select-none", className)}
    >
      <g transform="translate(100, 100)">
        {/* Outer Dotted Speed Orbit */}
        <circle r="86" stroke="currentColor" strokeWidth="1.4" strokeDasharray="4 6" className="opacity-40" />
        <circle r="78" stroke="currentColor" strokeWidth="1" className="opacity-50" />

        {/* Speed Rays */}
        <line x1="-92" y1="0" x2="-80" y2="0" stroke="currentColor" strokeWidth="1.5" className="opacity-70" />
        <line x1="80" y1="0" x2="92" y2="0" stroke="currentColor" strokeWidth="1.5" className="opacity-70" />
        <line x1="0" y1="-92" x2="0" y2="-80" stroke="currentColor" strokeWidth="1.5" className="opacity-70" />
        <line x1="0" y1="80" x2="0" y2="92" stroke="currentColor" strokeWidth="1.5" className="opacity-70" />

        {/* Center Bullet Train Silhouette */}
        <g transform="translate(-40, -14) scale(0.55)">
          <path d="M 0 32 L 62 32 L 65 28 L 5 28 Z" fill="currentColor" opacity="0.9" />
          <path d="M 10 24 L 68 24 L 71 20 L 15 20 Z" fill="currentColor" opacity="0.9" />
          <path d="M 22 16 L 76 16 L 79 12 L 28 12 Z" fill="currentColor" opacity="0.9" />
          <path d="M 38 8 L 84 8 L 87 4 L 44 4 Z" fill="currentColor" opacity="0.9" />
          <path d="M 65 32 L 115 32 C 128 32, 138 28, 144 22 C 147 19, 149 14, 145 11 C 137 3, 118 0, 92 0 L 58 0 L 65 32 Z" fill="currentColor" />
          <circle cx="125" cy="18" r="3" className="fill-background" />
          <rect x="72" y="34" width="7" height="2" rx="1" fill="currentColor" />
          <rect x="88" y="34" width="7" height="2" rx="1" fill="currentColor" />
          <rect x="106" y="34" width="7" height="2" rx="1" fill="currentColor" />
          <line x1="60" y1="38" x2="132" y2="38" stroke="currentColor" strokeWidth="2" />
        </g>

        {/* Outer Circular Train Track Markers */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
          <circle
            key={i}
            cx={70 * Math.cos((angle * Math.PI) / 180)}
            cy={70 * Math.sin((angle * Math.PI) / 180)}
            r={1.8}
            fill="currentColor"
            className="opacity-60"
          />
        ))}
      </g>
    </svg>
  );
}

/** Sample copy: the keys are the field props of `TrainTicketEnvelope`. */
export const TRAIN_TICKET_DEFAULTS = {
  sleeveTitle: "Hyperbolt Express",
  sleeveSubtitle: "High-speed European rail transit pass.",
  ticketTitle: "TRAIN ONLINE TICKET",
  passengerName: "Barbara M. Sandoval",
  routeText: "ZÜRICH HB - PARIS-EST",
  date: "25/11/2024",
  departureTime: "06.30",
  seatNumber: "18A",
  trainNumber: "6",
  trainCompany: "HYPERBOLT EXPRESS",
  slogan: "UNLEASH THE POWER OF SPEED WITH HYPERBOLT EXPRESS",
  barcodeNumber: "0 734664 235788",
  websiteUrl: "HYPERBOLTEXPRESS.COM",
} as const;

export const TRAIN_TICKET_METRICS: EnvelopeMetric[] = [];

export type TrainTicketEnvelopeProps = PresetProps<typeof TRAIN_TICKET_DEFAULTS>;

export function TrainTicketEnvelope({
  metrics = TRAIN_TICKET_METRICS,
  centerIcon,
  cardClassName,
  ...props
}: TrainTicketEnvelopeProps) {
  const [f, envelope] = splitFields(TRAIN_TICKET_DEFAULTS, props);
  const [from, to] = splitRoute(f.routeText);
  return (
    <Envelope label={f.sleeveTitle} sleeveTint={{ flap: 10, plate: 18 }} {...envelope}>
      <EnvelopeSleeve>
        <EnvelopeBadge>{f.trainCompany}</EnvelopeBadge>
        <EnvelopeEmblem>{centerIcon ?? <HyperboltSleeveSeal className={SEAL} />}</EnvelopeEmblem>
        <EnvelopeTitle subtitle={f.sleeveSubtitle}>{f.sleeveTitle}</EnvelopeTitle>
      </EnvelopeSleeve>
      <EnvelopeCard className={cardClassName}>
        <EnvelopeFront>
          <EnvelopeBand icon={<TrainFrontIcon className="size-[1.6em]" />}>{f.ticketTitle}</EnvelopeBand>
          <div className="flex min-h-0 flex-1 flex-col">
            <div>
              <EnvelopeLabel>Passenger</EnvelopeLabel>
              <h3 className="mt-[0.2em] truncate text-[1.25em] font-semibold tracking-tight">
                {f.passengerName}
              </h3>
            </div>
            <div className={cn(WELL, "mt-[0.8em] rounded-[1em] px-[1em] py-[0.65em]")}>
              <span className="block truncate text-[1em] font-semibold">{from}</span>
              {to ? (
                <span className="mt-[0.2em] flex items-center gap-[0.5em] text-[1em] font-semibold">
                  <ArrowRightIcon className="size-[1.1em] rotate-90 text-[var(--se-accent)]" />
                  <span className="truncate">{to}</span>
                </span>
              ) : null}
            </div>
            <div className="mt-[0.6em] grid grid-cols-2 gap-[0.5em]">
              <EnvelopeStat label="Date" value={f.date} className={WELL} />
              <EnvelopeStat label="Departs" value={f.departureTime} className={WELL} />
              <EnvelopeStat label="Seat" value={f.seatNumber} className={WELL} />
              <EnvelopeStat label="Train" value={f.trainNumber} className={WELL} />
            </div>
            <EnvelopePerforation />
            <EnvelopeBarcode code={f.barcodeNumber} className="mt-auto text-foreground" />
          </div>
        </EnvelopeFront>
        <EnvelopeBack tone="fill">
          <HyperboltSleeveSeal
            size={200}
            className="absolute -bottom-[3em] -right-[3em] size-[16em] text-white opacity-[0.1]"
          />
          <div className="relative flex h-full flex-col gap-[1em]">
            <span className="flex items-center gap-[0.7em] text-[0.74em] font-semibold uppercase tracking-[0.14em]">
              <TrainFrontIcon className="size-[1.6em]" />
              {f.trainCompany}
            </span>
            <h3 className="text-balance text-[1.6em] font-semibold leading-tight tracking-tight">
              {f.slogan}
            </h3>
            <div className="mt-auto space-y-[0.9em]">
              {metrics.length ? <EnvelopeStatList items={metrics} className="bg-black/20" /> : null}
              <div className="rounded-[1em] bg-black/20 px-[1em] py-[0.8em]">
                <EnvelopeLabel className="opacity-70">Route</EnvelopeLabel>
                <span className="mt-[0.2em] block text-[0.95em] font-semibold">
                  {from}
                  {to ? ` → ${to}` : ""}
                </span>
              </div>
              <EnvelopeBarcode code={f.websiteUrl} className="text-white/90" />
            </div>
          </div>
        </EnvelopeBack>
      </EnvelopeCard>
    </Envelope>
  );
}

export default TrainTicketEnvelope;
