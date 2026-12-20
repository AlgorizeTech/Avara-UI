"use client";

import {
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import {
  CheckIcon,
  LoaderCircleIcon,
} from "../ui/animated-icons";
import {
  ui,
  PanelHeader,
  Swap,
  wait,
} from "@/components/custom/ui/hover-peek-popup-kit";

export { HoverPeekPopup } from "@/components/custom/ui/hover-peek-popup-kit";
export type {
  HoverPeekPopupItem,
  HoverPeekPopupProps,
} from "@/components/custom/ui/hover-peek-popup-kit";

export interface HoverPeekNewsletterProps {
  logo?: string | ReactNode;
  title?: string;
  description?: string;
  placeholder?: string;
  buttonLabel?: string;
  successMessage?: string;
  /** Resolve to show the thank-you. The default waits 700 ms. */
  onSubscribe?: (email: string) => void | Promise<void>;
}

export function HoverPeekNewsletter({
  logo,
  title = "The Avara Letter",
  description = "One calm email a month: new components, no spam.",
  placeholder = "you@company.com",
  buttonLabel = "Subscribe",
  successMessage = "You're on the list. Watch your inbox.",
  onSubscribe,
}: HoverPeekNewsletterProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "done">("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "busy") return;
    setStatus("busy");
    await (onSubscribe ? onSubscribe(email) : wait(700));
    setStatus("done");
  };

  return (
    <div className="flex flex-col gap-3.5">
      <PanelHeader logo={logo} title={title} note={description} />
      <Swap k={status === "done" ? "done" : "form"}>
        {status === "done" ? (
          <p
            role="status"
            className={cn(
              "flex items-center gap-2.5 rounded-[1.25rem] px-3.5 py-3 text-[13px] text-foreground sm:text-sm",
              ui.well,
            )}
          >
            <span className="grid size-5 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
              <CheckIcon className="size-3" animateOnMount />
            </span>
            {successMessage}
          </p>
        ) : (
          <form onSubmit={submit} className="flex flex-col gap-2 sm:flex-row">
            <input
              data-arrive
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={placeholder}
              aria-label="Email address"
              className={cn(ui.field, "min-w-0 sm:flex-1")}
            />
            <button data-arrive type="submit" disabled={status === "busy"} className={ui.primary}>
              {status === "busy" ? (
                <LoaderCircleIcon className="size-4 animate-spin motion-reduce:animate-none" animated={false} />
              ) : null}
              {buttonLabel}
            </button>
          </form>
        )}
      </Swap>
    </div>
  );
}

export default HoverPeekNewsletter;
