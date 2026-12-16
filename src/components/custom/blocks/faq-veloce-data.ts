// Sample data and item shape for FAQVeloceSection. Kept out of the component
// file so it stays a components-only module (React Fast Refresh).

import type { ReactNode } from "react";

export interface VeloceFAQItem {
  id: string;
  question: string;
  answer: ReactNode;
}

export const VELOCE_FAQ_ITEMS: VeloceFAQItem[] = [
  {
    id: "build",
    question: "What can we build with Veloce?",
    answer:
      "Veloce brings campaign analytics, revenue forecasting, workflow automation and team planning together in one platform.",
  },
  {
    id: "support",
    question: "How do I reach the support team?",
    answer:
      "Our specialists are online Monday to Friday, 9am to 6pm UTC. Write to hello@veloce.com, and for urgent matters call +1 (415) 890-0000.",
  },
  {
    id: "why",
    question: "Why do teams choose Veloce?",
    answer:
      "Fast, intuitive design paired with real-time data pipelines, so teams launch quicker and measure impact without complex setup.",
  },
  {
    id: "onboarding",
    question: "Do you offer onboarding and migration help?",
    answer:
      "Yes. Every plan includes guided onboarding, template setup and dedicated migration support to get your team running smoothly.",
  },
  {
    id: "start",
    question: "How quickly can our team get started?",
    answer:
      "You can spin up a workspace in under two minutes, or book a short walkthrough with our solutions team for a custom setup.",
  },
];
