import { useId } from "react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/* ═══════════════════════════════════════════════
   ILLUSTRATIONS FOR THE AGENT WALKTHROUGH
   Hand-drawn SVG "app tiles" that replace the line icons: a squircle with a
   top-lit gradient, a gloss edge and a small scene on it. Every colour is a
   theme token (`--primary`, `--card`, `--foreground`, `--background`) mixed
   with color-mix, so a Themes preset or dark mode re-colours the artwork with
   the rest of the page. Gradient ids come from useId so tiles never share one.
   ═══════════════════════════════════════════════ */

export type GlyphName = "you" | "agent" | "mcp" | "registry" | "chat" | "book" | "cards" | "terminal" | "seal";

type Tone = "primary" | "paper" | "ink";

const TONE: Record<GlyphName, Tone> = {
	you: "paper",
	agent: "primary",
	mcp: "ink",
	registry: "paper",
	chat: "paper",
	book: "paper",
	cards: "paper",
	terminal: "ink",
	seal: "primary",
};

/** The theme's primary, blended toward another colour. */
const mix = (pct: number, other = "white") => `color-mix(in oklab, var(--primary) ${pct}%, ${other})`;
/** The theme's card colour, nudged toward the ink so shapes read on a paper tile. */
const paper = (pct: number) => `color-mix(in oklab, var(--card), var(--foreground) ${pct}%)`;

/** Top and bottom stop of each tone's base gradient. */
const BASE: Record<Tone, [string, string]> = {
	primary: [mix(72), mix(80, "black")],
	paper: ["color-mix(in oklab, var(--card), white 45%)", paper(9)],
	ink: ["color-mix(in oklab, var(--foreground) 82%, var(--primary))", "var(--foreground)"],
};

/** The tile's shadow colour per tone, so the glow matches what the tile is. */
const GLOW: Record<Tone, string> = {
	primary: mix(55, "transparent"),
	paper: "color-mix(in oklab, var(--foreground) 22%, transparent)",
	ink: "color-mix(in oklab, var(--foreground) 38%, transparent)",
};

function Scene({ glyph, id }: { glyph: GlyphName; id: string }) {
	const accent = `url(#${id}a)`;
	const deep = mix(70, "black");
	const ink = "var(--foreground)";

	switch (glyph) {
		case "you":
			return (
				<>
					<circle cx="32" cy="24" r="9.5" fill={accent} />
					<path
						d="M13.5 51c1-10.5 8.3-17 18.5-17s17.5 6.5 18.5 17c.1 1.7-1 3-2.8 3H16.3c-1.8 0-2.9-1.3-2.8-3z"
						fill={accent}
					/>
					<path d="M23 21.5a9.5 9.5 0 0 1 9-6" fill="none" stroke="white" strokeOpacity=".55" strokeWidth="2" strokeLinecap="round" />
					<path d="M27 36.5c1.5 2.8 8.5 2.8 10 0" fill="none" stroke="white" strokeOpacity=".4" strokeWidth="2" strokeLinecap="round" />
				</>
			);
		case "agent":
			return (
				<>
					<path d="M32 22v-6" stroke="white" strokeWidth="2.4" strokeLinecap="round" />
					<circle cx="32" cy="13.5" r="3.4" fill="white" />
					<path d="M7.5 33v7M56.5 33v7" stroke="white" strokeOpacity=".85" strokeWidth="3.4" strokeLinecap="round" />
					<rect x="13" y="22" width="38" height="29" rx="14.5" fill={mix(32, "black")} />
					<rect x="13" y="22" width="38" height="29" rx="14.5" fill="none" stroke="white" strokeWidth="2.4" />
					<rect x="21" y="31" width="6.5" height="10" rx="3.25" fill="white" />
					<rect x="36.5" y="31" width="6.5" height="10" rx="3.25" fill="white" />
					<path d="M26 46.5c3.5 1.6 8.5 1.6 12 0" stroke="white" strokeOpacity=".5" strokeWidth="2" strokeLinecap="round" fill="none" />
				</>
			);
		case "mcp":
			return (
				<>
					<path d="M5 32h5M54 32h5" stroke="var(--background)" strokeOpacity=".5" strokeWidth="3" strokeLinecap="round" />
					<rect x="10" y="26" width="17" height="12" rx="3.5" fill="var(--background)" />
					<path d="M27 29h6M27 35h6" stroke="var(--background)" strokeWidth="2.8" strokeLinecap="round" />
					<rect x="39" y="22" width="16" height="20" rx="5" fill="var(--background)" fillOpacity=".92" />
					<circle cx="46.5" cy="28.5" r="2" fill={ink} />
					<circle cx="46.5" cy="35.5" r="2" fill={ink} />
					<path d="M36 25.5l1.3 3.7 3.7 1.3-3.7 1.3L36 35.5l-1.3-3.7L31 30.5l3.7-1.3z" fill={mix(62)} />
				</>
			);
		case "registry": {
			const slab = (cy: number, top: string, left: string, right: string) => (
				<g key={cy}>
					<path d={`M12 ${cy}l20 10v6L12 ${cy + 6}z`} fill={left} />
					<path d={`M52 ${cy}L32 ${cy + 10}v6l20-10z`} fill={right} />
					<path d={`M32 ${cy - 10}L52 ${cy}L32 ${cy + 10}L12 ${cy}z`} fill={top} />
				</g>
			);
			return (
				<>
					{slab(41, mix(34, "var(--card)"), mix(46, "black"), mix(58, "black"))}
					{slab(32, mix(55, "var(--card)"), mix(58, "black"), mix(68, "black"))}
					{slab(23, accent, deep, mix(60, "black"))}
					<path d="M32 15.5l7.5 3.8L32 23l-7.5-3.7z" fill="white" fillOpacity=".38" />
				</>
			);
		}
		case "chat":
			return (
				<>
					<path
						d="M16 13h24a6 6 0 0 1 6 6v11a6 6 0 0 1-6 6H27l-8 6.5V36h-3a6 6 0 0 1-6-6V19a6 6 0 0 1 6-6z"
						fill={mix(34, "var(--card)")}
					/>
					<path
						d="M26 28h22a6 6 0 0 1 6 6v10a6 6 0 0 1-6 6h-2v6.5L38 50H26a6 6 0 0 1-6-6V34a6 6 0 0 1 6-6z"
						fill={accent}
					/>
					<circle cx="29" cy="39" r="2.2" fill="white" />
					<circle cx="37" cy="39" r="2.2" fill="white" fillOpacity=".8" />
					<circle cx="45" cy="39" r="2.2" fill="white" fillOpacity=".6" />
				</>
			);
		case "book":
			return (
				<>
					<path
						d="M17 9.5h21.5L49 20v33.5a2 2 0 0 1-2 2H19a2 2 0 0 1-2-2z"
						fill={paper(7)}
						stroke={paper(30)}
						strokeWidth="2"
						strokeLinejoin="round"
					/>
					<path d="M38.5 9.5V20H49" fill={paper(16)} stroke={paper(30)} strokeWidth="2" strokeLinejoin="round" />
					<rect x="23" y="27" width="20" height="3.4" rx="1.7" fill={paper(26)} />
					<rect x="23" y="34" width="14" height="3.4" rx="1.7" fill={paper(20)} />
					<rect x="23" y="41" width="17" height="3.4" rx="1.7" fill={paper(20)} />
					<circle cx="45" cy="47" r="9" fill={accent} stroke="var(--card)" strokeWidth="2.4" />
					<path d="M41 47l3 3 5-6" fill="none" stroke="white" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
				</>
			);
		case "cards":
			return (
				<>
					<g transform="rotate(-13 32 54)">
						<rect x="15.5" y="13" width="23" height="33" rx="5" fill={paper(9)} stroke={paper(26)} strokeWidth="1.8" />
					</g>
					<g transform="rotate(13 32 54)">
						<rect x="25.5" y="13" width="23" height="33" rx="5" fill={paper(9)} stroke={paper(26)} strokeWidth="1.8" />
					</g>
					<rect x="20" y="11" width="24" height="36" rx="5.5" fill="var(--card)" stroke={mix(100)} strokeWidth="2.4" />
					<rect x="24.5" y="16" width="15" height="10" rx="2.5" fill={mix(32, "var(--card)")} />
					<rect x="24.5" y="30" width="15" height="3" rx="1.5" fill={paper(24)} />
					<rect x="24.5" y="36" width="9" height="3" rx="1.5" fill={paper(18)} />
					<circle cx="42" cy="45" r="7.5" fill={accent} stroke="var(--card)" strokeWidth="2.2" />
					<path d="M38.7 45l2.3 2.3 4-4.8" fill="none" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
				</>
			);
		case "terminal":
			return (
				<>
					<rect x="10" y="14" width="44" height="36" rx="7.5" fill="var(--background)" fillOpacity=".1" stroke="var(--background)" strokeOpacity=".9" strokeWidth="2.4" />
					<path d="M10.5 23h43" stroke="var(--background)" strokeOpacity=".9" strokeWidth="2.2" />
					<circle cx="16.5" cy="18.6" r="1.5" fill="var(--background)" />
					<circle cx="22" cy="18.6" r="1.5" fill="var(--background)" fillOpacity=".7" />
					<circle cx="27.5" cy="18.6" r="1.5" fill="var(--background)" fillOpacity=".5" />
					<path d="M18 30.5l6.5 5.5L18 41.5" fill="none" stroke={mix(58)} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
					<path d="M30 42h11" stroke="var(--background)" strokeWidth="3.2" strokeLinecap="round" />
				</>
			);
		case "seal":
			return (
				<>
					{Array.from({ length: 10 }, (_, k) => {
						const a = (k / 10) * Math.PI * 2;
						return (
							<circle key={k} cx={(32 + Math.cos(a) * 16).toFixed(2)} cy={(32 + Math.sin(a) * 16).toFixed(2)} r="6.2" fill="white" />
						);
					})}
					<circle cx="32" cy="32" r="17" fill="white" />
					<circle cx="32" cy="32" r="12.5" fill="none" stroke={mix(100)} strokeOpacity=".28" strokeWidth="1.8" />
					<path d="M24.5 32.5l5.5 5.5 10-12" fill="none" stroke={deep} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
				</>
			);
	}
}

/**
 * One illustrated tile. Pass `size` in px, or leave it out and size it with a
 * class. `on={false}` mutes it (desaturated, flatter shadow); the change fades.
 */
export function Tile({
	glyph,
	size,
	on = true,
	className,
	style,
}: {
	glyph: GlyphName;
	size?: number;
	on?: boolean;
	className?: string;
	style?: CSSProperties;
}) {
	const id = useId().replace(/[^a-zA-Z0-9]/g, "");
	const tone = TONE[glyph];
	const [top, bottom] = BASE[tone];
	const lift = size ? Math.max(1, Math.round(size / 8)) : 6;
	const filter = on
		? `saturate(1) drop-shadow(0 ${lift}px ${lift * 1.5}px ${GLOW[tone]})`
		: `saturate(0.2) drop-shadow(0 ${Math.max(1, lift / 3)}px ${lift / 2}px color-mix(in oklab, var(--foreground) 10%, transparent))`;

	return (
		<svg
			viewBox="0 0 64 64"
			width={size}
			height={size}
			aria-hidden
			className={cn("shrink-0 transition-[filter,opacity] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]", !on && "opacity-80", className)}
			style={{ filter, ...style }}>
			<defs>
				<linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor={top} />
					<stop offset="1" stopColor={bottom} />
				</linearGradient>
				<linearGradient id={`${id}a`} x1="0" y1="0" x2="0.4" y2="1">
					<stop offset="0" stopColor={mix(62)} />
					<stop offset="1" stopColor={mix(88, "black")} />
				</linearGradient>
				<linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="white" stopOpacity={tone === "paper" ? 0.9 : 0.42} />
					<stop offset="0.55" stopColor="white" stopOpacity="0" />
				</linearGradient>
			</defs>
			<rect x="2" y="2" width="60" height="60" rx="18" fill={`url(#${id}b)`} />
			<Scene glyph={glyph} id={id} />
			<rect x="2.6" y="2.6" width="58.8" height="58.8" rx="17.4" fill="none" stroke={`url(#${id}g)`} strokeWidth="1.4" />
			<rect
				x="2"
				y="2"
				width="60"
				height="60"
				rx="18"
				fill="none"
				stroke="var(--foreground)"
				strokeOpacity={tone === "paper" ? 0.1 : 0.05}
				strokeWidth="1"
			/>
		</svg>
	);
}

/** A drawn success tick: emerald disc, top-lit, with a rounded check. */
export function CheckDot({ className }: { className?: string }) {
	const id = useId().replace(/[^a-zA-Z0-9]/g, "");
	return (
		<svg viewBox="0 0 20 20" aria-hidden className={cn("shrink-0", className)}>
			<defs>
				<linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
					<stop offset="0" stopColor="#34d399" />
					<stop offset="1" stopColor="#059669" />
				</linearGradient>
			</defs>
			<circle cx="10" cy="10" r="9.5" fill={`url(#${id})`} />
			<circle cx="10" cy="10" r="9" fill="none" stroke="white" strokeOpacity=".35" />
			<path d="M5.8 10.3l2.8 2.8 5.6-6.2" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
		</svg>
	);
}
