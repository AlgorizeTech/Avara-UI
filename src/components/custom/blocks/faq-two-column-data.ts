// Sample data and item shape for FAQTwoColumn. Text only: no photo fields.

export interface TwoColumnFAQItem {
  id: string;
  question: string;
  answer: string;
  category?: string;
}

export const TWO_COLUMN_FAQ_ITEMS: TwoColumnFAQItem[] = [
  {
    id: "installation",
    category: "CLI & Setup",
    question: "How do I install and use components in my project?",
    answer:
      "Installing components takes seconds using the official shadcn CLI. The code drops straight into your repository as pure TypeScript and Tailwind CSS — with zero third-party wrapper dependencies or build configuration headaches.",
  },
  {
    id: "theming",
    category: "Tailwind & Theming",
    question: "Can I customize the colors, dark mode, and border radiuses?",
    answer:
      "Yes, absolutely. All components are architected around standard Tailwind CSS variables and OKLCH design tokens. Modifying your primary color, font family, or container radius automatically updates every component across both light and dark themes.",
  },
  {
    id: "licensing",
    category: "MIT Licensing",
    question: "Is Docs UI free to use for commercial client projects and SaaS?",
    answer:
      "Docs UI is 100% free and open-source under the permissive MIT license. You can use it in personal side projects, client portals, venture-backed SaaS applications, or commercial products with zero royalty fees or attribution requirements.",
  },
  {
    id: "performance",
    category: "Performance & FPS",
    question: "How do you achieve 60fps animations with zero layout shift?",
    answer:
      "Our motion components rely exclusively on GPU-accelerated CSS properties (translate3d, scale, opacity) and spring curves rendered as native CSS easing. We avoid animating height or layout reflow properties whenever possible, guaranteeing zero CLS and a 100% Lighthouse score.",
  },
];
