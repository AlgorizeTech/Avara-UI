"use client";

import { isDefaultAccent } from "@/lib/accent";
import { ClassifiedSeal } from "@/components/custom/ui/envelope-seal";
import {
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
  EnvelopeStatList,
  EnvelopeStamp,
  splitFields,
  type PresetProps,
  type EnvelopeMetric,
} from "./EnvelopeBlock";

/** Sample copy: the keys are the field props of `FolderEnvelope`. */
export const FOLDER_DEFAULTS = {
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
} as const;

export const FOLDER_METRICS: EnvelopeMetric[] = [
  { label: "Clearance", value: "OMEGA-4" },
  { label: "Status", value: "Active" },
  { label: "Encryption", value: "AES-256" },
];

/** Folder defaults: a manila-yellow sleeve and a pink card. */
const FOLDER_ACCENT = "oklch(0.8 0.14 85)";
const FOLDER_FILL = "oklch(0.63 0.24 12)";

export type FolderEnvelopeProps = PresetProps<typeof FOLDER_DEFAULTS>;

export function FolderEnvelope({
  metrics = FOLDER_METRICS,
  centerIcon,
  cardClassName,
  color,
  ...props
}: FolderEnvelopeProps) {
  const [f, envelope] = splitFields(FOLDER_DEFAULTS, props);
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

export default FolderEnvelope;
