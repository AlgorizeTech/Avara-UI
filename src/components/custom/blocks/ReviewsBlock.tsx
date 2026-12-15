"use client";

/**
 * @deprecated Reviews is now five separate registry items, one per layout:
 * reviews-marquee, reviews-stacked, reviews-logo-carousel, reviews-loom and
 * reviews-switcher. This file keeps `ReviewsBlock` and its `variant` values
 * (including both switcher spellings) working for one release by rendering
 * the matching item. Import from the per-layout files in new code.
 */
import type { ReviewItem } from "@/components/custom/ui/review-item";
import { ReviewsLogoCarousel } from "./ReviewsLogoCarouselBlock";
import { ReviewsLoom } from "./ReviewsLoomBlock";
import { ReviewsMarquee } from "./ReviewsMarqueeBlock";
import { ReviewsStacked } from "./ReviewsStackedBlock";
import { ReviewsSwitcher } from "./ReviewsSwitcherBlock";

export type { ReviewItem };
export { ReviewsLogoCarousel, type ReviewsLogoCarouselProps } from "./ReviewsLogoCarouselBlock";
export { ReviewsLoom, type ReviewsLoomProps } from "./ReviewsLoomBlock";
export { ReviewsMarquee, type ReviewsMarqueeProps } from "./ReviewsMarqueeBlock";
export { ReviewsStacked, type ReviewsStackedProps } from "./ReviewsStackedBlock";
export { ReviewsSwitcher, type ReviewsSwitcherProps } from "./ReviewsSwitcherBlock";

export type ReviewsVariant =
	| "up-down-vertical-marquee"
	| "stacked-carousel"
	| "logo-carousel"
	| "testimonial-loom"
	| "interactive-testimonial-switcher"
	| "testimonial-switcher";

export interface ReviewsProps {
	variant?: ReviewsVariant;
	title?: string;
	subtitle?: string;
	reviews?: ReviewItem[];
	autoSlide?: boolean;
	autoSlideInterval?: number;
	marqueeSpeed?: number;
	className?: string;
}

/** @deprecated Use the item for the layout you need (see the file comment). */
export function ReviewsBlock({
	variant = "up-down-vertical-marquee",
	title,
	subtitle,
	reviews,
	autoSlide,
	autoSlideInterval,
	marqueeSpeed,
	className,
}: ReviewsProps) {
	switch (variant) {
		case "interactive-testimonial-switcher":
		case "testimonial-switcher":
			return <ReviewsSwitcher title={title} subtitle={subtitle} reviews={reviews} className={className} />;
		case "testimonial-loom":
			return (
				<ReviewsLoom
					reviews={reviews}
					autoSlide={autoSlide}
					marqueeSpeed={marqueeSpeed}
					className={className}
				/>
			);
		case "logo-carousel":
			return (
				<ReviewsLogoCarousel
					title={title}
					subtitle={subtitle}
					reviews={reviews}
					marqueeSpeed={marqueeSpeed}
					className={className}
				/>
			);
		case "stacked-carousel":
			return (
				<ReviewsStacked
					title={title}
					subtitle={subtitle}
					reviews={reviews}
					autoSlide={autoSlide}
					autoSlideInterval={autoSlideInterval}
					className={className}
				/>
			);
		default:
			return (
				<ReviewsMarquee
					title={title}
					subtitle={subtitle}
					reviews={reviews}
					marqueeSpeed={marqueeSpeed}
					className={className}
				/>
			);
	}
}

export default ReviewsBlock;
