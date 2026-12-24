"use client";

import { SaasHero } from "@/components/custom/blocks/SaasHeroBlock";
import { DiscordIcon, GitHubIcon, GoogleCalendarIcon, OpenAIIcon, SlackIcon, StripeIcon } from "@/components/custom/blocks/Icons";
import { cn } from "@/lib/utils";

const FACE = (path: string) => `https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,c_limit/${path}`;

const AVATARS = [
  { src: FACE("v1790158812/pexels-photo-2379004-1790158812208.jpg"), alt: "Marcus" },
  { src: FACE("v1790158810/pexels-photo-220453-1790158812206.jpg"), alt: "Elena" },
  { src: FACE("v1790158812/pexels-photo-2381069-1790158812209.jpg"), alt: "Daniel" },
  { src: FACE("v1790158812/pexels-photo-1130626-1790158812207.jpg"), alt: "Priya" },
];

export default function SaasHeroDemo({ rounded = true }: { rounded?: boolean }) {
  return (
    <SaasHero
      className={cn(rounded && "overflow-hidden rounded-2xl")}
      announcement={{ text: "New: 14 theme presets and a live theme customizer.", linkLabel: "See pricing", href: "#pricing" }}
      badge={{ title: "SaaS Starter Kit", byline: "by Algorizetech", href: "#" }}
      headline={["Skip the setup.", "Ship your SaaS."]}
      description="Authentication, roles, billing, email and analytics are already built and wired to a typed API. Plug in your providers and launch."
      primaryCta={{ label: "Get Started", href: "#start" }}
      secondaryCta={{ label: "View pricing", href: "#pricing" }}
      tiles={{
        left: [
          { name: "Stripe", logo: <StripeIcon size={28} /> },
          { name: "Slack", logo: <SlackIcon /> },
          { name: "GitHub", logo: <GitHubIcon size={28} /> },
        ],
        right: [
          { name: "Google Calendar", logo: <GoogleCalendarIcon size={28} /> },
          { name: "Discord", logo: <DiscordIcon size={28} /> },
          { name: "OpenAI", logo: <OpenAIIcon size={28} /> },
        ],
      }}
    >
      <SaasHero.Card
        badge="Launch checklist"
        title="Take your first payment, end to end"
        description="Sign up, create a role, invite the team, test checkout and make a protected API call. Six steps, all in the dashboard."
        author={{ avatar: FACE("v1790158812/pexels-photo-2379004-1790158812208.jpg"), name: "You", time: "just now" }}
        count={6}
        prompt={
          <>
            Invite my team as <span className="text-primary">editors</span> and give{" "}
            <span className="text-primary">billing access</span> to the owner
          </>
        }
        avatars={AVATARS}
      />
    </SaasHero>
  );
}
