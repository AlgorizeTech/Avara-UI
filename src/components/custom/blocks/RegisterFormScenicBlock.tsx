"use client";

import { cn } from "@/lib/utils";
import { ArrowLeft, Calendar, Check, ChevronDown, ChevronLeft, ChevronRight, Clock, Mail, X } from "lucide-react";
import Button from "./Button";
import { GoogleIcon } from "./Icons";
import { InputBlock } from "./InputBlock";
import { useEffect, useRef, useState } from "react";
import { getThemeStyles } from "./register-form-theme";
import {
  Checkbox,
  type RegisterColor,
  type RegisterFormValues,
  type RegisterProvider,
} from "@/components/custom/ui/register-form-kit";

export type { RegisterFormValues };

export type ScenicStep =
  | "welcome"
  | "options"
  | "email"
  | "form"
  | "otp"
  | "onboarding-intro"
  | "goals"
  | "finances"
  | "confidence"
  | "emergency-fund"
  | "first-goal"
  | "summary"
  | "completed";

export interface RegisterFormScenicProps {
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
  /** Brand display name shown in the card header. */
  brandName?: string;
  /** Custom logo icon */
  brandIcon?: React.ReactNode;
  /** Primary headline for the welcome step */
  title?: string;
  /** Subtitle / description for the welcome step */
  subtitle?: string;
  /** Label for the primary get started action button */
  getStartedLabel?: string;
  /** Label for the secondary existing account button */
  alreadyAccountLabel?: string;
  /** Scenic background image URL (e.g. Cloudinary) */
  bgImage?: string;
  /** Initial step of the onboarding flow */
  initialStep?: ScenicStep;
  className?: string;
  style?: React.CSSProperties;
}

// --- BRAND ICONS ---
export const DocsUiIcon = ({
  className = "w-5 h-5",
  size = 20,
}: {
  className?: string;
  size?: number;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
  >
    <rect
      x="3"
      y="3"
      width="7"
      height="7"
      rx="1.5"
      className="fill-foreground dark:fill-white"
    />
    <rect
      x="14"
      y="3"
      width="7"
      height="7"
      rx="1.5"
      className="fill-primary"
    />
    <rect
      x="14"
      y="14"
      width="7"
      height="7"
      rx="1.5"
      className="fill-foreground dark:fill-white"
    />
    <rect
      x="3"
      y="14"
      width="7"
      height="7"
      rx="1.5"
      className="fill-primary"
    />
  </svg>
);

export const AvyroIcon = DocsUiIcon;

export const AppleBrandIcon = ({
  className = "w-5 h-5",
  size = 19,
}: {
  className?: string;
  size?: number;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 170 170"
    fill="currentColor"
    className={className}
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.04-7.6-7.85-11.7-14.43-6.09-9.78-10.74-20.93-13.97-33.45-3.23-12.52-4.85-24.16-4.85-34.92 0-14.94 3.73-27.17 11.19-36.68 7.46-9.52 17.06-14.38 28.8-14.59 4.9 0 10.42 1.25 16.56 3.76 6.13 2.5 9.94 3.8 11.43 3.89 1.15-.09 5.25-1.47 12.3-4.14 7.05-2.67 13.06-3.83 18.03-3.48 13.62 1.09 24.36 6.25 32.22 15.49-11.87 7.18-17.7 17.07-17.5 29.68.22 10.02 4.12 18.39 11.71 25.11 7.59 6.72 16.76 10.66 27.52 11.83-2.18 6.75-4.78 13.41-7.81 19.98zm-30.82-108.97c0 7.29-2.67 14.17-8.01 20.65-5.34 6.47-11.96 10.37-19.86 11.7-.33-1.09-.49-2.07-.49-2.94 0-7.07 2.83-13.88 8.49-20.44 5.66-6.56 12.43-10.46 20.3-11.7.11.98.17 1.89.17 2.73z" />
  </svg>
);

export function RegisterFormScenic({
  color = "primary",
  loginHref = "#",
  termsHref = "#",
  privacyHref = "#",
  minPasswordLength = 8,
  onSubmit,
  onSocialSignUp,
  brandName = "Docs UI",
  brandIcon,
  title = "Take control of your financial wellbeing",
  subtitle = "Understand your money, build healthier habits, and make confident financial decisions",
  getStartedLabel = "Get Started",
  alreadyAccountLabel = "I already have an account",
  bgImage = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
  initialStep = "welcome",
  className,
  style: customStyle,
}: RegisterFormScenicProps) {
  const { theme, style: themeStyle } = getThemeStyles(color);
  const focusInputClasses = cn(
    "outline-none transition-all duration-200",
    "focus:bg-white dark:focus:bg-[#18191b]",
    theme.focusBorder,
    theme.focusRing
  );
  const focusButtonClasses = cn(
    "outline-none transition-all duration-200 focus-visible:outline-none",
    theme.focusBorder,
    theme.focusRing
  );
  const scenicPrimaryButtonClasses = cn(
    "w-full",
    theme.bg,
    theme.panelFg,
    focusButtonClasses
  );
  const scenicDropdownButtonClasses = (isOpen: boolean) =>
    cn(
      "w-full h-11 px-3.5 rounded-xl text-sm font-normal flex items-center justify-between transition-all duration-200 outline-none cursor-pointer",
      "bg-zinc-100 text-zinc-900 border border-zinc-200/80 hover:border-zinc-300 hover:bg-zinc-200/50",
      "dark:bg-[#1e1f21] dark:text-white dark:border-white/[0.08] dark:hover:border-white/20 dark:hover:bg-[#25272a]",
      focusButtonClasses,
      isOpen && [
        theme.border,
        "ring-2",
        theme.focusRing,
        "bg-white dark:bg-[#1e1f21]",
      ]
    );
  const [scenicStep, setScenicStep] = useState<ScenicStep>(
    initialStep === "form" ? "email" : initialStep || "welcome",
  );
  const cardContentRef = useRef<HTMLDivElement>(null);
  const [cardHeight, setCardHeight] = useState<number | undefined>(undefined);

  // OTP state
  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Focus areas state for "What would you like to improve first?"
  const [selectedAreas, setSelectedAreas] = useState<string[]>([
    "Save more",
    "Pay off",
  ]);

  // Financial profile state (Image 1)
  const [finances, setFinances] = useState({
    monthlyIncome: "$5,600",
    monthlyExpenses: "$3,800",
    employmentStatus: "Full-time",
    household: "Single",
    dependents: "0",
  });

  // Confidence ratings state (Image 2)
  const [confidenceRatings, setConfidenceRatings] = useState<{
    expenseCover: number;
    monthlyControl: number;
    futurePlan: number;
  }>({
    expenseCover: 4,
    monthlyControl: 3,
    futurePlan: 3,
  });

  // Emergency fund state (Image 3)
  const [emergencyFund, setEmergencyFund] = useState({
    hasFund: true,
    currentAmount: "$5,000",
    targetAmount: "$9,000",
  });

  // First goal state (Image 4)
  const [firstGoal, setFirstGoal] = useState({
    goalType: "Grow my net worth",
    currentNetWorth: "$23,950",
    targetNetWorth: "$30,000",
    targetDate: "March 2027",
    monthlyContribution: "$75",
  });

  // Custom dropdown & date picker modal states
  const [activeDropdown, setActiveDropdown] = useState<{
    title: string;
    field: "employmentStatus" | "household" | "dependents" | "goalType";
    options: string[];
  } | null>(null);

  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);
  const [datePickerYear, setDatePickerYear] = useState(2027);
  const [datePickerMonth, setDatePickerMonth] = useState("March");

  const openDatePicker = () => {
    const parts = firstGoal.targetDate.trim().split(/\s+/);
    if (parts.length >= 2) {
      const mStr = parts[0];
      const yNum = parseInt(parts[1], 10);
      const monthNames = [
        { short: "Jan", full: "January" },
        { short: "Feb", full: "February" },
        { short: "Mar", full: "March" },
        { short: "Apr", full: "April" },
        { short: "May", full: "May" },
        { short: "Jun", full: "June" },
        { short: "Jul", full: "July" },
        { short: "Aug", full: "August" },
        { short: "Sep", full: "September" },
        { short: "Oct", full: "October" },
        { short: "Nov", full: "November" },
        { short: "Dec", full: "December" },
      ];
      const found = monthNames.find(
        (m) =>
          m.short.toLowerCase() === mStr.slice(0, 3).toLowerCase() ||
          m.full.toLowerCase() === mStr.toLowerCase()
      );
      if (found) setDatePickerMonth(found.full);
      if (!isNaN(yNum)) setDatePickerYear(yNum);
    }
    setIsDatePickerOpen(true);
  };

  const focusOptions = [
    { id: "save-more", label: "Save more" },
    { id: "pay-off", label: "Pay off" },
    { id: "spend-smarter", label: "Spend smarter" },
    { id: "emergency-fund", label: "Emergency fund" },
    { id: "stress-less", label: "Stress less" },
    { id: "grow-wealth", label: "Grow wealth" },
  ];

  const handleOtpChange = (index: number, value: string) => {
    const clean = value.replace(/\D/g, "");
    if (!clean) {
      const nextOtp = [...otp];
      nextOtp[index] = "";
      setOtp(nextOtp);
      return;
    }
    const nextOtp = [...otp];
    if (clean.length > 1) {
      const digits = clean.slice(0, 6).split("");
      digits.forEach((d, i) => {
        if (index + i < 6) nextOtp[index + i] = d;
      });
      setOtp(nextOtp);
      const nextFocus = Math.min(index + digits.length, 5);
      otpInputRefs.current[nextFocus]?.focus();
      return;
    }
    nextOtp[index] = clean[0];
    setOtp(nextOtp);
    if (index < 5) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = e.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, 6);
    if (!pasted) return;
    const nextOtp = [...otp];
    pasted.split("").forEach((d, i) => {
      if (i < 6) nextOtp[i] = d;
    });
    setOtp(nextOtp);
    const focusIndex = Math.min(pasted.length, 5);
    otpInputRefs.current[focusIndex]?.focus();
  };

  const toggleFocusArea = (label: string) => {
    setSelectedAreas((prev) => {
      if (prev.includes(label)) {
        return prev.filter((item) => item !== label);
      }
      if (prev.length < 2) {
        return [...prev, label];
      }
      return [prev[1], label];
    });
  };

  useEffect(() => {
    if (!cardContentRef.current) return;
    const updateHeight = () => {
      if (cardContentRef.current) {
        setCardHeight(cardContentRef.current.offsetHeight);
      }
    };
    updateHeight();

    const observer = new ResizeObserver(updateHeight);
    observer.observe(cardContentRef.current);
    return () => observer.disconnect();
  }, [scenicStep]);

  const [formData, setFormData] = useState<RegisterFormValues>({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: "",
    agreeToTerms: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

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
    setScenicStep("otp");
  };

    return (
      <div
        className={cn(
          "relative w-full min-h-[580px] sm:min-h-[640px] flex items-center justify-center overflow-hidden rounded-3xl p-4 sm:p-6 md:p-8",
          className,
        )}
        style={{ ...themeStyle, ...customStyle }}
      >
        <style>{`
          @keyframes scenic-slide-right {
            0% {
              opacity: 0;
              transform: translateX(-24px);
            }
            100% {
              opacity: 1;
              transform: translateX(0);
            }
          }
          @keyframes scenic-modal-in {
            0% {
              opacity: 0;
              transform: scale(0.94) translateY(12px);
            }
            100% {
              opacity: 1;
              transform: scale(1) translateY(0);
            }
          }
          @keyframes scenic-header-zoom {
            0% {
              opacity: 0;
              transform: translateX(-32px) scale(1.12);
            }
            60% {
              opacity: 1;
              transform: translateX(4px) scale(0.98);
            }
            100% {
              opacity: 1;
              transform: translateX(0) scale(1);
            }
          }
          @keyframes scenic-spring-bounce {
            0% {
              opacity: 0;
              transform: translateY(26px) scale(0.92);
            }
            55% {
              opacity: 0.95;
              transform: translateY(-6px) scale(1.03);
            }
            80% {
              transform: translateY(2px) scale(0.99);
            }
            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          @keyframes scenic-footer-spring {
            0% {
              opacity: 0;
              transform: translateY(26px) scale(0.94);
            }
            60% {
              opacity: 1;
              transform: translateY(-4px) scale(1.02);
            }
            85% {
              transform: translateY(1.5px) scale(0.995);
            }
            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }
          @keyframes scenic-stagger-rise {
            0% {
              opacity: 0;
              transform: translateY(22px);
            }
            100% {
              opacity: 1;
              transform: translateY(0);
            }
          }
          @keyframes scenic-fade-in {
            0% {
              opacity: 0;
            }
            100% {
              opacity: 1;
            }
          }
        `}</style>

        {/* Full-bleed scenic nature background */}
        <img
          src={bgImage}
          alt="Scenic nature landscape background"
          className="absolute inset-0 w-full h-full object-cover select-none pointer-events-none"
        />

        {/* Soft atmospheric overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/35 pointer-events-none" />

        {/* Floating Card with smooth animated height */}
        <div
          className={cn(
            "relative z-10 w-full max-w-[440px] rounded-[28px] overflow-hidden transition-[height] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]",
            // Light mode: clean frosted white card, crisp dark text, delicate border, deep ambient shadow
            "bg-white/95 text-zinc-900 border border-zinc-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.18)] backdrop-blur-xl",
            // Dark mode: deep charcoal card matching screenshot, crisp white text, subtle translucent border
            "dark:bg-[#131415]/95 dark:text-white dark:border-white/10 dark:shadow-[0_25px_60px_-15px_rgba(0,0,0,0.7)]"
          )}
          style={{
            height: cardHeight ? `${cardHeight}px` : "auto",
          }}
        >
          <div ref={cardContentRef} className="p-6 sm:p-8 md:p-9">
            {scenicStep === "welcome" && (
              <div
                className="flex flex-col items-center text-center"
                style={{
                  animation:
                    "scenic-fade-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) backwards",
                }}
              >
                {/* Brand Header */}
                <div
                  className="flex items-center gap-2 mb-6"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards",
                  }}
                >
                  {brandIcon || (
                    <DocsUiIcon className="w-5 h-5 text-zinc-900 dark:text-white" />
                  )}
                  <span className="font-semibold text-lg tracking-tight text-zinc-900 dark:text-white">
                    {brandName}
                  </span>
                </div>

                {/* Title */}
                <h2
                  className="text-2xl sm:text-[28px] font-medium tracking-tight text-zinc-900 dark:text-white mb-3 leading-snug"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.10s backwards",
                  }}
                >
                  {title}
                </h2>

                {/* Subtitle */}
                <p
                  className="text-xs sm:text-sm text-zinc-600 dark:text-white/70 max-w-[340px] mb-8 leading-relaxed"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.16s backwards",
                  }}
                >
                  {subtitle}
                </p>

                {/* Actions */}
                <div
                  className="w-full flex flex-col gap-3"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.22s backwards",
                  }}
                >
                  {/* Primary Button */}
                  <Button
                    type="button"
                    variant="scenic-primary"
                    color={color}
                    onClick={() => setScenicStep("options")}
                    className={scenicPrimaryButtonClasses}
                  >
                    {getStartedLabel}
                  </Button>

                  {/* Secondary Button */}
                  <a
                    href={loginHref}
                    onClick={(e) => {
                      if (!loginHref || loginHref === "#") e.preventDefault();
                    }}
                    className="w-full block"
                  >
                    <Button
                      type="button"
                      variant="scenic-secondary"
                      color={color}
                      className={cn("w-full", focusButtonClasses)}
                    >
                      {alreadyAccountLabel}
                    </Button>
                  </a>
                </div>
              </div>
            )}

            {scenicStep === "options" && (
              <div className="flex flex-col items-center text-center">
                {/* Header with Back button and Brand */}
                <div
                  className="w-full flex items-center justify-between mb-4 pb-2 border-b border-zinc-200/60 dark:border-white/10"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setScenicStep("welcome")}
                    iconLeft={<ArrowLeft size={14} />}
                    className="h-auto px-1.5 py-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-transparent dark:hover:bg-transparent shadow-none"
                  >
                    Back
                  </Button>
                  <div className="flex items-center gap-1.5">
                    {brandIcon || (
                      <DocsUiIcon className="w-4 h-4 text-zinc-900 dark:text-white" />
                    )}
                    <span className="font-semibold text-xs text-zinc-900 dark:text-white">
                      {brandName}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h2
                  className="text-2xl sm:text-[28px] font-medium tracking-tight text-zinc-900 dark:text-white mb-2 leading-snug"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.10s backwards",
                  }}
                >
                  Create your account
                </h2>

                {/* Subtitle */}
                <p
                  className="text-xs sm:text-sm text-zinc-600 dark:text-white/70 mb-7"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.16s backwards",
                  }}
                >
                  Choose how you'd like to get started
                </p>

                {/* Staggered action buttons */}
                <div className="w-full flex flex-col gap-3">
                  {/* Google Button */}
                  <Button
                    type="button"
                    variant="scenic-option"
                    color={color}
                    onClick={() => onSocialSignUp?.("google")}
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.22s backwards",
                    }}
                    iconLeft={<GoogleIcon size={19} className="shrink-0" />}
                    className={cn("w-full", focusButtonClasses)}
                  >
                    Continue with Google
                  </Button>

                  {/* Apple Button */}
                  <Button
                    type="button"
                    variant="scenic-option"
                    color={color}
                    onClick={() => onSocialSignUp?.("apple")}
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.30s backwards",
                    }}
                    iconLeft={
                      <AppleBrandIcon
                        size={19}
                        className="shrink-0 text-zinc-900 dark:text-white"
                      />
                    }
                    className={cn("w-full", focusButtonClasses)}
                  >
                    Continue with Apple
                  </Button>

                  {/* Email Button */}
                  <Button
                    type="button"
                    variant="scenic-option"
                    color={color}
                    onClick={() => setScenicStep("email")}
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.38s backwards",
                    }}
                    iconLeft={<Mail size={19} className="shrink-0 text-current" />}
                    className={cn("w-full", focusButtonClasses)}
                  >
                    Continue with Email
                  </Button>
                </div>

                {/* Footer link */}
                <div
                  className="mt-6 text-center"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.46s backwards",
                  }}
                >
                  <p className="text-xs sm:text-[13px] text-zinc-500 dark:text-zinc-400">
                    Already have an account?{" "}
                    <a
                      href={loginHref}
                      onClick={(e) => {
                        if (!loginHref || loginHref === "#") e.preventDefault();
                      }}
                      className="font-semibold text-zinc-900 dark:text-white hover:underline transition-colors ml-0.5"
                    >
                      Log in
                    </a>
                  </p>
                </div>
              </div>
            )}

            {scenicStep === "email" && (
              <div>
                {/* Form Step Header with Back Button */}
                <div
                  className="flex items-center justify-between mb-4 pb-3 border-b border-zinc-200/60 dark:border-white/10"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setScenicStep("options")}
                    iconLeft={<ArrowLeft size={14} />}
                    className="h-auto px-1.5 py-1 text-xs font-medium text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-transparent dark:hover:bg-transparent shadow-none"
                  >
                    Back
                  </Button>
                  <div className="flex items-center gap-1.5">
                    {brandIcon || (
                      <DocsUiIcon className="w-4 h-4 text-zinc-900 dark:text-white" />
                    )}
                    <span className="font-semibold text-xs text-zinc-900 dark:text-white">
                      {brandName}
                    </span>
                  </div>
                </div>

                {/* Form Heading */}
                <div className="mb-4">
                  <h3
                    className="text-xl font-bold tracking-tight text-zinc-900 dark:text-white mb-1"
                    style={{
                      animation:
                        "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.10s backwards",
                    }}
                  >
                    Create an account
                  </h3>
                  <p
                    className="text-xs text-zinc-500 dark:text-zinc-400"
                    style={{
                      animation:
                        "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.16s backwards",
                    }}
                  >
                    Fill in your details below to get started.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-3">
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.20s backwards",
                    }}
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <InputBlock
                        label="First Name"
                        id="register-scenic-first-name"
                        name="firstName"
                        autoComplete="given-name"
                        placeholder="Jane"
                        value={formData.firstName}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          handleChange("firstName", e.target.value)
                        }
                        error={errors.firstName}
                        color={color}
                      />
                      <InputBlock
                        label="Last Name"
                        id="register-scenic-last-name"
                        name="lastName"
                        autoComplete="family-name"
                        placeholder="Doe"
                        value={formData.lastName}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                          handleChange("lastName", e.target.value)
                        }
                        error={errors.lastName}
                        color={color}
                      />
                    </div>
                  </div>

                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.26s backwards",
                    }}
                  >
                    <InputBlock
                      label="Email Address"
                      id="register-scenic-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="name@company.com"
                      value={formData.email}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleChange("email", e.target.value)
                      }
                      error={errors.email}
                      color={color}
                    />
                  </div>

                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.32s backwards",
                    }}
                  >
                    <InputBlock
                      label="Password"
                      id="register-scenic-password"
                      name="password"
                      type="password"
                      autoComplete="new-password"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleChange("password", e.target.value)
                      }
                      error={errors.password}
                      color={color}
                    />
                  </div>

                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.38s backwards",
                    }}
                  >
                    <InputBlock
                      label="Confirm Password"
                      id="register-scenic-confirm-password"
                      name="confirmPassword"
                      type="password"
                      autoComplete="new-password"
                      placeholder="••••••••"
                      value={formData.confirmPassword}
                      onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                        handleChange("confirmPassword", e.target.value)
                      }
                      error={errors.confirmPassword}
                      color={color}
                    />
                  </div>

                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.44s backwards",
                    }}
                  >
                    <Checkbox
                      id="register-scenic-agree"
                      checked={formData.agreeToTerms}
                      onCheckedChange={(checked) =>
                        handleChange("agreeToTerms", checked)
                      }
                      error={errors.agreeToTerms}
                      theme={theme}
                      label={
                        <span>
                          I agree to the{" "}
                          <a
                            href={termsHref}
                            onClick={(e) => {
                              if (!termsHref || termsHref === "#") e.preventDefault();
                            }}
                            className={cn(
                              "underline underline-offset-2",
                              theme.text
                            )}
                          >
                            Terms
                          </a>{" "}
                          and{" "}
                          <a
                            href={privacyHref}
                            onClick={(e) => {
                              if (!privacyHref || privacyHref === "#") e.preventDefault();
                            }}
                            className={cn(
                              "underline underline-offset-2",
                              theme.text
                            )}
                          >
                            Privacy Policy
                          </a>
                        </span>
                      }
                    />
                  </div>

                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.50s backwards",
                    }}
                  >
                    <Button
                      type="submit"
                      variant="scenic-primary"
                      color={color}
                      className={cn(
                        "h-11 rounded-xl text-sm mt-2",
                        scenicPrimaryButtonClasses
                      )}
                    >
                      Create Account
                    </Button>
                  </div>
                </form>

                {/* Footer link */}
                <div
                  className="mt-4 text-center"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.58s backwards",
                  }}
                >
                  <p className="text-xs sm:text-[13px] text-zinc-500 dark:text-zinc-400">
                    Already have an account?{" "}
                    <a
                      href={loginHref}
                      onClick={(e) => {
                        if (!loginHref || loginHref === "#") e.preventDefault();
                      }}
                      className="font-semibold text-zinc-900 dark:text-white hover:underline transition-colors ml-0.5"
                    >
                      Log in
                    </a>
                  </p>
                </div>
              </div>
            )}

            {/* STEP 4: OTP VERIFICATION */}
            {scenicStep === "otp" && (
              <div className="flex flex-col items-center text-center">
                {/* Header with Back button and Brand */}
                <div
                  className="relative w-full flex items-center justify-center mb-6"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setScenicStep("email")}
                    className="absolute left-0 h-auto p-1 text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-transparent dark:hover:bg-transparent shadow-none"
                    aria-label="Back to email form"
                  >
                    <ArrowLeft size={16} />
                  </Button>
                  <div className="flex items-center gap-2">
                    {brandIcon || (
                      <DocsUiIcon className="w-5 h-5 text-zinc-900 dark:text-white" />
                    )}
                    <span className="font-semibold text-lg tracking-tight text-zinc-900 dark:text-white">
                      {brandName}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h2
                  className="text-2xl sm:text-[28px] font-medium tracking-tight text-zinc-900 dark:text-white mb-2 leading-snug"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.10s backwards",
                  }}
                >
                  Verify your email
                </h2>

                {/* Subtitle */}
                <p
                  className="text-xs sm:text-sm text-zinc-600 dark:text-white/70 mb-7 max-w-[340px] leading-relaxed"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.16s backwards",
                  }}
                >
                  We've sent a 6-digit code to{" "}
                  <span className="font-medium text-zinc-900 dark:text-white">
                    {formData.email || "artur@gmail.com"}
                  </span>
                </p>

                {/* 6 OTP Input Boxes */}
                <div
                  className="flex items-center justify-between gap-2 sm:gap-2.5 mb-7 w-full"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.24s backwards",
                  }}
                >
                  {otp.map((digit, index) => (
                    <input
                      key={index}
                      ref={(el) => {
                        otpInputRefs.current[index] = el;
                      }}
                      type="text"
                      inputMode="numeric"
                      pattern="[0-9]*"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(index, e.target.value)}
                      onKeyDown={(e) => handleOtpKeyDown(index, e)}
                      onPaste={handleOtpPaste}
                      className={cn(
                        "w-full h-12 sm:h-14 rounded-2xl text-center text-lg sm:text-xl font-semibold transition-all duration-200 outline-none",
                        "bg-zinc-100/90 text-zinc-900 border border-zinc-200/80 focus:bg-white",
                        "dark:bg-[#1e1f21] dark:text-white dark:border-white/[0.08] dark:focus:bg-[#25272a]",
                        focusInputClasses
                      )}
                    />
                  ))}
                </div>

                {/* Submit Action */}
                <div
                  className="w-full"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.32s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="scenic-primary"
                    color={color}
                    onClick={() => setScenicStep("onboarding-intro")}
                    className={scenicPrimaryButtonClasses}
                  >
                    Verify &amp; Continue
                  </Button>
                </div>

                {/* Resend & Change email */}
                <div
                  className="mt-5 text-center flex items-center justify-center gap-3 text-xs text-zinc-500 dark:text-zinc-400"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.40s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setScenicStep("email")}
                    className="h-auto p-0 hover:underline transition-colors text-xs font-normal text-zinc-600 dark:text-zinc-300 hover:bg-transparent dark:hover:bg-transparent shadow-none"
                  >
                    Change email
                  </Button>
                  <span>•</span>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => alert("A new 6-digit code has been sent!")}
                    className="h-auto p-0 font-medium text-xs text-zinc-900 dark:text-white hover:underline transition-colors hover:bg-transparent dark:hover:bg-transparent shadow-none"
                  >
                    Resend code
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 5: ONBOARDING INTRO */}
            {scenicStep === "onboarding-intro" && (
              <div className="flex flex-col items-center text-center">
                {/* Header with Brand */}
                <div
                  className="relative w-full flex items-center justify-center mb-6"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setScenicStep("otp")}
                    className="absolute left-0 h-auto p-1 text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-transparent dark:hover:bg-transparent shadow-none"
                    aria-label="Back to OTP"
                  >
                    <ArrowLeft size={16} />
                  </Button>
                  <div className="flex items-center gap-2">
                    {brandIcon || (
                      <DocsUiIcon className="w-5 h-5 text-zinc-900 dark:text-white" />
                    )}
                    <span className="font-semibold text-lg tracking-tight text-zinc-900 dark:text-white">
                      {brandName}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h2
                  className="text-2xl sm:text-[28px] font-medium tracking-tight text-zinc-900 dark:text-white mb-3 leading-snug"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.10s backwards",
                  }}
                >
                  Let's build your financial picture
                </h2>

                {/* Subtitle */}
                <p
                  className="text-xs sm:text-sm text-zinc-600 dark:text-white/70 mb-7 max-w-[340px] leading-relaxed"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.16s backwards",
                  }}
                >
                  Answer a few questions so we can personalize your dashboard, insights, and recommendations.
                </p>

                {/* Time estimate badge */}
                <div
                  className="flex justify-center mb-8"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.24s backwards",
                  }}
                >
                  <div
                    className={cn(
                      "inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-xs sm:text-[13px] font-medium transition-colors",
                      "bg-zinc-100 text-zinc-700 border border-zinc-200/80 shadow-sm",
                      "dark:bg-[#1e1f21] dark:text-zinc-300 dark:border-white/[0.08]"
                    )}
                  >
                    <Clock size={14} className="shrink-0 opacity-70" />
                    <span>Takes about 3 minutes</span>
                  </div>
                </div>

                {/* Action button */}
                <div
                  className="w-full"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.32s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="scenic-primary"
                    color={color}
                    onClick={() => setScenicStep("goals")}
                    className={scenicPrimaryButtonClasses}
                  >
                    Let's start
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 6: GOALS & FOCUS AREAS */}
            {scenicStep === "goals" && (
              <div className="flex flex-col items-center text-center">
                {/* Header with Brand */}
                <div
                  className="relative w-full flex items-center justify-center mb-5"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setScenicStep("onboarding-intro")}
                    className="absolute left-0 h-auto p-1 text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-transparent dark:hover:bg-transparent shadow-none"
                    aria-label="Back to intro"
                  >
                    <ArrowLeft size={16} />
                  </Button>
                  <div className="flex items-center gap-2">
                    {brandIcon || (
                      <DocsUiIcon className="w-5 h-5 text-zinc-900 dark:text-white" />
                    )}
                    <span className="font-semibold text-lg tracking-tight text-zinc-900 dark:text-white">
                      {brandName}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h2
                  className="text-2xl sm:text-[28px] font-medium tracking-tight text-zinc-900 dark:text-white mb-2 leading-snug"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.10s backwards",
                  }}
                >
                  What would you like to improve first?
                </h2>

                {/* Subtitle */}
                <p
                  className="text-xs sm:text-sm text-zinc-600 dark:text-white/70 mb-6 leading-relaxed"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.16s backwards",
                  }}
                >
                  Choose up to 2 areas to focus on.
                </p>

                {/* 6 Selectable Options Grid (3 cols x 2 rows) */}
                <div className="grid grid-cols-3 gap-2.5 sm:gap-3 mb-5 w-full">
                  {focusOptions.map((opt, idx) => {
                    const isSelected = selectedAreas.includes(opt.label);
                    return (
                      <Button
                        key={opt.id}
                        type="button"
                        variant="ghost"
                        onClick={() => toggleFocusArea(opt.label)}
                        style={{
                          animation: `scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) ${0.20 + idx * 0.04}s backwards`,
                        }}
                        className={cn(
                          "relative flex flex-col items-stretch justify-between p-3 sm:p-3.5 rounded-2xl text-left h-auto min-h-[76px] sm:min-h-[88px] transition-all duration-200 active:scale-[0.97] shadow-none",
                          !isSelected && [
                            "bg-zinc-100/90 text-zinc-800 border border-zinc-200/80 hover:bg-zinc-200/70",
                            "dark:bg-[#1e1f21] dark:text-white/90 dark:border-white/[0.08] dark:hover:bg-[#25272a] dark:hover:border-white/15",
                          ],
                          isSelected && [
                            theme.bg,
                            theme.panelFg,
                            "border-transparent shadow-md ring-2 ring-black/10 dark:ring-white/20",
                          ]
                        )}
                      >
                        <span className="text-xs sm:text-[13px] font-medium leading-tight select-none">
                          {opt.label}
                        </span>
                        <div className="self-end mt-2">
                          <div
                            className={cn(
                              "w-4 h-4 rounded-md border transition-all flex items-center justify-center",
                              isSelected
                                ? cn("bg-white", theme.text, "border-white shadow-sm")
                                : "border-zinc-300 dark:border-white/20 bg-transparent"
                            )}
                          >
                            {isSelected && <Check size={10} strokeWidth={3} />}
                          </div>
                        </div>
                      </Button>
                    );
                  })}
                </div>

                {/* Counter */}
                <div
                  className="mb-5 text-center"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.44s backwards",
                  }}
                >
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                    {selectedAreas.length} of 2 selected
                  </p>
                </div>

                {/* Continue button */}
                <div
                  className="w-full"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.50s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="scenic-primary"
                    color={color}
                    onClick={() => setScenicStep("finances")}
                    className={scenicPrimaryButtonClasses}
                  >
                    Continue
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 7: FINANCES (Tell us about your finances) */}
            {scenicStep === "finances" && (
              <div className="flex flex-col items-center text-center">
                {/* Header with Brand */}
                <div
                  className="relative w-full flex items-center justify-center mb-5"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setScenicStep("goals")}
                    className="absolute left-0 h-auto p-1 text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-transparent dark:hover:bg-transparent shadow-none"
                    aria-label="Back to goals"
                  >
                    <ArrowLeft size={16} />
                  </Button>
                  <div className="flex items-center gap-2">
                    {brandIcon || (
                      <DocsUiIcon className="w-5 h-5 text-zinc-900 dark:text-white" />
                    )}
                    <span className="font-semibold text-lg tracking-tight text-zinc-900 dark:text-white">
                      {brandName}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h2
                  className="text-2xl sm:text-[28px] font-medium tracking-tight text-zinc-900 dark:text-white mb-2 leading-snug"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.10s backwards",
                  }}
                >
                  Tell us about your finances
                </h2>

                {/* Subtitle */}
                <p
                  className="text-xs sm:text-sm text-zinc-600 dark:text-white/70 mb-6 max-w-[340px] leading-relaxed"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.16s backwards",
                  }}
                >
                  This helps us understand your monthly financial picture and personalize your insights.
                </p>

                {/* Form fields */}
                <div className="w-full flex flex-col gap-3.5 mb-6 text-left">
                  {/* Row 1: Income & Expenses */}
                  <div
                    className="grid grid-cols-2 gap-3"
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.22s backwards",
                    }}
                  >
                    <div>
                      <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                        Monthly income
                      </label>
                      <input
                        type="text"
                        value={finances.monthlyIncome}
                        onChange={(e) =>
                          setFinances((prev) => ({
                            ...prev,
                            monthlyIncome: e.target.value,
                          }))
                        }
                        className={cn(
                          "w-full h-11 px-3.5 rounded-xl text-sm font-normal outline-none",
                          "bg-zinc-100 text-zinc-900 border border-zinc-200/80",
                          "dark:bg-[#1e1f21] dark:text-white dark:border-white/[0.08]",
                          focusInputClasses
                        )}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                        Monthly expenses
                      </label>
                      <input
                        type="text"
                        value={finances.monthlyExpenses}
                        onChange={(e) =>
                          setFinances((prev) => ({
                            ...prev,
                            monthlyExpenses: e.target.value,
                          }))
                        }
                        className={cn(
                          "w-full h-11 px-3.5 rounded-xl text-sm font-normal outline-none",
                          "bg-zinc-100 text-zinc-900 border border-zinc-200/80",
                          "dark:bg-[#1e1f21] dark:text-white dark:border-white/[0.08]",
                          focusInputClasses
                        )}
                      />
                    </div>
                  </div>

                  {/* Row 2: Employment status & Household - Custom Modals */}
                  <div
                    className="grid grid-cols-2 gap-3"
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.30s backwards",
                    }}
                  >
                    <div>
                      <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                        Employment status
                      </label>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() =>
                          setActiveDropdown({
                            title: "Employment Status",
                            field: "employmentStatus",
                            options: [
                              "Full-time",
                              "Part-time",
                              "Self-employed",
                              "Freelance",
                              "Student",
                              "Retired",
                            ],
                          })
                        }
                        className={scenicDropdownButtonClasses(
                          activeDropdown?.field === "employmentStatus"
                        )}
                      >
                        <span className="truncate">{finances.employmentStatus}</span>
                        <ChevronDown size={15} className={cn("opacity-70 shrink-0 transition-colors", theme.text)} />
                      </Button>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                        Household
                      </label>
                      <Button
                        type="button"
                        variant="ghost"
                        onClick={() =>
                          setActiveDropdown({
                            title: "Household",
                            field: "household",
                            options: ["Single", "Married", "Partnered", "Family"],
                          })
                        }
                        className={scenicDropdownButtonClasses(
                          activeDropdown?.field === "household"
                        )}
                      >
                        <span className="truncate">{finances.household}</span>
                        <ChevronDown size={15} className={cn("opacity-70 shrink-0 transition-colors", theme.text)} />
                      </Button>
                    </div>
                  </div>

                  {/* Row 3: Dependents - Custom Modal */}
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.38s backwards",
                    }}
                  >
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Dependents
                    </label>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() =>
                        setActiveDropdown({
                          title: "Dependents",
                          field: "dependents",
                          options: ["0", "1", "2", "3+"],
                        })
                      }
                      className={scenicDropdownButtonClasses(
                        activeDropdown?.field === "dependents"
                      )}
                    >
                      <span className="truncate">{finances.dependents}</span>
                      <ChevronDown size={15} className={cn("opacity-70 shrink-0 transition-colors", theme.text)} />
                    </Button>
                  </div>
                </div>

                {/* Continue button */}
                <div
                  className="w-full"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.46s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="scenic-primary"
                    color={color}
                    onClick={() => setScenicStep("confidence")}
                    className={scenicPrimaryButtonClasses}
                  >
                    Continue
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 8: CONFIDENCE (How financially confident do you feel right now?) */}
            {scenicStep === "confidence" && (
              <div className="flex flex-col items-center text-center">
                {/* Header with Brand */}
                <div
                  className="relative w-full flex items-center justify-center mb-5"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setScenicStep("finances")}
                    className="absolute left-0 h-auto p-1 text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-transparent dark:hover:bg-transparent shadow-none"
                    aria-label="Back to finances"
                  >
                    <ArrowLeft size={16} />
                  </Button>
                  <div className="flex items-center gap-2">
                    {brandIcon || (
                      <DocsUiIcon className="w-5 h-5 text-zinc-900 dark:text-white" />
                    )}
                    <span className="font-semibold text-lg tracking-tight text-zinc-900 dark:text-white">
                      {brandName}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h2
                  className="text-2xl sm:text-[28px] font-medium tracking-tight text-zinc-900 dark:text-white mb-2 leading-snug"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.10s backwards",
                  }}
                >
                  How financially confident do you feel right now?
                </h2>

                {/* Subtitle */}
                <p
                  className="text-xs sm:text-sm text-zinc-600 dark:text-white/70 mb-6 max-w-[340px] leading-relaxed"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.16s backwards",
                  }}
                >
                  Your answers help us understand your financial habits and personalize your insights.
                </p>

                {/* 3 Rating Questions */}
                <div className="w-full flex flex-col gap-4 mb-6 text-left">
                  {/* Question 1 */}
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.22s backwards",
                    }}
                  >
                    <p className="text-xs sm:text-[13px] font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      I could cover an unexpected $1,000 expense.
                    </p>
                    <div className="grid grid-cols-5 gap-2">
                      {[1, 2, 3, 4, 5].map((val) => {
                        const isSelected =
                          confidenceRatings.expenseCover === val;
                        return (
                          <Button
                            key={val}
                            type="button"
                            variant="ghost"
                            onClick={() =>
                              setConfidenceRatings((prev) => ({
                                ...prev,
                                expenseCover: val,
                              }))
                            }
                            className={cn(
                              "h-11 px-0 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 active:scale-95 flex items-center justify-center shadow-none",
                              focusButtonClasses,
                              !isSelected && [
                                "bg-zinc-100 text-zinc-700 hover:bg-zinc-200/80 border border-zinc-200/80",
                                "dark:bg-[#1e1f21] dark:text-zinc-300 dark:border-white/[0.08] dark:hover:bg-[#282a2e]",
                              ],
                              isSelected && [
                                theme.bg,
                                theme.panelFg,
                                "border-transparent shadow-sm ring-1 ring-black/10 dark:ring-white/20",
                              ]
                            )}
                          >
                            {val}
                          </Button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Question 2 */}
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.30s backwards",
                    }}
                  >
                    <p className="text-xs sm:text-[13px] font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      I feel in control of my monthly spending.
                    </p>
                    <div className="grid grid-cols-5 gap-2">
                      {[1, 2, 3, 4, 5].map((val) => {
                        const isSelected =
                          confidenceRatings.monthlyControl === val;
                        return (
                          <Button
                            key={val}
                            type="button"
                            variant="ghost"
                            onClick={() =>
                              setConfidenceRatings((prev) => ({
                                ...prev,
                                monthlyControl: val,
                              }))
                            }
                            className={cn(
                              "h-11 px-0 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 active:scale-95 flex items-center justify-center shadow-none",
                              focusButtonClasses,
                              !isSelected && [
                                "bg-zinc-100 text-zinc-700 hover:bg-zinc-200/80 border border-zinc-200/80",
                                "dark:bg-[#1e1f21] dark:text-zinc-300 dark:border-white/[0.08] dark:hover:bg-[#282a2e]",
                              ],
                              isSelected && [
                                theme.bg,
                                theme.panelFg,
                                "border-transparent shadow-sm ring-1 ring-black/10 dark:ring-white/20",
                              ]
                            )}
                          >
                            {val}
                          </Button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Question 3 */}
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.38s backwards",
                    }}
                  >
                    <p className="text-xs sm:text-[13px] font-medium text-zinc-700 dark:text-zinc-300 mb-2">
                      I have a clear plan for my financial future.
                    </p>
                    <div className="grid grid-cols-5 gap-2">
                      {[1, 2, 3, 4, 5].map((val) => {
                        const isSelected =
                          confidenceRatings.futurePlan === val;
                        return (
                          <Button
                            key={val}
                            type="button"
                            variant="ghost"
                            onClick={() =>
                              setConfidenceRatings((prev) => ({
                                ...prev,
                                futurePlan: val,
                              }))
                            }
                            className={cn(
                              "h-11 px-0 rounded-xl text-xs sm:text-sm font-medium transition-all duration-150 active:scale-95 flex items-center justify-center shadow-none",
                              focusButtonClasses,
                              !isSelected && [
                                "bg-zinc-100 text-zinc-700 hover:bg-zinc-200/80 border border-zinc-200/80",
                                "dark:bg-[#1e1f21] dark:text-zinc-300 dark:border-white/[0.08] dark:hover:bg-[#282a2e]",
                              ],
                              isSelected && [
                                theme.bg,
                                theme.panelFg,
                                "border-transparent shadow-sm ring-1 ring-black/10 dark:ring-white/20",
                              ]
                            )}
                          >
                            {val}
                          </Button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Continue button */}
                <div
                  className="w-full"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.46s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="scenic-primary"
                    color={color}
                    onClick={() => setScenicStep("emergency-fund")}
                    className={scenicPrimaryButtonClasses}
                  >
                    Continue
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 9: EMERGENCY FUND */}
            {scenicStep === "emergency-fund" && (
              <div className="flex flex-col items-center text-center">
                {/* Header with Brand */}
                <div
                  className="relative w-full flex items-center justify-center mb-5"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setScenicStep("confidence")}
                    className="absolute left-0 h-auto p-1 text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-transparent dark:hover:bg-transparent shadow-none"
                    aria-label="Back to confidence"
                  >
                    <ArrowLeft size={16} />
                  </Button>
                  <div className="flex items-center gap-2">
                    {brandIcon || (
                      <DocsUiIcon className="w-5 h-5 text-zinc-900 dark:text-white" />
                    )}
                    <span className="font-semibold text-lg tracking-tight text-zinc-900 dark:text-white">
                      {brandName}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h2
                  className="text-2xl sm:text-[28px] font-medium tracking-tight text-zinc-900 dark:text-white mb-2 leading-snug"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.10s backwards",
                  }}
                >
                  Do you have an emergency fund?
                </h2>

                {/* Subtitle */}
                <p
                  className="text-xs sm:text-sm text-zinc-600 dark:text-white/70 mb-6 max-w-[340px] leading-relaxed"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.16s backwards",
                  }}
                >
                  This helps us understand how prepared you are for unexpected expenses.
                </p>

                {/* Toggle Pills: Yes I have one / Not Yet */}
                <div
                  className="grid grid-cols-2 gap-2.5 w-full mb-5"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.22s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() =>
                      setEmergencyFund((prev) => ({ ...prev, hasFund: true }))
                    }
                    className={cn(
                      "h-12 rounded-2xl px-4 flex items-center justify-between text-xs sm:text-sm font-medium transition-all duration-200 active:scale-[0.98] shadow-none",
                      focusButtonClasses,
                      emergencyFund.hasFund
                        ? [
                            theme.bg,
                            theme.panelFg,
                            "border-transparent shadow-sm ring-1 ring-black/10 dark:ring-white/20",
                          ]
                        : [
                            "bg-zinc-100 text-zinc-700 border border-zinc-200/80 hover:bg-zinc-200/70",
                            "dark:bg-[#1e1f21] dark:text-zinc-400 dark:border-white/[0.08] dark:hover:bg-[#25272a]",
                          ]
                    )}
                  >
                    <span>Yes I have one</span>
                    <div
                      className={cn(
                        "w-4 h-4 rounded-md flex items-center justify-center transition-all",
                        emergencyFund.hasFund
                          ? cn("bg-white", theme.text, "border border-white shadow-sm")
                          : "border border-zinc-300 dark:border-white/20 bg-transparent"
                      )}
                    >
                      {emergencyFund.hasFund && (
                        <Check size={10} strokeWidth={3} />
                      )}
                    </div>
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() =>
                      setEmergencyFund((prev) => ({ ...prev, hasFund: false }))
                    }
                    className={cn(
                      "h-12 rounded-2xl px-4 flex items-center justify-between text-xs sm:text-sm font-medium transition-all duration-200 active:scale-[0.98] shadow-none",
                      focusButtonClasses,
                      !emergencyFund.hasFund
                        ? [
                            theme.bg,
                            theme.panelFg,
                            "border-transparent shadow-sm ring-1 ring-black/10 dark:ring-white/20",
                          ]
                        : [
                            "bg-zinc-100 text-zinc-700 border border-zinc-200/80 hover:bg-zinc-200/70",
                            "dark:bg-[#1e1f21] dark:text-zinc-400 dark:border-white/[0.08] dark:hover:bg-[#25272a]",
                          ]
                    )}
                  >
                    <span>Not Yet</span>
                    <div
                      className={cn(
                        "w-4 h-4 rounded-md flex items-center justify-center transition-all",
                        !emergencyFund.hasFund
                          ? cn("bg-white", theme.text, "border border-white shadow-sm")
                          : "border border-zinc-300 dark:border-white/20 bg-transparent"
                      )}
                    >
                      {!emergencyFund.hasFund && (
                        <Check size={10} strokeWidth={3} />
                      )}
                    </div>
                  </Button>
                </div>

                {/* Amount inputs */}
                <div className="w-full flex flex-col gap-3.5 mb-6 text-left">
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.30s backwards",
                    }}
                  >
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Current amount
                    </label>
                    <input
                      type="text"
                      value={emergencyFund.currentAmount}
                      onChange={(e) =>
                        setEmergencyFund((prev) => ({
                          ...prev,
                          currentAmount: e.target.value,
                        }))
                      }
                      className={cn(
                        "w-full h-11 px-3.5 rounded-xl text-sm font-normal outline-none transition-all duration-200",
                        "bg-zinc-100 text-zinc-900 border border-zinc-200/80 hover:border-zinc-300",
                        "dark:bg-[#1e1f21] dark:text-white dark:border-white/[0.08] dark:hover:border-white/20",
                        focusInputClasses
                      )}
                    />
                  </div>

                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.38s backwards",
                    }}
                  >
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Target amount
                    </label>
                    <input
                      type="text"
                      value={emergencyFund.targetAmount}
                      onChange={(e) =>
                        setEmergencyFund((prev) => ({
                          ...prev,
                          targetAmount: e.target.value,
                        }))
                      }
                      className={cn(
                        "w-full h-11 px-3.5 rounded-xl text-sm font-normal outline-none transition-all duration-200",
                        "bg-zinc-100 text-zinc-900 border border-zinc-200/80 hover:border-zinc-300",
                        "dark:bg-[#1e1f21] dark:text-white dark:border-white/[0.08] dark:hover:border-white/20",
                        focusInputClasses
                      )}
                    />
                  </div>
                </div>

                {/* Continue button */}
                <div
                  className="w-full"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.46s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="scenic-primary"
                    color={color}
                    onClick={() => setScenicStep("first-goal")}
                    className={scenicPrimaryButtonClasses}
                  >
                    Continue
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 10: FIRST GOAL */}
            {scenicStep === "first-goal" && (
              <div className="flex flex-col items-center text-center">
                {/* Header with Brand */}
                <div
                  className="relative w-full flex items-center justify-center mb-5"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setScenicStep("emergency-fund")}
                    className="absolute left-0 h-auto p-1 text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-transparent dark:hover:bg-transparent shadow-none"
                    aria-label="Back to emergency fund"
                  >
                    <ArrowLeft size={16} />
                  </Button>
                  <div className="flex items-center gap-2">
                    {brandIcon || (
                      <DocsUiIcon className="w-5 h-5 text-zinc-900 dark:text-white" />
                    )}
                    <span className="font-semibold text-lg tracking-tight text-zinc-900 dark:text-white">
                      {brandName}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h2
                  className="text-2xl sm:text-[28px] font-medium tracking-tight text-zinc-900 dark:text-white mb-2 leading-snug"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.10s backwards",
                  }}
                >
                  Let's set your first goal
                </h2>

                {/* Subtitle */}
                <p
                  className="text-xs sm:text-sm text-zinc-600 dark:text-white/70 mb-6 max-w-[340px] leading-relaxed"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.16s backwards",
                  }}
                >
                  We'll turn one of your priorities into a simple, achievable plan.
                </p>

                {/* Goal Form Fields */}
                <div className="w-full flex flex-col gap-3 mb-6 text-left">
                  {/* Goal Dropdown - Custom Modal */}
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.22s backwards",
                    }}
                  >
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Goal
                    </label>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() =>
                        setActiveDropdown({
                          title: "Goal",
                          field: "goalType",
                          options: [
                            "Grow my net worth",
                            "Pay off credit card debt",
                            "Save for emergency",
                            "Save for down payment",
                          ],
                        })
                      }
                      className={scenicDropdownButtonClasses(
                        activeDropdown?.field === "goalType"
                      )}
                    >
                      <span className="truncate">{firstGoal.goalType}</span>
                      <ChevronDown size={15} className={cn("opacity-70 shrink-0 transition-colors", theme.text)} />
                    </Button>
                  </div>

                  {/* Current net worth */}
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.28s backwards",
                    }}
                  >
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Current net worth
                    </label>
                    <input
                      type="text"
                      value={firstGoal.currentNetWorth}
                      onChange={(e) =>
                        setFirstGoal((prev) => ({
                          ...prev,
                          currentNetWorth: e.target.value,
                        }))
                      }
                      className={cn(
                        "w-full h-11 px-3.5 rounded-xl text-sm font-normal outline-none transition-all duration-200",
                        "bg-zinc-100 text-zinc-900 border border-zinc-200/80 hover:border-zinc-300",
                        "dark:bg-[#1e1f21] dark:text-white dark:border-white/[0.08] dark:hover:border-white/20",
                        focusInputClasses
                      )}
                    />
                  </div>

                  {/* Target net worth */}
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.34s backwards",
                    }}
                  >
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Target net worth
                    </label>
                    <input
                      type="text"
                      value={firstGoal.targetNetWorth}
                      onChange={(e) =>
                        setFirstGoal((prev) => ({
                          ...prev,
                          targetNetWorth: e.target.value,
                        }))
                      }
                      className={cn(
                        "w-full h-11 px-3.5 rounded-xl text-sm font-normal outline-none transition-all duration-200",
                        "bg-zinc-100 text-zinc-900 border border-zinc-200/80 hover:border-zinc-300",
                        "dark:bg-[#1e1f21] dark:text-white dark:border-white/[0.08] dark:hover:border-white/20",
                        focusInputClasses
                      )}
                    />
                  </div>

                  {/* Target date with custom Date Picker modal trigger */}
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.40s backwards",
                    }}
                  >
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Target date
                    </label>
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={openDatePicker}
                      className={scenicDropdownButtonClasses(isDatePickerOpen)}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <span>{firstGoal.targetDate}</span>
                        <Calendar size={14} className={cn("shrink-0 transition-colors", theme.text)} />
                      </span>
                      <ChevronDown size={15} className={cn("opacity-70 shrink-0 transition-colors", theme.text)} />
                    </Button>
                  </div>

                  {/* Monthly contribution */}
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.46s backwards",
                    }}
                  >
                    <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                      Monthly contribution
                    </label>
                    <input
                      type="text"
                      value={firstGoal.monthlyContribution}
                      onChange={(e) =>
                        setFirstGoal((prev) => ({
                          ...prev,
                          monthlyContribution: e.target.value,
                        }))
                      }
                      className={cn(
                        "w-full h-11 px-3.5 rounded-xl text-sm font-normal outline-none transition-all duration-200",
                        "bg-zinc-100 text-zinc-900 border border-zinc-200/80 hover:border-zinc-300",
                        "dark:bg-[#1e1f21] dark:text-white dark:border-white/[0.08] dark:hover:border-white/20",
                        focusInputClasses
                      )}
                    />
                  </div>
                </div>

                {/* Create Goal Button */}
                <div
                  className="w-full"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.52s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="scenic-primary"
                    color={color}
                    onClick={() => setScenicStep("summary")}
                    className={scenicPrimaryButtonClasses}
                  >
                    Create Goal
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 11: SUMMARY (Your financial picture is ready) */}
            {scenicStep === "summary" && (
              <div className="flex flex-col items-center text-center">
                {/* Header with Brand */}
                <div
                  className="relative w-full flex items-center justify-center mb-5"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => setScenicStep("first-goal")}
                    className="absolute left-0 h-auto p-1 text-xs text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-white hover:bg-transparent dark:hover:bg-transparent shadow-none"
                    aria-label="Back to first goal"
                  >
                    <ArrowLeft size={16} />
                  </Button>
                  <div className="flex items-center gap-2">
                    {brandIcon || (
                      <DocsUiIcon className="w-5 h-5 text-zinc-900 dark:text-white" />
                    )}
                    <span className="font-semibold text-lg tracking-tight text-zinc-900 dark:text-white">
                      {brandName}
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h2
                  className="text-2xl sm:text-[28px] font-medium tracking-tight text-zinc-900 dark:text-white mb-2 leading-snug"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.10s backwards",
                  }}
                >
                  Your financial picture is ready
                </h2>

                {/* Subtitle */}
                <p
                  className="text-xs sm:text-sm text-zinc-600 dark:text-white/70 mb-6 max-w-[340px] leading-relaxed"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.16s backwards",
                  }}
                >
                  Here's your starting point and where you can make the biggest impact.
                </p>

                {/* 4 Metric Cards (2x2 grid) matching Image 5 */}
                <div className="grid grid-cols-2 gap-3 mb-6 w-full text-left">
                  {/* Card 1: Top Strength */}
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.22s backwards",
                    }}
                    className={cn(
                      "p-4 rounded-2xl flex flex-col justify-between min-h-[96px] transition-all",
                      "bg-zinc-100/90 text-zinc-900 border border-zinc-200/80 shadow-sm",
                      "dark:bg-[#1a1b1e] dark:text-white dark:border-white/[0.08]"
                    )}
                  >
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                      Top Strength
                    </span>
                    <span className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white my-1">
                      72
                    </span>
                    <span className="text-[11px] text-zinc-600 dark:text-zinc-400 font-medium">
                      Income stability
                    </span>
                  </div>

                  {/* Card 2: Priority Area */}
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.28s backwards",
                    }}
                    className={cn(
                      "p-4 rounded-2xl flex flex-col justify-between min-h-[96px] transition-all",
                      "bg-zinc-100/90 text-zinc-900 border border-zinc-200/80 shadow-sm",
                      "dark:bg-[#1a1b1e] dark:text-white dark:border-white/[0.08]"
                    )}
                  >
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                      Priority Area
                    </span>
                    <span className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900 dark:text-white my-1">
                      45
                    </span>
                    <span className="text-[11px] text-zinc-600 dark:text-zinc-400 font-medium">
                      Debt management
                    </span>
                  </div>

                  {/* Card 3: Emergency Fund */}
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.34s backwards",
                    }}
                    className={cn(
                      "p-4 rounded-2xl flex flex-col justify-between min-h-[96px] transition-all",
                      "bg-zinc-100/90 text-zinc-900 border border-zinc-200/80 shadow-sm",
                      "dark:bg-[#1a1b1e] dark:text-white dark:border-white/[0.08]"
                    )}
                  >
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                      Emergency Fund
                    </span>
                    <span className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white my-1">
                      $5K of $9K
                    </span>
                    <span className="text-[11px] text-zinc-600 dark:text-zinc-400 font-medium">
                      56% of target reached
                    </span>
                  </div>

                  {/* Card 4: Primary goal */}
                  <div
                    style={{
                      animation:
                        "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.40s backwards",
                    }}
                    className={cn(
                      "p-4 rounded-2xl flex flex-col justify-between min-h-[96px] transition-all",
                      "bg-zinc-100/90 text-zinc-900 border border-zinc-200/80 shadow-sm",
                      "dark:bg-[#1a1b1e] dark:text-white dark:border-white/[0.08]"
                    )}
                  >
                    <span className="text-xs text-zinc-500 dark:text-zinc-400 font-medium">
                      Primary goal
                    </span>
                    <span className="text-xl sm:text-2xl font-bold tracking-tight text-zinc-900 dark:text-white my-1">
                      $30K
                    </span>
                    <span className="text-[11px] text-zinc-600 dark:text-zinc-400 font-medium">
                      Net worth
                    </span>
                  </div>
                </div>

                {/* Go to Dashboard button */}
                <div
                  className="w-full"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.48s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="scenic-primary"
                    color={color}
                    onClick={() => {
                      if (onSubmit) {
                        onSubmit(formData);
                      }
                      setScenicStep("completed");
                    }}
                    className={scenicPrimaryButtonClasses}
                  >
                    Go to Dashboard
                  </Button>
                </div>
              </div>
            )}

            {/* STEP 12: COMPLETED STATE */}
            {scenicStep === "completed" && (
              <div className="flex flex-col items-center text-center py-4">
                {/* Brand */}
                <div
                  className="flex items-center gap-2 mb-6"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.04s backwards",
                  }}
                >
                  {brandIcon || (
                    <DocsUiIcon className="w-5 h-5 text-zinc-900 dark:text-white" />
                  )}
                  <span className="font-semibold text-lg tracking-tight text-zinc-900 dark:text-white">
                    {brandName}
                  </span>
                </div>

                {/* Success check badge */}
                <div
                  className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-5"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.10s backwards",
                  }}
                >
                  <Check size={26} strokeWidth={2.6} />
                </div>

                {/* Title */}
                <h2
                  className="text-2xl sm:text-[28px] font-medium tracking-tight text-zinc-900 dark:text-white mb-2 leading-snug"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.16s backwards",
                  }}
                >
                  You're all set!
                </h2>

                {/* Subtitle */}
                <p
                  className="text-xs sm:text-sm text-zinc-600 dark:text-white/70 mb-7 max-w-[320px] leading-relaxed"
                  style={{
                    animation:
                      "scenic-slide-right 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.22s backwards",
                  }}
                >
                  Your profile and focus areas have been customized. Welcome aboard!
                </p>

                {/* Restart demo button */}
                <div
                  className="w-full flex flex-col gap-2.5"
                  style={{
                    animation:
                      "scenic-stagger-rise 0.55s cubic-bezier(0.16, 1, 0.3, 1) 0.30s backwards",
                  }}
                >
                  <Button
                    type="button"
                    variant="scenic-primary"
                    color={color}
                    onClick={() => {
                      setScenicStep("welcome");
                      setOtp(["", "", "", "", "", ""]);
                    }}
                    className={scenicPrimaryButtonClasses}
                  >
                    Restart Demo Flow
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* CUSTOM DROPDOWN MODAL */}
        {activeDropdown && (
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
            onClick={() => setActiveDropdown(null)}
          >
            <div
              className="relative w-full max-w-[360px] bg-white dark:bg-[#18191b] border border-zinc-200/90 dark:border-white/10 rounded-[24px] p-5 shadow-2xl flex flex-col gap-3 text-left"
              style={{
                animation:
                  "scenic-modal-in 0.25s cubic-bezier(0.16, 1, 0.3, 1) backwards",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/[0.08]">
                <div>
                  <h3 className="font-semibold text-[15px] text-zinc-900 dark:text-white">
                    {activeDropdown.title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Select one option
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setActiveDropdown(null)}
                  className="w-8 h-8 p-0 rounded-full flex items-center justify-center text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors shadow-none"
                >
                  <X size={16} />
                </Button>
              </div>

              <div className="max-h-[280px] overflow-y-auto space-y-1.5 py-1 pr-1">
                {activeDropdown.options.map((opt) => {
                  const isSelected =
                    activeDropdown.field === "goalType"
                      ? firstGoal.goalType === opt
                      : finances[activeDropdown.field] === opt;
                  return (
                    <Button
                      key={opt}
                      type="button"
                      variant="ghost"
                      onClick={() => {
                        if (activeDropdown.field === "goalType") {
                          setFirstGoal((prev) => ({ ...prev, goalType: opt }));
                        } else {
                          setFinances((prev) => ({
                            ...prev,
                            [activeDropdown.field]: opt,
                          }));
                        }
                        setActiveDropdown(null);
                      }}
                      className={cn(
                        "w-full h-auto px-4 py-3 rounded-2xl text-xs sm:text-sm font-medium flex items-center justify-between transition-all duration-150 text-left shadow-none",
                        focusButtonClasses,
                        isSelected
                          ? cn(theme.bg, theme.panelFg, "shadow-sm")
                          : "bg-zinc-100/80 text-zinc-700 hover:bg-zinc-200/90 dark:bg-white/[0.05] dark:text-zinc-300 dark:hover:bg-white/10"
                      )}
                    >
                      <span>{opt}</span>
                      {isSelected && <Check size={16} strokeWidth={2.5} className={theme.panelFg} />}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* CUSTOM DATE PICKER MODAL */}
        {isDatePickerOpen && (
          <div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-in fade-in duration-200"
            onClick={() => setIsDatePickerOpen(false)}
          >
            <div
              className="relative w-full max-w-[360px] bg-white dark:bg-[#18191b] border border-zinc-200/90 dark:border-white/10 rounded-[24px] p-5 shadow-2xl flex flex-col gap-4 text-left"
              style={{
                animation:
                  "scenic-modal-in 0.25s cubic-bezier(0.16, 1, 0.3, 1) backwards",
              }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-white/[0.08]">
                <div>
                  <h3 className="font-semibold text-[15px] text-zinc-900 dark:text-white">
                    Select Target Date
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    Month and year for your goal
                  </p>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsDatePickerOpen(false)}
                  className="w-8 h-8 p-0 rounded-full flex items-center justify-center text-zinc-400 hover:text-zinc-900 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-white/10 transition-colors shadow-none"
                >
                  <X size={16} />
                </Button>
              </div>

              {/* Year Navigation */}
              <div className="flex items-center justify-between px-2 py-1 bg-zinc-100/80 dark:bg-white/[0.05] rounded-xl">
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setDatePickerYear((y) => y - 1)}
                  className="w-8 h-8 p-0 rounded-lg flex items-center justify-center text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-white/10 transition-colors shadow-none"
                  aria-label="Previous year"
                >
                  <ChevronLeft size={16} />
                </Button>
                <span className="font-semibold text-sm text-zinc-900 dark:text-white">
                  {datePickerYear}
                </span>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setDatePickerYear((y) => y + 1)}
                  className="w-8 h-8 p-0 rounded-lg flex items-center justify-center text-zinc-600 hover:text-zinc-900 dark:text-zinc-300 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-white/10 transition-colors shadow-none"
                  aria-label="Next year"
                >
                  <ChevronRight size={16} />
                </Button>
              </div>

              {/* 12 Months Grid */}
              <div className="grid grid-cols-3 gap-2">
                {[
                  "January",
                  "February",
                  "March",
                  "April",
                  "May",
                  "June",
                  "July",
                  "August",
                  "September",
                  "October",
                  "November",
                  "December",
                ].map((m) => {
                  const isSelected = datePickerMonth === m;
                  return (
                    <Button
                      key={m}
                      type="button"
                      variant="ghost"
                      size="sm"
                      onClick={() => setDatePickerMonth(m)}
                      className={cn(
                        "h-10 px-0 rounded-xl text-xs font-medium transition-all duration-150 flex items-center justify-center shadow-none",
                        focusButtonClasses,
                        isSelected
                          ? cn(theme.bg, theme.panelFg, "font-semibold shadow-sm")
                          : "bg-zinc-100/80 text-zinc-700 hover:bg-zinc-200/90 dark:bg-white/[0.05] dark:text-zinc-300 dark:hover:bg-white/10"
                      )}
                    >
                      {m.slice(0, 3)}
                    </Button>
                  );
                })}
              </div>

              {/* Actions Footer */}
              <div className="flex items-center gap-2 pt-2 border-t border-zinc-100 dark:border-white/[0.08]">
                <Button
                  type="button"
                  variant="scenic-secondary"
                  color={color}
                  onClick={() => setIsDatePickerOpen(false)}
                  className={cn(
                    "flex-1 h-10 rounded-xl text-xs sm:text-sm font-medium bg-zinc-100 text-zinc-700 hover:bg-zinc-200/80 dark:bg-white/[0.05] dark:text-zinc-300 dark:hover:bg-white/10 transition-colors",
                    focusButtonClasses
                  )}
                >
                  Cancel
                </Button>
                <Button
                  type="button"
                  variant="scenic-primary"
                  color={color}
                  onClick={() => {
                    setFirstGoal((prev) => ({
                      ...prev,
                      targetDate: `${datePickerMonth} ${datePickerYear}`,
                    }));
                    setIsDatePickerOpen(false);
                  }}
                  className={cn(
                    "flex-1 h-10 rounded-xl text-xs sm:text-sm font-semibold transition-colors shadow-sm",
                    scenicPrimaryButtonClasses
                  )}
                >
                  Apply Date
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
  );
}

export default RegisterFormScenic;
