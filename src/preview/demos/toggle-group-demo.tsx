"use client";

import {
  ToggleGroup,
  ToggleGroupItem,
  type ToggleGroupSize,
} from "@/components/custom/blocks/ToggleGroupBlock";
import { BrandMark } from "@/components/custom/ui/brand-marks";
import { useState } from "react";
import { toBlockColor } from "@/lib/accent";

export default function ToggleGroupDemo({
  size = "md",
  color: pickedColor = "primary",
  example = "segmented",
}: {
  size?: ToggleGroupSize;
  color?: string;
  example?: "segmented" | "solid" | "chips" | "payment" | "sizes" | "multiple" | "disabled";
}) {
  const color = toBlockColor(pickedColor);
  const [plan, setPlan] = useState("pro");
  const [billing, setBilling] = useState("yearly");
  const [stack, setStack] = useState<string[]>(["react", "typescript"]);
  const [card, setCard] = useState("visa");
  const [level, setLevel] = useState("md");
  const [tags, setTags] = useState<string[]>(["free"]);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <div className="flex min-h-[200px] items-center justify-center rounded-[1.75rem] bg-card p-4 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:p-8 dark:ring-border/60">
          {example === "segmented" && (
            <ToggleGroup type="single" size={size} value={plan} onValueChange={setPlan} aria-label="Plan">
              <ToggleGroupItem value="starter">
                <BrandMark name="starter" />
                Starter
              </ToggleGroupItem>
              <ToggleGroupItem value="pro">
                <BrandMark name="pro" />
                Pro
              </ToggleGroupItem>
              <ToggleGroupItem value="team">
                <BrandMark name="team" />
                Team
              </ToggleGroupItem>
            </ToggleGroup>
          )}

          {example === "solid" && (
            <ToggleGroup
              type="single"
              variant="solid"
              color={color}
              size={size}
              value={billing}
              onValueChange={setBilling}
              aria-label="Billing period"
            >
              <ToggleGroupItem value="monthly">Monthly</ToggleGroupItem>
              <ToggleGroupItem value="yearly">Yearly · save 20%</ToggleGroupItem>
            </ToggleGroup>
          )}

          {example === "chips" && (
            <ToggleGroup
              type="multiple"
              variant="chips"
              color={color}
              size={size}
              value={stack}
              onValueChange={setStack}
              aria-label="Tech stack"
              className="justify-center"
            >
              <ToggleGroupItem value="react">
                <BrandMark name="react" />
                React
              </ToggleGroupItem>
              <ToggleGroupItem value="nextjs">
                <BrandMark name="nextjs" />
                Next.js
              </ToggleGroupItem>
              <ToggleGroupItem value="vite">
                <BrandMark name="vite" />
                Vite
              </ToggleGroupItem>
              <ToggleGroupItem value="vue">
                <BrandMark name="vue" />
                Vue
              </ToggleGroupItem>
              <ToggleGroupItem value="typescript">
                <BrandMark name="typescript" />
                TypeScript
              </ToggleGroupItem>
              <ToggleGroupItem value="tailwind">
                <BrandMark name="tailwind" />
                Tailwind
              </ToggleGroupItem>
            </ToggleGroup>
          )}

          {example === "payment" && (
            <ToggleGroup
              type="single"
              variant="chips"
              color={color}
              size={size}
              value={card}
              onValueChange={setCard}
              aria-label="Payment method"
              className="justify-center"
            >
              <ToggleGroupItem value="visa">
                <BrandMark name="visa" />
                Visa
              </ToggleGroupItem>
              <ToggleGroupItem value="mastercard">
                <BrandMark name="mastercard" />
                Mastercard
              </ToggleGroupItem>
              <ToggleGroupItem value="paypal">
                <BrandMark name="paypal" />
                PayPal
              </ToggleGroupItem>
              <ToggleGroupItem value="bank">
                <BrandMark name="bank" />
                Bank
              </ToggleGroupItem>
            </ToggleGroup>
          )}

          {example === "sizes" && (
            <div className="flex flex-col items-center gap-4">
              {(["sm", "md", "lg"] as const).map((s) => (
                <ToggleGroup key={s} size={s} value={level} onValueChange={setLevel} aria-label={`Size ${s}`}>
                  <ToggleGroupItem value="sm">Small</ToggleGroupItem>
                  <ToggleGroupItem value="md">Medium</ToggleGroupItem>
                  <ToggleGroupItem value="lg">Large</ToggleGroupItem>
                </ToggleGroup>
              ))}
            </div>
          )}

          {example === "multiple" && (
            <ToggleGroup type="multiple" size={size} value={tags} onValueChange={setTags} aria-label="Plan filters">
              <ToggleGroupItem value="free">Free</ToggleGroupItem>
              <ToggleGroupItem value="paid">Paid</ToggleGroupItem>
              <ToggleGroupItem value="beta">Beta</ToggleGroupItem>
            </ToggleGroup>
          )}

          {example === "disabled" && (
            <ToggleGroup type="single" size={size} defaultValue="pro" disabled aria-label="Plan (locked)">
              <ToggleGroupItem value="starter">
                <BrandMark name="starter" />
                Starter
              </ToggleGroupItem>
              <ToggleGroupItem value="pro">
                <BrandMark name="pro" />
                Pro
              </ToggleGroupItem>
              <ToggleGroupItem value="team">
                <BrandMark name="team" />
                Team
              </ToggleGroupItem>
            </ToggleGroup>
          )}
        </div>
      </div>
    </div>
  );
}
