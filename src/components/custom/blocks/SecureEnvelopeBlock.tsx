"use client";

import React, { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { accentForeground, isDefaultAccent, resolveAccent } from "@/lib/accent";
import { prefersReducedMotion } from "@/lib/animate";
import {
  ArrowRightIcon,
  FingerprintIcon,
  LockIcon,
  PlaneIcon,
  RotateCwIcon,
  ShieldCheckIcon,
  TrainFrontIcon,
  WifiIcon,
} from "@/components/custom/ui/animated-icons";

// ============================================================================
// CLASSIFIED SECURITY CREST SEAL SVG
// ============================================================================
export function ClassifiedSeal({
  className,
  style,
  size = 260,
  strokeWidth = 1.3,
}: {
  className?: string;
  style?: React.CSSProperties;
  size?: number | string;
  strokeWidth?: number;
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
        <circle
          r={86}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray="4 6"
          className="opacity-40"
        />
        <circle
          r={78}
          stroke="currentColor"
          strokeWidth={strokeWidth * 0.8}
          className="opacity-55"
        />
        <line x1="-92" y1="0" x2="-80" y2="0" stroke="currentColor" strokeWidth={strokeWidth} className="opacity-70" />
        <line x1="80" y1="0" x2="92" y2="0" stroke="currentColor" strokeWidth={strokeWidth} className="opacity-70" />
        <line x1="0" y1="-92" x2="0" y2="-80" stroke="currentColor" strokeWidth={strokeWidth} className="opacity-70" />
        <line x1="0" y1="80" x2="0" y2="92" stroke="currentColor" strokeWidth={strokeWidth} className="opacity-70" />
        <polygon
          points="0,-64 45,-45 64,0 45,45 0,64 -45,45 -64,0 -45,-45"
          stroke="currentColor"
          strokeWidth={strokeWidth * 0.85}
          className="opacity-35"
        />
        <circle
          r={48}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="opacity-65"
        />
        <circle cx="0" cy="-56" r={1.8} fill="currentColor" className="opacity-60" />
        <circle cx="56" cy="0" r={1.8} fill="currentColor" className="opacity-60" />
        <circle cx="0" cy="56" r={1.8} fill="currentColor" className="opacity-60" />
        <circle cx="-56" cy="0" r={1.8} fill="currentColor" className="opacity-60" />
        <path
          d="M 0 -26 L 20 -16 V 3 C 20 16 11 26 0 30 C -11 26 -20 16 -20 3 V -16 Z"
          stroke="currentColor"
          strokeWidth={strokeWidth * 1.3}
          strokeLinejoin="round"
          className="opacity-85"
        />
        <circle
          cx="0"
          cy="-2"
          r="4.5"
          stroke="currentColor"
          strokeWidth={strokeWidth * 1.1}
          className="opacity-90"
        />
        <path
          d="M -2 1.5 L -3.5 13 H 3.5 L 2 1.5 Z"
          fill="currentColor"
          className="opacity-80"
        />
      </g>
    </svg>
  );
}

export const OrbitalSpirograph = ClassifiedSeal;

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

// ============================================================================
// TYPES
// ============================================================================
export type EnvelopeInteractionMode = "auto-flip" | "step-flip";
export type SecureEnvelopeInteractionMode = EnvelopeInteractionMode;

export interface EnvelopeMetric {
  label: string;
  value: string;
}
export type CouponMetric = EnvelopeMetric;

type Design =
  | "classified"
  | "confidential-folder"
  | "smart-card"
  | "train-ticket"
  | "boarding-pass";

/** How much accent tints the sleeve: the front flap and the back plate, in percent. */
export interface EnvelopeSleeveTint {
  flap: number;
  plate: number;
}

export interface EnvelopeProps extends Omit<React.HTMLAttributes<HTMLDivElement>, "color" | "children"> {
  /** `EnvelopeSleeve` and `EnvelopeCard`, in any order. */
  children: React.ReactNode;
  /** Accent: a preset name (`emerald`, `indigo`, `rose`, `lavender`, `zinc`) or any CSS colour. Defaults to the theme primary. */
  color?: string;
  /** Colour of filled card faces (`tone="fill"`). Defaults to `color`. */
  fill?: string;
  /** How strongly the accent tints the sleeve. Defaults to `{ flap: 8, plate: 16 }`. */
  sleeveTint?: EnvelopeSleeveTint;
  /** `step-flip`: open, flip and close take one click each. `auto-flip`: open and flip on the first click. */
  interactionMode?: EnvelopeInteractionMode;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Pixels the card shows past the sleeve edge at rest. Capped at 14% of the sleeve width. */
  initialPeek?: number;
  /** Pixels it slides out on hover. Capped at 30% of the sleeve width. */
  hoverPeek?: number;
  /** `adaptive` follows the theme; `ivory` is warm cardstock in both modes. */
  cardVariant?: "adaptive" | "ivory";
  /** Accessible name; the caption ("Tap to open") is appended. */
  label?: string;
  sleeveClassName?: string;
}

// ============================================================================
// LOOKUP TABLES: motion, colour, sample copy
// ============================================================================
const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";

const SHADOW = {
  surface: "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
  tray: "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
  raised: "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]",
};

const WELL = "bg-[#F7F7F6] dark:bg-background/50";

/** Warm cardstock in both modes: the faces read these tokens. */
const IVORY =
  "[--card:#FBF8F1] [--foreground:#1c1917] [--muted-foreground:#78716c] [--background:#EFE9DA] [--border:#E4DCCB]";

const FILL: React.CSSProperties = {
  background:
    "linear-gradient(155deg, var(--se-fill), color-mix(in oklab, var(--se-fill) 74%, black))",
};

const DARK_FILL: React.CSSProperties = {
  background:
    "linear-gradient(160deg, color-mix(in oklab, var(--se-accent) 26%, oklch(0.24 0 0)), oklch(0.15 0 0))",
};

/** Face surfaces: paper follows the theme, fill takes the accent, dark is the smart-card black. */
const FACE_TONES = {
  paper: { className: "bg-card text-foreground", style: undefined },
  fill: { className: "text-white", style: FILL },
  dark: { className: "text-white", style: DARK_FILL },
} satisfies Record<string, { className: string; style?: React.CSSProperties }>;

export type EnvelopeTone = keyof typeof FACE_TONES;

/** The emblem on every sleeve: a seal in the sleeve ink. */
const SEAL = "size-[11em] text-[var(--se-ink)] opacity-50";

// Sample copy per design. The keys are the field props of that design's component.
const DEFAULTS = {
  classified: {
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
  },
  "confidential-folder": {
    sleeveTitle: "Confidential Folder",
    sleeveSubtitle: "Restricted access · Authorized personnel only",
    idNumber: "ID · 0042",
    tagline: "STAY\nHUNGRY",
    subTagline: "STAY FOOLISH · CLASSIFIED",
    stampBadge: "CONFIDENTIAL",
    dossierNumber: "DOSSIER // SEC-0042",
    cardTitle: "The Crazy Ones",
    cardSubtitle: "Crafted for individuals who challenge the status quo and think differently.",
    statement:
      "Here's to the crazy ones. The misfits. The rebels. The troublemakers. The round pegs in the square holes. The ones who see things differently.",
    barcodeText: "0042-STAY-HUNGRY-ALPHA",
  },
  "smart-card": {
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
  },
  "train-ticket": {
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
  },
  "boarding-pass": {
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
  },
} as const satisfies Record<Design, Record<string, string>>;

const DEFAULT_METRICS: Record<Design, EnvelopeMetric[]> = {
  classified: [
    { label: "Discount", value: "50% off" },
    { label: "Tier", value: "VIP Elite" },
    { label: "Status", value: "Active" },
  ],
  "confidential-folder": [
    { label: "Clearance", value: "OMEGA-4" },
    { label: "Status", value: "Active" },
    { label: "Encryption", value: "AES-256" },
  ],
  "smart-card": [
    { label: "Encryption", value: "AES-256" },
    { label: "Protocol", value: "FIDO2 / NFC" },
    { label: "Access", value: "Global" },
  ],
  "train-ticket": [],
  "boarding-pass": [
    { label: "Lounge", value: "T4 access" },
    { label: "Tier", value: "Platinum" },
    { label: "Baggage", value: "3 pcs" },
  ],
};

// ============================================================================
// MOTION: one stage per resting or moving position of the card
// ============================================================================
export type EnvelopeStage = "inside" | "out-under" | "front" | "back" | "out-top" | "in-under";
type Stage = EnvelopeStage;

/** x is a share of the card's own width; the card is centred on the sleeve at 0. */
const CARD_REST = "9.5%";
const STAGES: Record<
  Stage,
  { out?: boolean; top?: boolean; flip?: boolean; ms: number; ease: string }
> = {
  inside: { ms: 600, ease: SOFT },
  "out-under": { out: true, ms: 380, ease: "cubic-bezier(0.25, 1, 0.5, 1)" },
  front: { top: true, ms: 520, ease: SOFT },
  back: { top: true, flip: true, ms: 580, ease: "cubic-bezier(0.4, 0, 0.2, 1)" },
  "out-top": { out: true, ms: 380, ease: "cubic-bezier(0.25, 1, 0.5, 1)" },
  "in-under": { ms: 450, ease: SOFT },
};

type Step = [stage: Stage, wait: number];

const OPEN_STEPS: Step[] = [
  ["out-under", 380],
  ["front", 520],
];
const FLIP_STEPS: Step[] = [["back", 580]];
const CLOSE_FROM_BACK: Step[] = [
  ["front", 540],
  ["out-top", 380],
  ["in-under", 450],
  ["inside", 0],
];
const CLOSE_FROM_FRONT: Step[] = [
  ["out-top", 380],
  ["in-under", 450],
  ["inside", 0],
];

const CAPTIONS = {
  closed: "Tap to open",
  opening: "Opening…",
  flip: "Tap to flip",
  close: "Tap to close",
  closing: "Closing…",
};

// ============================================================================
// ENVELOPE: state machine, keyboard, caption, accent variables, context
// ============================================================================
export interface EnvelopeState {
  stage: Stage;
  /** True while the card is out of the sleeve (including while it slides). */
  open: boolean;
  /** True while the pointer rests on the envelope (never for touch). */
  hovered: boolean;
  interactionMode: EnvelopeInteractionMode;
  cardVariant: "adaptive" | "ivory";
  /** Skips the movement when the visitor asked for reduced motion. */
  reduceMotion: boolean;
  /** One click: open, flip or close, depending on the stage and mode. */
  toggle: () => void;
}

const EnvelopeContext = React.createContext<EnvelopeState | null>(null);

/** The envelope's state, for parts you write yourself. Only works inside `<Envelope>`. */
export function useEnvelope(): EnvelopeState {
  const ctx = React.useContext(EnvelopeContext);
  if (!ctx) throw new Error("Envelope parts must be rendered inside <Envelope>.");
  return ctx;
}

const DEFAULT_TINT: EnvelopeSleeveTint = { flap: 8, plate: 16 };

export function Envelope({
  children,
  color,
  fill,
  sleeveTint = DEFAULT_TINT,
  interactionMode = "step-flip",
  defaultOpen = false,
  onOpenChange,
  initialPeek = 38,
  hoverPeek = 88,
  cardVariant = "adaptive",
  label = "Envelope",
  className,
  sleeveClassName,
  style,
  ...rest
}: EnvelopeProps) {
  const custom = isDefaultAccent(color) ? null : (resolveAccent(color) ?? color ?? null);
  const accent = custom ?? "var(--primary)";
  const accentFg = custom ? accentForeground(custom) : "var(--primary-foreground)";
  const fillColor = fill ? (resolveAccent(fill) ?? fill) : (custom ?? "var(--primary)");

  // ---- state machine -------------------------------------------------------
  const [stage, setStage] = useState<Stage>(
    defaultOpen ? (interactionMode === "step-flip" ? "front" : "back") : "inside",
  );
  const [hovered, setHovered] = useState(false);
  const busy = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const open = stage !== "inside" && stage !== "in-under";
  const [reduceMotion, setReduceMotion] = useState(false);
  useEffect(() => setReduceMotion(prefersReducedMotion()), []);

  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );

  const play = (steps: Step[], index = 0) => {
    const step = steps[index];
    if (!step) {
      busy.current = false;
      return;
    }
    busy.current = true;
    setStage(step[0]);
    const wait = reduceMotion ? 0 : step[1];
    timer.current = setTimeout(() => play(steps, index + 1), wait);
  };

  const toggle = () => {
    if (busy.current) return;
    if (stage === "inside") {
      onOpenChange?.(true);
      play(interactionMode === "auto-flip" ? [...OPEN_STEPS, ...FLIP_STEPS] : OPEN_STEPS);
    } else if (stage === "front" && interactionMode === "step-flip") {
      play(FLIP_STEPS);
    } else if (stage === "front" || stage === "back") {
      onOpenChange?.(false);
      play(stage === "back" ? CLOSE_FROM_BACK : CLOSE_FROM_FRONT);
    }
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggle();
    } else if (e.key === "Escape" && (stage === "front" || stage === "back") && !busy.current) {
      e.preventDefault();
      onOpenChange?.(false);
      play(stage === "back" ? CLOSE_FROM_BACK : CLOSE_FROM_FRONT);
    }
  };

  // ---- first load: the sleeve and its caption blur in once -----------------
  const stageRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (prefersReducedMotion()) return;
    [stageRef.current, captionRef.current].forEach((el, i) => {
      el?.animate(
        [
          { opacity: 0, transform: "translateY(14px)", filter: "blur(10px)" },
          { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
        ],
        { duration: 520, delay: i * 140, easing: SOFT, fill: "backwards" },
      );
    });
  }, []);

  // ---- caption --------------------------------------------------------------
  const caption =
    stage === "inside"
      ? CAPTIONS.closed
      : stage === "front"
        ? interactionMode === "step-flip"
          ? CAPTIONS.flip
          : CAPTIONS.opening
        : stage === "back"
          ? CAPTIONS.close
          : stage === "out-under"
            ? CAPTIONS.opening
            : CAPTIONS.closing;
  const captionIcon =
    stage === "front" && interactionMode === "step-flip" ? (
      <RotateCwIcon className="size-4" />
    ) : (
      <LockIcon className="size-4" />
    );
  const captionTextRef = useRef<HTMLSpanElement>(null);
  const firstCaption = useRef(true);
  useEffect(() => {
    if (firstCaption.current) {
      firstCaption.current = false;
      return;
    }
    if (prefersReducedMotion()) return;
    captionTextRef.current?.animate(
      [
        { opacity: 0, transform: "translateY(6px)", filter: "blur(4px)" },
        { opacity: 1, transform: "translateY(0)", filter: "blur(0px)" },
      ],
      { duration: 360, easing: SOFT },
    );
  }, [caption]);

  const sleeveShifted = stage === "out-under" || stage === "out-top";

  return (
    <EnvelopeContext.Provider
      value={{ stage, open, hovered, interactionMode, cardVariant, reduceMotion, toggle }}
    >
      <div
        {...rest}
        role="button"
        tabIndex={0}
        aria-expanded={open}
        aria-label={`${label}. ${caption}`}
        onKeyDown={onKeyDown}
        onClick={toggle}
        onPointerEnter={(e) => e.pointerType !== "touch" && setHovered(true)}
        onPointerLeave={() => setHovered(false)}
        className={cn(
          "group relative mx-auto w-full max-w-[44rem] cursor-pointer select-none rounded-[1.75rem] py-3 outline-none [container-type:inline-size] focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-ring",
          "[--se-well:#F7F7F6] dark:[--se-well:color-mix(in_oklab,var(--background)_60%,var(--card))]",
          className,
        )}
        style={
          {
            "--se-accent": accent,
            "--se-accent-fg": accentFg,
            "--se-fill": fillColor,
            "--se-plate": `color-mix(in oklab, var(--se-accent) ${sleeveTint.plate}%, var(--se-well))`,
            "--se-flap": `color-mix(in oklab, var(--se-accent) ${sleeveTint.flap}%, var(--card))`,
            "--se-ink": "color-mix(in oklab, var(--se-accent) 55%, var(--foreground))",
            "--se-ink-muted":
              "color-mix(in oklab, var(--se-ink) 82%, color-mix(in oklab, var(--se-accent) 8%, var(--card)))",
            ...style,
          } as React.CSSProperties
        }
      >
        {/* Narrow screens: the sleeve fills the width and the card's slide-out is clipped at the edge. */}
        <div className="overflow-x-clip">
        {/* STAGE: sleeve and card */}
        <div
          ref={stageRef}
          className={cn(
            "relative mx-auto [--se-w:min(23rem,calc((100cqw-1.5rem)/1.84))] @max-[30rem]:[--se-w:min(23rem,calc(100cqw-5rem))]",
            sleeveClassName,
          )}
          style={
            {
              "--se-peek": `min(${initialPeek}px, calc(var(--se-w) * 0.14))`,
              "--se-hover": `min(${hoverPeek}px, calc(var(--se-w) * 0.3))`,
              width: "var(--se-w)",
              aspectRatio: "4 / 5",
              fontSize: "max(8px, calc(var(--se-w) / 24))",
              perspective: 1400,
              transform: sleeveShifted ? "translateX(calc(-42% - 6px))" : "translateX(0)",
              transition: `transform 400ms ${SOFT}`,
            } as React.CSSProperties
          }
        >
          {children}
        </div>
        </div>

        {/* caption */}
        <div ref={captionRef} className="mt-6 flex justify-center">
          <span
            aria-live="polite"
            className={cn(
              WELL,
              "inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium text-muted-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-foreground",
            )}
          >
            {captionIcon}
            <span ref={captionTextRef}>{caption}</span>
          </span>
        </div>
      </div>
    </EnvelopeContext.Provider>
  );
}

// ============================================================================
// SLEEVE: plate, flap with the thumb scoop, and the text and emblem on it
// ============================================================================
export interface EnvelopeSleeveProps {
  /** A label on a tab above the sleeve, like a folder's. */
  tab?: React.ReactNode;
  /** `EnvelopeBadge`, `EnvelopeEmblem` and `EnvelopeTitle`, in any order. */
  children?: React.ReactNode;
}

export function EnvelopeSleeve({ tab, children }: EnvelopeSleeveProps) {
  return (
    <>
      {/* back plate */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-0 rounded-[1.75rem] bg-[var(--se-plate)] ring-1 ring-[#F7F7F6] dark:ring-border/60",
          SHADOW.tray,
        )}
      />
      {tab ? (
        <div
          aria-hidden
          className="pointer-events-none absolute -top-[1.5em] left-[1.8em] flex h-[2em] w-[6.5em] items-center justify-center rounded-t-[0.8em] bg-[var(--se-plate)] text-[0.68em] font-semibold uppercase tracking-[0.18em] text-[var(--se-ink)]"
        >
          {tab}
        </div>
      ) : null}

      {/* front flap, with the thumb scoop */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-20 rounded-[1.75rem] bg-[var(--se-flap)] shadow-[inset_0_1px_0_rgb(255_255_255/0.45)]"
        style={{
          maskImage: "radial-gradient(circle 1.9em at 100% 50%, #0000 97%, #000)",
          WebkitMaskImage: "radial-gradient(circle 1.9em at 100% 50%, #0000 97%, #000)",
        }}
      />
      {/* Three fixed rows (badge, emblem, title): each part names its own row, so child order does not matter. */}
      <div className="pointer-events-none absolute inset-0 z-[22] grid grid-cols-1 grid-rows-[2em_1fr_auto] p-[1.6em]">
        {children}
      </div>
    </>
  );
}

/** A pill at the top left of the sleeve. Renders nothing without children. */
export function EnvelopeBadge({ children }: { children?: React.ReactNode }) {
  if (!children) return null;
  return (
    <div className="h-[2em] [grid-row:1]">
      <span className="inline-flex max-w-full items-center gap-[0.6em] rounded-full bg-card/80 px-[0.95em] py-[0.5em] text-[0.7em] font-semibold uppercase tracking-[0.12em] text-[var(--se-ink)]">
        <span className="size-[0.6em] shrink-0 rounded-full bg-[var(--se-accent)]" />
        <span className="truncate">{children}</span>
      </span>
    </div>
  );
}

/** Centred on the sleeve: a seal, a stamp or any icon. */
export function EnvelopeEmblem({ children }: { children?: React.ReactNode }) {
  return <div className="flex min-w-0 items-center justify-center [grid-row:2]">{children}</div>;
}

/** The sleeve's title and subtitle, bottom left (clear of the thumb scoop). */
export function EnvelopeTitle({
  children,
  subtitle,
}: {
  children: React.ReactNode;
  subtitle?: React.ReactNode;
}) {
  return (
    <div className="min-w-0 pr-[2em] [grid-row:3]">
      <h2 className="truncate text-[1.5em] font-semibold leading-tight tracking-tight text-[var(--se-ink)]">
        {children}
      </h2>
      {subtitle ? (
        <p className="mt-[0.3em] line-clamp-2 text-[0.84em] leading-snug text-[var(--se-ink-muted)]">
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

// ============================================================================
// CARD: the moving container and its two faces
// ============================================================================
export function EnvelopeCard({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  const { stage, hovered, reduceMotion, cardVariant } = useEnvelope();
  const spec = STAGES[stage];
  const restX =
    stage === "inside"
      ? `calc(${CARD_REST} + ${hovered ? "var(--se-hover)" : "var(--se-peek)"})`
      : stage === "in-under"
        ? `calc(${CARD_REST} + var(--se-peek))`
        : null;
  const x = spec.out ? "calc(109.5% + 12px)" : (restX ?? "0px");
  const tilt = spec.top ? "-2deg" : "0deg";
  const zIndex = stage === "inside" || stage === "out-under" || stage === "in-under" ? 10 : 30;

  return (
    <div
      className={cn("absolute", className, cardVariant === "ivory" && IVORY)}
      style={{
        left: "8%",
        top: "4%",
        width: "84%",
        height: "92%",
        zIndex,
        transform: `translate3d(${x}, 0, 0) rotate(${tilt}) rotateY(${spec.flip ? 180 : 0}deg)`,
        transition: `transform ${reduceMotion ? 0 : spec.ms}ms ${spec.ease}`,
        transformStyle: "preserve-3d",
      }}
    >
      {children}
    </div>
  );
}

function Face({
  back,
  tone = "paper",
  className,
  children,
}: {
  back?: boolean;
  tone?: EnvelopeTone;
  className?: string;
  children: React.ReactNode;
}) {
  const { open } = useEnvelope();
  const t = FACE_TONES[tone];
  return (
    <div
      className={cn(
        "absolute inset-0 flex flex-col overflow-hidden rounded-[1.25rem] p-[1.4em] dark:ring-1 dark:ring-white/[0.07] [backface-visibility:hidden] transition-shadow duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
        open ? SHADOW.raised : SHADOW.surface,
        back && "[transform:rotateY(180deg)]",
        t.className,
        className,
      )}
      style={{ WebkitBackfaceVisibility: "hidden", ...t.style }}
    >
      {children}
    </div>
  );
}

export interface EnvelopeFaceProps {
  /** `paper` follows the theme, `fill` takes the envelope's fill colour, `dark` is the smart-card black. */
  tone?: EnvelopeTone;
  className?: string;
  children: React.ReactNode;
}

export function EnvelopeFront(props: EnvelopeFaceProps) {
  return <Face {...props} />;
}

export function EnvelopeBack(props: EnvelopeFaceProps) {
  return <Face back {...props} />;
}

// ============================================================================
// CONTENT PARTS: use inside EnvelopeFront / EnvelopeBack
// ============================================================================
const BAR_WIDTHS = [2, 1, 3, 1, 2, 4, 1, 2, 3, 1, 4, 2, 1, 3, 2, 1, 4, 2, 3, 1, 2, 4, 1, 3, 2, 1, 2, 3];

/** Bars in the current text colour, with an optional code line under them. */
export function EnvelopeBarcode({ code, className }: { code?: string; className?: string }) {
  return (
    <div className={cn("flex flex-col gap-[0.5em]", className)}>
      <div aria-hidden className="flex h-[1.6em] w-full items-stretch">
        {BAR_WIDTHS.map((w, i) => (
          <span key={i} className={i % 2 === 0 ? "bg-current" : ""} style={{ flex: w }} />
        ))}
      </div>
      {code ? (
        <span className="font-mono text-[0.7em] tracking-[0.2em] opacity-70">{code}</span>
      ) : null}
    </div>
  );
}

/** A small uppercase caption. */
export function EnvelopeLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "block whitespace-nowrap text-[0.7em] font-medium uppercase tracking-[0.14em] opacity-60",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** One label over one value. Give it a background through `className`. */
export function EnvelopeStat({
  label,
  value,
  className,
}: {
  label: string;
  value: string;
  className?: string;
}) {
  return (
    <div className={cn("rounded-[0.9em] px-[0.8em] py-[0.6em]", className)}>
      <EnvelopeLabel>{label}</EnvelopeLabel>
      <span className="mt-[0.15em] block truncate text-[0.88em] font-semibold">{value}</span>
    </div>
  );
}

/** Label and value rows in one well. Reads better than three cramped tiles. */
export function EnvelopeStatList({
  items,
  className,
}: {
  items: EnvelopeMetric[];
  className?: string;
}) {
  return (
    <dl className={cn("rounded-[1em] px-[1em] py-[0.4em]", className)}>
      {items.map((m) => (
        <div key={m.label} className="flex items-center justify-between gap-[1em] py-[0.3em]">
          <dt className="text-[0.7em] font-medium uppercase tracking-[0.12em] opacity-60">{m.label}</dt>
          <dd className="truncate text-[0.88em] font-semibold">{m.value}</dd>
        </div>
      ))}
    </dl>
  );
}

/** A rubber stamp, tilted. Meant for the sleeve emblem. */
export function EnvelopeStamp({
  children,
  note,
}: {
  children: React.ReactNode;
  note?: React.ReactNode;
}) {
  return (
    <div className="-rotate-6 rounded-[0.5em] bg-rose-500/10 px-[1.2em] py-[0.7em] text-center text-rose-600 ring-2 ring-inset ring-rose-600/70 dark:text-rose-400 dark:ring-rose-400/70">
      <span className="block text-[1.7em] font-black uppercase leading-none tracking-[0.2em]">
        {children}
      </span>
      {note ? (
        <span className="mt-[0.5em] block text-[0.68em] font-bold uppercase tracking-[0.3em] opacity-80">
          {note}
        </span>
      ) : null}
    </div>
  );
}

/** The accent header across the top of a ticket face. Bleeds over the face padding, so put it first. */
export function EnvelopeBand({
  icon,
  children,
  aside,
}: {
  icon?: React.ReactNode;
  children: React.ReactNode;
  aside?: string;
}) {
  return (
    <div className="-mx-[1.4em] -mt-[1.4em] mb-[0.9em] flex items-center justify-between gap-[0.8em] bg-[var(--se-accent)] px-[1.4em] py-[0.95em] text-[var(--se-accent-fg)]">
      <span className="flex min-w-0 items-center gap-[0.7em] text-[0.74em] font-semibold uppercase tracking-[0.14em]">
        {icon}
        <span className="truncate">{children}</span>
      </span>
      {aside ? (
        <span className="shrink-0 rounded-full bg-white/20 px-[0.8em] py-[0.3em] text-[0.66em] font-semibold uppercase tracking-[0.1em]">
          {aside}
        </span>
      ) : null}
    </div>
  );
}

const PERFORATION =
  "h-px bg-[repeating-linear-gradient(90deg,currentColor_0_0.45em,transparent_0.45em_0.9em)] opacity-25";

/** A tear line with a notch cut out of each edge. */
export function EnvelopePerforation() {
  return (
    <div className="relative -mx-[1.4em] my-[0.7em]">
      <div className={PERFORATION} />
      <span className="absolute left-0 top-1/2 size-[1.2em] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--se-flap)]" />
      <span className="absolute right-0 top-1/2 size-[1.2em] translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--se-flap)]" />
    </div>
  );
}

export function EnvelopeLiveDot({ className }: { className?: string }) {
  return (
    <span className={cn("relative flex size-[0.7em] shrink-0", className)}>
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/30 motion-reduce:animate-none" />
      <span className="relative size-full rounded-full bg-emerald-500" />
    </span>
  );
}

function splitRoute(text: string): [string, string] {
  const [from, ...rest] = text.split(/\s*(?:➔|→|->)\s*|\s+[-–—>]\s+/);
  return [from ?? text, rest.join(" ") || ""];
}

// ============================================================================
// READY-MADE DESIGNS: built only from the parts above
// ============================================================================
type Fields<D> = { [K in keyof D]?: string };

type PresetProps<D> = Fields<D> &
  Omit<EnvelopeProps, "children"> & {
    /** Rows of label and value on the card back. */
    metrics?: EnvelopeMetric[];
    /** Replaces the emblem on the sleeve. */
    centerIcon?: React.ReactNode;
    cardClassName?: string;
  };

/** Fills every field of a design from its props or its sample copy; the rest goes on to <Envelope>. */
function splitFields<D extends Record<string, string>, P extends object>(
  defaults: D,
  props: P,
): [{ [K in keyof D]: string }, Omit<P, keyof D>] {
  const fields: Record<string, string> = {};
  const rest: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(props)) if (!(k in defaults)) rest[k] = v;
  for (const key of Object.keys(defaults)) {
    const v = (props as Record<string, unknown>)[key];
    fields[key] = typeof v === "string" && v !== "" ? v : defaults[key];
  }
  return [fields as { [K in keyof D]: string }, rest as Omit<P, keyof D>];
}

/** Folder defaults: a manila-yellow sleeve and a pink card. */
const FOLDER_ACCENT = "oklch(0.8 0.14 85)";
const FOLDER_FILL = "oklch(0.63 0.24 12)";

export type VoucherEnvelopeProps = PresetProps<(typeof DEFAULTS)["classified"]>;

export function VoucherEnvelope({
  metrics = DEFAULT_METRICS.classified,
  centerIcon,
  cardClassName,
  ...props
}: VoucherEnvelopeProps) {
  const [f, envelope] = splitFields(DEFAULTS.classified, props);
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

export type FolderEnvelopeProps = PresetProps<(typeof DEFAULTS)["confidential-folder"]>;

export function FolderEnvelope({
  metrics = DEFAULT_METRICS["confidential-folder"],
  centerIcon,
  cardClassName,
  color,
  ...props
}: FolderEnvelopeProps) {
  const [f, envelope] = splitFields(DEFAULTS["confidential-folder"], props);
  // Manila folder with a pink card, unless the caller picks one colour for both.
  const picked = isDefaultAccent(color) ? undefined : color;
  return (
    <Envelope
      label={f.sleeveTitle}
      color={picked ?? FOLDER_ACCENT}
      fill={picked ? undefined : FOLDER_FILL}
      sleeveTint={{ flap: 34, plate: 52 }}
      {...envelope}
    >
      <EnvelopeSleeve tab="Dossier">
        <EnvelopeBadge>{f.dossierNumber}</EnvelopeBadge>
        <EnvelopeEmblem>
          {centerIcon ?? (
            <div className="flex w-full flex-col items-center gap-[1em]">
              <EnvelopeStamp note="Restricted eyes only">{f.stampBadge}</EnvelopeStamp>
              <div className="w-[8em] space-y-[0.5em]" aria-hidden>
                <div className="h-[0.5em] w-3/4 rounded-full bg-[var(--se-ink)] opacity-15" />
                <div className="h-[0.5em] w-1/2 rounded-full bg-[var(--se-ink)] opacity-15" />
              </div>
            </div>
          )}
        </EnvelopeEmblem>
        <EnvelopeTitle subtitle={f.sleeveSubtitle}>{f.sleeveTitle}</EnvelopeTitle>
      </EnvelopeSleeve>
      <EnvelopeCard className={cardClassName}>
        <EnvelopeFront tone="fill">
          <ClassifiedSeal
            size={200}
            strokeWidth={1.2}
            className="absolute -bottom-[2em] -right-[2em] size-[15em] text-white opacity-[0.1]"
          />
          <div className="relative flex h-full flex-col">
            <div className="flex items-center justify-between gap-[0.8em]">
              <span className="flex min-w-0 items-center gap-[0.6em] font-mono text-[0.72em] font-semibold uppercase tracking-[0.16em]">
                <span className="size-[0.6em] shrink-0 animate-pulse rounded-full bg-white motion-reduce:animate-none" />
                <span className="truncate">{f.idNumber}</span>
              </span>
              <span className="shrink-0 rounded-full bg-white/20 px-[0.9em] py-[0.4em] text-[0.68em] font-semibold uppercase tracking-[0.14em]">
                Top secret
              </span>
            </div>
            <div className="my-auto">
              <EnvelopeLabel className="opacity-75">Special initiative // codename</EnvelopeLabel>
              <p className="mt-[0.6em] max-w-[16em] text-[0.9em] leading-snug text-white/90">
                {f.cardSubtitle}
              </p>
            </div>
            <div className="text-right">
              <EnvelopeLabel className="opacity-75">{f.subTagline}</EnvelopeLabel>
              <h3 className="mt-[0.5em] whitespace-pre-line text-[2.9em] font-bold uppercase leading-[0.9] tracking-tight">
                {f.tagline}
              </h3>
            </div>
          </div>
        </EnvelopeFront>
        <EnvelopeBack tone="fill">
          <ClassifiedSeal
            size={200}
            className="absolute -right-[3em] -top-[3em] size-[14em] text-white opacity-[0.1]"
          />
          <div className="relative flex h-full flex-col gap-[1em]">
            <span className="flex items-center gap-[0.6em] font-mono text-[0.72em] font-semibold uppercase tracking-[0.16em]">
              <span className="size-[0.6em] animate-ping rounded-full bg-white/60 motion-reduce:animate-none" />
              {f.dossierNumber}
            </span>
            <div>
              <EnvelopeLabel className="opacity-75">Executive memorandum</EnvelopeLabel>
              <h3 className="mt-[0.4em] text-[1.6em] font-bold uppercase leading-tight tracking-tight">
                {f.cardTitle}
              </h3>
            </div>
            <p className="line-clamp-3 text-[0.85em] leading-relaxed text-white/85">{f.statement}</p>
            <EnvelopeStatList items={metrics} className="mt-auto bg-black/20" />
            <EnvelopeBarcode code={f.barcodeText} className="text-white/90" />
          </div>
        </EnvelopeBack>
      </EnvelopeCard>
    </Envelope>
  );
}

export type SmartCardEnvelopeProps = PresetProps<(typeof DEFAULTS)["smart-card"]>;

export function SmartCardEnvelope({
  metrics = DEFAULT_METRICS["smart-card"],
  centerIcon,
  cardClassName,
  ...props
}: SmartCardEnvelopeProps) {
  const [f, envelope] = splitFields(DEFAULTS["smart-card"], props);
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

export type TrainTicketEnvelopeProps = PresetProps<(typeof DEFAULTS)["train-ticket"]>;

export function TrainTicketEnvelope({
  metrics = DEFAULT_METRICS["train-ticket"],
  centerIcon,
  cardClassName,
  ...props
}: TrainTicketEnvelopeProps) {
  const [f, envelope] = splitFields(DEFAULTS["train-ticket"], props);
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

export type BoardingPassEnvelopeProps = PresetProps<(typeof DEFAULTS)["boarding-pass"]>;

export function BoardingPassEnvelope({
  metrics = DEFAULT_METRICS["boarding-pass"],
  centerIcon,
  cardClassName,
  ...props
}: BoardingPassEnvelopeProps) {
  const [f, envelope] = splitFields(DEFAULTS["boarding-pass"], props);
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

// ============================================================================
// LEGACY: SecureEnvelope(cardDesign, data), kept for one release
// ============================================================================
export type SecureEnvelopeCardDesign =
  | Design
  /** @deprecated Old names, kept for one release. Use the canonical design. */
  | "slide-out-sleeve"
  | "stay-hungry"
  | "keycard"
  | "cyber-card"
  | "vip-card"
  | "black-card";

export interface CouponCardData {
  // Sleeve
  sleeveTitle?: string;
  sleeveSubtitle?: string;
  // Confidential folder
  idNumber?: string;
  tagline?: string;
  subTagline?: string;
  stampBadge?: string;
  dossierNumber?: string;
  // Smart card
  holderName?: string;
  roleTitle?: string;
  department?: string;
  authLevel?: string;
  accessId?: string;
  expiryDate?: string;
  chipSerial?: string;
  securityKey?: string;
  hashSignature?: string;
  // Train ticket and boarding pass
  ticketTitle?: string;
  passengerName?: string;
  routeText?: string;
  flightRoute?: string;
  origin?: string;
  destination?: string;
  date?: string;
  departureTime?: string;
  boardingTime?: string;
  seatNumber?: string;
  trainNumber?: string;
  flightNumber?: string;
  gate?: string;
  cabinClass?: string;
  trainCompany?: string;
  airlineCompany?: string;
  slogan?: string;
  barcodeNumber?: string;
  websiteUrl?: string;
  eticketNumber?: string;
  // Classified voucher, front
  frontBadge?: string;
  frontSerial?: string;
  frontTitle?: string;
  frontSubtitle?: string;
  frontStamp?: string;
  stampSuffix?: string;
  barcodeText?: string;
  clearanceLevel?: string;
  // Classified voucher and folder, back
  cardCategory?: string;
  cardDate?: string;
  cardTitle?: string;
  cardSubtitle?: string;
  statement?: string;
  highlightQuote?: string;
  authorText?: string;
  metrics?: EnvelopeMetric[];
  metric1Label?: string;
  metric1Value?: string;
  metric2Label?: string;
  metric2Value?: string;
  metric3Label?: string;
  metric3Value?: string;
  // Motion
  initialPeek?: number;
  hoverPeek?: number;
  /** @deprecated Fallback names from the first version of the voucher. */
  cardBadge?: string;
  cardVersion?: string;
  pillar1Title?: string;
  pillar1Desc?: string;
  pillar2Title?: string;
  pillar2Desc?: string;
  quote?: string;
  quoteAuthor?: string;
  statusText?: string;
  sessionLabel?: string;
  sessionNumber?: string;
  subquote?: string;
}

/** @deprecated Use `VoucherEnvelope`, `FolderEnvelope`, `SmartCardEnvelope`, `TrainTicketEnvelope` or `BoardingPassEnvelope`. */
export interface SecureEnvelopeProps
  extends Omit<EnvelopeProps, "children">,
    Omit<CouponCardData, "initialPeek" | "hoverPeek"> {
  /** The card's fields. Flat props work too; `data` wins when both are set. */
  data?: CouponCardData | CouponCardData[];
  /** Alias for `color`. */
  folderColor?: string;
  cardDesign?: SecureEnvelopeCardDesign;
  /** @deprecated Use `interactionMode`. */
  mode?: EnvelopeInteractionMode;
  /** @deprecated Use `interactionMode`. */
  variant?: EnvelopeInteractionMode;
  /** @deprecated Use `cardDesign`. */
  cardType?: SecureEnvelopeCardDesign;
  /** @deprecated Use `cardDesign`. */
  designVariant?: SecureEnvelopeCardDesign;
  /** Replaces the emblem on the sleeve. */
  centerIcon?: React.ReactNode;
  cardClassName?: string;
}

export type SecureEnvelopeData = CouponCardData;

// Every key of CouponCardData, so flat props never reach the DOM.
const DATA_KEYS = new Set(
  `sleeveTitle sleeveSubtitle idNumber tagline subTagline stampBadge dossierNumber holderName roleTitle department authLevel accessId expiryDate chipSerial securityKey hashSignature ticketTitle passengerName routeText flightRoute origin destination date departureTime boardingTime seatNumber trainNumber flightNumber gate cabinClass trainCompany airlineCompany slogan barcodeNumber websiteUrl eticketNumber frontBadge frontSerial frontTitle frontSubtitle frontStamp stampSuffix barcodeText clearanceLevel cardCategory cardDate cardTitle cardSubtitle statement highlightQuote authorText metrics metric1Label metric1Value metric2Label metric2Value metric3Label metric3Value initialPeek hoverPeek cardBadge cardVersion pillar1Title pillar1Desc pillar2Title pillar2Desc quote quoteAuthor statusText sessionLabel sessionNumber subquote`.split(
    " ",
  ),
);

const DESIGN_ALIASES: Record<string, Design> = {
  classified: "classified",
  "confidential-folder": "confidential-folder",
  "slide-out-sleeve": "confidential-folder",
  "stay-hungry": "confidential-folder",
  "smart-card": "smart-card",
  keycard: "smart-card",
  "cyber-card": "smart-card",
  "vip-card": "smart-card",
  "black-card": "smart-card",
  "train-ticket": "train-ticket",
  "boarding-pass": "boarding-pass",
};

/** Older field names that still fill a field when the new one is missing. */
const FALLBACKS: Record<string, string[]> = {
  frontBadge: ["cardBadge", "sessionLabel"],
  frontSerial: ["cardVersion", "sessionNumber"],
  frontTitle: ["cardTitle"],
  frontSubtitle: ["cardSubtitle"],
  clearanceLevel: ["statusText"],
  cardCategory: ["cardBadge", "sessionLabel"],
  cardDate: ["cardVersion", "sessionNumber"],
  cardTitle: ["frontTitle"],
  cardSubtitle: ["frontSubtitle"],
  statement: ["quote"],
  highlightQuote: ["subquote"],
  authorText: ["quoteAuthor"],
  flightRoute: ["routeText"],
  boardingTime: ["departureTime"],
  flightNumber: ["trainNumber"],
  airlineCompany: ["trainCompany"],
};

const PRESETS: Record<Design, React.ComponentType<any>> = {
  classified: VoucherEnvelope,
  "confidential-folder": FolderEnvelope,
  "smart-card": SmartCardEnvelope,
  "train-ticket": TrainTicketEnvelope,
  "boarding-pass": BoardingPassEnvelope,
};

/** Old field names mapped onto the flat fields of one design. */
function legacyFields(design: Design, m: Record<string, unknown>) {
  const fields: Record<string, string> = {};
  for (const key of Object.keys(DEFAULTS[design])) {
    for (const k of [key, ...(FALLBACKS[key] ?? [])]) {
      const v = m[k];
      if (typeof v === "string" && v !== "") {
        fields[key] = v;
        break;
      }
    }
  }
  const given = Array.isArray(m.metrics) ? (m.metrics as EnvelopeMetric[]) : [];
  let metrics: EnvelopeMetric[] | undefined = given.length ? given : undefined;
  if (design === "classified" || design === "confidential-folder") {
    const old = [
      [m.pillar1Title, m.pillar1Desc],
      [m.pillar2Title, m.pillar2Desc],
    ];
    metrics = DEFAULT_METRICS[design].map((fallback, i) => ({
      label:
        given[i]?.label ??
        (m[`metric${i + 1}Label`] as string | undefined) ??
        (old[i]?.[0] as string | undefined) ??
        fallback.label,
      value:
        given[i]?.value ??
        (m[`metric${i + 1}Value`] as string | undefined) ??
        (old[i]?.[1] as string | undefined) ??
        fallback.value,
    }));
  }
  return { fields, metrics };
}

/**
 * @deprecated Use `VoucherEnvelope`, `FolderEnvelope`, `SmartCardEnvelope`,
 * `TrainTicketEnvelope` or `BoardingPassEnvelope`, or build your own from
 * `Envelope`. This wrapper maps `cardDesign` and `data` onto them and will be
 * removed in a later release.
 */
export function SecureEnvelope({
  data,
  folderColor,
  interactionMode,
  mode,
  variant,
  cardDesign,
  cardType,
  designVariant,
  color,
  initialPeek,
  hoverPeek,
  ...rest
}: SecureEnvelopeProps) {
  const flat: Record<string, unknown> = {};
  const passthrough: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(rest)) (DATA_KEYS.has(k) ? flat : passthrough)[k] = v;
  const activeData = Array.isArray(data) ? data[0] : data;
  const merged: Record<string, unknown> = { ...flat, ...activeData };

  const design: Design = DESIGN_ALIASES[cardType ?? designVariant ?? cardDesign ?? ""] ?? "classified";
  const { fields, metrics } = legacyFields(design, merged);
  const Preset = PRESETS[design];
  return (
    <Preset
      {...passthrough}
      {...fields}
      metrics={metrics}
      color={folderColor ?? color}
      interactionMode={
        mode ?? (variant === "auto-flip" || variant === "step-flip" ? variant : undefined) ?? interactionMode
      }
      initialPeek={activeData?.initialPeek ?? initialPeek}
      hoverPeek={activeData?.hoverPeek ?? hoverPeek}
    />
  );
}

// Older names, kept so existing imports keep working.
export const ConfidentialFolder = SecureEnvelope;
export type ConfidentialFolderProps = SecureEnvelopeProps;
export type ConfidentialFolderData = CouponCardData;
export type ConfidentialFolderInteractionMode = EnvelopeInteractionMode;
export type ConfidentialFolderCardDesign = SecureEnvelopeCardDesign;

export default SecureEnvelope;
