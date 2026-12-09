"use client";

import type { ToastData } from "@/components/custom/ui/toast-stack";
import { createContext, useContext } from "react";

export type { ToastButton, ToastData as ToastProps, ToastType } from "@/components/custom/ui/toast-stack";

/** Everything a toast can carry. Pass an existing `id` to update that toast in place. */
export type ToastInput = Partial<Pick<ToastData, "id">> & Omit<ToastData, "id">;

interface ToastContextType {
  /** Shows a toast and returns its id. */
  toast: (props: ToastInput) => string;
  dismiss: (id: string) => void;
  clear: () => void;
}

export const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within a ToastProvider");
  return context;
};
