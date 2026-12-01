"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "@/components/site/intent-link";
import { AgentExplainerV2 } from "@/components/home/agent-explainer-v2";
import { Tile } from "@/components/home/agent-art";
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

const LINK =
	"group inline-flex items-center gap-2.5 rounded-full py-1.5 pl-1.5 pr-4 text-[13px] font-medium transition-[background-color,box-shadow,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] outline-none focus-visible:ring-2 focus-visible:ring-primary/50 active:scale-[0.98]";
const LINK_MAIN = "bg-foreground text-background shadow-[0_10px_24px_-12px_rgb(0_0_0/0.5)] hover:bg-foreground/90";
const LINK_SOFT = "bg-card text-foreground ring-1 ring-foreground/10 hover:bg-foreground/[0.04] hover:ring-foreground/20";
const TILT = "transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-rotate-6 group-hover:scale-105";
const ARROW = "size-3.5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-px group-hover:translate-x-px";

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

				<div className="mt-8 flex flex-wrap items-center justify-center gap-3">
					<Link href="/docs/nextjs/mcp" className={cn(LINK, LINK_MAIN)}>
						<span className={TILT}>
							<Tile glyph="mcp" size={28} />
						</span>
						Set up the MCP server
						<ArrowUpRight className={ARROW} aria-hidden />
					</Link>
					<Link href="/docs/nextjs/agent-skills" className={cn(LINK, LINK_SOFT)}>
						<span className={TILT}>
							<Tile glyph="book" size={28} />
						</span>
						Install the agent skill
						<ArrowUpRight className={ARROW} aria-hidden />
					</Link>
				</div>
			</div>
		</section>
	);
}
