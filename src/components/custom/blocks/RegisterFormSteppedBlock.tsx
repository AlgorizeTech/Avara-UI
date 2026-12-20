"use client";

import { ArrowLeft, Briefcase, Check, Mail, Rocket, User, Users } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import Button from "./Button";
import { GitHubIcon, GoogleIcon } from "./Icons";
import { InputBlock } from "./InputBlock";
import { getThemeStyles } from "./register-form-theme";
import {
  AuthCard,
  CodeField,
  Divider,
  ResendRow,
  SuccessMark,
  WELL,
  linkClass,
  stagger,
  useCountdown,
} from "@/components/custom/ui/auth-flow-parts";

type Step = "account" | "about" | "verify" | "done";
const STEPS: { id: Exclude<Step, "done">; label: string }[] = [
  { id: "account", label: "Account" },
  { id: "about", label: "About you" },
  { id: "verify", label: "Verify" },
];

export interface RegisterFormUseCase {
  id: string;
  label: string;
  description: string;
}

const DEFAULT_USE_CASES: RegisterFormUseCase[] = [
  { id: "personal", label: "Personal projects", description: "Side projects and learning" },
  { id: "team", label: "My team", description: "Ship together with coworkers" },
  { id: "agency", label: "Clients", description: "Build for other companies" },
];
const USE_CASE_ICONS = [Rocket, Users, Briefcase];

export interface RegisterFormSteppedValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  useCase: string;
}

export interface RegisterFormSteppedProps {
  color?: string;
  style?: React.CSSProperties;
  brandName?: string;
  title?: string;
  subtitle?: string;
  loginHref?: string;
  termsHref?: string;
  privacyHref?: string;
  minPasswordLength?: number;
  codeLength?: number;
  /** The question on the second step. */
  aboutQuestion?: string;
  useCases?: RegisterFormUseCase[];
  /** Create the account. Throw to show the message on the second step. Runs before the code is sent. */
  onSubmit?: (values: RegisterFormSteppedValues) => void | Promise<void>;
  /** Check the emailed code. Throw (or reject) when it is wrong. */
  onVerifyCode?: (email: string, code: string) => void | Promise<void>;
  onResendCode?: (email: string) => void | Promise<void>;
  onSocialSignUp?: (provider: "google" | "github") => void;
  onSuccess?: (values: RegisterFormSteppedValues) => void;
  className?: string;
}

const EMAIL_RE = /^\S+@\S+\.\S+$/;
const DEMO_CODE = "123456";
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const messageOf = (e: unknown, fallback: string) =>
  e instanceof Error && e.message ? e.message : fallback;

export function RegisterFormStepped({
  color = "primary",
  style,
  brandName = "Acme",
  title,
  subtitle,
  loginHref = "#",
  termsHref = "#",
  privacyHref = "#",
  minPasswordLength = 8,
  codeLength = 6,
  aboutQuestion = "What will you use it for?",
  useCases = DEFAULT_USE_CASES,
  onSubmit,
  onVerifyCode,
  onResendCode,
  onSocialSignUp,
  onSuccess,
  className,
}: RegisterFormSteppedProps) {
  const [step, setStep] = useState<Step>("account");
  const [form, setForm] = useState({ firstName: "", lastName: "", email: "", password: "", useCase: "", terms: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const { left, restart } = useCountdown(30);

  const set = (name: keyof typeof form, value: string | boolean) => {
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name] || errors.form) setErrors((e) => ({ ...e, [name]: "", form: "" }));
  };

  const values = (): RegisterFormSteppedValues => ({
    firstName: form.firstName.trim(),
    lastName: form.lastName.trim(),
    email: form.email.trim(),
    password: form.password,
    useCase: form.useCase,
  });

  const goAbout = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.firstName.trim()) next.firstName = "Required";
    if (!EMAIL_RE.test(form.email)) next.email = form.email ? "Enter a valid email address." : "Email is required.";
    if (form.password.length < minPasswordLength) next.password = `Use at least ${minPasswordLength} characters.`;
    setErrors(next);
    if (!Object.keys(next).length) setStep("about");
  };

  const createAccount = async (e: React.FormEvent) => {
    e.preventDefault();
    const next: Record<string, string> = {};
    if (!form.useCase) next.useCase = "Pick the closest match.";
    if (!form.terms) next.terms = "Accept the terms to continue.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setBusy(true);
    try {
      await (onSubmit ? onSubmit(values()) : wait(800));
      setCode("");
      restart();
      setStep("verify");
    } catch (err) {
      setErrors({ form: messageOf(err, "We could not create your account. Try again.") });
    } finally {
      setBusy(false);
    }
  };

  const verify = async (value: string) => {
    setBusy(true);
    setErrors({});
    try {
      if (onVerifyCode) await onVerifyCode(form.email, value);
      else {
        await wait(600);
        if (value !== DEMO_CODE) throw new Error("That code is not right. Check the email and try again.");
      }
      setStep("done");
      onSuccess?.(values());
    } catch (err) {
      setErrors({ code: messageOf(err, "That code is not right. Check the email and try again.") });
      setCode("");
    } finally {
      setBusy(false);
    }
  };

  const index = STEPS.findIndex((s) => s.id === step);

  return (
    <AuthCard stepKey={step} style={{ ...getThemeStyles(color).style, ...style }} className={className}>
        {step !== "done" && (
          <div style={stagger(0)} className="mb-5 sm:mb-6">
            <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
              <span className="font-medium text-foreground">{STEPS[index].label}</span>
              <span className="tabular-nums">
                Step {index + 1} of {STEPS.length}
              </span>
            </div>
            <div className="flex gap-1.5" role="progressbar" aria-valuemin={1} aria-valuemax={STEPS.length} aria-valuenow={index + 1}>
              {STEPS.map((s, i) => (
                <span key={s.id} className={cn("h-1.5 flex-1 overflow-hidden rounded-full", WELL)}>
                  <span
                    className={cn(
                      "block h-full origin-left rounded-full bg-primary transition-transform duration-700 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none",
                      i <= index ? "scale-x-100" : "scale-x-0",
                    )}
                  />
                </span>
              ))}
            </div>
          </div>
        )}

        {step === "account" && (
          <>
            <div style={stagger(1)}>
              <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">
                {title || `Create your ${brandName} account`}
              </h2>
              <p className="mt-1.5 text-pretty text-[13px] text-muted-foreground sm:text-sm">
                {subtitle || "Free for 14 days. No credit card needed."}
              </p>
            </div>
            <div style={stagger(2)} className="mt-4 grid grid-cols-2 gap-2.5 sm:mt-5">
              <Button type="button" variant="ribbon-social" color={color} onClick={() => onSocialSignUp?.("google")} iconLeft={<GoogleIcon size={16} />} className="w-full">
                Google
              </Button>
              <Button type="button" variant="ribbon-social" color={color} onClick={() => onSocialSignUp?.("github")} iconLeft={<GitHubIcon size={16} />} className="w-full">
                GitHub
              </Button>
            </div>
            <div style={stagger(3)}>
              <Divider>or with your email</Divider>
            </div>
            <form style={stagger(4)} onSubmit={goAbout} noValidate className="space-y-3">
              <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2">
                <InputBlock variant="default" color={color} id="flow-first" name="firstName" autoComplete="given-name" placeholder="First name" aria-label="First name" value={form.firstName} onChange={(e) => set("firstName", e.target.value)} leftIcon={<User className="size-4" />} error={errors.firstName} />
                <InputBlock variant="default" color={color} id="flow-last" name="lastName" autoComplete="family-name" placeholder="Last name" aria-label="Last name" value={form.lastName} onChange={(e) => set("lastName", e.target.value)} />
              </div>
              <InputBlock variant="default" color={color} id="flow-reg-email" name="email" type="email" autoComplete="email" inputMode="email" placeholder="you@company.com" aria-label="Email address" value={form.email} onChange={(e) => set("email", e.target.value)} leftIcon={<Mail className="size-4" />} error={errors.email} />
              <InputBlock variant="password-strength" color={color} id="flow-reg-password" name="password" type="password" autoComplete="new-password" placeholder="Create a password" aria-label="Password" value={form.password} onChange={(e) => set("password", e.target.value)} error={errors.password} />
              <Button type="submit" variant="scenic-primary" color={color} className="w-full">
                Continue
              </Button>
            </form>
            <p style={stagger(5)} className="mt-4 text-center text-xs text-muted-foreground sm:mt-5 sm:text-sm">
              Already have an account?{" "}
              <a href={loginHref} className={linkClass}>
                Sign in
              </a>
            </p>
          </>
        )}

        {step === "about" && (
          <form onSubmit={createAccount} noValidate>
            <div style={stagger(1)}>
              <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">
                Nice to meet you{form.firstName.trim() ? `, ${form.firstName.trim()}` : ""}
              </h2>
              <p className="mt-1.5 text-[13px] text-muted-foreground sm:text-sm">{aboutQuestion}</p>
            </div>
            <div style={stagger(2)} role="radiogroup" aria-label={aboutQuestion} className="mt-4 space-y-2 sm:mt-5 sm:space-y-2.5">
              {useCases.map((u, i) => {
                const Icon = USE_CASE_ICONS[i % USE_CASE_ICONS.length];
                const on = form.useCase === u.id;
                return (
                  <button
                    key={u.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => set("useCase", u.id)}
                    className={cn(
                      "group flex w-full items-center gap-3 rounded-2xl p-3 text-left transition-all duration-300 ease-[cubic-bezier(.22,1,.36,1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 sm:p-3.5",
                      on
                        ? "bg-card shadow-[0_0_0_2px_color-mix(in_oklab,var(--primary)_60%,transparent),0_12px_24px_-14px_color-mix(in_oklab,var(--primary)_60%,transparent)]"
                        : cn(WELL, "hover:bg-[#EFEFED] dark:hover:bg-background/70"),
                    )}
                  >
                    <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl transition-colors duration-300 sm:size-10", on ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground")}>
                      <Icon className="size-4 sm:size-[18px]" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-medium">{u.label}</span>
                      <span className="block text-xs text-muted-foreground">{u.description}</span>
                    </span>
                    <span className={cn("grid size-5 shrink-0 place-items-center rounded-full transition-all duration-300", on ? "scale-100 bg-primary text-primary-foreground" : "scale-75 bg-card opacity-0 group-hover:opacity-100")}>
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                  </button>
                );
              })}
              {errors.useCase && (
                <p role="alert" className="text-xs text-destructive">
                  {errors.useCase}
                </p>
              )}
            </div>
            <label style={stagger(3)} className="mt-4 flex cursor-pointer items-start gap-2.5 text-xs text-muted-foreground sm:text-[13px]">
              <input
                type="checkbox"
                checked={form.terms}
                onChange={(e) => set("terms", e.target.checked)}
                className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[var(--primary)]"
              />
              <span>
                I agree to the{" "}
                <a href={termsHref} className={linkClass}>
                  Terms
                </a>{" "}
                and{" "}
                <a href={privacyHref} className={linkClass}>
                  Privacy Policy
                </a>
                .
              </span>
            </label>
            {errors.terms && (
              <p role="alert" className="mt-1.5 text-xs text-destructive">
                {errors.terms}
              </p>
            )}
            {errors.form && (
              <p role="alert" className="mt-3 text-xs text-destructive sm:text-sm">
                {errors.form}
              </p>
            )}
            <div style={stagger(4)} className="mt-5 flex gap-2.5">
              <Button type="button" variant="ribbon-social" color={color} onClick={() => setStep("account")} aria-label="Back" iconLeft={<ArrowLeft className="size-4" />} className="shrink-0 max-sm:px-4">
                <span className="max-sm:sr-only">Back</span>
              </Button>
              <Button type="submit" variant="scenic-primary" color={color} loading={busy} className="flex-1">
                {busy ? "Creating account..." : "Create account"}
              </Button>
            </div>
          </form>
        )}

        {step === "verify" && (
          <>
            <div style={stagger(1)}>
              <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">Verify your email</h2>
              <p className="mt-1.5 text-pretty text-[13px] text-muted-foreground sm:text-sm">
                Enter the {codeLength}-digit code we sent to <span className="break-words font-medium text-foreground">{form.email}</span>.
              </p>
            </div>
            <div style={stagger(2)} className="mt-5 space-y-3 sm:mt-6">
              <CodeField length={codeLength} value={code} onChange={(v) => { setCode(v); if (errors.code) setErrors({}); }} onComplete={verify} invalid={!!errors.code} disabled={busy} />
              <div className="min-h-5 text-center text-xs sm:text-sm" aria-live="polite">
                {busy ? <span className="text-muted-foreground">Checking code...</span> : errors.code && <span role="alert" className="text-destructive">{errors.code}</span>}
              </div>
            </div>
            <div style={stagger(3)} className="mt-2 space-y-3">
              <ResendRow
                left={left}
                onResend={async () => {
                  try {
                    await (onResendCode ? onResendCode(form.email) : wait(400));
                    restart();
                  } catch (err) {
                    setErrors({ code: messageOf(err, "We could not send a code.") });
                  }
                }}
              />
              {!onVerifyCode && (
                <p className="text-center text-[11px] text-muted-foreground/80">
                  Demo: the code is <span className="font-mono tabular-nums">{DEMO_CODE}</span>
                </p>
              )}
            </div>
            <div style={stagger(4)} className="mt-5 text-xs sm:text-sm">
              <button type="button" onClick={() => setStep("about")} className={`${linkClass} inline-flex items-center gap-1.5`}>
                <ArrowLeft className="size-3.5" /> Back
              </button>
            </div>
          </>
        )}

        {step === "done" && (
          <div className="py-4 text-center">
            <div style={stagger(0)}>
              <SuccessMark />
            </div>
            <h2 style={stagger(1)} className="mt-5 text-xl font-semibold tracking-tight sm:text-2xl">
              You&apos;re all set{form.firstName.trim() ? `, ${form.firstName.trim()}` : ""}
            </h2>
            <p style={stagger(2)} className="mx-auto mt-1.5 max-w-[30ch] text-[13px] text-muted-foreground sm:text-sm">
              Your {brandName} account is ready. Taking you to your workspace.
            </p>
          </div>
        )}
      </AuthCard>
  );
}

export default RegisterFormStepped;
