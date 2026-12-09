"use client";

import {
  ToastViewport,
  type ToastPosition,
  type ToastVariant,
} from "@/components/custom/ui/toast-stack";
import { useEffect, useState } from "react";
import { type ToastObserver, type ToastProps, toastState } from "./sonner-store";

export type { ToastPosition, ToastVariant };

export interface ToasterProps {
  position?: ToastPosition;
  /** `default` is a white card, `solid` is inverted. */
  variant?: ToastVariant;
  /** Show every toast in full instead of a collapsed stack. Hover, focus and a tap also expand it. */
  expand?: boolean;
  /**
   * Anchor the stack to its nearest positioned ancestor instead of the
   * viewport. Use it for toasts inside a panel, a preview or a dialog.
   */
  contained?: boolean;
  /** A channel from `createToastStore()`. Defaults to the shared app-wide channel. */
  store?: ToastObserver;
}

// ==========================================
// TOASTER (mount once, near the app root)
// ==========================================
export function Toaster({
  position = "bottom-right",
  variant = "default",
  expand = false,
  contained = false,
  store = toastState,
}: ToasterProps) {
  const [toasts, setToasts] = useState<ToastProps[]>(() => store.getToasts());

  useEffect(() => {
    setToasts(store.getToasts());
    return store.subscribe(setToasts);
  }, [store]);

  return (
    <ToastViewport
      toasts={toasts}
      onDismiss={(id) => store.dismiss(id)}
      position={position}
      variant={variant}
      expand={expand}
      contained={contained}
    />
  );
}
