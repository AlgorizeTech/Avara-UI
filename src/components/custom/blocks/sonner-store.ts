"use client";

export type ToastType = "default" | "success" | "error" | "info";

export interface ToastAction {
  label: string;
  onClick: () => void;
}

export interface ToastProps {
  id: string;
  title: string;
  description?: string;
  type?: ToastType;
  duration?: number;
  action?: ToastAction;
}

export type ToastOptions = Omit<ToastProps, "id" | "title">;

export class ToastObserver {
  private toasts: ToastProps[] = [];
  private listeners: Set<(toasts: ToastProps[]) => void> = new Set();
  private timers = new Map<string, ReturnType<typeof setTimeout>>();

  subscribe(listener: (toasts: ToastProps[]) => void) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  private notify() {
    this.listeners.forEach((listener) => listener([...this.toasts]));
  }

  add(title: string, options?: ToastOptions) {
    const id = Math.random().toString(36).substring(2, 9);
    const newToast: ToastProps = { id, title, duration: 4000, ...options };

    // Newest first, at most 5 in the stack. Toasts pushed out lose their timer.
    const next = [newToast, ...this.toasts];
    next.slice(5).forEach((dropped) => this.clearTimer(dropped.id));
    this.toasts = next.slice(0, 5);
    this.notify();

    if (newToast.duration !== Infinity) {
      this.timers.set(
        id,
        setTimeout(() => this.dismiss(id), newToast.duration),
      );
    }
    return id;
  }

  dismiss(id: string) {
    this.clearTimer(id);
    this.toasts = this.toasts.filter((t) => t.id !== id);
    this.notify();
  }

  clear() {
    this.timers.forEach((timer) => clearTimeout(timer));
    this.timers.clear();
    this.toasts = [];
    this.notify();
  }

  private clearTimer(id: string) {
    const timer = this.timers.get(id);
    if (timer) clearTimeout(timer);
    this.timers.delete(id);
  }
}

function createToast(observer: ToastObserver) {
  return Object.assign(
    (title: string, options?: ToastOptions) => observer.add(title, options),
    {
      success: (title: string, options?: ToastOptions) =>
        observer.add(title, { ...options, type: "success" as const }),
      error: (title: string, options?: ToastOptions) =>
        observer.add(title, { ...options, type: "error" as const }),
      info: (title: string, options?: ToastOptions) =>
        observer.add(title, { ...options, type: "info" as const }),
      dismiss: (id: string) => observer.dismiss(id),
      clear: () => observer.clear(),
    },
  );
}

/**
 * A separate toast channel. The default `toast` and `<Toaster />` share one
 * app-wide channel; create your own when several toasters live on one page and
 * each should show only its own toasts, then pass `toastState` to
 * `<Toaster store={...} />`.
 */
export function createToastStore() {
  const toastState = new ToastObserver();
  return { toastState, toast: createToast(toastState) };
}

const defaultStore = createToastStore();

export const toastState = defaultStore.toastState;
export const toast = defaultStore.toast;
