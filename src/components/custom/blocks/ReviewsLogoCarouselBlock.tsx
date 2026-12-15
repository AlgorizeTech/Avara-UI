"use client";

import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { Star, ArrowLeft, ArrowRight } from "lucide-react";
import {
	type ReviewItem,
	DEFAULT_REVIEWS,
} from "@/components/custom/ui/review-item";
import { EXPO_OUT, SWAP_KEYFRAMES, useWaitSwap, type SwapMotion } from "@/components/custom/ui/review-swap";

const LOGO_QUOTE_SWAP: SwapMotion = {
	rest: { opacity: "1", translate: "0px 0px" },
	exit: { opacity: "0", translate: "0px -16px" },
	duration: 400,
	easing: EXPO_OUT,
};
const LOGO_IMAGE_SWAP: SwapMotion = {
	rest: { opacity: "1", scale: "1" },
	exit: { opacity: "0", scale: "0.95" },
	duration: 450,
	easing: EXPO_OUT,
};


// ==========================================
// LOGO TAB TESTIMONIAL CAROUSEL VARIANT
// ==========================================
function LogoCarouselVariant({
	reviews,
	title = "Loved by teams building what's next",
	subtitle = "Hear how founders are using our platform to save time, simplify their workflow, and grow their business.",
}: {
	reviews: ReviewItem[];
	title?: string;
	subtitle?: string;
}) {
	const [activeIndex, setActiveIndex] = useState(0);

	const items = reviews.length > 0 ? reviews : DEFAULT_REVIEWS;
	const activeItem = items[activeIndex] || items[0];

	const quoteRef = useRef<HTMLDivElement>(null);
	const quote = useWaitSwap<ReviewItem, HTMLDivElement>(
		quoteRef,
		activeItem,
		String(activeItem.id || activeIndex),
		LOGO_QUOTE_SWAP,
	);
	const portraitRef = useRef<HTMLImageElement>(null);
	const portrait = useWaitSwap<ReviewItem, HTMLImageElement>(
		portraitRef,
		activeItem,
		String(activeItem.id || activeIndex),
		LOGO_IMAGE_SWAP,
	);

	const handlePrev = () => {
		setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
	};

	const handleNext = () => {
		setActiveIndex((prev) => (prev + 1) % items.length);
	};

	const handleSelect = (idx: number) => {
		setActiveIndex(idx);
	};

	return (
		<div className="w-full max-w-5xl mx-auto py-8 px-4 flex flex-col items-center">
			{/* Top Header Badge & Titles */}
			{(title || subtitle) && (
				<div className="relative z-20 w-full mx-auto text-center space-y-3 mb-8 sm:mb-10 flex flex-col items-center">
					<div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-semibold uppercase tracking-wider">
						<Star className="size-3.5 fill-primary text-primary" /> Client Testimonials
					</div>
					{title && (
						<h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-foreground leading-tight">
							{title}
						</h2>
					)}
					{subtitle && (
						<p className="text-xs sm:text-base text-muted-foreground w-[90%] max-w-5xl mx-auto leading-relaxed">
							{subtitle}
						</p>
					)}
				</div>
			)}

			{/* Company Logos Row (Independent Infinite Marquee) */}
			<div className="w-full overflow-hidden relative py-4 mb-6 group">
				<div className="pointer-events-none absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-background to-transparent z-10" />
				<div className="pointer-events-none absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-background to-transparent z-10" />

				<div className="flex w-max gap-8 sm:gap-14 reviews-hmarquee-left group-hover:[animation-play-state:paused]">
					{[...items, ...items, ...items, ...items].map((item, idx) => {
						return (
							<div
								key={`${item.id || idx}-${idx}`}
								className="flex items-center gap-2.5 px-4 py-2 rounded-xl select-none shrink-0 opacity-60 hover:opacity-100 transition-opacity duration-300 text-muted-foreground hover:text-foreground"
							>
								{item.logo ? (
									<div className="size-6 shrink-0 flex items-center justify-center">
										{item.logo}
									</div>
								) : (
									<div className="size-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-semibold">
										{item.company ? item.company.charAt(0) : item.name.charAt(0)}
									</div>
								)}
								<span className="text-sm sm:text-base tracking-tight font-semibold">
									{item.company || item.name}
								</span>
							</div>
						);
					})}
				</div>
			</div>

			{/* Pagination Indicator Dots */}
			<div className="flex items-center justify-center gap-2 mb-8">
				{items.map((_, idx) => (
					<button
						key={idx}
						type="button"
						onClick={() => handleSelect(idx)}
						aria-label={`Go to slide ${idx + 1}`}
						className={cn(
							"h-2 rounded-full transition-all duration-300 cursor-pointer",
							idx === activeIndex
								? "w-8 bg-primary shadow-sm"
								: "w-2 bg-muted-foreground/30 hover:bg-muted-foreground/50"
						)}
					/>
				))}
			</div>

			{/* Split Testimonial Card (White Background, Zero Shadow) */}
			<div className="w-full max-w-4xl rounded-2xl border border-border/80 bg-background dark:bg-card text-foreground shadow-none overflow-hidden grid grid-cols-1 md:grid-cols-12 transition-all duration-300">
				{/* Quote & Author Info (Left Column) */}
				<div className="md:col-span-7 p-8 sm:p-12 flex flex-col justify-between space-y-6 overflow-hidden">
					<div
						key={quote.shownKey}
						ref={quoteRef}
						className="space-y-6"
						style={{ animation: `reviews-logo-quote-in 0.4s ${EXPO_OUT} backwards` }}
					>
							<p className="text-lg sm:text-2xl font-medium text-foreground leading-relaxed tracking-tight">
								{(() => {
									const quoteText = quote.shown.content.startsWith('"')
										? quote.shown.content
										: `"${quote.shown.content}"`;
									const words = quoteText.split(" ");
									let globalCharIdx = 0;
									return (
										<span className="inline">
											{words.map((word, wordIdx) => {
												const chars = word.split("");
												const wordNode = (
													<span key={wordIdx} className="inline-block whitespace-nowrap mr-[0.25em]">
														{chars.map((char) => {
															const idx = globalCharIdx++;
															return (
																<span
																	key={idx}
																	className="inline-block text-muted-foreground/30 animate-[typo-color-reveal_0.6s_cubic-bezier(0.16,1,0.3,1)_both]"
																	style={{
																		animationDelay: `${idx * 14}ms`,
																	}}
																>
																	{char}
																</span>
															);
														})}
													</span>
												);
												globalCharIdx++;
												return wordNode;
											})}
										</span>
									);
								})()}
							</p>

							<div className="pt-4 border-t border-border/40">
								<h3 className="text-lg sm:text-xl font-semibold font-serif text-foreground">
									{quote.shown.name}
								</h3>
								<p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
									{quote.shown.role}
									{quote.shown.company ? `, ${quote.shown.company}` : ""}
								</p>
							</div>
					</div>
				</div>

				{/* Author Portrait Image (Right Column with 4px Padding) */}
				<div className="md:col-span-5 relative min-h-[280px] sm:min-h-[360px] p-1 sm:p-1.5">
					<div className="relative w-full h-full rounded-xl sm:rounded-2xl overflow-hidden bg-muted/20">
						<img
							key={portrait.shownKey}
							ref={portraitRef}
							src={
								portrait.shown.avatar ||
								"https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg"
							}
							alt={portrait.shown.name}
							style={{ animation: `reviews-logo-image-in 0.45s ${EXPO_OUT} backwards` }}
							className="absolute inset-0 w-full h-full object-cover object-center rounded-xl sm:rounded-2xl"
						/>
					</div>
				</div>
			</div>

			{/* Arrow Navigation Buttons */}
			<div className="flex items-center justify-center gap-3 mt-8">
				<button
					type="button"
					onClick={handlePrev}
					className="size-11 rounded-xl border border-primary/30 bg-primary/10 text-primary hover:bg-primary/20 active:scale-95 transition-all flex items-center justify-center shadow-none cursor-pointer"
					aria-label="Previous review"
				>
					<ArrowLeft className="size-4 stroke-[2.5]" />
				</button>
				<button
					type="button"
					onClick={handleNext}
					className="size-11 rounded-xl bg-primary text-primary-foreground hover:opacity-90 active:scale-95 transition-all flex items-center justify-center shadow-none cursor-pointer"
					aria-label="Next review"
				>
					<ArrowRight className="size-4 stroke-[2.5]" />
				</button>
			</div>
		</div>
	);
}

export interface ReviewsLogoCarouselProps {
	title?: string;
	subtitle?: string;
	reviews?: ReviewItem[];
	/** Seconds for one full loop of the logo row. */
	marqueeSpeed?: number;
	className?: string;
}

/** A row of company logo tabs; pick one and its quote card swaps in beside a portrait. */
export function ReviewsLogoCarousel({
	title = "Loved by teams building what's next",
	subtitle = "Hear how founders are using our platform to save time, simplify their workflow, and grow their business.",
	reviews = DEFAULT_REVIEWS,
	marqueeSpeed = 100,
	className,
}: ReviewsLogoCarouselProps) {
	return (
		<section
			className={cn(
				"relative w-full bg-background text-foreground py-12 sm:py-20 px-4 overflow-hidden border-y border-border transition-colors duration-300",
				className,
			)}
		>
			<style>{`
					@keyframes reviews-marquee-left-scroll {
						from { transform: translateX(0); }
						to   { transform: translateX(-50%); }
					}
					@keyframes typo-color-reveal {
						0% {
							color: var(--primary, oklch(0.205 0 0));
							opacity: 0.25;
						}
						100% {
							color: inherit;
							opacity: 1;
						}
					}
					.reviews-hmarquee-left {
						animation: reviews-marquee-left-scroll ${marqueeSpeed}s linear infinite;
					}
					.reviews-hmarquee-left:hover {
						animation-play-state: paused;
					}
					${SWAP_KEYFRAMES}
				`}</style>
			<LogoCarouselVariant reviews={reviews} title={title} subtitle={subtitle} />
		</section>
	);
}

export type { ReviewItem } from "@/components/custom/ui/review-item";
