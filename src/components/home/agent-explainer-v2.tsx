"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { ArrowUp, Check, MousePointer2, Pause, Play } from "lucide-react";
import { COMPONENT_COUNT, REGISTRY_NAMESPACE } from "@/config/site";
import { CheckDot, Tile, type GlyphName } from "@/components/home/agent-art";
import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";

/* ═══════════════════════════════════════════════
   HOW AN AI AGENT BUILDS WITH THE LIBRARY — v2
   Same walkthrough as agent-explainer.tsx (same six scenes, words, timings and
   controls), redrawn: the line icons are replaced by illustrated tiles
   (agent-art.tsx), the cast sits on a dotted stage with glowing beams, the
   steps hang on a vertical timeline, and the stage lights up under the pointer.

   How it moves is unchanged: the stage holds one `scene` index; each scene is
   a keyed panel whose pieces start hidden and play in with CSS (`.ax-*` and
   `.axv-*` in globals.css, delays in `--d`). The active step's progress bar is
   an animation whose `animationend` moves to the next scene, so pausing the
   stage (data-paused) stops the clock and the picture together. Reduced motion
   shows each scene finished; the steps stay clickable. Colours are theme
   tokens, so a Themes preset restyles all of it.
   ═══════════════════════════════════════════════ */

const SETTLE = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-primary/50";
/** DESIGN.md: Tray shadow for the outer card, Surface shadow for the windows; wells are the soft gray, never outlined. */
const TRAY_SHADOW = "";
const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";

const NS = REGISTRY_NAMESPACE;

/** Delay into the scene, read by every `.ax-*` / `.axv-*` class as `--d`. */
const at = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

/** True while the element is on screen, so the walkthrough only runs when someone can see it. */
function useVisible<T extends Element>() {
	const ref = useRef<T>(null);
	const [visible, setVisible] = useState(false);
	useEffect(() => {
		const el = ref.current;
		if (!el) return;
		const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
		observer.observe(el);
		return () => observer.disconnect();
	}, []);
	return [ref, visible] as const;
}

/* ─── The cast, along the top: four tiles joined by three beams ─── */

const NODES: { label: string; glyph: GlyphName }[] = [
	{ label: "You", glyph: "you" },
	{ label: "Agent", glyph: "agent" },
	{ label: "MCP server", glyph: "mcp" },
	{ label: "Registry", glyph: "registry" },
];
/** The cast is drawn in a 480 x 64 box; tiles are HTML laid over it by percentage so both scale together. */
const VIEW_W = 480;
const VIEW_H = 64;
const NODE_X = [60, 180, 300, 420] as const;
const NODE_Y = VIEW_H / 2;
const NODE_R = 32;
const GAP = 6;

/** A dot that crosses one link. `dir` 1 goes right, -1 goes back left. */
type Packet = { link: 0 | 1 | 2; dir: 1 | -1; at: number };

type Scene = {
	label: string;
	note: string;
	/** How long the scene plays, in ms. */
	ms: number;
	nodes: number[];
	links: number[];
	packets: Packet[];
	/** The artwork on this step's timeline tile. */
	glyph: GlyphName;
};

const SCENES: Scene[] = [
	{
		label: "You ask",
		note: "Describe the page in plain words and name the library. No setup, no API key.",
		ms: 5600,
		glyph: "chat",
		nodes: [0, 1],
		links: [0],
		packets: [
			{ link: 0, dir: 1, at: 1900 },
			{ link: 0, dir: -1, at: 3900 },
		],
	},
	{
		label: "The skill sets the plan",
		note: "The agent skill is a short rulebook it loads first: a six-step workflow and the rules that stop invented props.",
		ms: 6400,
		glyph: "book",
		nodes: [1],
		links: [],
		packets: [],
	},
	{
		label: "MCP searches the registry",
		note: "The MCP server gives the agent real tools, so it searches and inspects components instead of guessing.",
		ms: 8000,
		glyph: "mcp",
		nodes: [1, 2, 3],
		links: [1, 2],
		packets: [
			{ link: 1, dir: 1, at: 500 },
			{ link: 2, dir: 1, at: 1200 },
			{ link: 2, dir: -1, at: 1900 },
			{ link: 1, dir: -1, at: 2600 },
			{ link: 1, dir: 1, at: 3900 },
			{ link: 2, dir: 1, at: 4600 },
			{ link: 2, dir: -1, at: 5300 },
			{ link: 1, dir: -1, at: 6000 },
		],
	},
	{
		label: "It asks before it picks",
		note: "When a section comes in several designs, the agent shows each one and waits. Click a design to choose.",
		ms: 6200,
		glyph: "cards",
		nodes: [0, 1],
		links: [0],
		packets: [
			{ link: 0, dir: -1, at: 1200 },
			{ link: 0, dir: 1, at: 3300 },
		],
	},
	{
		label: "The CLI installs it",
		note: "One shadcn command copies the source and its dependencies into your project, then the agent reads the component's Markdown for its real props.",
		ms: 6800,
		glyph: "terminal",
		nodes: [1, 2, 3],
		links: [1, 2],
		packets: [
			{ link: 1, dir: 1, at: 1100 },
			{ link: 2, dir: 1, at: 1800 },
			{ link: 2, dir: -1, at: 2500 },
			{ link: 1, dir: -1, at: 3200 },
		],
	},
	{
		label: "Checked, then shipped",
		note: "Last, the skill's checklist: theme tokens, keyboard and dark mode, reduced motion, and a passing build.",
		ms: 6000,
		glyph: "seal",
		nodes: [0, 1],
		links: [0],
		packets: [{ link: 0, dir: -1, at: 3900 }],
	},
];

/** The skill's workflow, as the agent skill docs page lists it. */
const SKILL_STEPS = [
	{ label: "Plan", note: "Sections and states, before any code" },
	{ label: "Decide", note: "Search the index, ask which design" },
	{ label: "Install", note: "shadcn add, only what you chose" },
	{ label: "Read", note: "Each component's real props" },
	{ label: "Adapt", note: "Your content, same structure" },
	{ label: "Check", note: "Tokens, keyboard, dark mode, build" },
] as const;

/** Three real designs of the Pricing section, as its docs page shows them. */
const DESIGNS = ["Plans + toggle", "Quote builder", "Usage based"] as const;
/** The order the three designs are laid out in: the one the agent ends up with (Plans + toggle) is in the middle. */
const DESIGN_ORDER = [1, 0, 2] as const;
/** When the pointer lands on its card in the pick scene (it starts at 1.5 s and takes 60% of 2.6 s), so the click and the selection start here. */
const CLICK_AT = 3100;
const DESIGN_NOTES = ["3 tiers + toggle", "Sliders and a quote", "Metered pricing"] as const;

const CHECKS = ["Theme tokens only", "Keyboard + dark mode", "Reduced motion on", "Build passes"] as const;

/** macOS window controls. The three colours are literal on purpose: they are the platform's, not the theme's. */
function Lights({ className }: { className?: string }) {
	return (
		<span aria-hidden className={cn("flex shrink-0 items-center gap-1.5", className)}>
			<i className="size-2.5 rounded-full bg-[#FF5F57]" />
			<i className="size-2.5 rounded-full bg-[#FEBC2E]" />
			<i className="size-2.5 rounded-full bg-[#28C840]" />
		</span>
	);
}

/* ─── Pieces shared by the scenes ─── */

/** Words that arrive one after another, like a message being typed. */
function Words({ text, d, step = 90 }: { text: string; d: number; step?: number }) {
	return (
		<>
			{text.split(" ").map((word, i) => (
				<Fragment key={i}>
					{i > 0 && " "}
					<span className="axv-word inline-block" style={at(d + i * step)}>
						{word}
					</span>
				</Fragment>
			))}
		</>
	);
}

const BUBBLE_BASE = "max-w-[85%] px-3.5 py-2.5 text-[12.5px] leading-relaxed";
/** The agent speaks on the left, in a soft well. You speak on the right, in the accent. */
const AGENT_BUBBLE = cn(BUBBLE_BASE, "rounded-2xl rounded-tl-sm bg-[#F7F7F6] text-foreground dark:bg-background/50");
const USER_BUBBLE = cn(BUBBLE_BASE, "rounded-2xl rounded-tr-sm bg-primary text-primary-foreground");

const WINDOW_H = {
	sm: "h-[264px] sm:h-[236px] lg:h-[252px]",
	md: "h-[334px] sm:h-[288px] lg:h-[300px]",
	lg: "h-[290px] sm:h-[320px] lg:h-[336px]",
} as const;
/** The slot every scene is centred in: as tall as the tallest window, so the stage never jumps between scenes. */
const SLOT_H = "h-[340px] sm:h-[320px] lg:h-[366px]";

/** A window with a fixed height per size, so the stage never jumps between scenes. */
function Window({
	title,
	glyph,
	dark,
	size = "md",
	children,
}: {
	title: string;
	glyph: GlyphName;
	dark?: boolean;
	/** Windows differ in height; the stage keeps one height and centres each window in it. */
	size?: keyof typeof WINDOW_H;
	children: ReactNode;
}) {
	return (
		<div
			className={cn(
				"flex flex-col overflow-hidden rounded-[1.25rem]",
				WINDOW_H[size],
				SURFACE_SHADOW,
				dark ? "bg-neutral-950 text-neutral-100" : "bg-card text-foreground",
			)}>
			<div className={cn("flex items-center gap-1.5 px-3.5 py-2", dark ? "bg-white/[0.07]" : "bg-[#EFEFED] dark:bg-white/[0.06]")}>
				<Lights />
				<span className="ml-2 min-w-0 flex-1 truncate font-mono text-[10.5px] opacity-60">{title}</span>
				<Tile glyph={glyph} size={22} />
			</div>
			<div className="flex min-h-0 flex-1 flex-col p-3 sm:p-4">{children}</div>
		</div>
	);
}

/**
 * A believable render of each Pricing design, not a wireframe. Every size is in
 * `em`, so the caller picks the scale with one font size on the wrapper.
 */
const PLANS = [
	{ name: "Starter", price: "$9", feats: ["3 projects", "5 GB storage", "Email support", "Basic analytics", "Community forum", "1 team member"] },
	{ name: "Pro", price: "$29", feats: ["Unlimited projects", "100 GB storage", "Priority support", "Advanced analytics", "Custom domains", "10 team members"], hot: true },
	{ name: "Team", price: "$79", feats: ["Everything in Pro", "1 TB storage", "SSO + roles", "Audit logs", "99.9% uptime SLA", "Unlimited members"] },
] as const;
const RAISED = "shadow-[0_1px_2px_rgba(0,0,0,0.06),0_3px_6px_-3px_rgba(0,0,0,0.14)]";
const MINI_WELL = "bg-[#F7F7F6] dark:bg-background/50";

function Tick({ className }: { className?: string }) {
	return <Check aria-hidden strokeWidth={3} className={cn("size-[1.15em] shrink-0", className)} />;
}

function Mini({ kind }: { kind: number }) {
	if (kind === 0) {
		return (
			<div className="flex h-full flex-col items-center gap-[0.8em] leading-none">
				<span className={cn("flex rounded-full p-[0.3em] font-medium", MINI_WELL)}>
					<i className={cn("rounded-full bg-card px-[1.1em] py-[0.5em] not-italic text-foreground", RAISED)}>Monthly</i>
					<i className="px-[1.1em] py-[0.5em] not-italic text-muted-foreground">Yearly</i>
				</span>
				<span className="grid min-h-0 w-full flex-1 grid-cols-3 gap-[0.6em]">
					{PLANS.map((p) => {
						const hot = "hot" in p;
						return (
							<span
								key={p.name}
								className={cn("flex min-h-0 min-w-0 flex-col rounded-[1em] p-[0.8em]", hot ? "bg-primary text-primary-foreground" : cn(MINI_WELL, "text-foreground"))}>
								<span className="flex items-center justify-between font-medium">
									<b className={cn("font-medium", !hot && "text-muted-foreground")}>{p.name}</b>
									{hot && <i className="rounded-full bg-white/25 px-[0.55em] py-[0.3em] text-[0.8em] not-italic">Popular</i>}
								</span>
								<b className="mt-[0.5em] flex items-baseline gap-[0.15em] text-[1.9em] font-semibold tracking-tight">
									{p.price}
									<span className={cn("text-[0.45em] font-medium", hot ? "opacity-70" : "text-muted-foreground")}>/mo</span>
								</b>
								<span className="my-[0.7em] flex flex-1 flex-col justify-evenly gap-[0.3em]">
									{p.feats.map((f) => (
										<span key={f} className="flex items-center gap-[0.4em] text-[0.9em]">
											<Tick className={hot ? "" : "text-primary"} />
											<span className="min-w-0 truncate">{f}</span>
										</span>
									))}
								</span>
								<i
									className={cn(
										"mt-auto rounded-full bg-card py-[0.6em] text-center text-[0.9em] font-medium not-italic text-foreground",
										!hot && RAISED,
									)}>
									Choose {p.name}
								</i>
							</span>
						);
					})}
				</span>
			</div>
		);
	}
	if (kind === 1) {
		const row = cn("flex items-center justify-between rounded-[0.8em] px-[0.8em] py-[0.6em]", MINI_WELL);
		const toggle = (
			<span className="relative block h-[1.4em] w-[2.4em] rounded-full bg-primary">
				<i className="absolute right-[0.2em] top-[0.2em] size-[1em] rounded-full bg-card" />
			</span>
		);
		const stepper = (value: string) => (
			<span className="flex items-center gap-[0.6em] font-semibold text-foreground">
				<i className={cn("grid size-[1.7em] place-items-center rounded-full bg-card not-italic", RAISED)}>−</i>
				{value}
				<i className={cn("grid size-[1.7em] place-items-center rounded-full bg-card not-italic", RAISED)}>+</i>
			</span>
		);
		const segmented = (a: string, b: string) => (
			<span className="flex rounded-full bg-card p-[0.25em] text-[0.9em] font-medium text-muted-foreground">
				<i className="rounded-full bg-primary px-[0.7em] py-[0.3em] not-italic text-primary-foreground">{a}</i>
				<i className="px-[0.7em] py-[0.3em] not-italic">{b}</i>
			</span>
		);
		return (
			<div className="flex h-full gap-[0.8em] leading-none">
				<span className="flex min-w-0 flex-1 flex-col justify-between gap-[0.5em]">
					<b className="font-semibold text-foreground">Build your plan</b>
					<span className={row}>
						<b className="font-medium text-foreground">Seats</b>
						{stepper("25")}
					</span>
					<span className={row}>
						<b className="font-medium text-foreground">Projects</b>
						{stepper("12")}
					</span>
					<span className={row}>
						<b className="font-medium text-foreground">Storage</b>
						{segmented("1 TB", "5 TB")}
					</span>
					<span className={row}>
						<b className="font-medium text-foreground">Region</b>
						{segmented("US", "EU")}
					</span>
					<span className={row}>
						<b className="font-medium text-foreground">Support</b>
						{toggle}
					</span>
				</span>
				<span className="flex w-[38%] shrink-0 flex-col rounded-[1em] bg-primary p-[0.9em] text-primary-foreground">
					<b className="font-medium opacity-75">Estimate</b>
					<b className="mt-[0.5em] flex items-baseline gap-[0.15em] text-[2em] font-semibold tracking-tight">
						$145<span className="text-[0.45em] font-medium opacity-75">/mo</span>
					</b>
					<span className="mt-[0.9em] flex flex-1 flex-col justify-evenly text-[0.9em] opacity-90">
						{[
							["Seats × 25", "$75"],
							["Projects × 12", "$24"],
							["Storage 1 TB", "$26"],
							["Support", "$20"],
						].map(([k, v]) => (
							<span key={k} className="flex justify-between">
								<i className="not-italic opacity-80">{k}</i>
								<i className="font-semibold not-italic">{v}</i>
							</span>
						))}
					</span>
					<i className="mt-[0.8em] rounded-full bg-card py-[0.6em] text-center text-[0.9em] font-medium not-italic text-foreground">Get a quote</i>
				</span>
			</div>
		);
	}
	const BARS = [38, 52, 44, 66, 58, 72, 48, 80, 64, 90, 76, 96];
	return (
		<div className="flex h-full flex-col gap-[0.8em] leading-none">
			<span className="flex items-end justify-between">
				<span className="flex flex-col gap-[0.5em]">
					<b className="font-medium text-muted-foreground">Usage this month</b>
					<b className="text-[2.2em] font-semibold tracking-tight text-foreground">
						$48<span className="ml-[0.2em] text-[0.42em] font-medium text-muted-foreground">/mo</span>
					</b>
				</span>
				<i className={cn("rounded-full px-[0.9em] py-[0.55em] text-[0.9em] font-medium not-italic text-muted-foreground", MINI_WELL)}>Pay as you go</i>
			</span>
			<span className={cn("flex min-h-[3em] flex-1 items-end gap-[0.5em] rounded-[0.8em] px-[0.8em] pb-[0.7em] pt-[1em]", MINI_WELL)}>
				{BARS.map((h, i) => (
					<i key={i} className={cn("flex-1 rounded-t-[0.3em] not-italic", i > 8 ? "bg-primary" : "bg-primary/35")} style={{ height: `${h}%` }} />
				))}
			</span>
			<span className="relative block h-[0.55em] rounded-full bg-[#EFEFED] dark:bg-background/70">
				<span className="absolute inset-y-0 left-0 w-[62%] rounded-full bg-primary" />
				<span className={cn("absolute left-[62%] top-1/2 size-[1.7em] -translate-x-1/2 -translate-y-1/2 rounded-full bg-card", RAISED)} />
			</span>
			<span className="flex justify-between text-[0.9em] text-muted-foreground">
				<i className="not-italic">0</i>
				<i className="not-italic">50k requests</i>
				<i className="not-italic">100k</i>
			</span>
			<span className="grid grid-cols-3 gap-[0.6em]">
				{[
					["Included", "50k"],
					["Used", "62k"],
					["Overage", "$0.0008"],
				].map(([k, v]) => (
					<span key={k} className={cn("flex flex-col gap-[0.5em] rounded-[0.8em] px-[0.8em] py-[0.7em]", MINI_WELL)}>
						<b className="font-medium text-muted-foreground">{k}</b>
						<b className="font-semibold text-foreground">{v}</b>
					</span>
				))}
			</span>
		</div>
	);
}

/* ─── The six scenes ─── */

function SceneAsk() {
	return (
		<Window title="Chat · your project" glyph="chat" size="sm">
			<div className="space-y-3">
				<div className="flex items-start justify-end gap-2.5">
					<p className={USER_BUBBLE}>
						<Words text={`Using ${NS}, add a pricing section to my landing page.`} d={700} step={110} />
					</p>
					<Tile glyph="you" size={28} />
				</div>
				<div className="axv-in flex items-start gap-2.5" style={at(2800)}>
					<Tile glyph="agent" size={28} />
					<p className={AGENT_BUBBLE}>
						<Words text="On it. I'll read the skill first, then look in the registry." d={2900} step={70} />
					</p>
				</div>
			</div>
			<div className="mt-auto flex items-center gap-2 rounded-xl bg-foreground/[0.04] py-1.5 pl-3 pr-1.5 text-[11px] text-foreground/50">
				<span className="flex-1">Message your agent</span>
				<span
					className="ax-press flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground"
					style={at(1800)}>
					<ArrowUp className="size-3" aria-hidden />
				</span>
			</div>
		</Window>
	);
}

function SceneSkill() {
	return (
		<Window title="SKILL.md" glyph="book">
			<div className="axv-in flex items-center gap-2 text-[11px] text-foreground/60">Read before any code is written</div>
			<ol className="mt-2.5 space-y-1.5">
				{SKILL_STEPS.map((s, i) => (
					<li
						key={s.label}
						className="axv-in flex items-center gap-2.5 rounded-lg bg-foreground/[0.04] px-2.5 py-1"
						style={at(500 + i * 620)}>
						<span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
							{i + 1}
						</span>
						<span className="text-[11.5px] font-semibold text-foreground">{s.label}</span>
						<span className="min-w-0 truncate text-[10.5px] text-foreground/60">{s.note}</span>
					</li>
				))}
			</ol>
			<p className="axv-in mt-auto text-[10.5px] text-foreground/60" style={at(4400)}>
				Plus the rules: theme tokens, no <span className="font-mono">next/*</span>, reduced motion.
			</p>
		</Window>
	);
}

function ToolCall({ name, args, d }: { name: string; args: string; d: number }) {
	return (
		<div className="axv-in" style={at(d)}>
			<p className="flex items-center gap-1.5 font-semibold text-primary">
				<Tile glyph="mcp" size={16} />
				{name}
			</p>
			<p className="mt-0.5 break-words pl-[22px] text-foreground/60">{args}</p>
		</div>
	);
}

function ToolResult({ d, children }: { d: number; children: ReactNode }) {
	return (
		<div className="axv-in flex items-start gap-2 rounded-lg bg-foreground/[0.04] px-2.5 py-2 text-foreground" style={at(d)}>
			<CheckDot className="mt-px size-4" />
			<span className="min-w-0 break-words">{children}</span>
		</div>
	);
}

function SceneMcp() {
	return (
		<Window title="MCP · shadcn" glyph="mcp">
			<div className="space-y-2 font-mono text-[10.5px] leading-snug">
				<ToolCall name="search_items_in_registries" args={`{ registries: ["${NS}"], query: "pricing" }`} d={300} />
				<ToolResult d={3400}>
					<b className="font-semibold">pricing</b> <span className="text-foreground/60">Pricing section</span>
				</ToolResult>
				<div className="pt-1">
					<ToolCall name="view_items_in_registries" args={`{ items: ["${NS}/pricing"] }`} d={3700} />
				</div>
				<ToolResult d={6800}>
					Pricing.tsx, pricing-theme.ts <span className="text-foreground/60">needs button, toggle-group, tilted-card</span>
				</ToolResult>
			</div>
			<p className="axv-in mt-auto text-[10.5px] text-foreground/60" style={at(7300)}>
				Every name above came from the registry, not from the model&apos;s memory.
			</p>
		</Window>
	);
}

function SceneChoose({
	picked,
	touched,
	onPick,
}: {
	picked: number;
	touched: boolean;
	onPick: (i: number) => void;
}) {
	return (
		<Window title="Chat · your project" glyph="cards" size="lg">
			<div className="flex items-start gap-2.5">
				<Tile glyph="agent" size={28} />
				<p className={AGENT_BUBBLE}>
					<Words text="Pricing comes in 3 designs. Which one fits?" d={700} />
				</p>
			</div>
			<div role="radiogroup" aria-label="Pricing design" className="relative mt-3.5 grid grid-cols-3 gap-2 max-sm:gap-1.5">
				{DESIGN_ORDER.map((i, pos) => {
					const name = DESIGNS[i];
					const on = i === picked;
					/** The pointer clicks on its own at CLICK_AT; once you pick, the selection plays at once. */
					const selectAt = touched ? 0 : CLICK_AT;
					return (
						<button
							key={name}
							type="button"
							role="radio"
							aria-checked={on}
							onClick={() => onPick(i)}
							style={at(1500 + pos * 220)}
							className={cn(
								"axv-in relative min-w-0 cursor-pointer rounded-2xl bg-[#F7F7F6] p-2 text-left max-sm:rounded-lg max-sm:p-1.5 transition-[background-color,transform] hover:-translate-y-px hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70",
								SETTLE,
								FOCUS,
							)}>
							{/* The selection: it pops in over the card, so before the click the card looks like the others. */}
							{on && (
								<span
									aria-hidden
									className="axv-pick pointer-events-none absolute inset-0 rounded-2xl bg-primary/[0.07] max-sm:rounded-lg shadow-[0_10px_20px_-12px_color-mix(in_oklab,var(--primary)_45%,transparent)]"
									style={at(selectAt)}
								/>
							)}
							<span className="relative block h-[128px] overflow-hidden rounded-xl bg-card p-2 max-sm:rounded-md shadow-[0_1px_2px_rgb(0_0_0/0.06),0_6px_14px_-8px_rgb(0_0_0/0.14)] max-sm:h-auto max-sm:p-1.5 max-sm:[container-type:inline-size]">
								{/* On phones the card is too narrow for 5px type, so the preview keeps its 164 x 112 proportions and scales with the card (cqw). */}
								<span className="block h-full whitespace-nowrap text-[5px] max-sm:aspect-[164/112] max-sm:h-auto max-sm:text-[length:calc(100cqw/32.8)]">
									<Mini kind={i} />
								</span>
							</span>
							<span className="relative mt-2 block text-[10.5px] font-semibold leading-tight text-foreground max-sm:text-[9.5px] sm:truncate">{name}</span>
							<span className="relative mt-0.5 block text-[9.5px] leading-snug text-muted-foreground max-sm:text-[8.5px] sm:truncate">{DESIGN_NOTES[i]}</span>
							{on && (
								<span className="axv-pop absolute -right-1.5 -top-1.5 size-4" style={at(selectAt + 60)}>
									<CheckDot className="size-full" />
								</span>
							)}
							{on && !touched && (
								<span
									aria-hidden
									className="axv-ripple pointer-events-none absolute left-1/2 top-[58%] size-8 max-sm:top-[30%] max-sm:size-5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/30 opacity-0"
									style={at(CLICK_AT - 40)}
								/>
							)}
						</button>
					);
				})}
				{!touched && (
					<MousePointer2
						aria-hidden
						className="ax-cursor pointer-events-none absolute left-1/2 top-[var(--cy)] z-10 size-4 fill-foreground text-card [--cy:58%] max-sm:[--cy:30%]"
						style={at(1500)}
					/>
				)}
			</div>
			<p className="axv-in mt-auto text-[10.5px] text-foreground/60" style={at(3800)}>
				Nothing is installed until you answer.
			</p>
		</Window>
	);
}

function Ok() {
	return <CheckDot className="mr-1.5 inline size-3 align-[-2px]" />;
}

function SceneInstall({ picked }: { picked: number }) {
	return (
		<Window title="Terminal" glyph="terminal" dark size="sm">
			<div className="space-y-1.5 font-mono text-[10.5px] leading-snug">
				<p className="axv-in text-neutral-500" style={at(0)}>
					# you chose: {DESIGNS[picked]}
				</p>
				<p>
					<span className="text-neutral-500">$ </span>
					<Words text={`npx shadcn@latest add ${NS}/pricing --yes`} d={300} step={120} />
					<span aria-hidden className="ax-blink ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-neutral-100" />
				</p>
				<p className="axv-in" style={at(2900)}>
					<Ok />
					Found pricing in {NS}
				</p>
				<p className="axv-in" style={at(3500)}>
					<Ok />
					Installed button, toggle-group, tilted-card
				</p>
				<p className="axv-in break-all" style={at(3900)}>
					<Ok />
					Added components/custom/blocks/Pricing.tsx
				</p>
				<p className="axv-in break-all" style={at(4300)}>
					<Ok />
					Added components/custom/blocks/pricing-theme.ts
				</p>
				<p className="axv-in pt-1 text-neutral-400" style={at(5100)}>
					<Ok />
					Read pricing.md: props and import path
				</p>
			</div>
		</Window>
	);
}

function SceneShip({ picked }: { picked: number }) {
	return (
		<Window title="Your landing page" glyph="seal" size="md">
			<div className="flex min-h-0 flex-1 gap-4">
				{/* The page the agent built, drawn straight into the window. */}
				<div className="flex min-w-0 flex-1 flex-col justify-center">
					<div className="axv-in flex items-center justify-between text-[9px] leading-none" style={at(150)}>
						<span className="flex items-center gap-1.5 text-[10px] font-semibold text-foreground">
							<i className="size-3 rounded-[4px] bg-primary" />
							Acme
						</span>
						<span className="flex items-center gap-3 font-medium text-muted-foreground">
							Product
							<i className="not-italic">Docs</i>
							<i className="rounded-full bg-foreground px-2 py-1 not-italic text-background">Sign up</i>
						</span>
					</div>
					<div className="axv-in mt-3 text-center" style={at(450)}>
						<p className="text-[14px] font-semibold leading-tight tracking-tight text-foreground">Simple, honest pricing</p>
						<p className="mt-1 text-[9.5px] text-muted-foreground">Pick a plan and change it any time.</p>
					</div>
					<div className="axv-in mx-auto mt-3 h-[136px] w-4/5 shrink-0 overflow-hidden whitespace-nowrap text-[6px]" style={at(800)}>
						<Mini kind={picked} />
					</div>
				</div>
				{/* What the skill's checklist found. */}
				<div className="hidden w-[34%] shrink-0 flex-col self-center rounded-[1.25rem] bg-[#F7F7F6] p-3 dark:bg-background/50 sm:flex">
					<p className="axv-in text-[10px] font-medium text-muted-foreground" style={at(1500)}>
						Final checks
					</p>
					<ul className="mt-3 space-y-3">
						{CHECKS.map((c, i) => (
							<li key={c} className="axv-in flex items-center gap-2 text-[11px] leading-tight text-foreground/85" style={at(1700 + i * 450)}>
								<CheckDot className="size-4 shrink-0" />
								{c}
							</li>
						))}
					</ul>
					<span
						className="axv-in mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-card py-1 pl-1.5 pr-3 text-[11px] font-semibold text-primary shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]"
						style={at(3900)}>
						<Tile glyph="seal" size={18} />
						Ready to review
					</span>
				</div>
			</div>
		</Window>
	);
}

/* ─── The stage ─── */

export function AgentExplainerV2() {
	const [ref, visible] = useVisible<HTMLDivElement>();
	const { containerProps, pillRef } = useHoverPill<HTMLOListElement>();
	const lightRef = useRef<HTMLDivElement>(null);
	const [scene, setScene] = useState(0);
	/** Bumped on every jump so a scene restarts even when it is picked again. */
	const [run, setRun] = useState(0);
	const [playing, setPlaying] = useState(true);
	const [picked, setPicked] = useState(0);
	const [touched, setTouched] = useState(false);
	const paused = !playing || !visible;
	const current = SCENES[scene];

	const go = (i: number) => {
		setScene(i);
		setRun((r) => r + 1);
	};

	const choose = (i: number) => {
		setPicked(i);
		setTouched(true);
	};

	/** The glow under the pointer. It writes to the light layer only, so nothing else restyles. */
	const follow = (e: PointerEvent<HTMLDivElement>) => {
		const light = lightRef.current;
		if (!light) return;
		const box = e.currentTarget.getBoundingClientRect();
		light.style.setProperty("--mx", `${e.clientX - box.left}px`);
		light.style.setProperty("--my", `${e.clientY - box.top}px`);
	};

	const panel = [
		<SceneAsk key="ask" />,
		<SceneSkill key="skill" />,
		<SceneMcp key="mcp" />,
		<SceneChoose key="choose" picked={picked} touched={touched} onPick={choose} />,
		<SceneInstall key="install" picked={picked} />,
		<SceneShip key="ship" picked={picked} />,
	][scene];

	return (
		<div
			ref={ref}
			data-paused={paused ? "true" : "false"}
			className={cn(
				"ax-stage flex flex-col gap-1 rounded-[1.75rem] bg-card p-3 sm:p-5 lg:grid lg:grid-cols-[minmax(0,330px)_minmax(0,1fr)] lg:gap-7",
				TRAY_SHADOW,
			)}>
			{/* The screen: who is talking to whom, and what is on the wire. */}
			<div
				onPointerMove={follow}
				style={{ "--o": scene * 2 + 1 } as CSSProperties}
				className="group/screen relative isolate my-2 overflow-hidden rounded-[1.25rem] bg-[#F7F7F6] p-3 dark:bg-background/50 max-lg:[order:var(--o)] sm:p-5 lg:order-2 lg:my-0">
				{/* Dotted ground that fades out toward the edges, and the light that follows the pointer. */}
				<div
					aria-hidden
					className="pointer-events-none absolute inset-0 -z-10"
				/>
				<div className="mb-4 flex items-center justify-between gap-3">
					<p className="axv-in text-[11px] font-medium text-foreground/60" style={at(0)}>
						Live walkthrough · step {scene + 1} of {SCENES.length}
					</p>
					<button
						type="button"
						onClick={() => setPlaying((p) => !p)}
						aria-label={playing ? "Pause the walkthrough" : "Play the walkthrough"}
						className={cn(
							"axv-in flex h-7 cursor-pointer items-center gap-1.5 rounded-full bg-card pl-2.5 pr-3 text-[11px] font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[background-color,transform] hover:bg-card/70 active:scale-[0.98] motion-reduce:hidden",
							SETTLE,
							FOCUS,
						)}
						style={at(55)}>
						{playing ? <Pause className="size-3" aria-hidden /> : <Play className="size-3" aria-hidden />}
						{playing ? "Pause" : "Play"}
					</button>
				</div>

				{/* The cast: tiles over a beam layer, both in the same 480 x 64 box. */}
				<div className="relative mx-auto mb-4 w-full max-w-[540px]">
					<svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} className="block w-full overflow-visible" aria-hidden>
						{[0, 1, 2].map((i) => {
							const x1 = NODE_X[i] + NODE_R + GAP;
							const x2 = NODE_X[i + 1] - NODE_R - GAP;
							const d = `M${x1} ${NODE_Y}H${x2}`;
							return (
								<Fragment key={i}>
									<path d={d} className="stroke-foreground/20" strokeWidth={2} strokeLinecap="round" strokeDasharray="2 5" fill="none" />
									{current.links.includes(i) && (
										<>
											<path
												key={`${run}-${i}-glow`}
												d={d}
												pathLength={1}
												className="ax-draw stroke-primary/20"
												strokeWidth={9}
												strokeLinecap="round"
												fill="none"
												style={at(150)}
											/>
											<path
												key={`${run}-${i}`}
												d={d}
												pathLength={1}
												className="ax-draw stroke-primary"
												strokeWidth={2.5}
												strokeLinecap="round"
												fill="none"
												style={at(150)}
											/>
										</>
									)}
								</Fragment>
							);
						})}
						{current.packets.map((p, i) => {
							const x1 = NODE_X[p.link] + NODE_R + GAP;
							const x2 = NODE_X[p.link + 1] - NODE_R - GAP;
							return (
								<circle
									key={`${run}-${i}`}
									cx={p.dir === 1 ? x1 : x2}
									cy={NODE_Y}
									r={5}
									className="ax-packet fill-primary stroke-card"
									strokeWidth={2}
									style={{ ...at(p.at), "--dx": `${(x2 - x1) * p.dir}px` } as CSSProperties}
								/>
							);
						})}
					</svg>
					{NODES.map(({ glyph }, i) => {
						const on = current.nodes.includes(i);
						return (
							<span
								key={glyph}
								className="absolute top-0 aspect-square -translate-x-1/2"
								style={{ left: `${(NODE_X[i] / VIEW_W) * 100}%`, width: `${((NODE_R * 2) / VIEW_W) * 100}%` }}>
								{on && <span className="ax-ring absolute inset-0 rounded-[30%] bg-primary/25" aria-hidden />}
								<span className="axv-pop relative block size-full" style={at(120 + i * 55)}>
									<Tile glyph={glyph} on={on} className="size-full" />
								</span>
							</span>
						);
					})}
					{/* Labels share the tiles' box, so each quarter is centred under its tile. */}
					<div aria-hidden className="mt-2 grid grid-cols-4 text-center">
						{NODES.map(({ label }, i) => (
							<span
								key={label}
								style={at(220 + i * 55)}
								className={cn(
									"axv-in text-[11px] font-medium transition-colors duration-500",
									current.nodes.includes(i) ? "text-foreground" : "text-foreground/45",
								)}>
								{label}
							</span>
						))}
					</div>
				</div>

				<div key={`${scene}-${run}`} className={cn("flex flex-col justify-center", SLOT_H)}>
					{panel}
				</div>
			</div>

			{/* The steps: a timeline you can jump along, or let it play. */}
			{/* On large screens this column is taken out of the grid's height (absolute inside a relative cell),
			    so the stage is as tall as the screen on the right and never changes with the open step's note. */}
			<div className="max-lg:contents lg:relative lg:order-1">
			<div className="flex h-full flex-col max-lg:contents lg:absolute lg:inset-0">
				<ol {...containerProps} className="relative flex flex-col gap-1 max-lg:contents">
						<span ref={pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-[1.25rem] bg-foreground/[0.06] opacity-0 max-lg:hidden" />
					{SCENES.map((s, i) => {
						const active = i === scene;
						const done = i < scene;
						/* On phones the list is the page: the screen card is ordered in right after the open step (see `--o`). */
						return (
							<li
								key={s.label}
								data-pill
								className="axv-in relative z-10 max-lg:[order:var(--o)]"
								style={{ ...at(180 + i * 55), "--o": i * 2 } as CSSProperties}>
								{i < SCENES.length - 1 && (
									<span
										aria-hidden
										className={cn(
											"absolute -bottom-3 left-[32px] top-[56px] w-0.5 rounded-full transition-colors duration-700",
											active && "max-lg:hidden",
											done ? "bg-primary/60" : "bg-foreground/10",
										)}
									/>
								)}
								<button
									type="button"
									onClick={() => go(i)}
									aria-current={active ? "step" : undefined}
									className={cn(
										"group/step relative flex w-full cursor-pointer gap-3.5 rounded-[1.25rem] px-3 py-2.5 text-left transition-[background-color,box-shadow]",
										SETTLE,
										FOCUS,
										active && WELL,
									)}>
									<span className="relative mt-px shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/step:-rotate-3 group-hover/step:scale-105">
										<Tile glyph={s.glyph} size={40} on={active || done} />
										{active && (
											<svg aria-hidden viewBox="0 0 46 46" className="pointer-events-none absolute -inset-[3px] size-[46px]">
												<rect x="1.5" y="1.5" width="43" height="43" rx="13" fill="none" strokeWidth="2.5" className="stroke-foreground/10" />
												<rect
													key={run}
													x="1.5"
													y="1.5"
													width="43"
													height="43"
													rx="13"
													pathLength={1}
													fill="none"
													strokeWidth="2.5"
													strokeLinecap="round"
													className="ax-trace stroke-primary"
													style={{ "--t": `${s.ms}ms` } as CSSProperties}
													onAnimationEnd={() => go((scene + 1) % SCENES.length)}
												/>
											</svg>
										)}
										{done ? (
											<CheckDot className="absolute -bottom-1 -right-1 size-4 ring-2 ring-card rounded-full" />
										) : (
											<span
												className={cn(
													"absolute -left-1 -top-1 flex size-4 items-center justify-center rounded-full bg-card text-[9px] font-semibold tabular-nums shadow-[0_1px_2px_rgba(0,0,0,0.12)] transition-colors",
													SETTLE,
													active ? "text-primary" : "text-foreground/50",
												)}>
												{i + 1}
											</span>
										)}
									</span>
									<span className="min-w-0 flex-1">
										<span
											className={cn(
												"block text-[13px] font-semibold leading-10 transition-colors",
												SETTLE,
												active ? "text-foreground" : "text-foreground/60",
											)}>
											{s.label}
										</span>
										<span
											className={cn(
												"grid transition-[grid-template-rows,opacity]",
												SETTLE,
												active ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
											)}>
											<span className="overflow-hidden">
												<span className="block pb-2 pt-0.5 text-[12px] leading-relaxed text-foreground/60">{s.note}</span>
											</span>
										</span>
									</span>
								</button>
							</li>
						);
					})}
				</ol>

				<div className="mt-4 flex flex-wrap gap-2 max-lg:order-last lg:mt-auto lg:pt-5">
					<span style={at(560)} className="axv-in inline-flex items-center gap-2 rounded-full bg-[#F7F7F6] py-1 pl-1.5 pr-3 text-[11px] font-medium text-foreground dark:bg-background/50">
						<Tile glyph="registry" size={22} />
						{COMPONENT_COUNT ? `${COMPONENT_COUNT} components` : "Searchable component index"}
					</span>
					<span style={at(615)} className="axv-in inline-flex items-center gap-2 rounded-full bg-[#F7F7F6] py-1 pl-1.5 pr-3 text-[11px] font-medium text-foreground dark:bg-background/50">
						<Tile glyph="agent" size={22} />
						Works with 5 agents
					</span>
				</div>
			</div>
			</div>
		</div>
	);
}
