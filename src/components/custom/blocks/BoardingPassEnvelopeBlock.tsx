"use client";

import type React from "react";
import { cn } from "@/lib/utils";
import {
  PlaneIcon,
  WifiIcon,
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
// AVIATION BOARDING PASS & RADAR SEAL SVGS
// ============================================================================
export function AviationRadarSeal({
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
        {/* Outer Degree Marks & Radar Rings */}
        <circle r="88" stroke="currentColor" strokeWidth="1.2" strokeDasharray="3 5" className="opacity-40" />
        <circle r="80" stroke="currentColor" strokeWidth="1.4" className="opacity-55" />
        <circle r="60" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 4" className="opacity-35" />
        <circle r="40" stroke="currentColor" strokeWidth="0.8" className="opacity-45" />

        {/* Compass Crosshairs */}
        <line x1="-94" y1="0" x2="-76" y2="0" stroke="currentColor" strokeWidth="1.5" className="opacity-70" />
        <line x1="76" y1="0" x2="94" y2="0" stroke="currentColor" strokeWidth="1.5" className="opacity-70" />
        <line x1="0" y1="-94" x2="0" y2="-76" stroke="currentColor" strokeWidth="1.5" className="opacity-70" />
        <line x1="0" y1="76" x2="0" y2="94" stroke="currentColor" strokeWidth="1.5" className="opacity-70" />

        {/* Compass Cardinal Points */}
        <text x="0" y="-83" textAnchor="middle" fill="currentColor" fontSize="6.5" fontWeight="bold" className="opacity-80 font-mono">N</text>
        <text x="85" y="2.5" textAnchor="middle" fill="currentColor" fontSize="6.5" fontWeight="bold" className="opacity-80 font-mono">E</text>
        <text x="0" y="89" textAnchor="middle" fill="currentColor" fontSize="6.5" fontWeight="bold" className="opacity-80 font-mono">S</text>
        <text x="-85" y="2.5" textAnchor="middle" fill="currentColor" fontSize="6.5" fontWeight="bold" className="opacity-80 font-mono">W</text>

        {/* Flight Trajectory Orbit Arcs */}
        <ellipse rx="74" ry="28" stroke="currentColor" strokeWidth="1" transform="rotate(-25)" className="opacity-30" />
        <ellipse rx="74" ry="28" stroke="currentColor" strokeWidth="1" transform="rotate(25)" className="opacity-30" />

        {/* Center Jet Airplane Silhouette */}
        <g transform="translate(0, -1) scale(0.9)">
          <path
            d="M 0 -28 L 3 -18 L 24 2 L 24 7 L 4 2 L 3 16 L 10 22 L 10 26 L 0 23 L -10 26 L -10 22 L -3 16 L -4 2 L -24 7 L -24 2 L -3 -18 Z"
            fill="currentColor"
            className="opacity-90"
          />
        </g>

        {/* Waypoint Markers */}
        {[30, 60, 120, 150, 210, 240, 300, 330].map((angle, i) => (
          <circle
            key={i}
            cx={70 * Math.cos((angle * Math.PI) / 180)}
            cy={70 * Math.sin((angle * Math.PI) / 180)}
            r={1.5}
            fill="currentColor"
            className="opacity-60"
          />
        ))}
      </g>
    </svg>
  );
}

export function FlightWingsLogo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 56"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none pointer-events-none", className)}
    >
      {/* Left Wing Feathers */}
      <path d="M 70 28 L 10 18 L 8 22 L 68 32 Z" opacity="0.85" />
      <path d="M 70 24 L 20 12 L 18 16 L 68 28 Z" opacity="0.9" />
      <path d="M 70 20 L 32 6 L 30 10 L 68 24 Z" opacity="0.95" />
      <path d="M 70 16 L 46 2 L 44 5 L 68 20 Z" opacity="1" />

      {/* Right Wing Feathers */}
      <path d="M 90 28 L 150 18 L 152 22 L 92 32 Z" opacity="0.85" />
      <path d="M 90 24 L 140 12 L 142 16 L 92 28 Z" opacity="0.9" />
      <path d="M 90 20 L 128 6 L 130 10 L 92 24 Z" opacity="0.95" />
      <path d="M 90 16 L 114 2 L 116 5 L 92 20 Z" opacity="1" />

      {/* Center Jet Emblem */}
      <circle cx="80" cy="24" r="14" className="fill-current" />
      <circle cx="80" cy="24" r="11" className="fill-background" />
      <path
        d="M 80 16 L 82 21 L 89 25 L 89 27 L 82 25 L 81 30 L 84 32 L 84 34 L 80 33 L 76 34 L 76 32 L 79 30 L 78 25 L 71 27 L 71 25 L 78 21 Z"
        className="fill-current"
      />
      {/* Stars on bottom */}
      <circle cx="73" cy="44" r="1.5" opacity="0.75" />
      <circle cx="80" cy="46" r="2" opacity="0.95" />
      <circle cx="87" cy="44" r="1.5" opacity="0.75" />
    </svg>
  );
}

export function AirplaneWatermark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 56"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none select-none", className)}
    >
      <g transform="translate(80, 28) scale(1.15)">
        <path
          d="M 0 -24 L 3 -14 L 28 2 L 28 6 L 4 2 L 3 14 L 10 19 L 10 22 L 0 20 L -10 22 L -10 19 L -3 14 L -4 2 L -28 6 L -28 2 L -3 -14 Z"
          opacity="0.9"
        />
      </g>
    </svg>
  );
}

/** Sample copy: the keys are the field props of `BoardingPassEnvelope`. */
export const BOARDING_PASS_DEFAULTS = {
  sleeveTitle: "Boarding Pass Wallet",
  sleeveSubtitle: "First class priority boarding · Gate G-14",
  ticketTitle: "AIRLINE BOARDING PASS",
  passengerName: "Alexander V. Wright",
  flightRoute: "JFK ➔ LHR",
  origin: "",
  destination: "",
  date: "25/11/2024",
  boardingTime: "10:45 AM",
  seatNumber: "02K",
  flightNumber: "SA-892",
  gate: "G-14",
  cabinClass: "First class",
  airlineCompany: "SKYLINE AIRWAYS",
  slogan: "THE ART OF LUXURY SKY TRAVEL • WORLDWIDE ALLIANCE",
  barcodeNumber: "0 734664 235788",
  websiteUrl: "SKYLINEAIRWAYS.COM",
  eticketNumber: "E-TICKET 0 734664 235788",
} as const;

export const BOARDING_PASS_METRICS: EnvelopeMetric[] = [
  { label: "Lounge", value: "T4 access" },
  { label: "Tier", value: "Platinum" },
  { label: "Baggage", value: "3 pcs" },
];

export type BoardingPassEnvelopeProps = PresetProps<typeof BOARDING_PASS_DEFAULTS>;

export function BoardingPassEnvelope({
  metrics = BOARDING_PASS_METRICS,
  centerIcon,
  cardClassName,
  ...props
}: BoardingPassEnvelopeProps) {
  const [f, envelope] = splitFields(BOARDING_PASS_DEFAULTS, props);
  const [fromRaw, toRaw] = splitRoute(f.flightRoute);
  const from = f.origin || fromRaw;
  const to = f.destination || toRaw;
  return (
    <Envelope label={f.sleeveTitle} sleeveTint={{ flap: 10, plate: 18 }} {...envelope}>
      <EnvelopeSleeve>
        <EnvelopeBadge>{`${f.airlineCompany} // VIP lounge`}</EnvelopeBadge>
        <EnvelopeEmblem>{centerIcon ?? <AviationRadarSeal className={SEAL} />}</EnvelopeEmblem>
        <EnvelopeTitle subtitle={f.sleeveSubtitle}>{f.sleeveTitle}</EnvelopeTitle>
      </EnvelopeSleeve>
      <EnvelopeCard className={cardClassName}>
        <EnvelopeFront>
          <EnvelopeBand icon={<PlaneIcon className="size-[1.6em]" />}>{f.airlineCompany}</EnvelopeBand>
          <div className="flex min-h-0 flex-1 flex-col">
            <div>
              <div className="flex items-center justify-between gap-[0.8em]">
                <EnvelopeLabel>Passenger</EnvelopeLabel>
                <EnvelopeLabel className="truncate text-[var(--se-accent)] opacity-100">
                  {f.cabinClass}
                </EnvelopeLabel>
              </div>
              <h3 className="mt-[0.2em] truncate text-[1.25em] font-semibold tracking-tight">
                {f.passengerName}
              </h3>
            </div>
            <div className="mt-[0.9em] flex items-center justify-between gap-[0.6em]">
              <span className="text-[2.4em] font-semibold leading-none tracking-tight">{from}</span>
              <span aria-hidden className="relative flex h-px flex-1 items-center bg-border">
                <PlaneIcon className="absolute left-1/2 size-[1.5em] -translate-x-1/2 bg-card px-[0.1em] text-[var(--se-accent)]" />
              </span>
              <span className="text-[2.4em] font-semibold leading-none tracking-tight">{to}</span>
            </div>
            <div className="mt-[0.8em] grid grid-cols-2 gap-[0.5em]">
              <EnvelopeStat label="Flight" value={f.flightNumber} className={WELL} />
              <EnvelopeStat label="Gate" value={f.gate} className={WELL} />
              <EnvelopeStat label="Boarding" value={f.boardingTime} className={WELL} />
              <EnvelopeStat label="Seat" value={f.seatNumber} className={WELL} />
            </div>
            <EnvelopePerforation />
            <EnvelopeBarcode
              code={f.eticketNumber || f.barcodeNumber}
              className="mt-auto text-foreground"
            />
          </div>
        </EnvelopeFront>
        <EnvelopeBack tone="fill">
          <AviationRadarSeal
            size={200}
            className="absolute -right-[3em] -top-[3em] size-[15em] text-white opacity-[0.1]"
          />
          <div className="relative flex h-full flex-col gap-[1em]">
            <span className="flex items-center gap-[0.7em] text-[0.74em] font-semibold uppercase tracking-[0.14em]">
              <PlaneIcon className="size-[1.6em]" />
              {f.airlineCompany}
            </span>
            <h3 className="text-balance text-[1.6em] font-semibold leading-tight tracking-tight">
              {f.slogan}
            </h3>
            <EnvelopeStatList className="mt-auto bg-black/20" items={metrics} />
            <span className="flex items-center gap-[0.6em] text-[0.7em] font-semibold uppercase tracking-[0.14em] text-white/80">
              <WifiIcon className="size-[1.5em]" />
              {f.websiteUrl}
            </span>
          </div>
        </EnvelopeBack>
      </EnvelopeCard>
    </Envelope>
  );
}

export default BoardingPassEnvelope;
