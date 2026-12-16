"use client";

import type React from "react";
import { cn } from "@/lib/utils";
import {
  FingerprintIcon,
} from "@/components/custom/ui/animated-icons";
import {
  SEAL,
  Envelope,
  EnvelopeSleeve,
  EnvelopeBadge,
  EnvelopeEmblem,
  EnvelopeTitle,
  EnvelopeCard,
  EnvelopeFront,
  EnvelopeBack,
  EnvelopeLabel,
  EnvelopeStat,
  EnvelopeStatList,
  EnvelopeLiveDot,
  splitFields,
  type PresetProps,
  type EnvelopeMetric,
} from "./EnvelopeBlock";

// ============================================================================
// CYBER NEXUS SMARTCARD SEAL & CIRCUIT WATERMARK SVGS
// ============================================================================
export function CyberNexusSeal({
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
        {/* Outer Hexagon Tech Boundary */}
        <polygon
          points="0,-88 76,-44 76,44 0,88 -76,44 -76,-44"
          stroke="currentColor"
          strokeWidth="1.2"
          className="opacity-40"
        />
        {/* Outer Circular Degree Marks & Rings */}
        <circle r="78" stroke="currentColor" strokeWidth="1" strokeDasharray="3 5" className="opacity-50" />
        <circle r="68" stroke="currentColor" strokeWidth="1.4" className="opacity-70" />
        <circle r="52" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 4" className="opacity-40" />

        {/* Diagonal Corner Nodes */}
        <circle cx="-55" cy="-55" r="2.5" fill="currentColor" className="opacity-80" />
        <circle cx="55" cy="-55" r="2.5" fill="currentColor" className="opacity-80" />
        <circle cx="55" cy="55" r="2.5" fill="currentColor" className="opacity-80" />
        <circle cx="-55" cy="55" r="2.5" fill="currentColor" className="opacity-80" />
        <line x1="-55" y1="-55" x2="-40" y2="-40" stroke="currentColor" strokeWidth="1.2" className="opacity-60" />
        <line x1="55" y1="-55" x2="40" y2="-40" stroke="currentColor" strokeWidth="1.2" className="opacity-60" />
        <line x1="55" y1="55" x2="40" y2="40" stroke="currentColor" strokeWidth="1.2" className="opacity-60" />
        <line x1="-55" y1="55" x2="-40" y2="40" stroke="currentColor" strokeWidth="1.2" className="opacity-60" />

        {/* Center Hexagonal Microprocessor Core */}
        <polygon
          points="0,-28 24,-14 24,14 0,28 -24,14 -24,-14"
          stroke="currentColor"
          strokeWidth="1.8"
          fill="currentColor"
          fillOpacity="0.08"
          className="opacity-90"
        />
        {/* Fingerprint / Biometric Waves inside center */}
        <path d="M -12 -6 A 14 14 0 0 1 12 -6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="opacity-80" />
        <path d="M -8 2 A 9 9 0 0 1 8 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="opacity-90" />
        <circle cx="0" cy="10" r="2" fill="currentColor" className="opacity-95" />

        {/* Telemetry Perimeter Text */}
        <text x="0" y="-72" textAnchor="middle" fill="currentColor" fontSize="5.5" fontWeight="bold" letterSpacing="1.5" className="opacity-80 font-mono">NFC • FIDO2 • 13.56 MHz</text>
        <text x="0" y="80" textAnchor="middle" fill="currentColor" fontSize="5" fontWeight="bold" letterSpacing="1.8" className="opacity-80 font-mono">SECURE VAULT // 09</text>
      </g>
    </svg>
  );
}

export const BiometricIrisSeal = CyberNexusSeal;
export const LuxuryDiamondCrownSeal = CyberNexusSeal;

export function SmartChipGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none pointer-events-none", className)}
    >
      {/* Golden Metallic Chip Body */}
      <rect x="1" y="1" width="70" height="54" rx="7" className="fill-amber-400/90 dark:fill-amber-500/80 stroke-amber-600/80 dark:stroke-amber-400/70" strokeWidth="1.5" />
      {/* Contact Pads Geometry */}
      <rect x="23" y="1" width="26" height="54" className="stroke-amber-700/60 dark:stroke-amber-900/60" strokeWidth="1.2" fill="none" />
      <line x1="1" y1="20" x2="71" y2="20" className="stroke-amber-700/60 dark:stroke-amber-900/60" strokeWidth="1.2" />
      <line x1="1" y1="36" x2="71" y2="36" className="stroke-amber-700/60 dark:stroke-amber-900/60" strokeWidth="1.2" />
      <circle cx="36" cy="28" r="7" className="fill-amber-500 dark:fill-amber-600 stroke-amber-700/70" strokeWidth="1.2" />
      <path d="M 23 28 H 1 M 49 28 H 71" className="stroke-amber-700/60 dark:stroke-amber-900/60" strokeWidth="1.2" />
    </svg>
  );
}

export function NfcContactlessGlyph({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("select-none pointer-events-none", className)}
    >
      <path d="M 9 23 A 14 14 0 0 1 9 9" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.4" />
      <path d="M 14 20 A 9 9 0 0 1 14 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      <path d="M 19 18 A 5 5 0 0 1 19 14" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" opacity="0.95" />
    </svg>
  );
}

export function CyberCircuitWatermark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("pointer-events-none select-none", className)}
    >
      <g stroke="currentColor" strokeWidth="1" opacity="0.25">
        <path d="M 10 30 H 45 L 60 45 H 110 L 125 30 H 190" />
        <path d="M 10 80 H 70 L 85 65 H 140 L 155 80 H 190" />
        <path d="M 50 10 V 35 L 65 50 V 90 L 75 100 V 110" />
        <path d="M 150 10 V 35 L 135 50 V 90 L 125 100 V 110" />
        <circle cx="45" cy="30" r="2" fill="currentColor" />
        <circle cx="125" cy="30" r="2" fill="currentColor" />
        <circle cx="70" cy="80" r="2" fill="currentColor" />
        <circle cx="155" cy="80" r="2" fill="currentColor" />
        <rect x="90" y="48" width="20" height="24" rx="2" strokeWidth="1" />
      </g>
    </svg>
  );
}

export const ArtDecoWatermark = CyberCircuitWatermark;

/** Sample copy: the keys are the field props of `SmartCardEnvelope`. */
export const SMART_CARD_DEFAULTS = {
  sleeveTitle: "Quantum Key Vault",
  sleeveSubtitle: "Biometric smartcard & encrypted NFC protocol",
  holderName: "Dr. Kaelen Vance",
  roleTitle: "CHIEF ARCHITECT",
  department: "QUANTUM PROTOCOL LABS",
  authLevel: "LEVEL 09 // OMNI",
  accessId: "SEC-8940-QUANTUM",
  expiryDate: "10/2030",
  chipSerial: "RFID // 13.56 MHz",
  securityKey: "KEY-892-ALPHA",
  hashSignature: "SHA-512 : 9f8a42e7b9104c8f2a6e...c27e80",
} as const;

export const SMART_CARD_METRICS: EnvelopeMetric[] = [
  { label: "Encryption", value: "AES-256" },
  { label: "Protocol", value: "FIDO2 / NFC" },
  { label: "Access", value: "Global" },
];

export type SmartCardEnvelopeProps = PresetProps<typeof SMART_CARD_DEFAULTS>;

export function SmartCardEnvelope({
  metrics = SMART_CARD_METRICS,
  centerIcon,
  cardClassName,
  ...props
}: SmartCardEnvelopeProps) {
  const [f, envelope] = splitFields(SMART_CARD_DEFAULTS, props);
  return (
    <Envelope label={f.sleeveTitle} {...envelope}>
      <EnvelopeSleeve>
        <EnvelopeBadge>NFC smart card // SEC-09</EnvelopeBadge>
        <EnvelopeEmblem>{centerIcon ?? <CyberNexusSeal className={SEAL} />}</EnvelopeEmblem>
        <EnvelopeTitle subtitle={f.sleeveSubtitle}>{f.sleeveTitle}</EnvelopeTitle>
      </EnvelopeSleeve>
      <EnvelopeCard className={cardClassName}>
        <EnvelopeFront tone="dark">
          <CyberCircuitWatermark className="absolute inset-0 h-full w-full object-cover text-white opacity-[0.08]" />
          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between gap-[0.8em]">
              <span className="flex items-center gap-[0.6em] text-[0.72em] font-semibold uppercase tracking-[0.16em]">
                <NfcContactlessGlyph className="size-[1.8em] shrink-0 text-white/80" />
                <span className="whitespace-nowrap">NFC ID</span>
              </span>
              <span className="flex min-w-0 items-center gap-[0.6em] rounded-full bg-white/10 px-[0.9em] py-[0.4em] text-[0.66em] font-semibold uppercase tracking-[0.1em]">
                <EnvelopeLiveDot />
                <span className="truncate">{f.authLevel}</span>
              </span>
            </div>
            <div className="my-auto flex items-center justify-between gap-[1em]">
              <SmartChipGlyph className="h-[3.2em] w-[4.2em] shrink-0" />
              <div className="min-w-0 text-right">
                <EnvelopeLabel className="opacity-60">Sec protocol</EnvelopeLabel>
                <span className="block truncate font-mono text-[0.85em] font-semibold tracking-wider">
                  {f.accessId}
                </span>
              </div>
            </div>
            <div>
              <EnvelopeLabel>Authorized identity</EnvelopeLabel>
              <h3 className="mt-[0.3em] text-[1.5em] font-semibold leading-tight tracking-tight">
                {f.holderName}
              </h3>
              <p className="mt-[0.3em] text-[0.74em] font-medium uppercase tracking-[0.08em] text-[color-mix(in_oklab,var(--se-accent)_45%,white)]">
                {f.roleTitle} · {f.department}
              </p>
            </div>
            <div className="mt-[1.1em] grid grid-cols-2 gap-[0.6em]">
              <EnvelopeStat label="Chip" value={f.chipSerial} className="bg-white/10" />
              <EnvelopeStat label="Valid thru" value={f.expiryDate} className="bg-white/10" />
            </div>
          </div>
        </EnvelopeFront>
        <EnvelopeBack tone="dark">
          <div className="flex h-full flex-col gap-[1em]">
            <div className="-mx-[1.4em] -mt-[0.2em] h-[3em] bg-black" aria-hidden />
            <div className="rounded-[0.6em] bg-white/90 px-[0.9em] py-[0.7em] text-neutral-800">
              <span className="block truncate text-[0.95em] font-medium italic">{f.holderName}</span>
              <span className="mt-[0.2em] block text-[0.62em] font-bold uppercase tracking-[0.14em] text-neutral-500">
                Crypto signed
              </span>
            </div>
            <div className="space-y-[0.4em] font-mono text-[0.68em] text-white/75">
              <p>
                SEC KEY: <span className="font-semibold text-white">{f.securityKey}</span>
              </p>
              <p className="break-all leading-relaxed">HASH: {f.hashSignature}</p>
            </div>
            <EnvelopeStatList className="mt-auto bg-white/10" items={metrics} />
            <div className="flex items-center justify-between text-[0.7em] font-semibold uppercase tracking-[0.16em] text-white/70">
              <span>Quantum vault core</span>
              <FingerprintIcon className="size-[1.6em]" />
            </div>
          </div>
        </EnvelopeBack>
      </EnvelopeCard>
    </Envelope>
  );
}

export default SmartCardEnvelope;
