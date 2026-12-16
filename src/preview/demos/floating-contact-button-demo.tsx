"use client";

import { FloatingContactButtonBlock, type ContactChannel } from "@/components/custom/blocks/FloatingContactButtonBlock";

const face = (v: string, file: string) =>
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/" + v + "/" + file;
const TEAM = [
  face("v1790145139", "pexels-photo-1036623-1790145143487.jpg"),
  face("v1790145142", "pexels-photo-2043590-1790145143488.jpg"),
  face("v1790145139", "pexels-photo-1587009-1790145143488.jpg"),
];

const CHANNELS: ContactChannel[] = [
  { id: "chat", label: "Chat with us", description: "Replies in about 2 minutes", icon: "chat" },
  { id: "mail", label: "Email support", description: "hello@acme.com", icon: "mail", href: "mailto:hello@acme.com" },
  { id: "call", label: "Call sales", description: "Mon to Fri, 9 to 6", icon: "phone", href: "tel:+15550100" },
  { id: "demo", label: "Book a demo", description: "A 20 minute walkthrough", icon: "calendar", href: "#" },
];

export default function FloatingContactButtonDemo({
  variant = "chat",
  position = "bottom-right",
  defaultOpen = true,
  renderKey = 0,
}: {
  variant?: "chat" | "menu";
  position?: "bottom-right" | "bottom-left";
  defaultOpen?: boolean;
  renderKey?: number;
}) {
  return (
    <div className="relative min-h-[660px] w-full overflow-hidden">
      <FloatingContactButtonBlock
        key={`${renderKey}-${variant}-${position}-${defaultOpen}`}
        variant={variant}
        position={position}
        containerMode="absolute"
        defaultOpen={defaultOpen}
        avatarUrl={TEAM[0]}
        team={TEAM}
        channels={CHANNELS}
      />
    </div>
  );
}
