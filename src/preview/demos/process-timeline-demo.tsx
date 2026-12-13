"use client";

import React from "react";
import {
  CodeIcon,
  PaletteIcon,
  RocketIcon,
  ShieldCheckIcon,
  UsersIcon,
} from "@/components/custom/ui/animated-icons";
import {
  ProcessTimeline,
  type ProcessTimelineStep,
} from "@/components/custom/blocks/ProcessTimelineBlock";
import { isDefaultAccent, resolveAccent } from "@/lib/accent";

const STEPS: ProcessTimelineStep[] = [
  {
    id: "kickoff",
    stepNumber: "01",
    title: "Kickoff workshop",
    description: "A 90-minute call to agree goals, audience and what success looks like in numbers.",
    icon: UsersIcon,
    meta: "Day 1",
    points: ["Shared project brief", "Fixed scope and budget", "A named point of contact"],
  },
  {
    id: "design",
    stepNumber: "02",
    title: "Design sprint",
    description: "Wireframes first, then a clickable prototype in your brand, reviewed with you twice.",
    icon: PaletteIcon,
    meta: "Week 1 to 2",
    points: ["Clickable Figma prototype", "Design tokens and components"],
  },
  {
    id: "build",
    stepNumber: "03",
    title: "Build in the open",
    description: "Weekly releases to a private staging URL. Comment on any page and we fix it in the next cycle.",
    icon: CodeIcon,
    meta: "Week 3 to 6",
    points: ["Weekly staging releases", "Next.js, TypeScript and Tailwind", "CMS your team can edit"],
  },
  {
    id: "qa",
    stepNumber: "04",
    title: "Quality and security pass",
    description: "Accessibility, performance and security checks run on every page before anything goes live.",
    icon: ShieldCheckIcon,
    meta: "Week 7",
    points: ["Lighthouse 95+ on every page", "WCAG 2.2 AA review"],
  },
  {
    id: "launch",
    stepNumber: "05",
    title: "Launch and support",
    description: "We handle DNS, redirects and monitoring, then stay on call for 30 days after go-live.",
    icon: RocketIcon,
    meta: "Week 8",
    points: ["Zero-downtime cutover", "30 days of included support"],
  },
];

export default function ProcessTimelineDemo({
  highlightShape = "ribbon",
  themeColor,
  color,
}: {
  highlightShape?: "ribbon" | "wave" | "double" | "curve";
  themeColor?: string;
  color?: string;
}) {
  const chosen = color || themeColor;
  const accent = isDefaultAccent(chosen) ? undefined : (resolveAccent(chosen) ?? chosen);

  return (
    <ProcessTimeline
      badgeText="Our process"
      title="From signed brief to live site in eight weeks"
      highlightWord="eight weeks"
      highlightShape={highlightShape}
      subtitle="Five clear stages. You see progress every week and approve each one before we move on."
      steps={STEPS}
      themeColor={accent}
    />
  );
}
