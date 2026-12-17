"use client";

import { Hexagon, Layers, Orbit, Sparkles, Waves, Zap } from "lucide-react";
import { NewsletterCrowd, type NewsletterCrowdProps } from "@/components/custom/blocks/NewsletterCrowdBlock";

// Photo by Pexels, free to use. Any studio group shot on a white ground works.
const CROWD = "https://images.pexels.com/photos/8770952/pexels-photo-8770952.jpeg?auto=compress&cs=tinysrgb&w=1200";

const LOGOS = [
  { name: "Fernway", mark: <Hexagon /> },
  { name: "Quillo", mark: <Orbit /> },
  { name: "Brightpath", mark: <Waves /> },
  { name: "Northkite", mark: <Sparkles /> },
  { name: "Layerly", mark: <Layers /> },
  { name: "Voltra", mark: <Zap /> },
];

export default function NewsletterCrowdDemo(props: Partial<NewsletterCrowdProps>) {
  return (
    <NewsletterCrowd
      image={CROWD}
      imageAlt="A group of smiling readers reaching toward the camera"
      logos={LOGOS}
      // Resolve to show the thank-you; throw an Error to show its message.
      onSubscribe={() => new Promise<void>((resolve) => setTimeout(resolve, 900))}
      {...props}
    />
  );
}
