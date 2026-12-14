"use client";

import { useEffect, useState } from "react";

import { Toaster } from "@/components/custom/blocks/SonnerBlock";
import { createToastStore } from "@/components/custom/blocks/sonner-store";

const AVATAR =
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg";

/**
 * The Sonner catalog card's scene: only the collapsed stack of rich
 * notifications, no buttons around it. Card-only.
 */
export default function SonnerStackScene() {
  const [{ toast, toastState }] = useState(() => createToastStore({ limit: 3 }));

  useEffect(() => {
    const keep = { duration: Infinity };
    const person = <img src={AVATAR} alt="" className="size-full object-cover" />;
    const seeds = [
      () => toast("Jordan Lee shared a file", { ...keep, icon: person, description: "Brand-guidelines-v4.pdf · 12 MB", meta: "1h", action: { label: "Open" }, cancel: { label: "Later" } }),
      () => toast("Priya Nair commented on Pricing", { ...keep, icon: person, description: "“Can we add the annual toggle?”", meta: "10m", action: { label: "Reply" }, cancel: { label: "Mute" } }),
      () => toast("Maya Chen commented on Roadmap", { ...keep, icon: person, description: "“Can we ship the billing fix before Friday?”", meta: "now", action: { label: "Reply" }, cancel: { label: "Mute" } }),
    ];
    const timers = seeds.map((fire, i) => setTimeout(fire, 150 + i * 240));
    return () => timers.forEach(clearTimeout);
  }, [toast]);

  return (
    <div className="relative mx-auto h-[190px] w-[400px]">
      <Toaster store={toastState} contained position="top-center" expand={false} />
    </div>
  );
}
