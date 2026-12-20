"use client";

import {
  useState,
  type FormEvent,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import { LogoPlate } from "../ui/logo-plate";
import {
  CheckIcon,
  LoaderCircleIcon,
  SendIcon,
} from "../ui/animated-icons";
import {
  SETTLE,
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

export interface HoverPeekChannel {
  id: string;
  label: string;
  /** A logo image URL. */
  logo: string;
  href: string;
}

export interface HoverPeekContactProps {
  logo?: string | ReactNode;
  title?: string;
  description?: string;
  /** Quick ways to reach you, shown as logo chips. */
  channels?: HoverPeekChannel[];
  messagePlaceholder?: string;
  buttonLabel?: string;
  successMessage?: string;
  /** Resolve to show the thank-you. The default waits 700 ms. */
  onSubmit?: (value: { email: string; message: string }) => void | Promise<void>;
}

export function HoverPeekContact({
  logo,
  title = "Talk to our team",
  description = "We reply within one working day.",
  channels = [],
  messagePlaceholder = "How can we help?",
  buttonLabel = "Send message",
  successMessage = "Thanks. We'll be in touch shortly.",
  onSubmit,
}: HoverPeekContactProps) {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "busy" | "done">("idle");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "busy") return;
    setStatus("busy");
    await (onSubmit ? onSubmit({ email, message }) : wait(700));
    setStatus("done");
  };

  return (
    <div className="flex flex-col gap-3.5">
      <PanelHeader logo={logo} title={title} note={description} />
      {channels.length > 0 ? (
        <div data-row className="flex flex-wrap gap-1.5">
          {channels.map((c) => (
            <a
              key={c.id}
              data-arrive
              href={c.href}
              className={cn(
                "inline-flex items-center gap-2 rounded-full py-1.5 pl-1.5 pr-3 text-xs font-medium text-foreground outline-none",
                "transition-colors duration-500 hover:bg-[#EFEFED] focus-visible:bg-[#EFEFED] dark:hover:bg-background/70 dark:focus-visible:bg-background/70",
                SETTLE,
                ui.well,
              )}
            >
              <LogoPlate title={c.label} logo={c.logo} className="size-6 shadow-[0_1px_2px_rgba(0,0,0,0.08)]" />
              {c.label}
            </a>
          ))}
        </div>
      ) : null}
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
          <form onSubmit={submit} className="flex flex-col gap-2">
            <input
              data-arrive
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@company.com"
              aria-label="Email address"
              className={ui.field}
            />
            <textarea
              data-arrive
              required
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={messagePlaceholder}
              aria-label="Message"
              className={cn(ui.field, "resize-none rounded-[1.25rem]")}
            />
            <button data-arrive type="submit" disabled={status === "busy"} className={ui.primary}>
              {status === "busy" ? (
                <LoaderCircleIcon className="size-4 animate-spin motion-reduce:animate-none" animated={false} />
              ) : (
                <SendIcon className="size-4" />
              )}
              {buttonLabel}
            </button>
          </form>
        )}
      </Swap>
    </div>
  );
}

export default HoverPeekContact;
