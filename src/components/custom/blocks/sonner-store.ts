"use client";

import type { ToastData } from "@/components/custom/ui/toast-stack";

export type {
  ToastButton,
  ToastData as ToastProps,
  ToastType,
} from "@/components/custom/ui/toast-stack";

/** Everything a toast can carry besides its title. Pass an existing `id` to update that toast in place. */
export type ToastOptions = Partial<Omit<ToastData, "title">>;

interface PromiseMessages<T> {
  loading: string;
  success: string | ((value: T) => string);
  error: string | ((reason: unknown) => string);
}

type Listener = (toasts: ToastData[]) => void;

export class ToastObserver {
  private toasts: ToastData[] = [];
  private listeners = new Set<Listener>();

  /** `limit` is how many toasts the channel keeps; the oldest leave first. */
  constructor(private limit = 5) {}

  subscribe(listener: Listener) {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  /** Newest first. */
  getToasts() {
    return [...this.toasts];
  }

  private notify() {
    const snapshot = this.getToasts();
    this.listeners.forEach((listener) => listener(snapshot));
  }

  add(title: string, options: ToastOptions = {}) {
    const id = options.id ?? Math.random().toString(36).slice(2, 9);
    const next: ToastData = { ...options, id, title };
    const at = this.toasts.findIndex((t) => t.id === id);
    if (at >= 0) {
      // Same id: swap the content where it stands, so a loading toast becomes its result.
      this.toasts = this.toasts.map((t, i) => (i === at ? { ...t, ...next } : t));
    } else {
      this.toasts = [next, ...this.toasts].slice(0, this.limit);
    }
    this.notify();
    return id;
  }

  dismiss(id: string) {
    this.toasts = this.toasts.filter((t) => t.id !== id);
    this.notify();
  }

  clear() {
    this.toasts = [];
    this.notify();
  }
}

function createToast(observer: ToastObserver) {
  const typed =
    (type: NonNullable<ToastData["type"]>) => (title: string, options?: ToastOptions) =>
      observer.add(title, { ...options, type });

  return Object.assign(
    (title: string, options?: ToastOptions) => observer.add(title, options),
    {
      success: typed("success"),
      error: typed("error"),
      warning: typed("warning"),
      info: typed("info"),
      /** Stays until you update or dismiss it. */
      loading: typed("loading"),
      /** Shows a loading toast, then turns it into the success or error message. Resolves with the promise's own result. */
      promise<T>(promise: Promise<T>, messages: PromiseMessages<T>, options?: ToastOptions) {
        const id = observer.add(messages.loading, { ...options, type: "loading" });
        promise.then(
          (value) =>
            observer.add(
              typeof messages.success === "function" ? messages.success(value) : messages.success,
              { ...options, id, type: "success" },
            ),
          (reason) =>
            observer.add(
              typeof messages.error === "function" ? messages.error(reason) : messages.error,
              { ...options, id, type: "error" },
            ),
        );
        return promise;
      },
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
export function createToastStore(options: { limit?: number } = {}) {
  const toastState = new ToastObserver(options.limit);
  return { toastState, toast: createToast(toastState) };
}

const defaultStore = createToastStore();

export const toastState = defaultStore.toastState;
export const toast = defaultStore.toast;
