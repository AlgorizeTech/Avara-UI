"use client";

import { ArrowUpRight, Bot } from "lucide-react";
import Link from "@/components/site/intent-link";
import { AgentExplainer } from "@/components/home/agent-explainer";
import { InView } from "@/components/home/in-view";
import { SECTION_INNER, SECTION_H2, SECTION_SUB, EYEBROW_PILL } from "@/components/home/shared";
import { SITE_NAME } from "@/config/site";
import { cn } from "@/lib/utils";

/* ═══════════════════════════════════════════════
   BUILD WITH AN AI AGENT
   Same header as the other sections (pill, title, one-line sub), then one
   animated walkthrough of how the MCP server and the agent skill work
   together. The walkthrough lives in agent-explainer.tsx; the two links
   below it go to the real setup pages.
   ═══════════════════════════════════════════════ */

const LINK =
	"inline-flex items-center gap-1.5 rounded-full bg-foreground/[0.05] px-4 py-2 text-[13px] font-medium text-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-foreground/10 outline-none focus-visible:ring-2 focus-visible:ring-primary/50";

export function AgentSection() {
	return (
		<section className="relative bg-foreground/[0.02] py-14 md:py-20">
			<div className={SECTION_INNER}>
				<InView className="reveal mx-auto mb-10 max-w-3xl text-center sm:mb-12">
					<div className={cn(EYEBROW_PILL, "mb-4")}>
						<Bot className="size-3.5 text-primary" aria-hidden />
						For AI agents
					</div>
					<h2 className={SECTION_H2}>Let your AI agent build with {SITE_NAME}</h2>
					<p className={cn(SECTION_SUB, "mx-auto")}>
						Connect the MCP server and add the agent skill. Watch your assistant search, ask, install and check real
						components, step by step.
					</p>
				</InView>

				<InView className="reveal" threshold={0.1}>
					<AgentExplainer />
				</InView>

				<div className="mt-7 flex flex-wrap items-center justify-center gap-3">
					<Link href="/docs/nextjs/mcp" className={LINK}>
						Set up the MCP server
						<ArrowUpRight className="size-3.5" aria-hidden />
					</Link>
					<Link href="/docs/nextjs/agent-skills" className={LINK}>
						Install the agent skill
						<ArrowUpRight className="size-3.5" aria-hidden />
					</Link>
				</div>
			</div>
		</section>
	);
}
