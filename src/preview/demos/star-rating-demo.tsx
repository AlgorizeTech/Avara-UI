"use client";

import {
  RatingChip,
  RatingPicker,
  RatingSummary,
} from "@/components/custom/blocks/StarRatingBlock";

export type StarRatingDemoVariant = "picker" | "summary" | "chip";

export default function StarRatingDemo({
  variant = "picker",
  allowHalf = true,
  withComment = true,
}: {
  variant?: StarRatingDemoVariant;
  allowHalf?: boolean;
  withComment?: boolean;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-xl items-center justify-center p-4 sm:p-6 md:p-8">
        {variant === "picker" && (
          <RatingPicker allowHalf={allowHalf} withComment={withComment} />
        )}
        {variant === "summary" && (
          <RatingSummary rating={4.6} distribution={[1284, 402, 96, 31, 18]} />
        )}
        {variant === "chip" && <RatingChip rating={4.8} count={1284} distribution={[1284, 402, 96, 31, 18]} />}
      </div>
    </div>
  );
}
