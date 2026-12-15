"use client";

/**
 * @deprecated Secure Envelope is now six registry items: `envelope` (the core
 * and its parts) and five ready-made designs, `voucher-envelope`,
 * `folder-envelope`, `smart-card-envelope`, `train-ticket-envelope` and
 * `boarding-pass-envelope`. This file keeps `SecureEnvelope` (and
 * `ConfidentialFolder`) with its `cardDesign` and `data` props working for one
 * release by rendering the matching design, and re-exports every old name.
 * Import from the per-design files in new code.
 */
import type React from "react";
import type { EnvelopeInteractionMode, EnvelopeMetric, EnvelopeProps } from "./EnvelopeBlock";
import { VoucherEnvelope, VOUCHER_DEFAULTS, VOUCHER_METRICS } from "./VoucherEnvelopeBlock";
import { FolderEnvelope, FOLDER_DEFAULTS, FOLDER_METRICS } from "./FolderEnvelopeBlock";
import { SmartCardEnvelope, SMART_CARD_DEFAULTS, SMART_CARD_METRICS } from "./SmartCardEnvelopeBlock";
import { TrainTicketEnvelope, TRAIN_TICKET_DEFAULTS, TRAIN_TICKET_METRICS } from "./TrainTicketEnvelopeBlock";
import { BoardingPassEnvelope, BOARDING_PASS_DEFAULTS, BOARDING_PASS_METRICS } from "./BoardingPassEnvelopeBlock";

export {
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
  EnvelopeStamp,
  EnvelopeStat,
  EnvelopeStatList,
  EnvelopeTitle,
  useEnvelope,
} from "./EnvelopeBlock";
export type {
  EnvelopeInteractionMode,
  SecureEnvelopeInteractionMode,
  EnvelopeMetric,
  CouponMetric,
  EnvelopeSleeveTint,
  EnvelopeProps,
  EnvelopeTone,
  EnvelopeStage,
  EnvelopeState,
  EnvelopeSleeveProps,
  EnvelopeFaceProps,
} from "./EnvelopeBlock";
export { ClassifiedSeal, OrbitalSpirograph } from "@/components/custom/ui/envelope-seal";
export {
  VoucherEnvelope,
} from "./VoucherEnvelopeBlock";
export type { VoucherEnvelopeProps } from "./VoucherEnvelopeBlock";
export {
  FolderEnvelope,
} from "./FolderEnvelopeBlock";
export type { FolderEnvelopeProps } from "./FolderEnvelopeBlock";
export {
  ArtDecoWatermark,
  BiometricIrisSeal,
  CyberCircuitWatermark,
  CyberNexusSeal,
  LuxuryDiamondCrownSeal,
  NfcContactlessGlyph,
  SmartCardEnvelope,
  SmartChipGlyph,
} from "./SmartCardEnvelopeBlock";
export type { SmartCardEnvelopeProps } from "./SmartCardEnvelopeBlock";
export {
  HyperboltSleeveSeal,
  HyperboltTrainLogo,
  TrainTicketEnvelope,
  TrainWatermark,
} from "./TrainTicketEnvelopeBlock";
export type { TrainTicketEnvelopeProps } from "./TrainTicketEnvelopeBlock";
export {
  AirplaneWatermark,
  AviationRadarSeal,
  BoardingPassEnvelope,
  FlightWingsLogo,
} from "./BoardingPassEnvelopeBlock";
export type { BoardingPassEnvelopeProps } from "./BoardingPassEnvelopeBlock";

type Design =
  | "classified"
  | "confidential-folder"
  | "smart-card"
  | "train-ticket"
  | "boarding-pass";

const DEFAULTS = {
  classified: VOUCHER_DEFAULTS,
  "confidential-folder": FOLDER_DEFAULTS,
  "smart-card": SMART_CARD_DEFAULTS,
  "train-ticket": TRAIN_TICKET_DEFAULTS,
  "boarding-pass": BOARDING_PASS_DEFAULTS,
} as const satisfies Record<Design, Record<string, string>>;

const DEFAULT_METRICS: Record<Design, EnvelopeMetric[]> = {
  classified: VOUCHER_METRICS,
  "confidential-folder": FOLDER_METRICS,
  "smart-card": SMART_CARD_METRICS,
  "train-ticket": TRAIN_TICKET_METRICS,
  "boarding-pass": BOARDING_PASS_METRICS,
};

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
