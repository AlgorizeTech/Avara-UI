"use client";

import { Countdown, type CountdownProps } from "@/components/custom/blocks/CountdownBlock";

export default function CountdownDemo({
  variant = "default",
  color = "primary",
}: Pick<CountdownProps, "variant" | "color">) {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-xl items-center justify-center p-4 sm:p-6 md:p-8">
        <Countdown
          key={`${variant}-${color}`}
          variant={variant}
          color={color}
          label={variant === "slide" ? "Launches in" : "Next Product Launch"}
        />
      </div>
    </div>
  );
}
