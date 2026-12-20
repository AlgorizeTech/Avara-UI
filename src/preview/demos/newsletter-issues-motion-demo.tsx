"use client";

import { NewsletterIssues } from "@/components/custom/blocks/motion/NewsletterIssuesBlock";
import { cn } from "@/lib/utils";
import { FACES, ISSUES } from "./newsletter-demo";

export default function NewsletterIssuesMotionDemo({
  reveal = "immediate",
  rounded = true,
}: {
  /** In the docs the section is already on screen, so play at once. */
  reveal?: "in-view" | "immediate";
  rounded?: boolean;
}) {
  const subscribe = () => new Promise<void>((resolve) => setTimeout(resolve, 900));
  const frame = cn("max-w-5xl", rounded && "rounded-[28px]");

  return (
    <NewsletterIssues reveal={reveal} className={cn(frame, rounded && "border border-border")}>
      <NewsletterIssues.Heading>Notes on building with care</NewsletterIssues.Heading>
      <NewsletterIssues.Intro>
        Writing on product, craft and the little choices that add up over time. Try the newest one before you commit.
      </NewsletterIssues.Intro>
      <NewsletterIssues.Form onSubscribe={subscribe} action="Subscribe" />
      <NewsletterIssues.Proof avatars={FACES}>24,000 readers and counting</NewsletterIssues.Proof>
      <NewsletterIssues.Issues items={ISSUES} />
    </NewsletterIssues>
  );
}
