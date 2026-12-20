"use client";

import { ArrowLeft, Fingerprint, KeyRound, Lock, Mail, ShieldCheck } from "lucide-react";
import { useState } from "react";
import Button from "./Button";
import { GitHubIcon, GoogleIcon } from "./Icons";
import { InputBlock } from "./InputBlock";
import { getThemeStyles } from "./login-form-theme";
import {
  AuthCard,
  CodeField,
  Divider,
  ResendRow,
  StepBadge,
  SuccessMark,
  linkClass,
  stagger,
  useCountdown,
} from "@/components/custom/ui/auth-flow-parts";

type Step = "email" | "code" | "password" | "done";

export interface LoginFormPasswordlessProps {
  color?: string;
  style?: React.CSSProperties;
  brandName?: string;
  title?: string;
  subtitle?: string;
  signupHref?: string;
  forgotPasswordHref?: string;
  codeLength?: number;
  /** Show the passkey button. It calls `onPasskey`. */
  passkey?: boolean;
  onPasskey?: () => void | Promise<void>;
  /** Send a one-time code to this email. Throw to show the message under the field. */
  onRequestCode?: (email: string) => void | Promise<void>;
  /** Check the code. Throw (or reject) when it is wrong. */
  onVerifyCode?: (email: string, code: string) => void | Promise<void>;
  /** Password fallback. Throw to show the message under the field. */
  onSubmit?: (values: { email: string; password: string; remember: boolean }) => void | Promise<void>;
  onSocialSignIn?: (provider: "google" | "github") => void;
  /** Runs once after any method succeeds, so you can redirect. */
  onSuccess?: () => void;
  className?: string;
}

const EMAIL_RE = /^\S+@\S+\.\S+$/;
const DEMO_CODE = "123456";
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));
const messageOf = (e: unknown, fallback: string) =>
  e instanceof Error && e.message ? e.message : fallback;

export function LoginFormPasswordless({
  color = "primary",
  style,
  brandName = "Acme",
  title,
  subtitle,
  signupHref = "#",
  forgotPasswordHref = "#",
  codeLength = 6,
  passkey = true,
  onPasskey,
  onRequestCode,
  onVerifyCode,
  onSubmit,
  onSocialSignIn,
  onSuccess,
  className,
}: LoginFormPasswordlessProps) {
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState<"" | "email" | "code" | "password" | "passkey">("");
  const { left, restart } = useCountdown(30);

  const finish = () => {
    setStep("done");
    onSuccess?.();
  };

  const run = async (kind: typeof busy, task: () => Promise<unknown>, fallback: string) => {
    setBusy(kind);
    setError("");
    try {
      await task();
    } catch (e) {
      setError(messageOf(e, fallback));
      return false;
    } finally {
      setBusy("");
    }
    return true;
  };

  const sendCode = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!EMAIL_RE.test(email)) return setError("Enter a valid email address.");
    const ok = await run("email", async () => (onRequestCode ? onRequestCode(email) : wait(700)), "We could not send a code. Try again.");
    if (ok) {
      setCode("");
      restart();
      setStep("code");
    }
  };

  const verify = async (value: string) => {
    const ok = await run(
      "code",
      async () => {
        if (onVerifyCode) return onVerifyCode(email, value);
        await wait(600);
        if (value !== DEMO_CODE) throw new Error("That code is not right. Check the email and try again.");
      },
      "That code is not right. Check the email and try again.",
    );
    if (ok) finish();
    else setCode("");
  };

  const signInWithPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!password) return setError("Enter your password.");
    const ok = await run("password", async () => (onSubmit ? onSubmit({ email, password, remember: true }) : wait(700)), "Email or password is incorrect.");
    if (ok) finish();
  };

  const usePasskey = async () => {
    const ok = await run("passkey", async () => (onPasskey ? onPasskey() : wait(900)), "Passkey sign-in was cancelled.");
    if (ok) finish();
  };

  const back = () => {
    setError("");
    setPassword("");
    setStep("email");
  };

  const errorText = error && (
    <p role="alert" className="text-xs text-destructive sm:text-sm">
      {error}
    </p>
  );

  return (
    <AuthCard stepKey={step} style={{ ...getThemeStyles(color).style, ...style }} className={className}>
        {step === "email" && (
          <>
            <div style={stagger(0)}>
              <StepBadge>
                <Fingerprint strokeWidth={1.75} />
              </StepBadge>
            </div>
            <div style={stagger(1)} className="text-center">
              <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">
                {title || `Sign in to ${brandName}`}
              </h2>
              <p className="mx-auto mt-1.5 max-w-[30ch] text-pretty text-[13px] text-muted-foreground sm:text-sm">
                {subtitle || "Use a passkey, a social account or just your email. No password to remember."}
              </p>
            </div>

            {passkey && (
              <div style={stagger(2)} className="mt-5 sm:mt-6">
                <Button
                  type="button"
                  variant="scenic-primary"
                  color={color}
                  loading={busy === "passkey"}
                  onClick={usePasskey}
                  iconLeft={<Fingerprint className="size-4" />}
                  className="w-full"
                >
                  {busy === "passkey" ? "Waiting for your device..." : "Continue with a passkey"}
                </Button>
              </div>
            )}

            <div style={stagger(3)} className="mt-2.5 grid grid-cols-2 gap-2.5">
              <Button
                type="button"
                variant="ribbon-social"
                color={color}
                onClick={() => onSocialSignIn?.("google")}
                iconLeft={<GoogleIcon size={16} />}
                className="w-full"
              >
                Google
              </Button>
              <Button
                type="button"
                variant="ribbon-social"
                color={color}
                onClick={() => onSocialSignIn?.("github")}
                iconLeft={<GitHubIcon size={16} />}
                className="w-full"
              >
                GitHub
              </Button>
            </div>

            <div style={stagger(4)}>
              <Divider>or use your email</Divider>
            </div>

            <form style={stagger(5)} onSubmit={sendCode} noValidate className="space-y-3">
              <InputBlock
                variant="default"
                color={color}
                id="flow-email"
                name="email"
                type="email"
                autoComplete="email webauthn"
                inputMode="email"
                placeholder="you@company.com"
                aria-label="Email address"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (error) setError("");
                }}
                leftIcon={<Mail className="size-4" />}
                error={error || undefined}
              />
              <Button type="submit" variant="scenic-primary" color={color} loading={busy === "email"} className="w-full">
                {busy === "email" ? "Sending code..." : "Email me a sign-in code"}
              </Button>
            </form>

            <p style={stagger(6)} className="mt-4 text-center text-xs text-muted-foreground sm:mt-5 sm:text-sm">
              New here?{" "}
              <a href={signupHref} className={linkClass}>
                Create an account
              </a>
            </p>
          </>
        )}

        {step === "code" && (
          <>
            <div style={stagger(0)}>
              <StepBadge>
                <Mail strokeWidth={1.75} />
              </StepBadge>
            </div>
            <div style={stagger(1)} className="text-center">
              <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">Check your email</h2>
              <p className="mx-auto mt-1.5 max-w-[32ch] text-pretty text-[13px] text-muted-foreground sm:text-sm">
                We sent a {codeLength}-digit code to <span className="break-words font-medium text-foreground">{email}</span>
              </p>
            </div>
            <div style={stagger(2)} className="mt-6 space-y-3">
              <CodeField
                length={codeLength}
                value={code}
                onChange={(v) => {
                  setCode(v);
                  if (error) setError("");
                }}
                onComplete={verify}
                invalid={!!error}
                disabled={busy === "code"}
              />
              <div className="min-h-5 text-center">
                {busy === "code" ? (
                  <p className="text-xs text-muted-foreground sm:text-sm" aria-live="polite">
                    Checking code...
                  </p>
                ) : (
                  errorText
                )}
              </div>
            </div>
            <div style={stagger(3)} className="mt-2 space-y-3">
              <ResendRow
                left={left}
                busy={busy === "email"}
                onResend={async () => {
                  const ok = await run("email", async () => (onRequestCode ? onRequestCode(email) : wait(500)), "We could not send a code.");
                  if (ok) restart();
                }}
              />
              {!onVerifyCode && (
                <p className="text-center text-[11px] text-muted-foreground/80">
                  Demo: any email works, the code is <span className="font-mono tabular-nums">{DEMO_CODE}</span>
                </p>
              )}
            </div>
            <div style={stagger(4)} className="mt-5 flex items-center justify-between gap-3 text-xs sm:text-sm">
              <button type="button" onClick={back} className={`${linkClass} inline-flex items-center gap-1.5 whitespace-nowrap`}>
                <ArrowLeft className="size-3.5" /> Change email
              </button>
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setStep("password");
                }}
                className={`${linkClass} whitespace-nowrap`}
              >
                Use a password
              </button>
            </div>
          </>
        )}

        {step === "password" && (
          <>
            <div style={stagger(0)}>
              <StepBadge>
                <Lock strokeWidth={1.75} />
              </StepBadge>
            </div>
            <div style={stagger(1)} className="text-center">
              <h2 className="text-balance text-xl font-semibold tracking-tight sm:text-2xl">Enter your password</h2>
              <p className="mx-auto mt-1.5 max-w-[32ch] text-[13px] text-muted-foreground sm:text-sm">
                Signing in as <span className="break-words font-medium text-foreground">{email}</span>
              </p>
            </div>
            <form style={stagger(2)} onSubmit={signInWithPassword} noValidate className="mt-6 space-y-3">
              <InputBlock
                variant="default"
                color={color}
                id="flow-password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Password"
                aria-label="Password"
                autoFocus
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (error) setError("");
                }}
                leftIcon={<KeyRound className="size-4" />}
                error={error || undefined}
              />
              <div className="flex justify-end text-xs sm:text-sm">
                <a href={forgotPasswordHref} className={linkClass}>
                  Forgot password?
                </a>
              </div>
              <Button type="submit" variant="scenic-primary" color={color} loading={busy === "password"} className="w-full">
                {busy === "password" ? "Signing in..." : "Sign in"}
              </Button>
            </form>
            <div style={stagger(3)} className="mt-5 flex items-center justify-between gap-3 text-xs sm:text-sm">
              <button type="button" onClick={back} className={`${linkClass} inline-flex items-center gap-1.5 whitespace-nowrap`}>
                <ArrowLeft className="size-3.5" /> Back
              </button>
              <button
                type="button"
                onClick={() => {
                  setError("");
                  sendCode();
                }}
                className={`${linkClass} whitespace-nowrap`}
              >
                Email me a code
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
              You&apos;re signed in
            </h2>
            <p style={stagger(2)} className="mx-auto mt-1.5 flex max-w-[30ch] items-center justify-center gap-1.5 text-[13px] text-muted-foreground sm:text-sm">
              <ShieldCheck className="size-4 shrink-0 text-emerald-500" /> Verified as {email || "you"}
            </p>
          </div>
        )}
      </AuthCard>
  );
}

export default LoginFormPasswordless;
