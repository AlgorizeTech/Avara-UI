"use client";

import { cn } from "@/lib/utils";
import { ArrowRight, LayoutGrid } from "lucide-react";
import type { CSSProperties } from "react";
import Link from "@/components/site/intent-link";
import { InView } from "@/components/home/in-view";
import { SECTION_INNER, SECTION_EYEBROW, SECTION_H2, SECTION_SUB, BTN_CLAY } from "@/components/home/shared";
import { PreviewCard } from "@/components/site/PreviewCard";
import { PREVIEW_VARIANTS, type PreviewVariantKey } from "@/components/site/catalog-previews";

/* ═══════════════════════════════════════════════
   COMPONENT PREVIEW CATALOG
   A hand-picked variant of each component, shown by the same PreviewCard the
   all-components page uses. `variant` names an entry in PREVIEW_VARIANTS, which
   is where a preview is chosen and tuned (live, scene or image), so it looks
   the same here as anywhere else a card shows it.
   ═══════════════════════════════════════════════ */

type FeaturedItem = {
	/** The docs page the card opens. */
	slug: string;
	variant: PreviewVariantKey;
	title: string;
	countText: string;
	badge?: string;
};

const featuredComponents: FeaturedItem[] = [
	{ slug: "image-compare", variant: "image-compare-classic", title: "Image Compare", countText: "Classic Slider" },
	{ slug: "card", variant: "card-folders", title: "Card", countText: "Folder Cards" },
	{ slug: "carousel", variant: "carousel-radial", title: "Carousel", countText: "Radial Carousel" },
	{ slug: "brand-bridge", variant: "brand-bridge-hub", title: "Brand Bridge", countText: "Core Stack Hub" },
	{ slug: "card-stack", variant: "card-stack-fan", title: "Card Stack", countText: "Fan Loop" },
	{ slug: "chart", variant: "chart-donut", title: "Chart", countText: "Donut Chart" },
	{ slug: "chat", variant: "chat-application", title: "Chat", countText: "Chat Application" },
	{ slug: "carousel", variant: "carousel-photo-ring", title: "Carousel", countText: "3D Photograph Ring" },
	{ slug: "data-maps", variant: "data-maps-density-dots", title: "Data Maps", countText: "Density Dots" },
	{ slug: "collapsible", variant: "collapsible-settings", title: "Collapsible", countText: "Settings Panel" },
	{ slug: "designs-toolkit", variant: "designs-toolkit-roadmap", title: "Designs Toolkit", countText: "Winding Roadmap Pathway" },
	{ slug: "flavour-carousel", variant: "flavour-carousel", title: "Flavour Carousel", countText: "Product Flavour Hero" },
	{ slug: "accordion", variant: "accordion-inset", title: "Accordion", countText: "Inset Panel" },
	{ slug: "folder", variant: "folder", title: "Folder", countText: "Tactile File Folder" },
	{ slug: "gallery", variant: "gallery-pill-carousel", title: "Gallery", countText: "3D Pill Carousel" },
	{ slug: "carousel", variant: "carousel-3d", title: "Carousel", countText: "3D Carousel" },
];

export function ComponentPreviewGridSection() {
	return (
		<section className="py-12 md:py-16 bg-foreground/[0.02]">
			<div className={SECTION_INNER}>
				<InView className="reveal text-center mb-10">
					<span className={SECTION_EYEBROW}>
						<LayoutGrid className="size-3.5" />
						Component Preview Catalog
					</span>
					<h2 className={SECTION_H2}>Explore Built-in Component Previews</h2>
					<p className={cn(SECTION_SUB, "mx-auto")}>
						Live previews of real components. Open any card for the interactive
						demo, installation guide, and full source code.
					</p>
				</InView>

				{/* Bottom gradient fade over the last row, with the "all components" button. */}
				<div className="relative">
					<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4 gap-5 py-2">
						{featuredComponents.map((item, i) => (
							<InView
								key={item.variant}
								threshold={0.1}
								className="reveal"
								style={{ "--reveal-i": i % 3 } as CSSProperties}>
								<PreviewCard
									title={item.title}
									subtitle={item.countText}
									href={`/docs/nextjs/${item.slug}`}
									badge={item.badge}
									preview={PREVIEW_VARIANTS[item.variant]}
								/>
							</InView>
						))}
					</div>

					<div className="absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-background via-background/90 to-transparent flex items-end justify-center pb-5 pointer-events-none rounded-b-2xl z-20">
						<Link
							href="/docs/nextjs/all-components"
							className={cn(BTN_CLAY, "pointer-events-auto group/btn relative z-30 min-h-11")}>
							Explore All Components
							<ArrowRight className="size-4 transition-transform group-hover/btn:translate-x-1" />
						</Link>
					</div>
				</div>
			</div>
		</section>
	);
}
