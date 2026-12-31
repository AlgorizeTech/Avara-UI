"use client";

import * as React from "react";
import { Globe } from "lucide-react";

import { Modal } from "./ModalBlock";
import { cn } from "@/lib/utils";

export interface FooterRoamioLink {
  label: string;
  href?: string;
  /** Shows the blue California Privacy Choices check/cross pill next to this link. */
  privacyChoices?: boolean;
}

export interface FooterRoamioColumn {
  title: string;
  links: FooterRoamioLink[];
}

export interface FooterRoamioSocialLink {
  label: string;
  href: string;
  icon: "facebook" | "x" | "instagram";
}

export interface FooterRoamioLanguageOption {
  label: string;
  region: string;
  value: string;
  triggerLabel?: string;
}

export interface FooterRoamioCurrencyOption {
  name: string;
  code: string;
  symbol: string;
  value: string;
}

export interface FooterRoamioProps extends React.HTMLAttributes<HTMLElement> {
  /** Three-column link directory. */
  columns?: FooterRoamioColumn[];
  /** Copyright text on the bottom-left. */
  copyright?: string;
  /** Legal links shown next to the copyright with middot separators. */
  legalLinks?: FooterRoamioLink[];
  /** Controlled language value (matches `languageOptions[].value`). */
  language?: string;
  /** Language and region options shown inside the language modal. */
  languageOptions?: FooterRoamioLanguageOption[];
  /** Fires when a language option is selected. */
  onLanguageChange?: (value: string) => void;
  /** Controlled currency value (matches `currencyOptions[].value`). */
  currency?: string;
  /** Currency options shown inside the currency modal. */
  currencyOptions?: FooterRoamioCurrencyOption[];
  /** Fires when a currency option is selected. */
  onCurrencyChange?: (value: string) => void;
  /** Social links rendered on the bottom-right. */
  socialLinks?: FooterRoamioSocialLink[];
}

const DEFAULT_COLUMNS: FooterRoamioColumn[] = [
  {
    title: "Support",
    links: [
      { label: "Help Center", href: "#" },
      { label: "Get help with a safety issue", href: "#" },
      { label: "AirCover", href: "#" },
      { label: "Travel insurance", href: "#" },
      { label: "Anti-discrimination", href: "#" },
      { label: "Disability support", href: "#" },
      { label: "Cancellation options", href: "#" },
      { label: "Report neighborhood concern", href: "#" },
    ],
  },
  {
    title: "Hosting",
    links: [
      { label: "Roamio your home", href: "#" },
      { label: "Roamio your hotel", href: "#" },
      { label: "Roamio your experience", href: "#" },
      { label: "Roamio your service", href: "#" },
      { label: "AirCover for Hosts", href: "#" },
      { label: "Earnings Protection", href: "#" },
      { label: "Hosting resources", href: "#" },
      { label: "Community Center", href: "#" },
      { label: "Hosting responsibly", href: "#" },
      { label: "Roamio-friendly apartments", href: "#" },
      { label: "Join a free hosting class", href: "#" },
      { label: "Find a co-host", href: "#" },
      { label: "Refer a host", href: "#" },
    ],
  },
  {
    title: "Roamio",
    links: [
      { label: "2026 Summer Release", href: "#" },
      { label: "Newsroom", href: "#" },
      { label: "Careers", href: "#" },
      { label: "Investors", href: "#" },
      { label: "Gift cards", href: "#" },
      { label: "Refer a friend to try experiences", href: "#" },
      { label: "Refer a friend to try services", href: "#" },
      { label: "Roamio.org emergency stays", href: "#" },
    ],
  },
];

const DEFAULT_LEGAL_LINKS: FooterRoamioLink[] = [
  { label: "Privacy", href: "#" },
  { label: "Terms", href: "#" },
  { label: "Your Privacy Choices", href: "#", privacyChoices: true },
];

const DEFAULT_SOCIAL_LINKS: FooterRoamioSocialLink[] = [
  { label: "Facebook", href: "#", icon: "facebook" },
  { label: "X", href: "#", icon: "x" },
  { label: "Instagram", href: "#", icon: "instagram" },
];

const DEFAULT_LANGUAGE_OPTIONS: FooterRoamioLanguageOption[] = [
  { label: "English", region: "United States", value: "en-US", triggerLabel: "English (US)" },
  { label: "English", region: "United Kingdom", value: "en-GB", triggerLabel: "English (UK)" },
  { label: "English", region: "Canada", value: "en-CA", triggerLabel: "English (CA)" },
  { label: "English", region: "Australia", value: "en-AU", triggerLabel: "English (AU)" },
  { label: "Español", region: "España", value: "es-ES", triggerLabel: "Español (ES)" },
  { label: "Español", region: "México", value: "es-MX", triggerLabel: "Español (MX)" },
  { label: "Français", region: "France", value: "fr-FR", triggerLabel: "Français (FR)" },
  { label: "Deutsch", region: "Deutschland", value: "de-DE", triggerLabel: "Deutsch (DE)" },
  { label: "Italiano", region: "Italia", value: "it-IT", triggerLabel: "Italiano" },
  { label: "Português", region: "Brasil", value: "pt-BR", triggerLabel: "Português (BR)" },
  { label: "Bahasa Indonesia", region: "Indonesia", value: "id-ID", triggerLabel: "Bahasa Indonesia" },
  { label: "日本語", region: "日本", value: "ja-JP", triggerLabel: "日本語" },
];

const DEFAULT_CURRENCY_OPTIONS: FooterRoamioCurrencyOption[] = [
  { name: "United States dollar", code: "USD", symbol: "$", value: "USD" },
  { name: "Euro", code: "EUR", symbol: "€", value: "EUR" },
  { name: "British pound", code: "GBP", symbol: "£", value: "GBP" },
  { name: "Canadian dollar", code: "CAD", symbol: "$", value: "CAD" },
  { name: "Australian dollar", code: "AUD", symbol: "$", value: "AUD" },
  { name: "Japanese yen", code: "JPY", symbol: "¥", value: "JPY" },
  { name: "Swiss franc", code: "CHF", symbol: "CHF", value: "CHF" },
  { name: "Singapore dollar", code: "SGD", symbol: "$", value: "SGD" },
  { name: "Indian rupee", code: "INR", symbol: "₹", value: "INR" },
  { name: "Brazilian real", code: "BRL", symbol: "R$", value: "BRL" },
  { name: "South Korean won", code: "KRW", symbol: "₩", value: "KRW" },
  { name: "Thai baht", code: "THB", symbol: "฿", value: "THB" },
];

function PrivacyChoicesBadge() {
  return (
    <svg
      width="26"
      height="12"
      viewBox="0 0 30 14"
      fill="none"
      aria-hidden="true"
      className="inline-block shrink-0"
    >
      <rect x="0.5" y="0.5" width="29" height="13" rx="6.5" fill="#FFFFFF" stroke="#0066FF" />
      <path d="M1 7C1 3.68629 3.68629 1 7 1H14.5L11.5 13H7C3.68629 13 1 10.3137 1 7Z" fill="#0066FF" />
      <path d="M5 7.2L6.8 9L10.5 5" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M17.5 4.7L22.1 9.3M22.1 4.7L17.5 9.3" stroke="#0066FF" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

function SocialGlyph({ icon }: { icon: FooterRoamioSocialLink["icon"] }) {
  if (icon === "facebook") {
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z" />
      </svg>
    );
  }
  if (icon === "x") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FooterRoamio({
  columns = DEFAULT_COLUMNS,
  copyright = "© 2026 Roamio, Inc.",
  legalLinks = DEFAULT_LEGAL_LINKS,
  language,
  languageOptions = DEFAULT_LANGUAGE_OPTIONS,
  onLanguageChange,
  currency,
  currencyOptions = DEFAULT_CURRENCY_OPTIONS,
  onCurrencyChange,
  socialLinks = DEFAULT_SOCIAL_LINKS,
  className,
  ...rest
}: FooterRoamioProps) {
  const [innerLang, setInnerLang] = React.useState(
    () => language ?? languageOptions[0]?.value ?? "en-US",
  );
  const [innerCurrency, setInnerCurrency] = React.useState(
    () => currency ?? currencyOptions[0]?.value ?? "USD",
  );
  const [activeModal, setActiveModal] = React.useState<"lang" | "currency" | null>(null);
  const langTriggerRef = React.useRef<HTMLButtonElement>(null);
  const currencyTriggerRef = React.useRef<HTMLButtonElement>(null);

  const selectedLang = language ?? innerLang;
  const selectedCurrency = currency ?? innerCurrency;

  const activeLangOption = languageOptions.find((o) => o.value === selectedLang);
  const selectedLangLabel =
    activeLangOption?.triggerLabel ?? activeLangOption?.label ?? selectedLang;

  const activeCurrencyOption = currencyOptions.find((o) => o.value === selectedCurrency);
  const selectedCurrencyLabel = activeCurrencyOption
    ? `${activeCurrencyOption.symbol} ${activeCurrencyOption.code}`
    : selectedCurrency;

  return (
    <>
      <footer
        className={cn(
          "w-full bg-[#F7F7F7] text-[#222222] dark:bg-card dark:text-foreground",
          className,
        )}
        {...rest}
      >
        <div className="mx-auto w-full max-w-[1440px] px-6 sm:px-10">
          <div className="grid grid-cols-1 gap-8 py-10 sm:grid-cols-3 sm:py-12">
            {columns.map((column) => (
              <div key={column.title}>
                <h3 className="text-[14px] font-semibold text-foreground">
                  {column.title}
                </h3>
                <ul className="mt-3.5 space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href ?? "#"}
                        className="text-[13.5px] text-foreground/80 underline-offset-4 transition-colors hover:text-foreground hover:underline"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center gap-4 border-t border-black/[0.08] py-6 text-center text-[13.5px] text-foreground/80 lg:flex-row lg:items-center lg:justify-between lg:text-left dark:border-border">
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 lg:justify-start">
              <span>{copyright}</span>
              {legalLinks.map((link) => (
                <React.Fragment key={link.label}>
                  <span aria-hidden="true">·</span>
                  <a
                    href={link.href ?? "#"}
                    className="inline-flex items-center gap-1.5 underline-offset-4 transition-colors hover:text-foreground hover:underline"
                  >
                    <span>{link.label}</span>
                    {link.privacyChoices && <PrivacyChoicesBadge />}
                  </a>
                </React.Fragment>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-5 font-medium text-foreground lg:justify-end">
              <button
                ref={langTriggerRef}
                type="button"
                onClick={() => setActiveModal("lang")}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-sm text-[13.5px] transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                <Globe className="size-4" strokeWidth={2} aria-hidden="true" />
                <span>{selectedLangLabel}</span>
              </button>

              <button
                ref={currencyTriggerRef}
                type="button"
                onClick={() => setActiveModal("currency")}
                className="cursor-pointer rounded-sm text-[13.5px] transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
              >
                {selectedCurrencyLabel}
              </button>

              {socialLinks.length > 0 && (
                <div className="flex items-center gap-3.5">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="text-foreground transition-opacity hover:opacity-70"
                    >
                      <SocialGlyph icon={social.icon} />
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </footer>

      <Modal
        isOpen={activeModal === "lang"}
        onClose={() => setActiveModal(null)}
        variant="standard"
        title="Choose a language and region"
        triggerRef={langTriggerRef}
        contentClassName="max-w-3xl"
      >
        <div className="grid max-h-[60vh] grid-cols-1 gap-2.5 overflow-y-auto pt-1 pr-1 sm:grid-cols-2 md:grid-cols-3">
          {languageOptions.map((option) => {
            const active = option.value === selectedLang;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  if (language === undefined) setInnerLang(option.value);
                  onLanguageChange?.(option.value);
                  setActiveModal(null);
                }}
                className={cn(
                  "cursor-pointer rounded-xl px-3.5 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "border border-foreground bg-muted/40"
                    : "border border-transparent hover:bg-muted/60",
                )}
              >
                <p className="text-[13px] font-medium text-foreground">
                  {option.label}
                </p>
                <p className="text-[12px] text-muted-foreground">
                  {option.region}
                </p>
              </button>
            );
          })}
        </div>
      </Modal>

      <Modal
        isOpen={activeModal === "currency"}
        onClose={() => setActiveModal(null)}
        variant="standard"
        title="Choose a currency"
        triggerRef={currencyTriggerRef}
        contentClassName="max-w-3xl"
      >
        <div className="grid max-h-[60vh] grid-cols-1 gap-2.5 overflow-y-auto pt-1 pr-1 sm:grid-cols-2 md:grid-cols-3">
          {currencyOptions.map((option) => {
            const active = option.value === selectedCurrency;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  if (currency === undefined) setInnerCurrency(option.value);
                  onCurrencyChange?.(option.value);
                  setActiveModal(null);
                }}
                className={cn(
                  "cursor-pointer rounded-xl px-3.5 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  active
                    ? "border border-foreground bg-muted/40"
                    : "border border-transparent hover:bg-muted/60",
                )}
              >
                <p className="text-[13px] font-medium text-foreground">
                  {option.name}
                </p>
                <p className="text-[12px] text-muted-foreground">
                  {option.code} – {option.symbol}
                </p>
              </button>
            );
          })}
        </div>
      </Modal>
    </>
  );
}

export default FooterRoamio;
