"use client";

import { useState } from "react";

import {
  HistogramRangeSlider,
  type HistogramRangeValue,
} from "@/components/custom/blocks/HistogramRangeSliderBlock";

export default function HistogramPriceRange() {
  const [range, setRange] = useState<HistogramRangeValue>([20, 250]);

  return (
    <HistogramRangeSlider
      title="See what's in your price range"
      subtitle="Trip price, includes all fees"
      min={20}
      max={250}
      step={1}
      value={range}
      onValueChange={setRange}
      totalPlaces={72}
    />
  );
}
