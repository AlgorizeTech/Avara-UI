"use client";

import { Trash2Icon, TriangleAlertIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import type * as React from "react";
import { useState } from "react";
import { LiquidFillButton } from "./LiquidFillButton";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./DialogBlock";

// ==========================================
// TYPES
// ==========================================
export type ModalVariant =
  | "standard"
  | "confirmation"
  | "form"
  | "fullscreen"
  | "glass"
  | "liquid-glass"
  | "custom";

export type ModalProps = {
  /** Controlled open state. The modal renders against it and never owns it. */
  isOpen: boolean;
  /** Called when the user asks to close: the X, Escape, a backdrop click, or a button that has no handler of its own. */
  onClose: () => void;
  /** Pre-configured skin and layout. Left out, it is `standard` when you pass copy or buttons, and `custom` (children only) otherwise. */
  variant?: ModalVariant;
  /** Modal headline. */
  title?: React.ReactNode;
  /** Text under the headline. */
  description?: React.ReactNode;
  /** A status chip beside the title (for example "v2.4.0 Live"). */
  badge?: React.ReactNode;
  /** Replaces the warning icon of a `confirmation` modal. Other variants start with the title, so they show no icon. */
  icon?: React.ReactNode;
  /** Primary button label. */
  confirmText?: string;
  /** Secondary button label. */
  cancelText?: string;
  /** Delete button label, on the left of the `fullscreen` footer. It runs `onDelete` with a loading state, then a Deleted message, then closes. */
  deleteText?: string;
  /**
   * Runs when the primary button is pressed. Return a promise to hold the modal
   * while it works. On `confirmation` the button shows a spinner, then a Deleted
   * message over rising liquid, and the modal closes itself. Elsewhere you close it.
   */
  onConfirm?: () => void | Promise<void>;
  /** Runs when the secondary button is pressed. Defaults to closing. */
  onCancel?: () => void;
  /** Runs when the delete button is pressed. Return a promise to hold the modal until it is done. */
  onDelete?: () => void | Promise<void>;
  /** Form fields, a list, anything that sits between the header and the buttons. */
  children?: React.ReactNode;
  /** The button the modal grows out of. Pass a ref to your own trigger and the panel leaves it and returns to it. */
  triggerRef?: React.MutableRefObject<HTMLElement | null>;
  /** Classes for the panel, merged with the variant's own. */
  contentClassName?: string;
  /** Drops the round X, for flows where the user has to pick one of your buttons. On by default for `confirmation`. */
  hideCloseButton?: boolean;
  /** Labels the dialog when the title is not a plain string. */
  ariaLabel?: string;
};

// ==========================================
// SKINS (one lookup table, so the colours are easy to find)
// ==========================================
const PHOTO =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg";

const GLASS_PANEL =
  "bg-card/50 backdrop-blur-lg backdrop-saturate-150 ring-white/60 dark:bg-card/40 dark:ring-white/15 [&_.text-muted-foreground]:text-foreground/70";
const LIQUID_PANEL =
  "bg-transparent text-white ring-white/30 shadow-[0_24px_60px_-20px_rgb(0_0_0/0.55)] dark:ring-white/15 [&_[data-dialog-close]]:bg-white/20 [&_[data-dialog-close]]:text-white [&_[data-dialog-close]:hover]:bg-white/30";
const LIQUID_BUTTON = "bg-white/15 text-white hover:bg-white/25 dark:bg-white/15 dark:hover:bg-white/25";

type Skin = {
  size: "sm" | "md" | "lg" | "xl";
  panel: string;
  drop: string;
  align: "start" | "center";
  tone: "default" | "danger";
  closeButton: boolean;
  title: string;
  description: string;
  soft: string;
};

const SKINS: Record<ModalVariant, Skin> = {
  standard: { size: "md", panel: "", drop: "", align: "start", tone: "default", closeButton: true, title: "", description: "", soft: "" },
  form: { size: "md", panel: "", drop: "", align: "start", tone: "default", closeButton: true, title: "", description: "", soft: "" },
  custom: { size: "md", panel: "", drop: "", align: "start", tone: "default", closeButton: true, title: "", description: "", soft: "" },
  confirmation: { size: "sm", panel: "", drop: "", align: "center", tone: "danger", closeButton: false, title: "", description: "", soft: "" },
  fullscreen: { size: "xl", panel: "", drop: "", align: "start", tone: "default", closeButton: true, title: "text-xl sm:text-2xl", description: "", soft: "" },
  glass: { size: "md", panel: GLASS_PANEL, drop: GLASS_PANEL, align: "start", tone: "default", closeButton: true, title: "", description: "", soft: "" },
  "liquid-glass": {
    size: "md",
    panel: LIQUID_PANEL,
    drop: "bg-white/10 backdrop-blur-xl backdrop-saturate-150 ring-white/30",
    align: "start",
    tone: "default",
    closeButton: true,
    title: "text-white",
    description: "text-white/80",
    soft: LIQUID_BUTTON,
  },
};

/** The photo and the refraction behind the `liquid-glass` panel. The panel itself is clear, so the photo is all that fills it. */
function LiquidLayers() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden rounded-[1.75rem]">
      <svg width="0" height="0" className="absolute">
        <filter id="modal-liquid-glass" x="0" y="0" width="100%" height="100%">
          <feTurbulence type="fractalNoise" baseFrequency="0.003 0.007" numOctaves="1" result="turbulence" />
          <feDisplacementMap in="SourceGraphic" in2="turbulence" scale="200" xChannelSelector="R" yChannelSelector="G" />
        </filter>
      </svg>
      <div
        className="absolute -inset-10 scale-110 bg-cover bg-center"
        style={{ backgroundImage: `url("${PHOTO}")`, filter: "url(#modal-liquid-glass)" }}
      />
      <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px] dark:bg-black/50" />
      <div className="absolute inset-0 shadow-[inset_2px_2px_2px_0_rgb(255_255_255/0.4),inset_-2px_-2px_2px_0_rgb(255_255_255/0.25)]" />
    </div>
  );
}

// ==========================================
// MODAL
// ==========================================
export function Modal({
  isOpen,
  onClose,
  variant,
  title,
  description,
  badge,
  icon,
  confirmText,
  cancelText,
  deleteText,
  onConfirm,
  onCancel,
  onDelete,
  children,
  triggerRef,
  contentClassName,
  hideCloseButton,
  ariaLabel,
}: ModalProps) {
  const active: ModalVariant =
    variant ?? (title || description || confirmText || cancelText ? "standard" : "custom");
  const skin = SKINS[active];
  const liquid = active === "liquid-glass";
  const closeButton = hideCloseButton === undefined ? skin.closeButton : !hideCloseButton;
  // Only a delete confirmation leads with an icon; every other modal starts with its title.
  const lead = active === "confirmation" ? (icon ?? <TriangleAlertIcon />) : undefined;
  const header = title || description || badge || lead;
  const hasFooter = Boolean(confirmText || cancelText || deleteText);
  // While a delete runs, and while its message shows, nothing can dismiss the modal.
  const [busy, setBusy] = useState(false);

  // A press runs the handler you gave. Without one it closes; with one, closing is up to you.
  const press = (handler?: () => void) => (e: React.MouseEvent) => {
    if (!handler) return;
    e.preventDefault();
    handler();
  };

  const grow = active === "confirmation" ? "sm:flex-1" : "";

  return (
    <Dialog open={isOpen} onOpenChange={(next) => !next && !busy && onClose()} triggerRef={triggerRef}>
      <DialogContent
        size={skin.size}
        closeButton={closeButton}
        dropClassName={skin.drop}
        className={cn(skin.panel, contentClassName)}
        {...(ariaLabel ? { "aria-label": ariaLabel, "aria-labelledby": undefined } : {})}
      >
        {liquid && <LiquidLayers />}
        <div className="relative flex min-h-0 flex-1 flex-col">
          {active === "custom" ? (
            children
          ) : (
            <>
              {header && (
                <DialogHeader
                  align={skin.align}
                  tone={skin.tone}
                  icon={lead}
                  className="[&>div]:w-full"
                >
                  {(title || badge) && (
                    <div className={cn("flex w-full min-w-0 flex-wrap items-center gap-x-2.5 gap-y-1.5", skin.align === "center" && "justify-center")}>
                      {title && (
                        <DialogTitle
                          title={typeof title === "string" ? title : undefined}
                          className={cn(skin.align === "center" ? "line-clamp-2 break-words" : "max-w-full truncate", skin.title)}
                        >
                          {title}
                        </DialogTitle>
                      )}
                      {badge && (
                        <span
                          className={cn(
                            "inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-0.5 text-xs font-medium",
                            liquid
                              ? "bg-white/15 text-white"
                              : "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
                          )}
                        >
                          <span className="size-1.5 rounded-full bg-current" />
                          {badge}
                        </span>
                      )}
                    </div>
                  )}
                  {description && <DialogDescription className={skin.description}>{description}</DialogDescription>}
                </DialogHeader>
              )}

              {children && <DialogBody className="grid content-start gap-3">{children}</DialogBody>}

              {hasFooter && (
                <DialogFooter className={cn(deleteText && "sm:justify-between")}>
                  {deleteText && (
                    <LiquidFillButton
                      tone="destructive"
                      action={onDelete}
                      onStatusChange={(status) => setBusy(status !== "idle")}
                      onDone={() => {
                        setBusy(false);
                        onClose();
                      }}
                      loadingText="Deleting…"
                    >
                      <Trash2Icon className="size-4" />
                      {deleteText}
                    </LiquidFillButton>
                  )}
                  {cancelText && (
                    <DialogClose variant="soft" disabled={busy} onClick={press(onCancel)} className={cn(skin.soft, grow, deleteText && "sm:ml-auto")}>
                      {cancelText}
                    </DialogClose>
                  )}
                  {confirmText &&
                    (active === "confirmation" ? (
                      <LiquidFillButton
                        tone="destructive"
                        className="sm:flex-1"
                        action={onConfirm}
                        onStatusChange={(status) => setBusy(status !== "idle")}
                        onDone={() => {
                          setBusy(false);
                          onClose();
                        }}
                        loadingText="Deleting…"
                      >
                        <Trash2Icon className="size-4" />
                        {confirmText}
                      </LiquidFillButton>
                    ) : (
                      <DialogClose variant="primary" onClick={press(onConfirm)}>
                        {confirmText}
                      </DialogClose>
                    ))}
                </DialogFooter>
              )}
            </>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ==========================================
// PARTS for a `custom` modal
// ==========================================
export type ModalSectionProps = {
  title?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
};

/** The heading row of a `custom` modal. A string title is wrapped in an `h2` that names the dialog. */
export function ModalHeader({ title, className, children }: ModalSectionProps) {
  return (
    <DialogHeader className={className}>
      {title && <DialogTitle>{title}</DialogTitle>}
      {children}
    </DialogHeader>
  );
}

export function ModalBody({ className, children }: ModalSectionProps) {
  return <DialogBody className={className}>{children}</DialogBody>;
}

export function ModalFooter({ className, children }: ModalSectionProps) {
  return <DialogFooter className={className}>{children}</DialogFooter>;
}
