"use client";

import ClassicExample from "./range-slider-examples/classic";
import CircularExample from "./range-slider-examples/circular";
import FlightExample from "./range-slider-examples/flight";
import HistogramExample from "./range-slider-examples/histogram";
import PriceExample from "./range-slider-examples/price";
import StepsExample from "./range-slider-examples/steps";
import TileExample from "./range-slider-examples/tile";
import VolumeExample from "./range-slider-examples/volume";

export type RangeSliderDemoVariant =
  | "price"
  | "volume"
  | "steps"
  | "classic"
  | "tile"
  | "flight"
  | "circular"
  | "histogram";

/**
 * Each docs example shows one of the files in ./range-slider-examples, and its
 * Usage tab is that same file. Edit the example there, not here, so the preview
 * and the code a reader copies cannot drift apart.
 */
const EXAMPLES: Record<RangeSliderDemoVariant, React.ComponentType> = {
  price: PriceExample,
  volume: VolumeExample,
  steps: StepsExample,
  classic: ClassicExample,
  tile: TileExample,
  flight: FlightExample,
  circular: CircularExample,
  histogram: HistogramExample,
};

export default function RangeSliderDemo({ variant = "price" }: { variant?: RangeSliderDemoVariant }) {
  const Example = EXAMPLES[variant] ?? PriceExample;

  return (
    <div className="w-full">
      <div
        className={`mx-auto w-full p-4 sm:p-6 md:p-8 ${
          variant === "histogram"
            ? "max-w-2xl"
            : variant === "flight"
              ? "max-w-xl"
              : "max-w-md"
        }`}
      >
        <Example />
      </div>
    </div>
  );
}
