"use client";

import { WaitlistQueue } from "@/components/custom/blocks/WaitlistQueueBlock";
import { cn } from "@/lib/utils";
import { FACES, join } from "./waitlist-demo";

export default function WaitlistQueueDemo({
  reveal = "immediate",
  rounded = true,
}: {
  /** In the docs the section is already on screen, so play at once. */
  reveal?: "in-view" | "immediate";
  rounded?: boolean;
}) {
  return (
    <WaitlistQueue reveal={reveal} className={cn("mx-auto max-w-5xl", rounded && "rounded-[28px]")}>
      <WaitlistQueue.Heading>Great products open to a few first. Be one of them.</WaitlistQueue.Heading>
      <WaitlistQueue.Intro>
        Tidewell lets people in a batch at a time, so everyone gets a real onboarding. Sign up today and your place is reserved.
      </WaitlistQueue.Intro>
      <WaitlistQueue.Form onJoin={join} action="Notify me" shareUrl="https://tidewell.app/?ref=k7x2q" />
      <WaitlistQueue.Proof avatars={FACES}>10,000+ people waiting</WaitlistQueue.Proof>
      <WaitlistQueue.Spots claimed={1240} total={2000} />
    </WaitlistQueue>
  );
}
