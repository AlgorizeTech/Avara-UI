"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { useState } from "react";
import Button from "@/components/custom/blocks/Button";
import { GitHubIcon, GoogleIcon } from "@/components/custom/blocks/Icons";
import { InputBlock } from "@/components/custom/blocks/InputBlock";
import { getThemeStyles } from "@/components/custom/blocks/register-form-theme";
import { AUTH_FLOW_CSS } from "@/components/custom/ui/auth-flow-parts";

export type RegisterColor =
  | "primary"
  | "lavender"
  | "indigo"
  | "rose"
  | "emerald"
  | "zinc"
  | (string & {});
export type RegisterProvider = "github" | "google" | "apple";

export type RegisterFormValues = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
  agreeToTerms: boolean;
};

/** The three single-card looks that share one form: only the surface around it differs. */
export type RegisterFormLook = "minimal" | "glass" | "liquid-glass";

export interface RegisterFormCardProps {
  look: RegisterFormLook;
  color?: RegisterColor;
  /** Where "Sign in" sends someone who already has an account. */
  loginHref?: string;
  termsHref?: string;
  privacyHref?: string;
  /**
   * Client-side minimum only: it stops an obviously-too-short password before
   * a round trip. Your server still has to enforce the real policy.
   */
  minPasswordLength?: number;
  onSubmit?: (values: RegisterFormValues) => void | Promise<void>;
  onSocialSignUp?: (provider: RegisterProvider) => void;
  title?: string;
  subtitle?: string;
}

interface FieldCheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "onChange"> {
  label?: React.ReactNode;
  error?: string;
  onCheckedChange: (checked: boolean) => void;
  /** A row out of the block’s colour table. */
  theme: Record<string, string>;
  isLiquidGlass?: boolean;
}

export const Checkbox = ({
  label,
  id,
  error,
  checked,
  onCheckedChange,
  className,
  theme,
  isLiquidGlass,
  ...props
}: FieldCheckboxProps) => (
  <div className="flex flex-col gap-1">
    <div className="flex items-start gap-2.5 pt-1">
      <div className="relative flex items-center">
        <input
          type="checkbox"
          id={id}
          checked={checked}
          onChange={(e) => onCheckedChange(e.target.checked)}
          className={cn(
            "peer h-4 w-4 shrink-0 rounded border-2 appearance-none cursor-pointer transition-colors outline-none",
            // --border is tuned for wide input outlines; on a 16px box it all but
            // disappears, so the unchecked edge uses the stronger muted ink.
            error
              ? "border-red-500"
              : !checked &&
                  (isLiquidGlass
                    ? "border-white/50 hover:border-white/80 bg-white/10"
                    : "border-muted-foreground/60 hover:border-muted-foreground"),
            checked && !error && (isLiquidGlass ? "bg-white text-zinc-950 border-white" : theme.bg),
            checked && !error && (isLiquidGlass ? "border-white" : theme.border),
            theme.ring,
            className,
          )}
          {...props}
        />
        <Check
          size={12}
          strokeWidth={3}
          className={cn(
            "absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-0 peer-checked:opacity-100 transition-opacity",
            isLiquidGlass ? "text-zinc-950" : theme.panelFg,
          )}
        />
      </div>
      <label
        htmlFor={id}
        className={cn(
          "text-sm font-medium cursor-pointer leading-tight select-none",
          isLiquidGlass ? "text-white/90" : "text-muted-foreground"
        )}
      >
        {label} {props.required && <span className="text-red-500">*</span>}
      </label>
    </div>
    {error && (
      <p className="text-[11px] text-red-500 font-semibold ml-6">{error}</p>
    )}
  </div>
);

/** The sign-up fields, social buttons and validation shared by the minimal, glass and liquid-glass looks. */
export function RegisterFormCard({
  look,
  color = "primary",
  loginHref = "#",
  termsHref = "#",
  privacyHref = "#",
  minPasswordLength = 8,
  onSubmit,
  onSocialSignUp,
  title = "Create an account",
  subtitle = "Start your 14-day free trial. No credit card required.",
}: RegisterFormCardProps) {
  const { theme } = getThemeStyles(color);
  const isLiquidGlass = look === "liquid-glass";
  const socialVariant = isLiquidGlass
    ? "liquid-glass-social"
    : look === "glass"
      ? "glass-social"
      : "auth-social";

  const [formData, setFormData] = useState<RegisterFormValues>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (
    name: keyof RegisterFormValues,
    value: string | boolean,
  ) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName) newErrors.firstName = "Required";
    if (!formData.lastName) newErrors.lastName = "Required";

    if (!formData.email) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = "Invalid email format";

    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < minPasswordLength)
      newErrors.password = `Must be at least ${minPasswordLength} characters`;

    if (!formData.confirmPassword) newErrors.confirmPassword = "Required";
    else if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    if (!formData.agreeToTerms)
      newErrors.agreeToTerms = "You must agree to the terms";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);
    try {
      if (onSubmit) await onSubmit(formData);
      else {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        alert("Account created successfully!");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="af-auto w-full max-w-md mx-auto flex flex-col justify-center h-full">
      <style>{AUTH_FLOW_CSS}</style>
      <div className="mb-6 sm:mb-8 text-center sm:text-left">
        <h2
          className={cn(
            "text-3xl font-bold tracking-tight mb-2",
            isLiquidGlass ? "text-white" : "text-foreground",
          )}
        >
          {title}
        </h2>
        <p
          className={cn(
            "text-sm font-medium",
            isLiquidGlass ? "text-white/75" : look === "glass" ? "text-foreground/75" : "text-muted-foreground",
          )}
        >
          {subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 xs:grid-cols-2 gap-2.5 sm:gap-3 mb-5 sm:mb-6">
        <Button
          variant={socialVariant}
          type="button"
          color={color}
          onClick={() => onSocialSignUp?.("github")}
          iconLeft={<GitHubIcon size={18} />}
          className={cn("w-full", isLiquidGlass && "bg-white/15 hover:bg-white/25")}
        >
          GitHub
        </Button>
        <Button
          variant={socialVariant}
          type="button"
          color={color}
          onClick={() => onSocialSignUp?.("google")}
          iconLeft={<GoogleIcon size={18} />}
          className={cn("w-full", isLiquidGlass && "bg-white/15 hover:bg-white/25")}
        >
          Google
        </Button>
      </div>

      <div className="relative flex items-center mb-5 sm:mb-6">
        <div
          className={cn(
            "flex-grow border-t",
            isLiquidGlass ? "border-white/20" : "border-border",
          )}
        />
        <span
          className={cn(
            "flex-shrink-0 mx-3 sm:mx-4 text-[10px] sm:text-xs font-semibold uppercase tracking-widest",
            isLiquidGlass ? "text-white/75" : "text-muted-foreground",
          )}
        >
          Or continue with
        </span>
        <div
          className={cn(
            "flex-grow border-t",
            isLiquidGlass ? "border-white/20" : "border-border",
          )}
        />
      </div>

      <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          <InputBlock
            label="First Name"
            id="register-first-name"
            name="firstName"
            autoComplete="given-name"
            placeholder="Jane"
            value={formData.firstName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange("firstName", e.target.value)}
            error={errors.firstName}
            color={color}
          />
          <InputBlock
            label="Last Name"
            id="register-last-name"
            name="lastName"
            autoComplete="family-name"
            placeholder="Doe"
            value={formData.lastName}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange("lastName", e.target.value)}
            error={errors.lastName}
            color={color}
          />
        </div>

        <InputBlock
          label="Email Address"
          id="register-email"
          name="email"
          type="email"
          autoComplete="email"
          placeholder="name@company.com"
          value={formData.email}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange("email", e.target.value)}
          error={errors.email}
          color={color}
        />
        <InputBlock
          label="Password"
          id="register-password"
          name="password"
          type="password"
          autoComplete="new-password"
          placeholder="Create a password"
          helperText={`At least ${minPasswordLength} characters.`}
          value={formData.password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange("password", e.target.value)}
          error={errors.password}
          color={color}
        />
        <InputBlock
          label="Confirm Password"
          id="register-confirm-password"
          name="confirmPassword"
          type="password"
          autoComplete="new-password"
          placeholder="Confirm your password"
          value={formData.confirmPassword}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange("confirmPassword", e.target.value)}
          error={errors.confirmPassword}
          color={color}
        />

        <div className="pt-2 pb-2">
          <Checkbox
            theme={theme}
            isLiquidGlass={isLiquidGlass}
            label={
              <>
                I agree to the{" "}
                <a
                  href={termsHref}
                  onClick={(e) => {
                    if (!termsHref || termsHref === "#") e.preventDefault();
                  }}
                  className={cn(
                    "font-semibold hover:underline",
                    isLiquidGlass ? "text-white hover:text-white/90" : theme.text,
                  )}
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href={privacyHref}
                  onClick={(e) => {
                    if (!privacyHref || privacyHref === "#") e.preventDefault();
                  }}
                  className={cn(
                    "font-semibold hover:underline",
                    isLiquidGlass ? "text-white hover:text-white/90" : theme.text,
                  )}
                >
                  Privacy Policy
                </a>
              </>
            }
            id="register-agree-to-terms"
            checked={formData.agreeToTerms}
            onCheckedChange={(c: boolean) => handleChange("agreeToTerms", c)}
            error={errors.agreeToTerms}
          />
        </div>

        <Button
          type="submit"
          variant={isLiquidGlass ? "liquid-glass-primary" : "default"}
          color={color}
          loading={loading}
          className={cn(
            "w-full h-11 mt-4 shadow-lg",
            !isLiquidGlass && "shadow-black/5",
          )}
        >
          {loading ? "Please wait..." : "Create Account"}
        </Button>
      </form>

      <div className="mt-8 text-center">
        <p
          className={cn(
            "text-sm font-medium",
            isLiquidGlass ? "text-white/75" : "text-muted-foreground",
          )}
        >
          Already have an account?{" "}
          <a
            href={loginHref}
            onClick={(e) => {
              if (!loginHref || loginHref === "#") e.preventDefault();
            }}
            className={cn(
              "font-semibold hover:underline transition-all",
              isLiquidGlass ? "text-white hover:text-white/90" : theme.text,
            )}
          >
            Sign in
          </a>
        </p>
      </div>
    </div>
  );
}
