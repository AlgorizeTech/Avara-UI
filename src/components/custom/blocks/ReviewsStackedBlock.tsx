"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import { cn } from "@/lib/utils";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { StarRating } from "@/components/custom/blocks/StarRatingBlock";
import { springLinear } from "./motion-curves";
import {
	type ReviewItem,
	DEFAULT_REVIEWS,
	ReviewsHeading,
} from "@/components/custom/ui/review-item";
import { EASE_OUT, SWAP_KEYFRAMES, useWaitSwap, type SwapMotion } from "@/components/custom/ui/review-swap";

// Stacked cards glide between slots on this spring.
const CARD_SPRING = springLinear({ stiffness: 170, damping: 22, mass: 0.8 });

const TEXT_REST = { opacity: "1", translate: "0px 0px", filter: "blur(0px)" };
const RATING_SWAP: SwapMotion = {
	rest: TEXT_REST,
	exit: { opacity: "0", translate: "0px -8px", filter: "blur(4px)" },
	duration: 250,
	easing: EASE_OUT,
};
const NAME_SWAP: SwapMotion = {
	rest: TEXT_REST,
	exit: { opacity: "0", translate: "0px -12px", filter: "blur(4px)" },
	duration: 300,
	easing: EASE_OUT,
};
const ROLE_SWAP: SwapMotion = {
	rest: TEXT_REST,
	exit: { opacity: "0", translate: "0px -10px", filter: "blur(4px)" },
	duration: 300,
	delay: 50,
	easing: EASE_OUT,
};
const QUOTE_SWAP: SwapMotion = {
	rest: TEXT_REST,
	exit: { opacity: "0", translate: "0px -14px", filter: "blur(6px)" },
	duration: 350,
	delay: 80,
	easing: EASE_OUT,
};


// ==========================================
// 3D STACKED PORTRAIT CAROUSEL VARIANT
// ==========================================
function StackedCardsCarousel({
	reviews,
	autoSlide = true,
	autoSlideInterval = 4000,
}: {
	reviews: ReviewItem[];
	autoSlide?: boolean;
	autoSlideInterval?: number;
}) {
	const [activeIndex, setActiveIndex] = useState(0);
	const [isHovered, setIsHovered] = useState(false);
	const [isSmallScreen, setIsSmallScreen] = useState(false);
	const total = reviews.length;

	// Monitor viewport width to adjust card offsets for small mobile screens
	useEffect(() => {
		const checkScreen = () => {
			if (typeof window !== "undefined") {
				setIsSmallScreen(window.innerWidth < 640);
			}
		};
		checkScreen();
		window.addEventListener("resize", checkScreen);
		return () => window.removeEventListener("resize", checkScreen);
	}, []);

	const handleNext = useCallback(() => {
		setActiveIndex((prev) => (prev + 1) % total);
	}, [total]);

	const handlePrev = useCallback(() => {
		setActiveIndex((prev) => (prev - 1 + total) % total);
	}, [total]);

	// Auto-Slide effect
	useEffect(() => {
		if (!autoSlide || isHovered || total <= 1) return;
		const timer = setInterval(() => {
			handleNext();
		}, autoSlideInterval);
		return () => clearInterval(timer);
	}, [autoSlide, autoSlideInterval, isHovered, total, handleNext]);

	const activeReview = reviews[activeIndex] || reviews[0];

	const ratingRef = useRef<HTMLDivElement>(null);
	const rating = useWaitSwap<ReviewItem, HTMLDivElement>(
		ratingRef,
		activeReview,
		activeReview.id + "-rating",
		RATING_SWAP,
	);
	const nameRef = useRef<HTMLHeadingElement>(null);
	const name = useWaitSwap<ReviewItem, HTMLHeadingElement>(
		nameRef,
		activeReview,
		activeReview.id + "-name",
		NAME_SWAP,
	);
	const roleRef = useRef<HTMLParagraphElement>(null);
	const role = useWaitSwap<ReviewItem, HTMLParagraphElement>(
		roleRef,
		activeReview,
		activeReview.id + "-role",
		ROLE_SWAP,
	);
	const quoteRef = useRef<HTMLParagraphElement>(null);
	const quote = useWaitSwap<ReviewItem, HTMLParagraphElement>(
		quoteRef,
		activeReview,
		activeReview.id + "-content",
		QUOTE_SWAP,
	);

	// Responsive peek offset distances based on screen width
	const peekDistance = isSmallScreen ? 48 : 85;
	const loopDistance = isSmallScreen ? 85 : 130;

	return (
		<div
			onMouseEnter={() => setIsHovered(true)}
			onMouseLeave={() => setIsHovered(false)}
			className="w-full max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-center py-4 sm:py-12 px-3 sm:px-6 overflow-hidden"
		>
			{/* Left Column: Synchronized 3D Cyclic Ring Stage */}
			<div
				className="lg:col-span-6 relative w-full h-[270px] xs:h-[310px] sm:h-[400px] md:h-[440px] flex items-center justify-center select-none overflow-hidden"
				style={{ perspective: "1000px" }}
			>
				{reviews.map((review, idx) => {
					// Relative offset in cyclic orbit ring
					const offset = (idx - activeIndex + total) % total;

					let xOffset: number;
					let yOffset: number;
					let rotateY = 0;
					let rotateZ = 0;
					let scale: number;
					let zIndex: number;
					let opacity: number;

					if (offset === 0) {
						// 1. Center Front Active Card
						xOffset = 0;
						yOffset = 0;
						rotateY = 0;
						rotateZ = 0;
						scale = 1.0;
						zIndex = 30;
						opacity = 1.0;
					} else if (offset === 1 || (total === 2 && offset === 1)) {
						// 2. Right Peek Card
						xOffset = peekDistance;
						yOffset = 6;
						rotateY = -14;
						rotateZ = 5;
						scale = 0.86;
						zIndex = 20;
						opacity = 0.85;
					} else if (offset === total - 1) {
						// 3. Left Peek Card
						xOffset = -peekDistance;
						yOffset = 6;
						rotateY = 14;
						rotateZ = -5;
						scale = 0.86;
						zIndex = 20;
						opacity = 0.85;
					} else if (offset === 2) {
						// 4. Looping Underneath Card (Right -> Bottom Loop)
						xOffset = loopDistance;
						yOffset = 35;
						rotateY = -22;
						rotateZ = 2;
						scale = 0.7;
						zIndex = 5;
						opacity = 0.35;
					} else if (offset === total - 2) {
						// 5. Looping Underneath Card (Left -> Bottom Loop)
						xOffset = -loopDistance;
						yOffset = 35;
						rotateY = 22;
						rotateZ = -2;
						scale = 0.7;
						zIndex = 5;
						opacity = 0.35;
					} else {
						// Off-screen hidden slot for items > 5
						xOffset = 0;
						yOffset = 50;
						scale = 0.6;
						zIndex = 0;
						opacity = 0;
					}

					return (
						<div
							key={review.id}
							style={{
								transform: `translateX(${xOffset}px) translateY(${yOffset}px) scale(${scale}) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`,
								zIndex,
								opacity,
								transition: `transform ${CARD_SPRING.duration}ms ${CARD_SPRING.easing}, opacity ${CARD_SPRING.duration}ms ${CARD_SPRING.easing}, z-index ${CARD_SPRING.duration}ms ${CARD_SPRING.easing}`,
							}}
							className="absolute w-[140px] h-[215px] xs:w-[170px] xs:h-[255px] sm:w-[230px] sm:h-[350px] md:w-[250px] md:h-[375px] rounded-[24px] sm:rounded-[28px] overflow-hidden border border-border shadow-none bg-card cursor-pointer transform-gpu"
							onClick={() => {
								if (offset === 1) handleNext();
								if (offset === total - 1) handlePrev();
							}}
						>
							<img
								src={review.avatar || "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg"}
								alt={review.name}
								className="w-full h-full object-cover rounded-[24px] sm:rounded-[28px] pointer-events-none"
							/>
						</div>
					);
				})}
			</div>

			{/* Right Column: Animated Review Content & Navigation Controls */}
			<div className="lg:col-span-6 flex flex-col justify-center items-start space-y-3 sm:space-y-4 font-sans text-left px-2 sm:px-4">
				{/* Rating Stars */}
				<div
					key={rating.shownKey}
					ref={ratingRef}
					className="flex items-center gap-1.5"
					style={{ animation: `reviews-rating-in 0.25s ${EASE_OUT} backwards` }}
				>
					<StarRating
						rating={rating.shown.rating}
						size={16}
						showText={false}
						activeColor="text-amber-500"
						inactiveColor="text-amber-500/20"
						role="img"
						aria-label={`Rated ${rating.shown.rating.toFixed(1)} out of 5`}
					/>
					<span className="text-xs font-semibold text-foreground">
						{rating.shown.rating.toFixed(1)}
					</span>
				</div>

				{/* Reviewer Info */}
				<div className="space-y-0.5 sm:space-y-1">
					<h3
						key={name.shownKey}
						ref={nameRef}
						className="text-xl xs:text-2xl sm:text-3xl md:text-4xl font-extrabold text-foreground tracking-tight"
						style={{ animation: `reviews-name-in 0.3s ${EASE_OUT} backwards` }}
					>
						{name.shown.name}
					</h3>

					<p
						key={role.shownKey}
						ref={roleRef}
						className="text-xs sm:text-base font-medium text-muted-foreground"
						style={{ animation: `reviews-role-in 0.3s ${EASE_OUT} 0.05s backwards` }}
					>
						{role.shown.role}
					</p>
				</div>

				{/* Review Quote Text */}
				<p
					key={quote.shownKey}
					ref={quoteRef}
					className="text-sm xs:text-base sm:text-lg md:text-xl text-foreground/90 leading-relaxed font-normal pt-1 sm:pt-2 pb-2 sm:pb-4 max-w-xl min-h-[90px] sm:min-h-[120px]"
					style={{ animation: `reviews-quote-in 0.35s ${EASE_OUT} 0.08s backwards` }}
				>
					"{quote.shown.content}"
				</p>

				{/* Circular Arrow Navigation Buttons */}
				<div className="flex items-center gap-3 pt-1 sm:pt-2">
					<button
						type="button"
						onClick={handlePrev}
						className="size-10 sm:size-12 rounded-full bg-primary text-primary-foreground hover:scale-105 active:scale-95 transition-all flex items-center justify-center shadow-lg cursor-pointer"
						aria-label="Previous review"
					>
						<ArrowLeft className="size-4 sm:size-5 stroke-[2.5]" />
					</button>
					<button
						type="button"
						onClick={handleNext}
						className="size-10 sm:size-12 rounded-full bg-primary text-primary-foreground hover:scale-105 active:scale-95 transition-all flex items-center justify-center shadow-lg cursor-pointer"
						aria-label="Next review"
					>
						<ArrowRight className="size-4 sm:size-5 stroke-[2.5]" />
					</button>
				</div>
			</div>
		</div>
	);
}

export interface ReviewsStackedProps {
	title?: string;
	subtitle?: string;
	reviews?: ReviewItem[];
	autoSlide?: boolean;
	/** Milliseconds between slides. */
	autoSlideInterval?: number;
	className?: string;
}

/** Portrait review cards stacked in 3D that roll forward on a spring, with arrows and autoplay. */
export function ReviewsStacked({
	title = "Loved by Tech Leaders Worldwide",
	subtitle = "See how fast-growing teams scale products with our senior engineering team.",
	reviews = DEFAULT_REVIEWS,
	autoSlide = true,
	autoSlideInterval = 4000,
	className,
}: ReviewsStackedProps) {
	return (
		<section
			className={cn(
				"relative w-full bg-background text-foreground py-12 sm:py-20 px-4 overflow-hidden border-y border-border transition-colors duration-300",
				className,
			)}>
			<style>{`${SWAP_KEYFRAMES}`}</style>

			<ReviewsHeading title={title} subtitle={subtitle} />

			<StackedCardsCarousel
				reviews={reviews}
				autoSlide={autoSlide}
				autoSlideInterval={autoSlideInterval}
			/>
		</section>
	);
}

export type { ReviewItem } from "@/components/custom/ui/review-item";
