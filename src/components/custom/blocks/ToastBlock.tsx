"use client";

import {
  ToastViewport,
  type ToastData,
  type ToastPosition,
  type ToastVariant,
} from "@/components/custom/ui/toast-stack";
import { type ReactNode, useCallback, useMemo, useState } from "react";
import { ToastContext, type ToastInput } from "./toast-context";

export type { ToastPosition, ToastVariant };

export interface ToastProviderProps {
  children: ReactNode;
  /** `default` is a white card, `solid` is inverted. */
  variant?: ToastVariant;
  position?: ToastPosition;
  /** Show every toast in full instead of a collapsed stack. Hover, focus and a tap also expand it. */
  expand?: boolean;
  /** Anchor the stack to its nearest positioned ancestor instead of the viewport. */
  contained?: boolean;
  /** How many toasts are kept at once; the oldest leave first. */
  limit?: number;
}

// ==========================================
// TOAST PROVIDER (wrap your app, call useToast anywhere below it)
// ==========================================
export function ToastProvider({
  children,
  variant = "default",
  position = "bottom-right",
  expand = false,
  contained = false,
  limit = 5,
}: ToastProviderProps) {
  const [toasts, setToasts] = useState<ToastData[]>([]);

  const toast = useCallback(
    (input: ToastInput) => {
      const id = input.id ?? Math.random().toString(36).slice(2, 9);
      setToasts((list) =>
        list.some((t) => t.id === id)
          ? list.map((t) => (t.id === id ? { ...t, ...input, id } : t))
          : [{ ...input, id }, ...list].slice(0, limit),
      );
      return id;
    },
    [limit],
  );

  const dismiss = useCallback((id: string) => {
    setToasts((list) => list.filter((t) => t.id !== id));
  }, []);

  const clear = useCallback(() => setToasts([]), []);

  const value = useMemo(() => ({ toast, dismiss, clear }), [toast, dismiss, clear]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastViewport
        toasts={toasts}
        onDismiss={dismiss}
        position={position}
        variant={variant}
        expand={expand}
        contained={contained}
      />
    </ToastContext.Provider>
  );
}
