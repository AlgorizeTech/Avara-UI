"use client";

import { OtpInput, type OtpInputProps } from "@/components/custom/blocks/OtpInputBlock";

/**
 * Every example is the card with props; the docs page passes them in. `expected`
 * stands in for the `verify` function, which cannot travel in a props query.
 */
export default function OtpInputDemo({ expected, ...props }: OtpInputProps & { expected?: string }) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-lg p-4 sm:p-6 md:p-8">
        <OtpInput {...props} verify={expected ? (code) => code === expected : undefined} />
      </div>
    </div>
  );
}
