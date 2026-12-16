"use client";

import { FAQVeloceSection } from "@/components/custom/blocks/FAQVeloceBlock";

export default function FAQVeloceDemo({
  title = "Frequently\nAsked Questions",
  ctaTitle = "Start building today!",
  ctaLabel = "Get started",
}: {
  title?: string;
  ctaTitle?: string;
  ctaLabel?: string;
}) {
  return (
    <div className="w-full">
      <FAQVeloceSection title={title} ctaTitle={ctaTitle} ctaLabel={ctaLabel} />
    </div>
  );
}
