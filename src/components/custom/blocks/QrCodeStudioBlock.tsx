"use client";

import React, {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import { useBlurReveal, useHoverPill, useSwapBlur } from "@/lib/animate";
import {
  CheckIcon,
  ContactRoundIcon,
  CopyIcon,
  DownloadIcon,
  ImagePlusIcon,
  LinkIcon,
  TextAlignStartIcon,
  WifiIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import {
  QrCodeGenerator,
  type QrCodeLevel,
  type QrCodeShape,
} from "./QrCodeGeneratorBlock";

// ---------------------------------------------------------------------------
// Options
// ---------------------------------------------------------------------------

export type QrContentType = "link" | "text" | "wifi" | "contact";

const TYPES: { value: QrContentType; label: string; icon: React.ElementType }[] = [
  { value: "link", label: "Link", icon: LinkIcon },
  { value: "text", label: "Text", icon: TextAlignStartIcon },
  { value: "wifi", label: "Wi-Fi", icon: WifiIcon },
  { value: "contact", label: "Contact", icon: ContactRoundIcon },
];

const SHAPES: { value: QrCodeShape; label: string }[] = [
  { value: "square", label: "Square" },
  { value: "rounded", label: "Rounded" },
  { value: "dots", label: "Dots" },
];

const LEVELS: { value: QrCodeLevel; label: string }[] = [
  { value: "L", label: "L" },
  { value: "M", label: "M" },
  { value: "Q", label: "Q" },
  { value: "H", label: "H" },
];

const SECURITY = [
  { value: "WPA", label: "WPA" },
  { value: "WEP", label: "WEP" },
  { value: "nopass", label: "None" },
];

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const FOCUS_RING = "focus-visible:ring-2 focus-visible:ring-ring/30 focus-visible:outline-none";

// ---------------------------------------------------------------------------
// Payloads
// ---------------------------------------------------------------------------

const escapeWifi = (s: string) => s.replace(/([\\;,:"])/g, "\\$1");
const escapeVcard = (s: string) => s.replace(/([\\;,])/g, "\\$1").replace(/\n/g, "\\n");

function buildPayload(type: QrContentType, f: Fields): string {
  switch (type) {
    case "link":
      return f.url.trim();
    case "text":
      return f.text.trim();
    case "wifi":
      if (!f.ssid.trim()) return "";
      return `WIFI:T:${f.security};S:${escapeWifi(f.ssid)};${
        f.security === "nopass" ? "" : `P:${escapeWifi(f.password)};`
      };`;
    case "contact": {
      if (!f.name.trim() && !f.phone.trim() && !f.email.trim()) return "";
      const lines = ["BEGIN:VCARD", "VERSION:3.0", `FN:${escapeVcard(f.name.trim())}`];
      if (f.phone.trim()) lines.push(`TEL:${escapeVcard(f.phone.trim())}`);
      if (f.email.trim()) lines.push(`EMAIL:${escapeVcard(f.email.trim())}`);
      lines.push("END:VCARD");
      return lines.join("\n");
    }
  }
}

interface Fields {
  url: string;
  text: string;
  ssid: string;
  password: string;
  security: string;
  name: string;
  phone: string;
  email: string;
}

// ---------------------------------------------------------------------------
// Small private parts
// ---------------------------------------------------------------------------

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

/**
 * The house switch (Calendar's Day / Week / Month spec): a well track, one pill that
 * glides to the active option, and a fainter pill that follows the pointer.
 */
function PillSwitch<T extends string>({
  value,
  options,
  onChange,
  label,
  kind,
  className,
}: {
  value: T;
  options: { value: T; label: string; icon?: React.ElementType }[];
  onChange: (value: T) => void;
  label: string;
  kind: "tab" | "radio";
  className?: string;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
  const keys = options.map((o) => o.value).join("|");

  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[value];
      if (!el) return;
      const next = { left: el.offsetLeft, width: el.offsetWidth };
      setPill((prev) => (prev && prev.left === next.left && prev.width === next.width ? prev : next));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [value, keys]);

  const onKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (!["ArrowRight", "ArrowLeft", "ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    const forward = e.key === "ArrowRight" || e.key === "ArrowDown";
    const next = options[(index + (forward ? 1 : options.length - 1)) % options.length];
    onChange(next.value);
    refs.current[next.value]?.focus();
  };

  return (
    <div
      {...containerProps}
      ref={trackRef}
      role={kind === "tab" ? "tablist" : "radiogroup"}
      aria-label={label}
      className={cn(
        "relative flex max-w-full rounded-full p-1 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        WELL,
        className
      )}
    >
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
      />
      {pill && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-y-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[left,width] duration-700 motion-reduce:transition-none",
            SOFT
          )}
          style={{ left: pill.left, width: pill.width }}
        />
      )}
      {options.map((o, i) => {
        const active = o.value === value;
        const Icon = o.icon;
        return (
          <button
            key={o.value}
            ref={(el) => {
              refs.current[o.value] = el;
            }}
            type="button"
            role={kind === "tab" ? "tab" : "radio"}
            aria-selected={kind === "tab" ? active : undefined}
            aria-checked={kind === "radio" ? active : undefined}
            tabIndex={active ? 0 : -1}
            data-pill
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "relative z-10 flex min-h-9 flex-1 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium transition-colors duration-500 sm:text-sm",
              FOCUS_RING,
              active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
            )}
          >
            {Icon && <Icon className="size-4" />}
            {/* Icon-only on phones: the label stays for screen readers. */}
            <span className={Icon ? "sr-only sm:not-sr-only" : undefined}>{o.label}</span>
          </button>
        );
      })}
    </div>
  );
}

const inputClass = cn(
  "w-full rounded-full px-4 text-base text-foreground transition-shadow duration-500 placeholder:text-muted-foreground/70 sm:text-sm",
  WELL,
  FOCUS_RING,
  "h-11 border-0"
);

function Field({
  label,
  children,
  htmlFor,
}: {
  label: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div data-swap className="flex flex-col gap-1.5">
      <label htmlFor={htmlFor} className="pl-3 text-xs text-muted-foreground">
        {label}
      </label>
      {children}
    </div>
  );
}

function Group({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div data-reveal className="flex flex-col gap-2">
      <span className="pl-3 text-xs text-muted-foreground">{label}</span>
      {children}
    </div>
  );
}

const raised =
  "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";

// ---------------------------------------------------------------------------
// Export helpers
// ---------------------------------------------------------------------------

/** The rendered SVG with `currentColor` resolved, so it survives outside the page. */
function serialise(svg: SVGSVGElement, px: number) {
  const clone = svg.cloneNode(true) as SVGSVGElement;
  const color = getComputedStyle(svg).color;
  clone.querySelectorAll('[fill="currentColor"]').forEach((el) => el.setAttribute("fill", color));
  clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
  clone.setAttribute("width", String(px));
  clone.setAttribute("height", String(px));
  clone.removeAttribute("style");
  return new XMLSerializer().serializeToString(clone);
}

function save(href: string, name: string) {
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  a.click();
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export interface QrCodeStudioProps {
  /** Content type shown first. */
  defaultType?: QrContentType;
  /** Link filled in at the start. */
  defaultUrl?: string;
  className?: string;
}

export function QrCodeStudio({
  defaultType = "link",
  defaultUrl = "https://example.com",
  className,
}: QrCodeStudioProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const plateRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [type, setType] = useState<QrContentType>(defaultType);
  const [fields, setFields] = useState<Fields>({
    url: defaultUrl,
    text: "",
    ssid: "",
    password: "",
    security: "WPA",
    name: "",
    phone: "",
    email: "",
  });
  const [shape, setShape] = useState<QrCodeShape>("rounded");
  const [level, setLevel] = useState<QrCodeLevel>("M");
  const [logo, setLogo] = useState<string | undefined>();
  const [logoError, setLogoError] = useState("");
  const [copied, setCopied] = useState(false);

  useBlurReveal(rootRef);
  useSwapBlur(panelRef, type, 0, 1.4);

  const set = (key: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFields((f) => ({ ...f, [key]: e.target.value }));

  const payload = useMemo(() => buildPayload(type, fields), [type, fields]);

  const getSvg = () => plateRef.current?.querySelector("svg") ?? null;

  const downloadSvg = () => {
    const svg = getSvg();
    if (!svg) return;
    const url = URL.createObjectURL(
      new Blob([serialise(svg, 1024)], { type: "image/svg+xml;charset=utf-8" })
    );
    save(url, "qrcode.svg");
    URL.revokeObjectURL(url);
  };

  const downloadPng = () => {
    const svg = getSvg();
    if (!svg) return;
    const url = URL.createObjectURL(
      new Blob([serialise(svg, 1024)], { type: "image/svg+xml;charset=utf-8" })
    );
    const img = new Image();
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 1024;
      canvas.getContext("2d")?.drawImage(img, 0, 0, 1024, 1024);
      save(canvas.toDataURL("image/png"), "qrcode.png");
      URL.revokeObjectURL(url);
    };
    img.src = url;
  };

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(payload);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: nothing to confirm */
    }
  }, [payload]);

  const onLogo = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) return setLogoError("Choose an image file.");
    if (file.size > 1_000_000) return setLogoError("Keep the logo under 1 MB.");
    setLogoError("");
    const reader = new FileReader();
    reader.onload = () => setLogo(String(reader.result));
    reader.readAsDataURL(file);
  };

  const ready = payload.length > 0;
  const summary =
    type === "wifi" ? `Wi-Fi · ${fields.ssid}` : type === "contact" ? `Contact · ${fields.name || fields.phone || fields.email}` : payload;

  return (
    <div
      ref={rootRef}
      data-reveal-root
      className={cn(
        "grid w-full gap-3 rounded-[1.75rem] bg-card p-3 text-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 sm:gap-4 sm:p-4 md:grid-cols-[minmax(0,1fr)_minmax(0,0.9fr)]",
        "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
        className
      )}
    >
      {/* Controls */}
      <div className="order-2 flex min-w-0 flex-col gap-4 p-1 sm:p-2 md:order-1">
        <div data-reveal>
          <PillSwitch
            kind="tab"
            label="Content type"
            value={type}
            options={TYPES}
            onChange={setType}
          />
        </div>

        <div
          ref={panelRef}
          role="tabpanel"
          aria-label={TYPES.find((t) => t.value === type)?.label}
          className="flex flex-col gap-3 md:min-h-[13.5rem]"
          data-reveal
        >
          {type === "link" && (
            <>
              <Field label="Web address" htmlFor="qr-url">
                <input
                  id="qr-url"
                  type="url"
                  inputMode="url"
                  autoComplete="off"
                  value={fields.url}
                  onChange={set("url")}
                  placeholder="https://example.com"
                  className={inputClass}
                />
              </Field>
              <p data-swap className="px-3 text-xs leading-relaxed text-muted-foreground">
                Shorter links make a calmer, easier-to-scan pattern.
              </p>
            </>
          )}
          {type === "text" && (
            <Field label="Message" htmlFor="qr-text">
              <textarea
                id="qr-text"
                rows={5}
                maxLength={600}
                value={fields.text}
                onChange={set("text")}
                placeholder="Any text, up to 600 characters"
                className={cn(inputClass, "h-auto resize-none rounded-[1.25rem] py-3")}
              />
            </Field>
          )}
          {type === "wifi" && (
            <>
              <Field label="Network name" htmlFor="qr-ssid">
                <input id="qr-ssid" autoComplete="off" value={fields.ssid} onChange={set("ssid")} placeholder="Guest network" className={inputClass} />
              </Field>
              <Field label="Password" htmlFor="qr-pass">
                <input
                  id="qr-pass"
                  autoComplete="off"
                  value={fields.password}
                  onChange={set("password")}
                  disabled={fields.security === "nopass"}
                  placeholder={fields.security === "nopass" ? "Open network" : "Password"}
                  className={cn(inputClass, "disabled:opacity-55")}
                />
              </Field>
              <div data-swap>
                <PillSwitch
                  kind="radio"
                  label="Security"
                  value={fields.security}
                  options={SECURITY}
                  onChange={(security) => setFields((f) => ({ ...f, security }))}
                />
              </div>
            </>
          )}
          {type === "contact" && (
            <>
              <Field label="Full name" htmlFor="qr-name">
                <input id="qr-name" autoComplete="off" value={fields.name} onChange={set("name")} placeholder="Ada Lovelace" className={inputClass} />
              </Field>
              <Field label="Phone" htmlFor="qr-phone">
                <input id="qr-phone" type="tel" inputMode="tel" autoComplete="off" value={fields.phone} onChange={set("phone")} placeholder="+1 555 0100" className={inputClass} />
              </Field>
              <Field label="Email" htmlFor="qr-email">
                <input id="qr-email" type="email" inputMode="email" autoComplete="off" value={fields.email} onChange={set("email")} placeholder="ada@example.com" className={inputClass} />
              </Field>
            </>
          )}
        </div>

        <Group label="Pattern">
          <PillSwitch kind="radio" label="Pattern" value={shape} options={SHAPES} onChange={setShape} />
        </Group>

        <div className="grid gap-4 sm:grid-cols-2">
          <Group label="Error correction">
            <PillSwitch kind="radio" label="Error correction" value={level} options={LEVELS} onChange={setLevel} />
          </Group>
          <Group label="Logo">
            <div className="flex items-center gap-2">
              <input ref={fileRef} type="file" accept="image/*" className="sr-only" tabIndex={-1} onChange={onLogo} aria-label="Upload logo" />
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className={cn(
                  "group flex h-10 min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-full px-4 text-xs font-medium text-foreground transition-colors duration-500 active:scale-[0.98] sm:text-sm",
                  WELL,
                  "hover:bg-[#EFEFED] dark:hover:bg-background/70",
                  FOCUS_RING
                )}
              >
                <ImagePlusIcon className="size-4 shrink-0" />
                <span className="truncate">{logo ? "Change logo" : "Add logo"}</span>
              </button>
              {logo && (
                <button
                  type="button"
                  aria-label="Remove logo"
                  onClick={() => setLogo(undefined)}
                  className={cn(
                    "flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors duration-500 hover:text-foreground active:scale-[0.98]",
                    WELL,
                    FOCUS_RING
                  )}
                >
                  <XIcon className="size-4" />
                </button>
              )}
            </div>
            {logoError && (
              <p role="alert" className="pl-3 text-xs text-destructive">
                {logoError}
              </p>
            )}
          </Group>
        </div>
      </div>

      {/* Preview */}
      <div
        data-reveal
        className={cn(
          "order-1 flex min-w-0 flex-col items-center gap-4 rounded-[1.25rem] p-4 sm:p-6 md:order-2 md:justify-center",
          WELL
        )}
      >
        <div
          ref={plateRef}
          data-reveal
          className={cn(
            "w-full max-w-[17rem] rounded-[1.25rem] bg-white p-3 transition-opacity duration-500",
            "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
            !ready && "opacity-60"
          )}
        >
          <QrCodeGenerator
            value={payload}
            size={256}
            level={level}
            shape={shape}
            logo={logo}
            bgColor="#FFFFFF"
            fgColor="currentColor"
            includeMargin
            className="block w-full text-primary"
          />
        </div>

        <p
          data-reveal
          aria-live="polite"
          className="max-w-full truncate px-2 text-xs text-muted-foreground"
        >
          {ready ? summary.replace(/\s+/g, " ") : "Fill in a field to see your code"}
        </p>

        <div data-reveal className="grid w-full max-w-[17rem] grid-cols-[1fr_auto_auto] gap-2">
          <button
            type="button"
            disabled={!ready}
            onClick={downloadPng}
            className={cn(
              "flex h-11 cursor-pointer items-center justify-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-500 hover:opacity-90 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55",
              FOCUS_RING
            )}
          >
            <DownloadIcon className="size-5" />
            PNG
          </button>
          <button
            type="button"
            disabled={!ready}
            onClick={downloadSvg}
            className={cn(
              "flex h-11 cursor-pointer items-center justify-center rounded-full bg-card px-4 text-sm font-medium text-foreground transition-[transform,box-shadow] duration-500 hover:-translate-y-px active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55",
              raised,
              FOCUS_RING
            )}
          >
            SVG
          </button>
          <button
            type="button"
            disabled={!ready}
            onClick={copy}
            aria-label={copied ? "Copied" : "Copy the encoded text"}
            className={cn(
              "flex size-11 cursor-pointer items-center justify-center rounded-full bg-card text-foreground transition-[transform,box-shadow] duration-500 hover:-translate-y-px active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-55",
              raised,
              FOCUS_RING
            )}
          >
            {copied ? <CheckIcon key="done" animateOnMount className="size-5" /> : <CopyIcon key="copy" className="size-5" />}
          </button>
        </div>
      </div>
    </div>
  );
}

QrCodeStudio.displayName = "QrCodeStudio";
