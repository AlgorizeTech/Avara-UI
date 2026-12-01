"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "@/components/site/intent-link";
import { AgentExplainerV2 } from "@/components/home/agent-explainer-v2";
import { Tile, type GlyphName } from "@/components/home/agent-art";
import { InView } from "@/components/home/in-view";
import { SECTION_INNER, SECTION_H2, SECTION_SUB, EYEBROW_PILL } from "@/components/home/shared";
import { SITE_NAME } from "@/config/site";
import { cn } from "@/lib/utils";

/* ═══════════════════════════════════════════════
   BUILD WITH AN AI AGENT — v2
   Same words and links as agent-section.tsx. The walkthrough is the redrawn
   one (agent-explainer-v2.tsx) and both links carry a tile of their own.
   To go back to the first design, point home-page.tsx at agent-section.tsx.
   ═══════════════════════════════════════════════ */

/** DESIGN.md: a card lit by shadow, no outline; it lifts on hover and the arrow chip fills with the accent. */
const ACTION =
	"group flex min-w-0 items-center gap-3.5 rounded-full py-2 pl-3 pr-3.5 text-left transition-[box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none hover:-translate-y-0.5 hover:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] focus-visible:ring-2 focus-visible:ring-primary/50 active:scale-[0.98] motion-reduce:transition-none sm:min-w-[19rem] hover:bg-card";
const TILT = "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-105";
const CHIP =
	"flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";
const ARROW = "size-4 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-px group-hover:translate-x-px";

function ActionLink({
	href,
	glyph,
	title,
	note,
	primary,
}: {
	href: string;
	glyph: GlyphName;
	title: string;
	note: string;
	primary?: boolean;
}) {
	return (
		<Link href={href} className={ACTION}>
			<span className={TILT}>
				<Tile glyph={glyph} size={40} />
			</span>
			<span className="min-w-0 flex-1">
				<span className="block truncate text-[13.5px] font-semibold leading-tight text-foreground">{title}</span>
				<span className="mt-0.5 block truncate text-[11.5px] leading-tight text-muted-foreground">{note}</span>
			</span>
			<span
				className={cn(
					CHIP,
					primary
						? "bg-primary text-primary-foreground"
						: "bg-[#F7F7F6] text-foreground group-hover:bg-primary group-hover:text-primary-foreground dark:bg-background/50",
				)}>
				<ArrowUpRight className={ARROW} aria-hidden />
			</span>
		</Link>
	);
}

export function AgentSectionV2() {
	return (
		<section className="relative bg-foreground/[0.02] py-14 md:py-20">
			<div className={SECTION_INNER}>
				<InView className="reveal mx-auto mb-10 max-w-3xl text-center sm:mb-12">
					<div className={cn(EYEBROW_PILL, "bg-transparent mb-4 py-1 pl-1.5")}>
						<Tile glyph="agent" size={20} />
						For AI agents
					</div>
					<h2 className={cn(SECTION_H2, "text-balance")}>Let your AI agent build with {SITE_NAME}</h2>
					<p className={cn(SECTION_SUB, "mx-auto")}>
						Connect the MCP server and add the agent skill. Watch your assistant search, ask, install and check real
						components, step by step.
					</p>
				</InView>

				<InView className="reveal" threshold={0.1}>
					<AgentExplainerV2 />
				</InView>

				<div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center sm:gap-4">
					<ActionLink href="/docs/nextjs/mcp" glyph="mcp" title="Set up the MCP server" note="Search and install from your agent" primary />
					<ActionLink href="/docs/nextjs/agent-skills" glyph="book" title="Install the agent skill" note="A six-step workflow with rules" />
				</div>
			</div>
		</section>
	);
}
