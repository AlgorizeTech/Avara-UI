"use client";

import { ToastProvider, type ToastPosition, type ToastVariant } from "@/components/custom/blocks/ToastBlock";
import { useToast } from "@/components/custom/blocks/toast-context";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";
import { Dot, PRIMARY, POSITIONS, PillPicker, WELL } from "./sonner-demo";

type Example = "basic" | "types" | "action" | "update" | "collapsed" | "position";

const KEEP = { duration: Infinity };

/** The buttons live below the provider, the way they would in an app. */
function Buttons({
  example,
  position,
  onPosition,
}: {
  example: Example;
  position: ToastPosition;
  onPosition: (value: ToastPosition) => void;
}) {
  const { toast, clear } = useToast();
  const [saving, setSaving] = useState(false);
  const count = useRef(0);

  // Open already stacked: a few real-looking notifications that stay put.
  useEffect(() => {
    const seeds: Record<Example, (() => void)[]> = {
      basic: [
        () => toast({ type: "info", title: "Role updated", description: "Priya Nair is now an admin of Northwind.", meta: "8m", ...KEEP }),
        () => toast({ type: "success", title: "Settings saved", description: "Your notification preferences were updated.", meta: "2m", ...KEEP }),
      ],
      types: [
        () => toast({ type: "warning", title: "Storage almost full", description: "You have used 92% of your 10 GB plan.", ...KEEP }),
        () => toast({ type: "error", title: "Payment failed", description: "Your card was declined. Try another payment method.", ...KEEP }),
        () => toast({ type: "success", title: "Changes saved", description: "Your profile is up to date.", ...KEEP }),
      ],
      action: [
        () => toast({ title: "Invite sent to sam@acme.com", description: "They have 7 days to accept.", cancel: { label: "Revoke" }, ...KEEP }),
        () => toast({ title: "Conversation archived", description: "Moved out of your inbox.", action: { label: "Undo" }, cancel: { label: "Dismiss" }, ...KEEP }),
      ],
      update: [() => toast({ type: "success", title: "Report exported", description: "q3-revenue.csv is in your downloads.", ...KEEP })],
      collapsed: [
        () => toast({ type: "success", title: "File uploaded", description: "notes.md", ...KEEP }),
        () => toast({ type: "success", title: "File uploaded", description: "invoice-114.pdf", ...KEEP }),
        () => toast({ type: "success", title: "File uploaded", description: "report-q3.pdf", ...KEEP }),
      ],
      position: [() => toast({ title: "Notifications live here", description: "Pick a corner below.", ...KEEP })],
    };
    const timers = seeds[example].map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [example]);

  if (example === "basic") {
    return (
      <button
        type="button"
        disabled={saving}
        className={cn(PRIMARY, "disabled:opacity-60")}
        onClick={() => {
          setSaving(true);
          setTimeout(() => {
            setSaving(false);
            toast({
              type: "success",
              title: "Changes saved",
              description: "Your workspace settings are up to date.",
              meta: "now",
            });
          }, 700);
        }}
      >
        {saving ? "Saving…" : "Save changes"}
      </button>
    );
  }

  if (example === "types") {
    return (
      <>
        <button type="button" className={WELL} onClick={() => toast({ type: "success", title: "Changes saved", description: "Your profile is up to date." })}>
          <Dot className="bg-emerald-500" />
          Success
        </button>
        <button type="button" className={WELL} onClick={() => toast({ type: "error", title: "Payment failed", description: "Your card was declined. Try another payment method." })}>
          <Dot className="bg-red-500" />
          Error
        </button>
        <button type="button" className={WELL} onClick={() => toast({ type: "warning", title: "Storage almost full", description: "You have used 92% of your 10 GB plan." })}>
          <Dot className="bg-amber-500" />
          Warning
        </button>
        <button type="button" className={WELL} onClick={() => toast({ type: "info", title: "Scheduled maintenance", description: "Sunday 02:00 UTC, about 15 minutes." })}>
          <Dot className="bg-blue-500" />
          Info
        </button>
      </>
    );
  }

  if (example === "action") {
    return (
      <>
        <button
          type="button"
          className={PRIMARY}
          onClick={() =>
            toast({
              title: "Conversation archived",
              description: "Moved out of your inbox.",
              action: { label: "Undo", onClick: () => toast({ type: "success", title: "Restored to your inbox" }) },
              cancel: { label: "Dismiss" },
            })
          }
        >
          Archive conversation
        </button>
        <button
          type="button"
          className={WELL}
          onClick={() =>
            toast({
              type: "error",
              title: "report-q3.pdf moved to trash",
              description: "Deleted for good in 30 days.",
              action: { label: "Undo", onClick: () => toast({ type: "success", title: "report-q3.pdf restored" }) },
            })
          }
        >
          Delete file
        </button>
      </>
    );
  }

  if (example === "update") {
    return (
      <button
        type="button"
        className={PRIMARY}
        onClick={() => {
          // The same id swaps the toast's content where it stands.
          const id = toast({ type: "loading", title: "Uploading design-system.fig", description: "48 MB · about 3 seconds left" });
          setTimeout(() => {
            toast({
              id,
              type: "success",
              title: "design-system.fig uploaded",
              description: "Shared with 6 people in Northwind.",
              action: { label: "Copy link" },
            });
          }, 2400);
        }}
      >
        Upload a file
      </button>
    );
  }

  if (example === "collapsed") {
    return (
      <button
        type="button"
        className={PRIMARY}
        onClick={() => toast({ type: "success", title: "File uploaded", description: `design-system-${++count.current}.fig` })}
      >
        Upload a file
      </button>
    );
  }

  return (
    <PillPicker
      label="Toast position"
      value={position}
      options={POSITIONS}
      columns={3}
      onChange={(value) => {
        clear();
        onPosition(value);
        setTimeout(() => toast({ title: "Notifications live here", description: `Anchored to ${value}.`, ...KEEP }), 80);
      }}
    />
  );
}

export default function ToastDemo({
  example = "basic",
  variant = "default",
  position = "bottom-right",
  expand = true,
}: {
  example?: Example;
  variant?: ToastVariant;
  position?: ToastPosition;
  expand?: boolean;
}) {
  const [activePosition, setActivePosition] = useState<ToastPosition>(position);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        {/* The stage is the toasts' positioned ancestor, so they stay inside it. */}
        <div
          className={cn(
            "relative flex min-h-[380px] w-full flex-col items-center gap-3",
            example === "position" ? "justify-center" : "justify-start pt-2 sm:pt-4",
          )}
        >
          <ToastProvider
            contained
            limit={3}
            position={example === "position" ? activePosition : position}
            variant={variant}
            expand={example === "collapsed" ? false : expand}
          >
            <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-2 sm:gap-3">
              <Buttons
                example={example}
                position={activePosition}
                onPosition={setActivePosition}
              />
            </div>
          </ToastProvider>
        </div>
      </div>
    </div>
  );
}
