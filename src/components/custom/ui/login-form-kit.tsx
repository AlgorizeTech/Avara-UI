"use client";

import { cn } from "@/lib/utils";
import { Check } from "lucide-react";
import { useState } from "react";
import Button from "@/components/custom/blocks/Button";
import { GitHubIcon, GoogleIcon } from "@/components/custom/blocks/Icons";
import { InputBlock } from "@/components/custom/blocks/InputBlock";
import { getThemeStyles } from "@/components/custom/blocks/login-form-theme";
import { AUTH_FLOW_CSS } from "@/components/custom/ui/auth-flow-parts";

export type LoginColor =
  | "primary"
  | "lavender"
  | "indigo"
  | "rose"
  | "emerald"
  | "zinc"
  | (string & {});
export type LoginProvider = "github" | "google";

export type LoginFormValues = {
  email: string;
  password: string;
  remember: boolean;
};

/** The three single-card looks that share one form: only the surface around it differs. */
export type LoginFormLook = "minimal" | "glass" | "liquid-glass";

export interface LoginFormCardProps {
  look: LoginFormLook;
  color?: LoginColor;
  /** Where "Sign up" sends someone who does not have an account yet. */
  signupHref?: string;
  forgotPasswordHref?: string;
  /**
   * Called with the validated credentials. Without it the form simulates a
   * round trip so the block stays demonstrable on its own: wire this up to
   * your auth provider before shipping.
   */
  onSubmit?: (values: LoginFormValues) => void | Promise<void>;
  onSocialSignIn?: (provider: LoginProvider) => void;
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

const Checkbox = ({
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
    <div className="flex items-start gap-2.5">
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
          isLiquidGlass ? "text-white/90" : "text-muted-foreground",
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

/** The sign-in fields, social buttons and validation shared by the minimal, glass and liquid-glass looks. */
export function LoginFormCard({
  look,
  color = "primary",
  signupHref = "#",
  forgotPasswordHref = "#",
  onSubmit,
  onSocialSignIn,
  title = "Welcome back",
  subtitle = "Enter your details to access your account.",
}: LoginFormCardProps) {
  const { theme } = getThemeStyles(color);
  const isLiquidGlass = look === "liquid-glass";
  const socialVariant = isLiquidGlass
    ? "liquid-glass-social"
    : look === "glass"
      ? "glass-social"
      : "auth-social";

  const [formData, setFormData] = useState<LoginFormValues>({
    email: "",
    password: "",
    remember: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  const handleChange = (name: keyof LoginFormValues, value: string | boolean) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.email) newErrors.email = "Email is required";
    else if (!/^\S+@\S+\.\S+$/.test(formData.email))
      newErrors.email = "Invalid email format";
    // No length rule on sign-in: an existing password that predates your current
    // policy must still be able to reach the server and be told it is wrong.
    if (!formData.password) newErrors.password = "Password is required";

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
        alert("Logged in successfully!");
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
            "text-2xl sm:text-3xl font-semibold tracking-tight text-balance mb-1.5 sm:mb-2",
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
          onClick={() => onSocialSignIn?.("github")}
          iconLeft={<GitHubIcon size={18} />}
          className={cn("w-full", isLiquidGlass && "bg-white/15 hover:bg-white/25")}
        >
          GitHub
        </Button>
        <Button
          variant={socialVariant}
          type="button"
          color={color}
          onClick={() => onSocialSignIn?.("google")}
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
        <InputBlock
          label="Email Address"
          id="login-email"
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
          id="login-password"
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Enter your password"
          value={formData.password}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) => handleChange("password", e.target.value)}
          error={errors.password}
          color={color}
        />

        <div className="flex items-center justify-between gap-3 pt-1">
          <Checkbox
            theme={theme}
            isLiquidGlass={isLiquidGlass}
            label="Remember me"
            id="login-remember"
            checked={formData.remember}
            onCheckedChange={(c: boolean) => handleChange("remember", c)}
          />
          <a
            href={forgotPasswordHref}
            onClick={(e) => {
              if (!forgotPasswordHref || forgotPasswordHref === "#") e.preventDefault();
            }}
            className={cn(
              "text-xs font-semibold hover:underline transition-all shrink-0",
              isLiquidGlass ? "text-white/90 hover:text-white" : theme.text,
            )}
          >
            Forgot password?
          </a>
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
          {loading ? "Please wait..." : "Sign In"}
        </Button>
      </form>

      <div className="mt-8 text-center">
        <p
          className={cn(
            "text-sm font-medium",
            isLiquidGlass ? "text-white/75" : "text-muted-foreground",
          )}
        >
          Don&apos;t have an account?{" "}
          <a
            href={signupHref}
            onClick={(e) => {
              if (!signupHref || signupHref === "#") e.preventDefault();
            }}
            className={cn(
              "font-semibold hover:underline transition-all",
              isLiquidGlass ? "text-white hover:text-white/90" : theme.text,
            )}
          >
            Sign up
          </a>
        </p>
      </div>
    </div>
  );
}
