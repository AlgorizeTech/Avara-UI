"use client";

import { useEffect } from "react";

import { ToastProvider } from "@/components/custom/blocks/ToastBlock";
import { useToast } from "@/components/custom/blocks/toast-context";

function Seeds() {
  const { toast } = useToast();

  useEffect(() => {
    const keep = { duration: Infinity };
    const seeds = [
      () => toast({ type: "warning", title: "Storage almost full", description: "You have used 92% of your 10 GB plan.", ...keep }),
      () => toast({ type: "error", title: "Payment failed", description: "Your card was declined. Try another payment method.", ...keep }),
      () => toast({ type: "success", title: "Changes saved", description: "Your profile is up to date.", ...keep }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, [toast]);

  return null;
}

/**
 * The Toast catalog card's scene: warning, error and success toasts stacked,
 * nothing else on the stage. Card-only.
 */
export default function ToastTypesScene() {
  return (
    <div className="relative mx-auto h-[270px] w-[400px]">
      <ToastProvider contained limit={3} position="top-center" expand>
        <Seeds />
      </ToastProvider>
    </div>
  );
}
