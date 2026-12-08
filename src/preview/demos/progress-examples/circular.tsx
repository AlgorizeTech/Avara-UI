"use client";

import { CircularProgress } from "@/components/custom/blocks/ProgressBlock";

export default function CircularRings() {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-xl flex-wrap items-center justify-center gap-8 p-4 sm:gap-12 sm:p-6 md:p-8">
        {/* The default readout: the percentage, counted up in step with the arc. */}
        <CircularProgress value={68} variant="glow" circleSize={132} tooltip />

        {/* Children replace the readout. A function child gets the counting value. */}
        <CircularProgress value={68} barSize="lg" circleSize={148} tooltip>
          {(shown) => (
            <>
              <span className="text-3xl font-semibold tabular-nums">{shown}</span>
              <span className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                of 100 credits
              </span>
            </>
          )}
        </CircularProgress>
      </div>
    </div>
  );
}
