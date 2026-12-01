"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { ArrowUp, MousePointer2, Pause, Play } from "lucide-react";
import { COMPONENT_COUNT, REGISTRY_NAMESPACE } from "@/config/site";
import { CheckDot, Tile, type GlyphName } from "@/components/home/agent-art";
import { cn } from "@/lib/utils";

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
const STAGE_SHADOW = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_28px_60px_-28px_rgba(0,0,0,0.22)]";
const WINDOW_SHADOW = "shadow-[0_1px_2px_rgb(0_0_0/0.05),0_22px_44px_-22px_rgb(0_0_0/0.28)]";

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
		ms: 5200,
		glyph: "chat",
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
		glyph: "book",
		nodes: [1],
		links: [],
		packets: [],
	},
	{
		label: "MCP searches the registry",
		note: "The MCP server gives the agent real tools, so it searches and inspects components instead of guessing.",
		ms: 7400,
		glyph: "mcp",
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
		glyph: "cards",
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
		glyph: "terminal",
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
		glyph: "seal",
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
					<span className="ax-word inline-block" style={at(d + i * step)}>
						{word}
					</span>
				</Fragment>
			))}
		</>
	);
}

const BUBBLE = "rounded-2xl rounded-tl-sm bg-foreground/[0.05] px-3 py-2 text-[12px] leading-relaxed text-foreground";

/** A fixed-height window, so the stage never jumps between scenes. */
function Window({
	title,
	glyph,
	dark,
	children,
}: {
	title: string;
	glyph: GlyphName;
	dark?: boolean;
	children: ReactNode;
}) {
	return (
		<div
			className={cn(
				"flex h-[320px] flex-col overflow-hidden rounded-2xl ring-1",
				WINDOW_SHADOW,
				dark ? "bg-neutral-950 text-neutral-100 ring-white/10" : "bg-card text-foreground ring-foreground/[0.07]",
			)}>
			<div className={cn("flex items-center gap-1.5 border-b px-3.5 py-2", dark ? "border-white/10" : "border-foreground/[0.07]")}>
				<span className={DOT_CLASS} />
				<span className={DOT_CLASS} />
				<span className={DOT_CLASS} />
				<span className="ml-2 min-w-0 flex-1 truncate font-mono text-[10.5px] opacity-60">{title}</span>
				<Tile glyph={glyph} size={22} />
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
		<Window title="Chat · your project" glyph="chat">
			<div className="space-y-3">
				<div className="flex items-start gap-2.5">
					<Tile glyph="you" size={28} />
					<p className={BUBBLE}>
						<Words text={`Using ${NS}, add a pricing section to my landing page.`} d={700} step={110} />
					</p>
				</div>
				<div className="ax-in flex items-start gap-2.5" style={at(2800)}>
					<Tile glyph="agent" size={28} />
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
		<Window title="SKILL.md" glyph="book">
			<div className="ax-in flex items-center gap-2 text-[11px] text-foreground/60">Read before any code is written</div>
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
				<Tile glyph="mcp" size={16} />
				{name}
			</p>
			<p className="mt-0.5 break-words pl-[22px] text-foreground/60">{args}</p>
		</div>
	);
}

function ToolResult({ d, children }: { d: number; children: ReactNode }) {
	return (
		<div className="ax-in flex items-start gap-2 rounded-lg bg-foreground/[0.04] px-2.5 py-2 text-foreground" style={at(d)}>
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
		<Window title="Chat · your project" glyph="cards">
			<div className="flex items-start gap-2.5">
				<Tile glyph="agent" size={28} />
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
								"ax-in relative cursor-pointer rounded-xl p-2 text-left ring-1 transition-[box-shadow,background-color,transform]",
								SETTLE,
								FOCUS,
								on
									? "-translate-y-0.5 bg-primary/[0.07] shadow-[0_10px_20px_-10px_color-mix(in_oklab,var(--primary)_55%,transparent)] ring-2 ring-primary"
									: "bg-foreground/[0.03] ring-foreground/10 hover:-translate-y-px hover:ring-foreground/25",
								on && !touched && "ax-select",
							)}>
							<span className="block h-14 rounded-lg bg-card p-1.5 shadow-[0_1px_2px_rgb(0_0_0/0.06)]">
								<Mini kind={i} />
							</span>
							<span className="mt-1.5 block text-[10px] font-medium leading-tight text-foreground">{name}</span>
							{on && <CheckDot className="absolute -right-1.5 -top-1.5 size-4" />}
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

function Ok() {
	return <CheckDot className="mr-1.5 inline size-3 align-[-2px]" />;
}

function SceneInstall({ picked }: { picked: number }) {
	return (
		<Window title="Terminal" glyph="terminal" dark>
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
					<Ok />
					Found pricing in {NS}
				</p>
				<p className="ax-in" style={at(2100)}>
					<Ok />
					Installed button, toggle-group, tilted-card
				</p>
				<p className="ax-in break-all" style={at(2700)}>
					<Ok />
					Added components/custom/blocks/Pricing.tsx
				</p>
				<p className="ax-in break-all" style={at(3100)}>
					<Ok />
					Added components/custom/blocks/pricing-theme.ts
				</p>
				<p className="ax-in pt-1 text-neutral-400" style={at(4200)}>
					<Ok />
					Read pricing.md: props and import path
				</p>
			</div>
		</Window>
	);
}

function SceneShip({ picked }: { picked: number }) {
	return (
		<Window title="Your landing page" glyph="seal">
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
						<CheckDot className="size-4" />
						{c}
					</li>
				))}
			</ul>
			<span
				className="ax-in mt-auto inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 py-1 pl-1.5 pr-3 text-[11px] font-semibold text-primary"
				style={at(3900)}>
				<Tile glyph="seal" size={18} />
				Ready to review
			</span>
		</Window>
	);
}

/* ─── The stage ─── */

export function AgentExplainerV2() {
	const [ref, visible] = useVisible<HTMLDivElement>();
	const lightRef = useRef<HTMLDivElement>(null);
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
				"ax-stage grid gap-4 rounded-[2rem] bg-card p-3 ring-1 ring-foreground/[0.06] sm:p-5 lg:grid-cols-[minmax(0,330px)_minmax(0,1fr)] lg:gap-7",
				STAGE_SHADOW,
			)}>
			{/* The screen: who is talking to whom, and what is on the wire. */}
			<div
				onPointerMove={follow}
				className="group/screen relative isolate order-1 overflow-hidden rounded-[1.5rem] bg-foreground/[0.035] p-3 ring-1 ring-foreground/[0.04] sm:p-5 lg:order-2">
				{/* Dotted ground that fades out toward the edges, and the light that follows the pointer. */}
				<div
					aria-hidden
					className="pointer-events-none absolute inset-0 -z-10 [mask-image:radial-gradient(ellipse_90%_70%_at_50%_18%,black,transparent)]"
					style={{
						backgroundImage: "radial-gradient(color-mix(in oklab, var(--foreground) 14%, transparent) 1px, transparent 1.2px)",
						backgroundSize: "18px 18px",
					}}
				/>
				<div
					ref={lightRef}
					aria-hidden
					className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover/screen:opacity-100"
					style={{
						background:
							"radial-gradient(320px circle at var(--mx, 50%) var(--my, 20%), color-mix(in oklab, var(--primary) 14%, transparent), transparent 70%)",
					}}
				/>

				<div className="mb-4 flex items-center justify-between gap-3">
					<p className="text-[11px] font-medium text-foreground/60">
						Live walkthrough · step {scene + 1} of {SCENES.length}
					</p>
					<button
						type="button"
						onClick={() => setPlaying((p) => !p)}
						aria-label={playing ? "Pause the walkthrough" : "Play the walkthrough"}
						className={cn(
							"flex h-7 cursor-pointer items-center gap-1.5 rounded-full bg-card pl-2.5 pr-3 text-[11px] font-medium text-foreground shadow-[0_2px_8px_rgba(15,23,42,0.08)] ring-1 ring-foreground/[0.06] transition-[background-color,transform] hover:bg-card/70 active:scale-95 motion-reduce:hidden",
							SETTLE,
							FOCUS,
						)}>
						{playing ? <Pause className="size-3" aria-hidden /> : <Play className="size-3" aria-hidden />}
						{playing ? "Pause" : "Play"}
					</button>
				</div>

				{/* The cast: tiles over a beam layer, both in the same 480 x 64 box. */}
				<div className="relative mx-auto w-full max-w-[540px]">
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
								<span className={cn("relative block size-full", on && "axv-bob")} style={at(i * 420)}>
									<Tile glyph={glyph} on={on} className="size-full" />
								</span>
							</span>
						);
					})}
				</div>
				<div aria-hidden className="mb-4 mt-2 grid grid-cols-4 text-center">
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

			{/* The steps: a timeline you can jump along, or let it play. */}
			<div className="order-2 flex flex-col lg:order-1">
				<ol className="space-y-1">
					{SCENES.map((s, i) => {
						const active = i === scene;
						const done = i < scene;
						return (
							<li key={s.label} className="relative">
								{i < SCENES.length - 1 && (
									<span
										aria-hidden
										className={cn(
											"absolute -bottom-3 left-[32px] top-[56px] w-0.5 rounded-full transition-colors duration-700",
											done ? "bg-primary/60" : "bg-foreground/10",
										)}
									/>
								)}
								<button
									type="button"
									onClick={() => go(i)}
									aria-current={active ? "step" : undefined}
									className={cn(
										"group/step relative flex w-full cursor-pointer gap-3.5 rounded-2xl px-3 py-2.5 text-left transition-[background-color,box-shadow]",
										SETTLE,
										FOCUS,
										active ? "bg-foreground/[0.04] ring-1 ring-foreground/[0.05]" : "hover:bg-foreground/[0.03]",
									)}>
									<span className="relative mt-px shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/step:-rotate-3 group-hover/step:scale-105">
										<Tile glyph={s.glyph} size={40} on={active || done} />
										{done ? (
											<CheckDot className="absolute -bottom-1 -right-1 size-4 ring-2 ring-card rounded-full" />
										) : (
											<span
												className={cn(
													"absolute -left-1 -top-1 flex size-4 items-center justify-center rounded-full bg-card text-[9px] font-semibold tabular-nums ring-1 transition-colors",
													SETTLE,
													active ? "text-primary ring-primary/40" : "text-foreground/50 ring-foreground/10",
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
									{active && (
										<span className="absolute inset-x-3.5 bottom-1.5 h-[3px] overflow-hidden rounded-full bg-foreground/10">
											<span
												key={run}
												className="ax-fill block h-full rounded-full bg-primary"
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

				<div className="mt-4 flex flex-wrap gap-2 lg:mt-auto lg:pt-5">
					<span className="inline-flex items-center gap-2 rounded-full bg-foreground/[0.04] py-1 pl-1.5 pr-3 text-[11px] font-medium text-foreground ring-1 ring-foreground/[0.05]">
						<Tile glyph="registry" size={22} />
						{COMPONENT_COUNT ? `${COMPONENT_COUNT} components indexed` : "Searchable component index"}
					</span>
					<span className="inline-flex items-center gap-2 rounded-full bg-foreground/[0.04] py-1 pl-1.5 pr-3 text-[11px] font-medium text-foreground ring-1 ring-foreground/[0.05]">
						<Tile glyph="agent" size={22} />
						Works with 5 agents
					</span>
				</div>
			</div>
		</div>
	);
}
