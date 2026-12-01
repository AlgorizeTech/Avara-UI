"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import {
	ArrowUp,
	Bot,
	Check,
	FileText,
	Layers,
	MousePointer2,
	Pause,
	Play,
	Plug,
	Sparkles,
	User,
	type LucideIcon,
} from "lucide-react";
import { COMPONENT_COUNT, REGISTRY_NAMESPACE } from "@/config/site";
import { cn } from "@/lib/utils";

/* ═══════════════════════════════════════════════
   HOW AN AI AGENT BUILDS WITH THE LIBRARY
   A looping, step-by-step walkthrough: you ask, the agent skill sets the
   plan, the MCP server searches the registry, the agent asks which design,
   the CLI installs it, and the checklist closes the job. The words are the
   real ones from the MCP and Agent Skill docs pages (tool names, the shadcn
   command, the six-step workflow, the ask-before-you-pick rule).

   How it moves: the stage holds one `scene` index. Each scene is a keyed
   panel whose pieces start from a hidden state and play in with CSS
   (`.ax-*` in globals.css, delays in `--d`). The active step's progress bar
   is itself an animation, and its `animationend` moves to the next scene, so
   pausing the stage (data-paused) stops the clock and the picture together.
   Reduced motion shows each scene finished and plays nothing; the steps stay
   clickable. Colours are theme tokens, so a Themes preset restyles it.
   ═══════════════════════════════════════════════ */

const SETTLE = "duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "outline-none focus-visible:ring-2 focus-visible:ring-primary/50";
const SURFACE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const TRAY_SHADOW = "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const PILL =
	"inline-flex items-center gap-2 rounded-full bg-card px-3 py-1.5 text-[11px] font-medium text-foreground shadow-[0_4px_16px_rgba(15,23,42,0.06)] dark:bg-foreground/[0.07]";

const NS = REGISTRY_NAMESPACE;

/** Delay into the scene, read by every `.ax-*` class as `--d`. */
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

/* ─── The cast, along the top: four nodes joined by three links ─── */

const NODES: { label: string; Icon: LucideIcon }[] = [
	{ label: "You", Icon: User },
	{ label: "Agent", Icon: Sparkles },
	{ label: "MCP server", Icon: Plug },
	{ label: "Registry", Icon: Layers },
];
const NODE_X = [60, 180, 300, 420] as const;
const NODE_Y = 40;
const NODE_R = 28;
const GAP = 4;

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
};

const SCENES: Scene[] = [
	{
		label: "You ask",
		note: "Describe the page in plain words and name the library. No setup, no API key.",
		ms: 5200,
		nodes: [0, 1],
		links: [0],
		packets: [
			{ link: 0, dir: 1, at: 500 },
			{ link: 0, dir: -1, at: 2600 },
		],
	},
	{
		label: "The skill sets the plan",
		note: "The agent skill is a short rulebook it loads first: a six-step workflow and the rules that stop invented props.",
		ms: 6400,
		nodes: [1],
		links: [],
		packets: [],
	},
	{
		label: "MCP searches the registry",
		note: "The MCP server gives the agent real tools, so it searches and inspects components instead of guessing.",
		ms: 7400,
		nodes: [1, 2, 3],
		links: [1, 2],
		packets: [
			{ link: 1, dir: 1, at: 900 },
			{ link: 2, dir: 1, at: 1400 },
			{ link: 2, dir: -1, at: 2200 },
			{ link: 1, dir: -1, at: 2700 },
			{ link: 1, dir: 1, at: 4200 },
			{ link: 2, dir: 1, at: 4600 },
			{ link: 2, dir: -1, at: 5200 },
			{ link: 1, dir: -1, at: 5600 },
		],
	},
	{
		label: "It asks before it picks",
		note: "When a section comes in several designs, the agent shows each one and waits. Click a design to choose.",
		ms: 6200,
		nodes: [0, 1],
		links: [0],
		packets: [
			{ link: 0, dir: -1, at: 500 },
			{ link: 0, dir: 1, at: 3500 },
		],
	},
	{
		label: "The CLI installs it",
		note: "One shadcn command copies the source and its dependencies into your project, then the agent reads the component's Markdown for its real props.",
		ms: 6800,
		nodes: [1, 2, 3],
		links: [1, 2],
		packets: [
			{ link: 1, dir: 1, at: 1300 },
			{ link: 2, dir: 1, at: 1700 },
			{ link: 2, dir: -1, at: 2300 },
			{ link: 1, dir: -1, at: 2700 },
		],
	},
	{
		label: "Checked, then shipped",
		note: "Last, the skill's checklist: theme tokens, keyboard and dark mode, reduced motion, and a passing build.",
		ms: 6000,
		nodes: [0, 1, 2, 3],
		links: [0, 1, 2],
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

const CHECKS = ["Theme tokens only", "Keyboard + dark mode", "Reduced motion on", "Build passes"] as const;

const DOT_CLASS = "size-2 rounded-full bg-current opacity-20";

/* ─── Pieces shared by the scenes ─── */

/** Words that arrive one after another, like a message being typed. */
function Words({ text, d, step = 90 }: { text: string; d: number; step?: number }) {
	return (
		<>
			{text.split(" ").map((word, i) => (
				<Fragment key={i}>
					{i > 0 && " "}
					<span
						className={cn("ax-word inline-block", word.startsWith("@") && "font-medium text-primary")}
						style={at(d + i * step)}>
						{word}
					</span>
				</Fragment>
			))}
		</>
	);
}

function Avatar({ agent }: { agent?: boolean }) {
	return (
		<span
			className={cn(
				"flex size-6 shrink-0 items-center justify-center rounded-full",
				agent ? "bg-primary text-primary-foreground" : "bg-foreground/[0.08] text-foreground/60",
			)}>
			{agent ? <Sparkles className="size-3" aria-hidden /> : <User className="size-3" aria-hidden />}
		</span>
	);
}

const BUBBLE = "rounded-2xl rounded-tl-sm bg-foreground/[0.05] px-3 py-2 text-[12px] leading-relaxed text-foreground";

function Tick() {
	return (
		<span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-500 text-white">
			<Check className="size-2.5" aria-hidden />
		</span>
	);
}

/** A fixed-height window, so the stage never jumps between scenes. */
function Window({ title, dark, children }: { title: string; dark?: boolean; children: ReactNode }) {
	return (
		<div
			className={cn(
				"flex h-[310px] flex-col overflow-hidden rounded-xl ring-1 ring-foreground/[0.05]",
				TRAY_SHADOW,
				dark ? "bg-neutral-950 text-neutral-100" : "bg-card text-foreground",
			)}>
			<div className={cn("flex items-center gap-1.5 border-b px-3 py-2", dark ? "border-white/10" : "border-foreground/[0.07]")}>
				<span className={DOT_CLASS} />
				<span className={DOT_CLASS} />
				<span className={DOT_CLASS} />
				<span className="ml-2 truncate font-mono text-[10.5px] opacity-60">{title}</span>
			</div>
			<div className="flex min-h-0 flex-1 flex-col p-4">{children}</div>
		</div>
	);
}

/** A tiny wireframe of each pricing design. */
function Mini({ kind }: { kind: number }) {
	if (kind === 0) {
		return (
			<div className="flex h-full flex-col items-center gap-1.5">
				<span className="h-1.5 w-9 rounded-full bg-foreground/15" />
				<span className="flex w-full flex-1 gap-1">
					<span className="flex-1 rounded bg-foreground/[0.07]" />
					<span className="flex-1 rounded bg-primary/30" />
					<span className="flex-1 rounded bg-foreground/[0.07]" />
				</span>
			</div>
		);
	}
	if (kind === 1) {
		return (
			<div className="flex h-full gap-1.5">
				<span className="flex flex-1 flex-col justify-center gap-1.5">
					{[0, 1, 2].map((n) => (
						<span key={n} className="flex items-center gap-1">
							<i className="size-1.5 rounded-sm bg-primary/60" />
							<i className="h-1 flex-1 rounded-full bg-foreground/15" />
						</span>
					))}
				</span>
				<span className="w-1/3 rounded bg-foreground/[0.08]" />
			</div>
		);
	}
	return (
		<div className="flex h-full flex-col justify-center gap-2 px-1">
			<span className="relative h-1 rounded-full bg-foreground/15">
				<span className="absolute left-0 top-0 h-1 w-2/3 rounded-full bg-primary/60" />
			</span>
			<span className="mx-auto h-2.5 w-10 rounded bg-foreground/20" />
		</div>
	);
}

/* ─── The six scenes ─── */

function SceneAsk() {
	return (
		<Window title="Chat · your project">
			<div className="space-y-3">
				<div className="flex items-start gap-2.5">
					<Avatar />
					<p className={BUBBLE}>
						<Words text={`Using ${NS}, add a pricing section to my landing page.`} d={700} step={110} />
					</p>
				</div>
				<div className="ax-in flex items-start gap-2.5" style={at(2800)}>
					<Avatar agent />
					<p className={BUBBLE}>
						<Words text="On it. I'll read the skill first, then look in the registry." d={3000} step={70} />
					</p>
				</div>
			</div>
			<div className="mt-auto flex items-center gap-2 rounded-xl bg-foreground/[0.04] py-1.5 pl-3 pr-1.5 text-[11px] text-foreground/50">
				<span className="flex-1">Message your agent</span>
				<span
					className="ax-press flex size-6 items-center justify-center rounded-full bg-primary text-primary-foreground"
					style={at(300)}>
					<ArrowUp className="size-3" aria-hidden />
				</span>
			</div>
		</Window>
	);
}

function SceneSkill() {
	return (
		<Window title="SKILL.md">
			<div className="ax-in flex items-center gap-2 text-[11px] text-foreground/60">
				<FileText className="size-3.5 text-primary" aria-hidden />
				Read before any code is written
			</div>
			<ol className="mt-2.5 space-y-1.5">
				{SKILL_STEPS.map((s, i) => (
					<li
						key={s.label}
						className="ax-in flex items-center gap-2.5 rounded-lg bg-foreground/[0.04] px-2.5 py-1"
						style={at(500 + i * 620)}>
						<span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-primary text-[9px] font-bold text-primary-foreground">
							{i + 1}
						</span>
						<span className="text-[11.5px] font-semibold text-foreground">{s.label}</span>
						<span className="min-w-0 truncate text-[10.5px] text-foreground/60">{s.note}</span>
					</li>
				))}
			</ol>
			<p className="ax-in mt-auto text-[10.5px] text-foreground/60" style={at(4400)}>
				Plus the rules: theme tokens, no <span className="font-mono">next/*</span>, reduced motion.
			</p>
		</Window>
	);
}

function ToolCall({ name, args, d }: { name: string; args: string; d: number }) {
	return (
		<div className="ax-in" style={at(d)}>
			<p className="flex items-center gap-1.5 font-semibold text-primary">
				<Plug className="size-3" aria-hidden />
				{name}
			</p>
			<p className="mt-0.5 break-words pl-[18px] text-foreground/60">{args}</p>
		</div>
	);
}

function ToolResult({ d, children }: { d: number; children: ReactNode }) {
	return (
		<div className="ax-in flex items-start gap-2 rounded-lg bg-foreground/[0.04] px-2.5 py-2 text-foreground" style={at(d)}>
			<span className="mt-px">
				<Tick />
			</span>
			<span className="min-w-0 break-words">{children}</span>
		</div>
	);
}

function SceneMcp() {
	return (
		<Window title="MCP · shadcn">
			<div className="space-y-2 font-mono text-[10.5px] leading-snug">
				<ToolCall name="search_items_in_registries" args={`{ registries: ["${NS}"], query: "pricing" }`} d={300} />
				<ToolResult d={3000}>
					<b className="font-semibold">pricing</b> <span className="text-foreground/60">Pricing section</span>
				</ToolResult>
				<div className="pt-1">
					<ToolCall name="view_items_in_registries" args={`{ items: ["${NS}/pricing"] }`} d={3600} />
				</div>
				<ToolResult d={5900}>
					Pricing.tsx, pricing-theme.ts <span className="text-foreground/60">needs button, toggle-group, tilted-card</span>
				</ToolResult>
			</div>
			<p className="ax-in mt-auto text-[10.5px] text-foreground/60" style={at(6500)}>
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
		<Window title="Chat · your project">
			<div className="flex items-start gap-2.5">
				<Avatar agent />
				<p className={BUBBLE}>
					<Words text="Pricing comes in 3 designs. Which one fits?" d={700} />
				</p>
			</div>
			<div role="radiogroup" aria-label="Pricing design" className="relative mt-3.5 grid grid-cols-3 gap-2">
				{DESIGNS.map((name, i) => {
					const on = i === picked;
					return (
						<button
							key={name}
							type="button"
							role="radio"
							aria-checked={on}
							onClick={() => onPick(i)}
							style={at(1500 + i * 220)}
							className={cn(
								"ax-in relative cursor-pointer rounded-xl p-2 text-left ring-1 transition-[box-shadow,background-color]",
								SETTLE,
								FOCUS,
								on ? "bg-primary/[0.07] ring-2 ring-primary" : "bg-foreground/[0.03] ring-foreground/10 hover:ring-foreground/25",
								on && !touched && "ax-select",
							)}>
							<span className="block h-14 rounded-lg bg-card p-1.5">
								<Mini kind={i} />
							</span>
							<span className="mt-1.5 block text-[10px] font-medium leading-tight text-foreground">{name}</span>
							{on && (
								<span className="absolute -right-1 -top-1 flex size-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
									<Check className="size-2.5" aria-hidden />
								</span>
							)}
						</button>
					);
				})}
				{!touched && (
					<MousePointer2
						aria-hidden
						className="ax-cursor pointer-events-none absolute z-10 size-4 fill-foreground text-card"
						style={{ ...at(1500), left: "50%", top: "58%" }}
					/>
				)}
			</div>
			<p className="ax-in mt-auto text-[10.5px] text-foreground/60" style={at(3800)}>
				Nothing is installed until you answer.
			</p>
		</Window>
	);
}

function SceneInstall({ picked }: { picked: number }) {
	const ok = "text-emerald-400";
	return (
		<Window title="Terminal" dark>
			<div className="space-y-1.5 font-mono text-[10.5px] leading-snug">
				<p className="ax-in text-neutral-500" style={at(0)}>
					# you chose: {DESIGNS[picked]}
				</p>
				<p>
					<span className="text-neutral-500">$ </span>
					<Words text={`npx shadcn@latest add ${NS}/pricing --yes`} d={300} step={120} />
					<span aria-hidden className="ax-blink ml-0.5 inline-block h-3 w-1.5 translate-y-0.5 bg-neutral-100" />
				</p>
				<p className="ax-in" style={at(1500)}>
					<span className={ok}>✔</span> Found pricing in {NS}
				</p>
				<p className="ax-in" style={at(2100)}>
					<span className={ok}>✔</span> Installed button, toggle-group, tilted-card
				</p>
				<p className="ax-in break-all" style={at(2700)}>
					<span className={ok}>✔</span> Added components/custom/blocks/Pricing.tsx
				</p>
				<p className="ax-in break-all" style={at(3100)}>
					<span className={ok}>✔</span> Added components/custom/blocks/pricing-theme.ts
				</p>
				<p className="ax-in pt-1 text-neutral-400" style={at(4200)}>
					<span className={ok}>✔</span> Read pricing.md: props and import path
				</p>
			</div>
		</Window>
	);
}

function SceneShip({ picked }: { picked: number }) {
	return (
		<Window title="Your landing page">
			<div className="overflow-hidden rounded-lg bg-foreground/[0.04] ring-1 ring-foreground/[0.06]">
				<div className="flex items-center gap-1 px-2.5 py-1.5">
					<span className="size-1.5 rounded-full bg-foreground/15" />
					<span className="size-1.5 rounded-full bg-foreground/15" />
					<span className="size-1.5 rounded-full bg-foreground/15" />
					<span className="ml-2 h-2 flex-1 rounded-full bg-foreground/[0.07]" />
				</div>
				<div className="space-y-2 px-3 pb-3">
					<div className="ax-in flex items-center justify-between" style={at(150)}>
						<span className="h-1.5 w-10 rounded-full bg-foreground/20" />
						<span className="h-1.5 w-16 rounded-full bg-foreground/10" />
					</div>
					<span className="ax-in mx-auto block h-2 w-1/2 rounded-full bg-foreground/25" style={at(450)} />
					<div className="ax-in h-[82px] rounded-md bg-card p-2 shadow-sm" style={at(800)}>
						<Mini kind={picked} />
					</div>
				</div>
			</div>
			<ul className="mt-3 grid grid-cols-2 gap-x-3 gap-y-1.5">
				{CHECKS.map((c, i) => (
					<li key={c} className="ax-in flex items-center gap-1.5 text-[10.5px] text-foreground/80" style={at(1700 + i * 450)}>
						<Tick />
						{c}
					</li>
				))}
			</ul>
			<span
				className="ax-in mt-auto inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-[11px] font-semibold text-primary"
				style={at(3900)}>
				<Sparkles className="size-3" aria-hidden />
				Ready to review
			</span>
		</Window>
	);
}

/* ─── The stage ─── */

export function AgentExplainer() {
	const [ref, visible] = useVisible<HTMLDivElement>();
	const [scene, setScene] = useState(0);
	/** Bumped on every jump so a scene restarts even when it is picked again. */
	const [run, setRun] = useState(0);
	const [playing, setPlaying] = useState(true);
	const [picked, setPicked] = useState(1);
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
				"ax-stage grid gap-4 rounded-[1.75rem] bg-card p-3 sm:p-5 lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:gap-6",
				SURFACE_SHADOW,
			)}>
			{/* The screen: who is talking to whom, and what is on the wire. */}
			<div className="order-1 rounded-[1.25rem] bg-foreground/[0.04] p-3 sm:p-4 lg:order-2">
				<div className="mb-3 flex items-center justify-between gap-3">
					<p className="text-[11px] font-medium text-foreground/60">
						Live walkthrough · step {scene + 1} of {SCENES.length}
					</p>
					<button
						type="button"
						onClick={() => setPlaying((p) => !p)}
						aria-label={playing ? "Pause the walkthrough" : "Play the walkthrough"}
						className={cn(
							"flex size-7 cursor-pointer items-center justify-center rounded-full bg-card text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.08)] transition-colors hover:bg-card/70 motion-reduce:hidden",
							SETTLE,
							FOCUS,
						)}>
						{playing ? <Pause className="size-3" aria-hidden /> : <Play className="size-3" aria-hidden />}
					</button>
				</div>

				<svg viewBox="0 0 480 80" className="block w-full" aria-hidden>
					{[0, 1, 2].map((i) => {
						const x1 = NODE_X[i] + NODE_R + GAP;
						const x2 = NODE_X[i + 1] - NODE_R - GAP;
						const d = `M${x1} ${NODE_Y}H${x2}`;
						return (
							<Fragment key={i}>
								<path d={d} className="stroke-foreground/15" strokeWidth={2} strokeLinecap="round" strokeDasharray="2 5" fill="none" />
								{current.links.includes(i) && (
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
								)}
							</Fragment>
						);
					})}
					{NODES.map(({ Icon }, i) => {
						const on = current.nodes.includes(i);
						return (
							<g key={i}>
								{on && <circle className="ax-ring fill-primary/25" cx={NODE_X[i]} cy={NODE_Y} r={NODE_R} />}
								<circle
									cx={NODE_X[i]}
									cy={NODE_Y}
									r={NODE_R}
									strokeWidth={1.5}
									className={cn(
										"transition-[fill,stroke] duration-500",
										on ? "fill-primary stroke-primary" : "fill-card stroke-foreground/15",
									)}
								/>
								<Icon
									x={NODE_X[i] - 12}
									y={NODE_Y - 12}
									width={24}
									height={24}
									className={cn("transition-colors duration-500", on ? "text-primary-foreground" : "text-foreground/50")}
								/>
							</g>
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
								r={4.5}
								className="ax-packet fill-primary stroke-card"
								strokeWidth={2}
								style={{ ...at(p.at), "--dx": `${(x2 - x1) * p.dir}px` } as CSSProperties}
							/>
						);
					})}
				</svg>
				<div aria-hidden className="mb-3 grid grid-cols-4 text-center">
					{NODES.map(({ label }, i) => (
						<span
							key={label}
							className={cn(
								"text-[11px] font-medium transition-colors duration-500",
								current.nodes.includes(i) ? "text-foreground" : "text-foreground/45",
							)}>
							{label}
						</span>
					))}
				</div>

				<div key={`${scene}-${run}`}>{panel}</div>
			</div>

			{/* The steps: jump to any, or let it play. */}
			<div className="order-2 flex flex-col lg:order-1">
				<ol className="space-y-1">
					{SCENES.map((s, i) => {
						const active = i === scene;
						const done = i < scene;
						return (
							<li key={s.label}>
								<button
									type="button"
									onClick={() => go(i)}
									aria-current={active ? "step" : undefined}
									className={cn(
										"relative flex w-full cursor-pointer gap-3 rounded-xl px-3 py-2.5 text-left transition-colors",
										SETTLE,
										FOCUS,
										active ? "bg-foreground/[0.04]" : "hover:bg-foreground/[0.03]",
									)}>
									<span
										className={cn(
											"mt-px flex size-6 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold tabular-nums transition-[background-color,box-shadow,color]",
											SETTLE,
											(done || active) && "bg-primary text-primary-foreground",
											active && "ring-4 ring-primary/20",
											!done && !active && "bg-foreground/[0.07] text-foreground/50",
										)}>
										{done ? <Check className="size-3" aria-hidden /> : i + 1}
									</span>
									<span className="min-w-0 flex-1">
										<span
											className={cn(
												"block text-[13px] font-semibold leading-6 transition-colors",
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
												<span className="block pb-1 text-[12px] leading-relaxed text-foreground/60">{s.note}</span>
											</span>
										</span>
									</span>
									{active && (
										<span className="absolute inset-x-3 bottom-0 h-0.5 overflow-hidden rounded-full bg-foreground/10">
											<span
												key={run}
												className="ax-fill block h-full bg-primary"
												style={{ "--t": `${s.ms}ms` } as CSSProperties}
												onAnimationEnd={() => go((scene + 1) % SCENES.length)}
											/>
										</span>
									)}
								</button>
							</li>
						);
					})}
				</ol>

				<div className="mt-4 flex flex-wrap gap-2 lg:mt-auto lg:pt-4">
					<span className={PILL}>
						<Layers className="size-3.5 text-foreground/60" aria-hidden />
						{COMPONENT_COUNT ? `${COMPONENT_COUNT} components indexed` : "Searchable component index"}
					</span>
					<span className={PILL}>
						<Bot className="size-3.5 text-foreground/60" aria-hidden />
						Works with 5 agents
					</span>
				</div>
			</div>
		</div>
	);
}
