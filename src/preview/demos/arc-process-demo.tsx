"use client";

import React from "react";
import {
  CompassIcon,
  CpuIcon,
  PaletteIcon,
  RocketIcon,
  ShieldCheckIcon,
} from "@/components/custom/ui/animated-icons";
import { ArcProcess, type ArcProcessStep } from "@/components/custom/blocks/ArcProcessBlock";
import { isDefaultAccent, resolveAccent } from "@/lib/accent";

const STEPS: ArcProcessStep[] = [
  {
    id: "discovery",
    stepNumber: "01",
    title: "Discovery & Strategic Roadmap",
    description:
      "We map your roadmap, dissect core user journeys and align on architecture before a single line of code is written.",
    icon: CompassIcon,
    meta: "Week 1",
  },
  {
    id: "prototype",
    stepNumber: "02",
    title: "Rapid Prototyping & Iteration",
    description:
      "Clickable prototypes let you test assumptions early and refine the experience with real feedback from real users.",
    icon: PaletteIcon,
    meta: "Weeks 2 to 3",
  },
  {
    id: "build",
    stepNumber: "03",
    title: "Full-Stack Agile Engineering",
    description:
      "Type-safe, modular builds shipped in weekly increments, with a staging link you can open after every sprint.",
    icon: CpuIcon,
    meta: "Weeks 4 to 8",
  },
  {
    id: "qa",
    stepNumber: "04",
    title: "Automated QA & Security Audit",
    description:
      "End-to-end tests, accessibility checks and performance budgets guard every release against regressions.",
    icon: ShieldCheckIcon,
    meta: "Week 9",
  },
  {
    id: "launch",
    stepNumber: "05",
    title: "Launch & Continuous Delivery",
    description:
      "Zero-downtime deploys with live telemetry, alerting and a 30-day support window after go-live.",
    icon: RocketIcon,
    meta: "Week 10",
  },
];

export default function ArcProcessDemo({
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
    <ArcProcess
      highlightShape={highlightShape}
      badgeText="How we work"
      title="From first call to launch day in ten weeks"
      highlightWord="ten weeks"
      subtitle="A fixed, transparent process: you always know what ships next."
      steps={STEPS}
      themeColor={accent}
    />
  );
}
