"use client";

import { cn } from "@/lib/utils";
import { StarRating } from "@/components/custom/blocks/StarRatingBlock";
import { REVIEW_SURFACE, Face } from "@/components/custom/ui/review-parts";
import { SETTLE_CLASS } from "@/components/custom/ui/overlay";

/** The review shape and the pieces the reviews items share. */
export interface ReviewItem {
	id: string;
	name: string;
	role: string;
	avatar?: string;
	rating: number;
	content: string;
	company?: string;
	logo?: React.ReactNode;
	highlight?: string;
	duration?: string;
	videoUrl?: string;
	/** A review headline, used by the summary list. */
	title?: string;
	/** An ISO date (2026-03-14), used by the summary list. */
	date?: string;
	/** Marks a review from a confirmed customer. */
	verified?: boolean;
	/** How many people found it helpful. */
	helpful?: number;
	/** A result the customer got, shown as a chip or a stat tile. */
	metric?: { value: string; label: string };
}

const CLOUDINARY = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_800,c_limit";

export const DEFAULT_REVIEWS: ReviewItem[] = [
	{
		id: "1",
		name: "Tamar Mendelson",
		role: "Head of Product, Lumen",
		avatar: `${CLOUDINARY}/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg`,
		rating: 5,
		title: "Shipped the redesign in two sprints",
		content:
			"We rebuilt our onboarding on these components and shipped it in two sprints instead of six. The motion feels considered, and our designers stopped asking for tweaks.",
		date: "2026-03-14",
		verified: true,
		helpful: 48,
		metric: { value: "3x", label: "faster to ship" },
	},
	{
		id: "2",
		name: "Alice Johnson",
		role: "Product Director, Northwind",
		avatar: `${CLOUDINARY}/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg`,
		rating: 5,
		title: "You work with senior engineers",
		content:
			"The difference from other agencies is the talent pool. You actually work with senior developers, and the code quality and architecture are top-tier.",
		date: "2026-02-27",
		verified: true,
		helpful: 31,
	},
	{
		id: "3",
		name: "Arlene McCoy",
		role: "Co-founder & CEO, Fieldnote",
		avatar: `${CLOUDINARY}/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg`,
		rating: 5,
		title: "They pushed back on our bad ideas",
		content:
			"They pushed back on bad ideas, suggested better ones, and the new checkout lifted our conversion by 40% in the first month.",
		date: "2026-02-09",
		verified: true,
		helpful: 27,
		metric: { value: "+40%", label: "checkout conversion" },
	},
	{
		id: "4",
		name: "Sofia Chen",
		role: "Lead Systems Architect, Orbital",
		avatar: `${CLOUDINARY}/v1790150481/photo-1517841905240-472988babdf9-1790150482277.jpg`,
		rating: 4,
		title: "Weeks off the roadmap",
		content:
			"Dropping in the components took weeks off our launch roadmap. Accessibility and performance were handled already. I would only ask for more chart variants.",
		date: "2026-01-22",
		verified: true,
		helpful: 19,
		metric: { value: "6 wks", label: "saved on launch" },
	},
	{
		id: "5",
		name: "Martin Okafor",
		role: "COO, Brightpath",
		avatar: `${CLOUDINARY}/v1790158814/photo-1500648767791-00dcc994a43e-1790158812212.jpg`,
		rating: 5,
		title: "Revisions without scope creep",
		content:
			"Unlimited revisions gave us creative freedom without scope creep. Every detail was refined until the whole team was thrilled with the result.",
		date: "2026-01-05",
		verified: false,
		helpful: 12,
	},
	{
		id: "6",
		name: "David Kim",
		role: "Head of Design, Paperplane",
		avatar: `${CLOUDINARY}/v1790158814/photo-1539571696357-5a69c17a67c6-1790158812214.jpg`,
		rating: 5,
		title: "Typography and micro-interactions",
		content:
			"The attention to typography, micro-interactions and layout scaling went past what we asked for. It turned our web product into something we are proud to demo.",
		date: "2025-12-18",
		verified: true,
		helpful: 22,
	},
	{
		id: "7",
		name: "Elena Rostova",
		role: "VP of Engineering, Kestrel",
		avatar: `${CLOUDINARY}/v1790158814/photo-1573496359142-b8d87734a5a2-1790158812214.jpg`,
		rating: 4,
		title: "Dark mode and keyboard support just work",
		content:
			"Dark mode, keyboard navigation and the animation physics work out of the box. We had one theming question and support answered the same day.",
		date: "2025-11-30",
		verified: true,
		helpful: 9,
	},
	{
		id: "8",
		name: "Marcus Vance",
		role: "Tech Lead, Hollow",
		avatar: `${CLOUDINARY}/v1790158814/photo-1522075469751-3a6694fb2f61-1790158812213.jpg`,
		rating: 5,
		title: "Clean types, instant setup",
		content:
			"Clean TypeScript types, documented exports and a setup that took minutes. It is the first UI kit our whole team agreed on.",
		date: "2025-11-11",
		verified: true,
		helpful: 15,
	},
];

// ==========================================
// REUSABLE REVIEW CARD
// ==========================================
export function ReviewCard({
	review,
	className,
}: {
	review: ReviewItem;
	className?: string;
}) {
	return (
		<div
			className={cn(
				REVIEW_SURFACE,
				"group relative flex select-none flex-col justify-between gap-4 p-5 sm:p-6",
				"transition-transform duration-500 hover:-translate-y-px",
				SETTLE_CLASS,
				"motion-reduce:transition-none",
				className
			)}
		>
			<div className="flex items-center justify-between gap-2">
				<div className="flex items-center gap-1.5 rounded-full bg-[#F7F7F6] px-2.5 py-1 dark:bg-background/50">
					<StarRating
						rating={review.rating}
						size={14}
						showText={false}
						activeColor="text-amber-500"
						inactiveColor="text-amber-500/20"
						role="img"
						aria-label={`Rated ${review.rating.toFixed(1)} out of 5`}
					/>
					<span className="text-xs font-semibold tabular-nums text-foreground/80">
						{review.rating.toFixed(1)}
					</span>
				</div>
				{review.verified !== false && (
					<span className="rounded-full bg-[#F7F7F6] px-2.5 py-1 text-[11px] font-medium text-muted-foreground dark:bg-background/50">
						Verified
					</span>
				)}
			</div>

			<p className="text-pretty text-[13px] font-medium leading-relaxed text-foreground/90 sm:text-sm">
				{review.content}
			</p>

			<div className="flex items-center gap-3">
				<Face name={review.name} src={review.avatar} className="size-10" />
				<div className="min-w-0">
					<h4 className="truncate text-[13px] font-medium text-foreground sm:text-sm">{review.name}</h4>
					<p className="truncate text-xs text-muted-foreground">{review.role}</p>
				</div>
			</div>
		</div>
	);
}

/** The title and subtitle above the marquee and the stacked carousel. */
export function ReviewsHeading({ title, subtitle }: { title?: string; subtitle?: string }) {
	if (!title && !subtitle) return null;
	return (
		<div className="relative z-20 mx-auto mb-8 flex w-full flex-col items-center gap-3 text-center sm:mb-12">
			{title && (
				<h2 className="max-w-3xl text-balance text-2xl font-semibold leading-tight tracking-[-0.02em] text-foreground sm:text-4xl">
					{title}
				</h2>
			)}
			{subtitle && (
				<p className="max-w-2xl text-pretty text-sm leading-relaxed text-muted-foreground sm:text-base">
					{subtitle}
				</p>
			)}
		</div>
	);
}
