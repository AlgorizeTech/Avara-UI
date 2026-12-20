"use client";

import {
  DiscordIcon,
  FigmaIcon,
  InstagramIcon,
  TikTokIcon,
  WaitlistEclipse,
} from "@/components/custom/blocks/WaitlistEclipseBlock";

// Stand-in for your API: POST the address to your own endpoint and return the
// reader's place in line (or nothing). Throw an Error to show its message.
async function join(email: string): Promise<number> {
  await new Promise((resolve) => setTimeout(resolve, 900));
  if (!email.includes("@")) throw new Error("We couldn't add that address. Please retry.");
  return 2341;
}

export default function WaitlistEclipseDemo() {
  return (
    <WaitlistEclipse
      reveal="immediate"
      badge={
        <>
          <FigmaIcon className="h-4 w-auto" />
          Waitlist
        </>
      }
      title="Coming soon!"
      heading="Join our waitlist"
      description="Sign up for our newsletter to receive the latest updates and insights straight to your inbox."
      placeholder="Enter email"
      action="Join waitlist"
      onJoin={join}
      socials={[
        { label: "Instagram", href: "https://instagram.com", icon: <InstagramIcon /> },
        { label: "Discord", href: "https://discord.com", icon: <DiscordIcon /> },
        { label: "TikTok", href: "https://tiktok.com", icon: <TikTokIcon /> },
      ]}
    />
  );
}
