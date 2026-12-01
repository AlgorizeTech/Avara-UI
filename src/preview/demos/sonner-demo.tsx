"use client";

import { Toaster, type ToasterProps } from "@/components/custom/blocks/SonnerBlock";
import { createToastStore } from "@/components/custom/blocks/sonner-store";
import { cn } from "@/lib/utils";
import { useEffect, useRef, useState } from "react";

type Position = NonNullable<ToasterProps["position"]>;
type Example = "all" | "basic" | "types" | "action" | "stack" | "duration" | "position";

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Round primary action. */
const PRIMARY = cn(
  "inline-flex h-10 cursor-pointer items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground",
  "transition-[background-color,transform] duration-500 hover:bg-primary/90 active:scale-[0.98]",
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  SOFT,
);

/** Well-coloured secondary button with a status dot. */
const WELL_BUTTON = cn(
  "inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F7F7F6] px-5 text-sm font-medium text-foreground",
  "transition-[background-color,transform] duration-500 hover:bg-[#EFEFED] active:scale-[0.98]",
  "dark:bg-background/50 dark:hover:bg-background/70",
  "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  SOFT,
);

const POSITIONS: { value: Position; label: string }[] = [
  { value: "top-left", label: "Top left" },
  { value: "top-center", label: "Top center" },
  { value: "top-right", label: "Top right" },
  { value: "bottom-left", label: "Bottom left" },
  { value: "bottom-center", label: "Bottom center" },
  { value: "bottom-right", label: "Bottom right" },
];

const colorMap: Record<string, string> = {
  indigo: "#4f46e5",
  rose: "#e11d48",
  emerald: "#10b981",
  lavender: "#9b8afb",
  amber: "#f59e0b",
  blue: "#3b82f6",
};

const getThemeColor = (color: string) => {
  if (color.startsWith("#")) return color;
  return colorMap[color] || "var(--primary)";
};

/**
 * The position picker: one pill slides to the chosen cell of the grid.
 */
function PositionPicker({
  value,
  onChange,
}: {
  value: Position;
  onChange: (value: Position) => void;
}) {
  const cells = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ x: number; y: number; w: number; h: number } | null>(null);

  useEffect(() => {
    const measure = () => {
      const el = cells.current[value];
      if (el) setPill({ x: el.offsetLeft, y: el.offsetTop, w: el.offsetWidth, h: el.offsetHeight });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [value]);

  return (
    <div
      role="radiogroup"
      aria-label="Toast position"
      className="relative grid w-full max-w-md grid-cols-3 gap-1 rounded-[1.25rem] bg-[#F7F7F6] p-1.5 dark:bg-background/50"
    >
      {pill && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute left-0 top-0 rounded-2xl bg-card transition-[transform,width,height] duration-700 motion-reduce:transition-none",
            "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
            SOFT,
          )}
          style={{ width: pill.w, height: pill.h, transform: `translate(${pill.x}px, ${pill.y}px)` }}
        />
      )}
      {POSITIONS.map((p) => (
        <button
          key={p.value}
          ref={(el) => {
            cells.current[p.value] = el;
          }}
          type="button"
          role="radio"
          aria-checked={value === p.value}
          onClick={() => onChange(p.value)}
          className={cn(
            "relative z-10 h-10 cursor-pointer rounded-2xl px-2 text-xs font-medium transition-colors duration-500 sm:text-sm",
            "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
            value === p.value ? "text-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {p.label}
        </button>
      ))}
    </div>
  );
}

const Dot = ({ className }: { className: string }) => (
  <span aria-hidden className={cn("size-2 rounded-full", className)} />
);

export default function SonnerDemo({
  color = "primary",
  position = "bottom-right",
  expand = false,
  example = "all",
}: {
  color?: string;
  position?: ToasterProps["position"];
  expand?: boolean;
  /** Picks which trigger buttons the preview renders. "all" is the classic set. */
  example?: Example;
}) {
  // Each preview owns its toast channel, so a toast fired here never shows up
  // in another example's Toaster on the same page.
  const [{ toast, toastState }] = useState(createToastStore);
  const [activePosition, setActivePosition] = useState<Position>(position ?? "bottom-right");

  const themeColor = getThemeColor(color);
  const containerStyle =
    color && color !== "primary" && color !== "default"
      ? ({ "--primary": themeColor } as React.CSSProperties)
      : undefined;

  const showTypes = example === "all" || example === "types";
  const showAction = example === "action" || example === "all";

  const typeButtons = (
    <>
      <button
        type="button"
        className={PRIMARY}
        onClick={() =>
          toast("Profile updated successfully", {
            description: "Your changes have been saved to the database.",
          })
        }
      >
        Default
      </button>
      <button
        type="button"
        className={WELL_BUTTON}
        onClick={() =>
          toast.success("Deployment complete", {
            description: "Your site is now live on the production server.",
          })
        }
      >
        <Dot className="bg-emerald-500" />
        Success
      </button>
      <button
        type="button"
        className={WELL_BUTTON}
        onClick={() =>
          toast.error("Connection failed", {
            description: "Could not reach the database. Please try again later.",
          })
        }
      >
        <Dot className="bg-red-500" />
        Error
      </button>
      {example === "types" && (
        <button
          type="button"
          className={WELL_BUTTON}
          onClick={() =>
            toast.info("New login detected", {
              description: "A new device just signed in to your account.",
            })
          }
        >
          <Dot className="bg-blue-500" />
          Info
        </button>
      )}
    </>
  );

  const actionButton = (
    <button
      type="button"
      className={example === "action" ? PRIMARY : WELL_BUTTON}
      onClick={() =>
        toast("Message deleted", {
          action: {
            label: "Undo",
            onClick: () => toast.success("Message restored"),
          },
        })
      }
    >
      With action
    </button>
  );

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        {/* The stage is the toasts' positioned ancestor, so they stay inside it. */}
        <div
          style={containerStyle}
          className="relative flex min-h-[300px] w-full flex-wrap content-center items-center justify-center gap-x-3 gap-y-2 sm:gap-4"
        >
          <Toaster
            store={toastState}
            contained
            position={example === "position" ? activePosition : position}
            expand={expand}
          />

          {example === "basic" && (
            <button
              type="button"
              className={PRIMARY}
              onClick={() =>
                toast("Profile updated successfully", {
                  description: "Your changes have been saved to the database.",
                })
              }
            >
              Show toast
            </button>
          )}

          {showTypes && typeButtons}
          {showAction && actionButton}

          {example === "stack" && (
            <button
              type="button"
              className={PRIMARY}
              onClick={() => {
                toast.success("File uploaded", { description: "report-q3.pdf" });
                setTimeout(() => toast.success("File uploaded", { description: "invoice-114.pdf" }), 250);
                setTimeout(() => toast.success("File uploaded", { description: "notes.md" }), 500);
              }}
            >
              Spawn three toasts
            </button>
          )}

          {example === "position" && (
            <PositionPicker
              value={activePosition}
              onChange={(next) => {
                toast.clear();
                setActivePosition(next);
                const label = POSITIONS.find((p) => p.value === next)?.label ?? next;
                setTimeout(() => {
                  toast(label, { description: `Stack anchored to "${next}".` });
                }, 60);
              }}
            />
          )}

          {example === "duration" && (
            <>
              <button
                type="button"
                className={PRIMARY}
                onClick={() =>
                  toast("Syncing your workspace", {
                    description: "This toast stays until you dismiss it.",
                    duration: Infinity,
                  })
                }
              >
                Persistent
              </button>
              <button
                type="button"
                className={WELL_BUTTON}
                onClick={() =>
                  toast.success("Saved", {
                    description: "Gone in 1.5 seconds.",
                    duration: 1500,
                  })
                }
              >
                <Dot className="bg-emerald-500" />
                Quick
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
