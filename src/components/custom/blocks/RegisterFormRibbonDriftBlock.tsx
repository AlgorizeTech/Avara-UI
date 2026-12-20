"use client";

import { cn } from "@/lib/utils";
import { useState } from "react";
import Button from "./Button";
import { InputBlock } from "./InputBlock";
import { getThemeStyles } from "./register-form-theme";
import { RibbonDriftBlock } from "./RibbonDriftBlock";
import { formatRadius } from "@/components/custom/ui/liquid-glass";
import type { RegisterColor, RegisterFormValues } from "@/components/custom/ui/register-form-kit";

export type { RegisterFormValues };

export interface RegisterFormRibbonDriftProps {
  logo?: string;
  logoDark?: string;
  logoHref?: string;
  heading?: string;
  lead?: string;
  image?: string;
  promo?: {
    title?: string;
    body?: string;
    href?: string;
    avatars?: (string | { src: string; alt?: string; name?: string; designation?: string })[];
  };
  ribbonsTop?: string[];
  ribbonsBottom?: string[];
  loginHref?: string;
  termsHref?: string;
  privacyHref?: string;
  onSubmit?: (values: RegisterFormValues) => void | Promise<void>;
  onGoogle?: () => void;
  pending?: boolean;
  error?: string;
  fieldErrors?: Record<string, string>;
  className?: string;
  style?: React.CSSProperties;
  color?: RegisterColor;
  rounded?: string | number;
  footerCopyright?: React.ReactNode;
  footerBadge?: React.ReactNode;
}

const defaultRegisterImage =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1793701432/register-hero-1793701431524.png";

const defaultRegisterRibbonsTop = [
  "Screening questions auto-graded",
  "Zero scheduling back-and-forth",
  "Compare applicants side by side",
];

const defaultRegisterRibbonsBottom = [
  "Every candidate hears from you",
  "Interviews that fit their schedule",
  "Structured hiring from day one",
];

const defaultRegisterPromo = {
  title: "Your first round, handled",
  body: "Screening and AI interviews, 24/7",
  href: "#",
  avatars: [
    {
      src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
      alt: "Ana Watson",
      name: "Ana Watson",
      designation: "Founder & CEO",
    },
    {
      src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg",
      alt: "Tom Hardy",
      name: "Tom Hardy",
      designation: "Co-Founder & CTO",
    },
    {
      src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
      alt: "Mara Jade",
      name: "Mara Jade",
      designation: "Managing Director",
    },
  ],
};

export function RegisterFormRibbonDrift({
  logo,
  logoDark,
  logoHref = "#",
  heading = "Create your account",
  lead = "Set up a role, add your screening questions, and let AI interview every qualified applicant.",
  image = defaultRegisterImage,
  promo = defaultRegisterPromo,
  ribbonsTop = defaultRegisterRibbonsTop,
  ribbonsBottom = defaultRegisterRibbonsBottom,
  loginHref = "#",
  termsHref = "#",
  privacyHref = "#",
  onSubmit,
  onGoogle,
  pending = false,
  error,
  fieldErrors = {},
  className = "",
  style,
  color = "primary",
  rounded,
  footerCopyright,
  footerBadge,
}: RegisterFormRibbonDriftProps) {
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [localErrors, setLocalErrors] = useState<Record<string, string>>({});
  const errors = { ...localErrors, ...fieldErrors };

  const { style: themeStyle } = getThemeStyles(color);

  const formattedRadius = formatRadius(rounded);
  const dynamicRadiusStyle: React.CSSProperties = {
    borderRadius:
      formattedRadius !== undefined
        ? formattedRadius
        : "calc(var(--radius, 0.625rem) * 2.8)",
    WebkitMaskImage: "-webkit-radial-gradient(white, black)",
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "").trim();
    const email = String(form.get("email") || "").trim();
    const password = String(form.get("password") || "");
    const next: Record<string, string> = {};
    if (!name) next.name = "Full name is required";
    if (!email) next.email = "Email is required";
    else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(email))
      next.email = "Invalid email address";
    if (!password) next.password = "Password is required";
    else if (password.length < 6)
      next.password = "Password must be at least 6 characters";
    if (!agreeToTerms) next.terms = "You must agree to the terms";
    setLocalErrors(next);
    if (Object.keys(next).length) return;

    const parts = name.split(" ");
    const firstName = parts[0] || "";
    const lastName = parts.slice(1).join(" ") || "";
    onSubmit?.({
      firstName,
      lastName,
      email,
      password,
      confirmPassword: password,
      agreeToTerms,
    });
  };

  return (
    <div
      className={cn(
        "flex flex-col justify-between bg-background p-2.5 sm:p-4 text-foreground w-full max-w-full min-w-0 overflow-hidden box-border transition-colors duration-300",
        className,
      )}
      style={{ ...themeStyle, ...style }}
    >
      <div
        className={cn(
          "grid flex-1 gap-3 sm:gap-4 items-stretch w-full max-w-full min-w-0",
          image
            ? "grid-cols-1 lg:grid-cols-[0.9fr_1fr]"
            : "grid-cols-1 max-w-[560px] mx-auto",
        )}
      >
        <div className="mx-auto flex w-full max-w-[560px] lg:max-w-none min-w-0 flex-col h-full justify-center">
          <section
            className={cn(
              "relative flex flex-1 items-center justify-center overflow-hidden bg-[#efeff2] dark:bg-[#131313] p-4 sm:p-6 shadow-sm border border-black/5 dark:border-white/5 min-h-[460px] sm:min-h-[520px] lg:min-h-[540px] h-full w-full max-w-full min-w-0",
              typeof rounded === "string" && !formatRadius(rounded)
                ? rounded
                : "",
            )}
            style={dynamicRadiusStyle}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(90%_55%_at_85%_112%,color-mix(in_oklab,var(--brand-secondary,var(--brand,#9B8AFB))_30%,transparent),transparent_62%),radial-gradient(80%_50%_at_8%_108%,color-mix(in_oklab,var(--primary)_26%,transparent),transparent_60%)]"
            />
            {/* Form-card logo: shown where the image card is hidden */}
            <div
              className={cn(
                "absolute right-4 top-4 sm:right-5 sm:top-5 z-10",
                image && "lg:hidden",
              )}
            >
              <BlockLogo
                href={logoHref}
                logo={logo}
                logoDark={logoDark}
                compact
              />
            </div>

            <div
              className={cn(
                "relative w-full max-w-[400px] px-2 sm:px-4 pb-6 pt-14 text-center sm:pb-8 sm:pt-16",
                image && "lg:pt-8",
              )}
            >
              <h1 className="text-balance text-[clamp(26px,4vw,38px)] font-medium leading-[1.12] tracking-[-0.025em] text-foreground">
                {heading}
              </h1>
              {lead && (
                <p className="mx-auto mt-2.5 max-w-[34ch] text-pretty text-[13px] sm:text-[14px] leading-relaxed text-muted-foreground">
                  {lead}
                </p>
              )}

              <form
                className="mt-6 sm:mt-8 flex flex-col gap-3 text-left"
                onSubmit={handleSubmit}
                noValidate
              >
                {error && (
                  <p
                    role="alert"
                    className="rounded-2xl bg-destructive/10 px-4 py-2.5 text-[13px] text-destructive"
                  >
                    {error}
                  </p>
                )}

                <InputBlock
                  variant="default"
                  color={color}
                  id="register-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="Enter your full name"
                  leftIcon={<UserIcon />}
                  error={errors.name}
                />

                <InputBlock
                  variant="default"
                  color={color}
                  id="register-email-input"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email"
                  leftIcon={<MailIcon />}
                  error={errors.email}
                />

                <InputBlock
                  variant="default"
                  color={color}
                  id="register-password-input"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  placeholder="Enter Password"
                  leftIcon={<LockIcon />}
                  error={errors.password}
                />

                <div className="flex flex-col gap-1 px-1">
                  <label
                    htmlFor="register-terms"
                    className="inline-flex cursor-pointer items-start gap-2.5 text-xs sm:text-sm text-muted-foreground select-none"
                  >
                    <div className="pt-0.5 shrink-0">
                      <BlockCheckbox
                        id="register-terms"
                        checked={agreeToTerms}
                        onCheckedChange={(v) => setAgreeToTerms(v)}
                      />
                    </div>
                    <span className="leading-tight">
                      I agree to{" "}
                      <a
                        href={privacyHref}
                        onClick={(e) => {
                          if (!privacyHref || privacyHref === "#")
                            e.preventDefault();
                        }}
                        className={blockLinkClass}
                      >
                        privacy policy
                      </a>{" "}
                      &amp;{" "}
                      <a
                        href={termsHref}
                        onClick={(e) => {
                          if (!termsHref || termsHref === "#")
                            e.preventDefault();
                        }}
                        className={blockLinkClass}
                      >
                        terms
                      </a>
                    </span>
                  </label>
                  {errors.terms && (
                    <p className="pl-6 text-[12px] sm:text-[13px] text-destructive">
                      {errors.terms}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="ribbon-primary"
                  color={color}
                  loading={pending}
                  className="w-full mt-1.5"
                >
                  {pending ? "Creating account..." : "Sign up"}
                </Button>
              </form>

              {onGoogle && (
                <>
                  <div className="my-4 sm:my-5 flex items-center gap-3.5 text-[13px] text-muted-foreground before:h-px before:flex-1 before:bg-border after:h-px after:flex-1 after:bg-border">
                    or
                  </div>
                  <Button
                    type="button"
                    variant="ribbon-social"
                    color={color}
                    onClick={onGoogle}
                    iconLeft={<GoogleColoredIcon />}
                    className="w-full"
                  >
                    Continue with Google
                  </Button>
                </>
              )}

              <p className="mt-4 sm:mt-5 text-xs sm:text-sm text-muted-foreground">
                Already have an account?{" "}
                <a
                  href={loginHref}
                  onClick={(e) => {
                    if (!loginHref || loginHref === "#") e.preventDefault();
                  }}
                  className={cn(
                    blockLinkClass,
                    "font-semibold decoration-transparent hover:decoration-current",
                  )}
                >
                  Sign in instead
                </a>
              </p>
            </div>
          </section>
        </div>

        {image && (
          <div className="hidden lg:flex flex-col w-full h-full min-w-0 overflow-hidden">
            <RibbonDriftBlock
              image={image}
              logoConfig={{
                logo,
                logoDark,
                href: logoHref,
              }}
              ribbonsTop={ribbonsTop}
              ribbonsBottom={ribbonsBottom}
              promo={promo}
              color={color}
              rounded={rounded}
              className="h-full min-h-[440px] sm:min-h-[500px] lg:min-h-[540px]"
            />
          </div>
        )}
      </div>

      {/* Footer row */}
      <footer className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-2.5 px-3 py-1 text-xs text-muted-foreground text-center sm:text-left select-none">
        <p>
          {footerCopyright || (
            <>
              COPYRIGHT © {new Date().getFullYear()}{" "}
              <span className="font-medium text-foreground">
                Avara{" "}
                <span
                  className="font-normal"
                  style={{ color: "var(--brand, #9B8AFB)" }}
                >
                  UI
                </span>
              </span>{" "}
              All rights reserved.
            </>
          )}
        </p>
        <p className="flex items-center gap-1.5 font-medium">
          {footerBadge || (
            <>
              Created by{" "}
              <span className="font-semibold text-foreground">
                Avara{" "}
                <span
                  className="font-normal"
                  style={{ color: "var(--brand, #9B8AFB)" }}
                >
                  UI
                </span>
              </span>{" "}
              with <span className="text-rose-500">❤️</span>
            </>
          )}
        </p>
      </footer>
    </div>
  );
}

const blockLinkClass =
  "font-medium text-foreground underline decoration-current/30 underline-offset-[3px] transition-colors hover:decoration-current";

function BlockLogo({
  href = "#",
  logo,
  logoDark,
  compact = false,
}: {
  href?: string;
  logo?: string;
  logoDark?: string;
  compact?: boolean;
}) {
  return (
    <a
      href={href}
      onClick={(e) => {
        if (!href || href === "#") e.preventDefault();
      }}
      className="inline-flex items-center gap-2 rounded-lg transition-opacity hover:opacity-90 cursor-default select-none"
    >
      {logo || logoDark ? (
        <>
          {logo && (
            <img
              src={logo}
              alt="Logo"
              className={`${compact ? "h-6" : "h-7"} w-auto object-contain ${logoDark ? "dark:hidden" : ""}`}
            />
          )}
          {logoDark && (
            <img
              src={logoDark}
              alt="Logo"
              className={`${compact ? "h-6" : "h-7"} hidden w-auto object-contain dark:block`}
            />
          )}
        </>
      ) : (
        <>
          <img
            src="/favicon/android-chrome-192x192.png"
            alt="Avara UI"
            className={`${compact ? "size-5" : "size-6"} rounded-md object-contain shrink-0`}
          />
          <span
            className={`${compact ? "text-[14px]" : "text-[15px]"} font-semibold tracking-tight text-foreground`}
          >
            Avara{" "}
            <span
              className="font-normal"
              style={{ color: "var(--brand, #9B8AFB)" }}
            >
              UI
            </span>
          </span>
        </>
      )}
    </a>
  );
}

function BlockCheckbox({
  id,
  checked,
  onCheckedChange,
}: {
  id?: string;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      id={id}
      aria-checked={checked}
      onClick={() => onCheckedChange(!checked)}
      className={cn(
        "size-4 rounded border transition-colors flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/40",
        checked
          ? "bg-primary border-primary text-primary-foreground"
          : "border-input bg-background/50 hover:bg-background hover:border-foreground/40",
      )}
    >
      {checked && (
        <svg
          className="size-3 stroke-current"
          viewBox="0 0 24 24"
          fill="none"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <polyline points="20 6 9 17 4 12" />
        </svg>
      )}
    </button>
  );
}

const blockSvgProps = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  className: "size-4 sm:size-[18px]",
};

const UserIcon = () => (
  <svg {...blockSvgProps}>
    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const MailIcon = () => (
  <svg {...blockSvgProps}>
    <rect width="20" height="16" x="2" y="4" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
);

const LockIcon = () => (
  <svg {...blockSvgProps}>
    <rect width="18" height="11" x="3" y="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
);

const GoogleColoredIcon = () => (
  <svg viewBox="0 0 48 48" className="size-[18px] shrink-0" aria-hidden="true">
    <path
      fill="#EA4335"
      d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z"
    />
    <path
      fill="#4285F4"
      d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.5 5.8c4.4-4.1 7.1-10.1 7.1-17.5z"
    />
    <path
      fill="#FBBC05"
      d="M10.5 28.7a14.5 14.5 0 0 1 0-9.4l-7.9-6.1a24 24 0 0 0 0 21.6l7.9-6.1z"
    />
    <path
      fill="#34A853"
      d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.5-5.8c-2.1 1.4-4.8 2.3-8.4 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z"
    />
  </svg>
);



export default RegisterFormRibbonDrift;
