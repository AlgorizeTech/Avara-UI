"use client";

import { cn } from "@/lib/utils";
import {
	type ReviewItem,
	DEFAULT_REVIEWS,
	ReviewCard,
	ReviewsHeading,
} from "@/components/custom/ui/review-item";


// ==========================================
// 4-COLUMN VERTICAL MARQUEE VARIANT
// ==========================================
function FourColumnMarqueeReviews({
	reviews,
	speed = 100,
}: {
	reviews: ReviewItem[];
	speed?: number;
}) {
	const col1 = [...reviews, ...reviews];
	const col2 = [...reviews.slice(1), ...reviews, ...reviews.slice(0, 1)];
	const col3 = [...reviews.slice(2), ...reviews, ...reviews.slice(0, 2)];
	const col4 = [...reviews.slice(3), ...reviews, ...reviews.slice(0, 3)];

	const speedStr = `${speed}s`;

	const columns = [
		{ items: col1, dir: "up", speed: speedStr, visibility: "flex" },
		{ items: col2, dir: "down", speed: speedStr, visibility: "flex" },
		{ items: col3, dir: "up", speed: speedStr, visibility: "hidden lg:flex" },
		{ items: col4, dir: "down", speed: speedStr, visibility: "hidden xl:flex" },
	];

	return (
		<div className="relative w-full max-w-7xl mx-auto px-2 sm:px-4">
			{/* MOBILE VIEW (< sm): 4 Horizontal Left & Right Scrolling Marquee Rows */}
			<div className="block sm:hidden relative w-full overflow-hidden space-y-3 py-2">
				{/* Left & Right Horizontal Fade Masks */}
				<div className="pointer-events-none absolute inset-y-0 left-0 w-12 bg-gradient-to-r from-background to-transparent z-20" />
				<div className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-background to-transparent z-20" />

				{/* Row 1 (Col 1): Scrolls Left */}
				<div className="overflow-hidden w-full">
					<div className="flex gap-3 w-max reviews-hmarquee-left">
						{[...col1, ...col1].map((review, idx) => (
							<ReviewCard key={`m1-${review.id}-${idx}`} review={review} className="w-[260px] shrink-0" />
						))}
					</div>
				</div>

				{/* Row 2 (Col 2): Scrolls Right */}
				<div className="overflow-hidden w-full">
					<div className="flex gap-3 w-max reviews-hmarquee-right">
						{[...col2, ...col2].map((review, idx) => (
							<ReviewCard key={`m2-${review.id}-${idx}`} review={review} className="w-[260px] shrink-0" />
						))}
					</div>
				</div>

				{/* Row 3 (Col 3): Scrolls Left */}
				<div className="overflow-hidden w-full">
					<div className="flex gap-3 w-max reviews-hmarquee-left">
						{[...col3, ...col3].map((review, idx) => (
							<ReviewCard key={`m3-${review.id}-${idx}`} review={review} className="w-[260px] shrink-0" />
						))}
					</div>
				</div>

				{/* Row 4 (Col 4): Scrolls Right */}
				<div className="overflow-hidden w-full">
					<div className="flex gap-3 w-max reviews-hmarquee-right">
						{[...col4, ...col4].map((review, idx) => (
							<ReviewCard key={`m4-${review.id}-${idx}`} review={review} className="w-[260px] shrink-0" />
						))}
					</div>
				</div>
			</div>

			{/* TABLET (md: 2 columns), LARGE DESKTOP (lg: 3 columns), EXTRA LARGE (xl: 4 columns) */}
			<div className="hidden sm:block relative">
				{/* Top & Bottom Ambient Fade Masks */}
				<div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background via-background/80 to-transparent z-20" />
				<div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-background via-background/80 to-transparent z-20" />

				{/* Responsive Grid: 2 cols on md/sm, 3 cols on lg, 4 cols on xl */}
				<div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 h-[580px] sm:h-[680px] overflow-hidden relative">
					{columns.map((col, colIdx) => (
						<div
							key={colIdx}
							className={cn("relative h-full overflow-hidden flex flex-col", col.visibility)}
						>
							<div
								className={cn(
									"flex flex-col gap-4 sm:gap-5 shrink-0",
									col.dir === "up"
										? "reviews-vmarquee-up"
										: "reviews-vmarquee-down"
								)}
								style={{
									animationDuration: col.speed,
								}}
							>
								{[...col.items, ...col.items].map((review, idx) => (
									<ReviewCard
										key={`${review.id}-${colIdx}-${idx}`}
										review={review}
									/>
								))}
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}

export interface ReviewsMarqueeProps {
	title?: string;
	subtitle?: string;
	reviews?: ReviewItem[];
	/** Seconds for one full loop of the columns. */
	marqueeSpeed?: number;
	className?: string;
}

/** Four columns of review cards that scroll in alternating directions and pause on hover. */
export function ReviewsMarquee({
	title = "Loved by Tech Leaders Worldwide",
	subtitle = "See how fast-growing teams scale products with our senior engineering team.",
	reviews = DEFAULT_REVIEWS,
	marqueeSpeed = 100,
	className,
}: ReviewsMarqueeProps) {
	return (
		<section
			className={cn(
				"relative w-full bg-background text-foreground py-12 sm:py-20 px-4 overflow-hidden border-y border-border transition-colors duration-300",
				className,
			)}>
			{/* Self-contained marquee animation styles */}
			<style>{`
				@keyframes reviews-marquee-scroll {
					from { transform: translateX(0); }
					to   { transform: translateX(-50%); }
				}
				@keyframes reviews-marquee-left-scroll {
					from { transform: translateX(0); }
					to   { transform: translateX(-50%); }
				}
				@keyframes reviews-marquee-right-scroll {
					from { transform: translateX(-50%); }
					to   { transform: translateX(0); }
				}
				@keyframes reviews-vmarquee-up-scroll {
					from { transform: translateY(0); }
					to   { transform: translateY(-50%); }
				}
				@keyframes reviews-vmarquee-down-scroll {
					from { transform: translateY(-50%); }
					to   { transform: translateY(0); }
				}
				.reviews-marquee-track {
					animation: reviews-marquee-scroll ${marqueeSpeed}s linear infinite;
				}
				.reviews-hmarquee-left {
					animation: reviews-marquee-left-scroll ${marqueeSpeed}s linear infinite;
				}
				.reviews-hmarquee-right {
					animation: reviews-marquee-right-scroll ${marqueeSpeed}s linear infinite;
				}
				.reviews-vmarquee-up {
					animation: reviews-vmarquee-up-scroll linear infinite;
				}
				.reviews-vmarquee-down {
					animation: reviews-vmarquee-down-scroll linear infinite;
				}
				.reviews-marquee-track:hover,
				.reviews-hmarquee-left:hover,
				.reviews-hmarquee-right:hover,
				.reviews-vmarquee-up:hover,
				.reviews-vmarquee-down:hover {
					animation-play-state: paused;
				}
			`}</style>

			<ReviewsHeading title={title} subtitle={subtitle} />

			<FourColumnMarqueeReviews reviews={reviews} speed={marqueeSpeed} />
		</section>
	);
}

export type { ReviewItem } from "@/components/custom/ui/review-item";
