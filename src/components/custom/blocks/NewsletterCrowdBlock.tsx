"use client";

import React, { useId, useState } from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { HeroRevealStyles, Reveal } from "../ui/hero-reveal";
import { MarqueeBlock } from "./MarqueeBlock";

// ==========================================
// NEWSLETTER CROWD
// A sign-up on a soft panel: a photograph of your readers rising out of the
// top edge, a headline that overlaps its fade, a pill form with the button
// inside, the privacy promise, and a slow row of logos. The photograph should
// be a studio shot on a white or light ground — it is multiplied into the
// panel, so the ground disappears and only the people remain.
// ==========================================

/** Fades the photo on every edge, most at its foot, so it has no visible frame. */
const CROWD_MASK: React.CSSProperties = {
  maskImage:
    "linear-gradient(to bottom, transparent, #000 10%, #000 62%, transparent 97%), linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
  maskComposite: "intersect",
  WebkitMaskImage:
    "linear-gradient(to bottom, transparent, #000 10%, #000 62%, transparent 97%), linear-gradient(to right, transparent, #000 12%, #000 88%, transparent)",
  WebkitMaskComposite: "source-in",
};

export interface NewsletterCrowdLogo {
  name: string;
  /** An icon or an image shown before the name. */
  mark?: React.ReactNode;
}

export interface NewsletterCrowdProps extends Omit<React.HTMLAttributes<HTMLElement>, "title"> {
  /** A group photo on a white or light ground. */
  image: string;
  imageAlt?: string;
  title?: React.ReactNode;
  description?: React.ReactNode;
  placeholder?: string;
  /** Button label. */
  action?: string;
  /** Return a promise to keep the button busy; resolve to show the thank-you, throw to stay on the form. */
  onSubscribe?: (email: string) => void | Promise<void>;
  successTitle?: string;
  successText?: string;
  /** The privacy line under the form. */
  note?: React.ReactNode;
  /** Companies shown in the slow row at the foot. */
  logos?: NewsletterCrowdLogo[];
}

export function NewsletterCrowd({
  image,
  imageAlt = "",
  title = "Subscribe to Our Newsletter",
  description = "Welcome to our newsletter hub, where we bring you the latest happenings, exclusive content, and behind-the-scenes insights.",
  placeholder = "name@email.com",
  action = "Subscribe Now",
  onSubscribe,
  successTitle = "You're subscribed",
  successText = "Look out for the next edition in your inbox.",
  note = "Your information will never be shared with third parties, and you can unsubscribe from our updates at any time.",
  logos = [],
  className,
  ...props
}: NewsletterCrowdProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "done">("idle");
  const [error, setError] = useState("");
  const errorId = useId();

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status === "busy") return;
    setError("");
    setStatus("busy");
    try {
      await onSubscribe?.(email.trim());
      setStatus("done");
    } catch (err) {
      setError(err instanceof Error && err.message ? err.message : "Something went wrong. Please try again.");
      setStatus("idle");
    }
  };

  return (
    <section
      className={cn(
        "relative mx-auto w-full max-w-5xl overflow-hidden rounded-[20px] bg-muted px-4 pb-8 pt-8 text-center sm:rounded-[28px] sm:px-8 sm:pb-10 md:pt-10",
        className,
      )}
      {...props}
    >
      <HeroRevealStyles />

      {/* The photograph: multiplied into the panel and faded out at its foot. */}
      <Reveal from="fade" style={CROWD_MASK} className="mx-auto w-full max-w-[44rem] mix-blend-multiply dark:mix-blend-normal">
        <img
          src={image}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          draggable={false}
          className="block aspect-[7/4] w-full select-none object-cover object-bottom [filter:brightness(1.07)_contrast(1.04)] dark:[filter:brightness(0.92)] dark:[mask-image:radial-gradient(ellipse_75%_80%_at_50%_58%,#000_35%,transparent_100%)]"
        />
      </Reveal>

      <div className="relative -mt-3 sm:-mt-5">
        <Reveal as="h2" step={1} className="text-balance text-[1.75rem] font-medium leading-[1.08] tracking-tight text-foreground sm:text-4xl md:text-[2.75rem]">
          {title}
        </Reveal>
        <Reveal as="p" step={2} className="mx-auto mt-3 max-w-[34rem] text-pretty text-sm leading-relaxed text-foreground/80 sm:mt-4 sm:text-base">
          {description}
        </Reveal>

        <Reveal step={3} className="mx-auto mt-6 w-full max-w-[34rem] sm:mt-8">
          {status === "done" ? (
            <div
              role="status"
              className="flex items-center gap-3 rounded-full bg-background py-2.5 pl-2.5 pr-5 text-left shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] animate-in fade-in zoom-in-95 duration-500"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-foreground text-background">
                <Check className="size-5" aria-hidden />
              </span>
              <span className="min-w-0">
                <span className="block text-sm font-medium text-foreground sm:text-base">{successTitle}</span>
                <span className="block text-xs text-muted-foreground sm:text-sm">{successText}</span>
              </span>
            </div>
          ) : (
            <form
              onSubmit={submit}
              className="flex items-center gap-2 rounded-full bg-background p-1.5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] transition-shadow focus-within:shadow-[0_0_0_2px_var(--foreground),0_12px_32px_-16px_rgba(0,0,0,0.18)] sm:p-2"
            >
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={placeholder}
                autoComplete="email"
                aria-label="Email address"
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? errorId : undefined}
                className="h-10 min-w-0 flex-1 rounded-full bg-transparent px-3 text-base text-foreground outline-none placeholder:text-muted-foreground sm:h-11 sm:px-4 sm:text-sm"
              />
              <button
                type="submit"
                disabled={status === "busy"}
                className="group inline-flex h-10 shrink-0 items-center gap-1 rounded-full bg-foreground px-3.5 text-sm font-medium text-background transition-[transform,opacity] duration-200 hover:opacity-90 active:scale-[0.97] disabled:opacity-70 sm:h-11 sm:gap-1.5 sm:px-6"
              >
                {action}
                {status === "busy" ? (
                  <Loader2 className="size-4 animate-spin" aria-hidden />
                ) : (
                  <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden />
                )}
              </button>
            </form>
          )}
          <p id={errorId} role="alert" className="mt-2 min-h-0 text-sm text-destructive empty:hidden">
            {error}
          </p>
        </Reveal>

        {note ? (
          <Reveal as="p" step={4} className="mx-auto mt-6 max-w-[26rem] text-pretty text-xs leading-relaxed text-muted-foreground sm:mt-8">
            {note}
          </Reveal>
        ) : null}

        {logos.length > 0 ? (
          <Reveal step={5} className="mt-6 sm:mt-8">
            <MarqueeBlock speed={32} fade gap="2.5rem" aria-label="Companies that read us">
              {logos.map((logo) => (
                <span
                  key={logo.name}
                  className="flex shrink-0 items-center gap-2 text-sm font-semibold tracking-tight text-foreground/80 sm:text-base [&>svg]:size-5 [&>svg]:sm:size-6 [&>img]:h-5 [&>img]:w-auto"
                >
                  {logo.mark}
                  {logo.name}
                </span>
              ))}
            </MarqueeBlock>
          </Reveal>
        ) : null}
      </div>
    </section>
  );
}

export default NewsletterCrowd;
