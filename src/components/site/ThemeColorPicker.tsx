import React from "react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { THEME_PRESETS } from "@/lib/theme-presets";
import { toThemeAccent } from "@/lib/theme-accent";
import { resolveAccent } from "@/lib/accent";
import { Cell, Shell } from "@/components/custom/color-picker";
import { useSlidingPill } from "@/components/site/sliding-pill";

export interface ThemeColorPickerProps {
	color: string;
	onChange: (color: string) => void;
	label?: string;
	className?: string;
	/** Adds a "Themes" panel: pick one of the website themes for the preview only. */
	themes?: boolean;
}

/** Preset swatches, in display order. Ids must match `PRESET_HEX` in lib/accent. */
const SWATCHES = [
	{ id: "lavender", bg: "bg-[#9b8afb]" },
	{ id: "indigo", bg: "bg-indigo-500" },
	{ id: "rose", bg: "bg-rose-500" },
	{ id: "emerald", bg: "bg-emerald-500" },
];

const SELECTED_RING =
	"ring-2 ring-offset-1 sm:ring-offset-2 ring-offset-background ring-foreground/70";

const isDefault = (c?: string) => !c || c === "default" || c === "primary";

export function ThemeColorPicker({
	color,
	onChange,
	label = "Theme",
	className,
	themes = false,
}: ThemeColorPickerProps) {
	const [open, setOpen] = React.useState(false);
	const { resolvedTheme } = useTheme();
	const mode = resolvedTheme === "dark" ? "dark" : "light";
	const pill = useSlidingPill(color);
	const [hovered, setHovered] = React.useState<string | null>(null);
	const hover = useSlidingPill(hovered, "data-pill-hover");
	const { ref: setPillRef } = pill;
	const { ref: setHoverRef } = hover;
	const gridRef = React.useCallback(
		(el: HTMLDivElement | null) => {
			setPillRef(el);
			setHoverRef(el);
		},
		[setPillRef, setHoverRef],
	);

	// What the collapsed pill shows: the chosen colour (black until one is picked).
	const preset = THEME_PRESETS.find((p) => toThemeAccent(p.name) === color);
	const fill = preset
		? preset.colors[mode].primary
		: isDefault(color)
			? "var(--primary)"
			: (resolveAccent(color) ?? "var(--primary)");
	const note = preset ? preset.label : isDefault(color) ? "Default" : color;

	return (
		<Shell
			open={open}
			setOpen={setOpen}
			label={label}
			note={note}
			fill={fill}
			overlay
			className={cn(themes && "max-w-[22rem]", className)}>
			{!themes && (
			<Cell row={0}>
				<div className="flex flex-wrap items-center gap-1.5 px-1">
					<button
						type="button"
						onClick={() => onChange("primary")}
						className={cn(
							"rounded-full px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
							isDefault(color)
								? "bg-primary text-primary-foreground"
								: "bg-muted/60 text-muted-foreground hover:text-foreground",
						)}>
						Default
					</button>
					{SWATCHES.map((c) => (
						<button
							key={c.id}
							type="button"
							onClick={() => onChange(c.id)}
							title={c.id}
							aria-label={c.id}
							aria-pressed={color === c.id}
							className={cn(
								"size-7 shrink-0 rounded-full transition-all duration-200 cursor-pointer",
								c.bg,
								color === c.id ? `${SELECTED_RING} scale-110` : "hover:scale-110",
							)}
						/>
					))}
					<div
						className={cn(
							"relative size-7 shrink-0 overflow-hidden rounded-full border transition-all cursor-pointer",
							color.startsWith("#")
								? `border-foreground/70 ${SELECTED_RING}`
								: "border-foreground/15 hover:scale-110",
						)}>
						<input
							type="color"
							aria-label="Custom colour"
							value={color.startsWith("#") ? color : "#9b8afb"}
							onChange={(e) => onChange(e.target.value)}
							className="absolute inset-[-10px] size-10 cursor-pointer opacity-0"
						/>
						<div
							className="size-full"
							style={{
								background: color.startsWith("#")
									? color
									: "conic-gradient(#ef4444,#eab308,#22c55e,#06b6d4,#8b5cf6,#ef4444)",
							}}
						/>
					</div>
				</div>
			</Cell>
			)}
			{themes && (
				<Cell row={0}>
					<div className="flex items-center justify-between gap-2 px-1">
						<span className="text-xs text-muted-foreground">
							{isDefault(color) ? "Using the site theme" : "Applies to this page's previews only"}
						</span>
						<button
							type="button"
							disabled={isDefault(color)}
							onClick={() => onChange("primary")}
							className="rounded-full bg-muted/60 px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors cursor-pointer hover:text-foreground disabled:cursor-default disabled:opacity-40 disabled:hover:text-muted-foreground">
							Reset
						</button>
					</div>
				</Cell>
			)}
			{themes && (
				<div
					ref={gridRef}
					onPointerLeave={() => setHovered(null)}
					className="relative grid max-h-72 grid-cols-3 gap-2 overflow-y-auto p-1 py-1.5">
					{pill.pill("z-10 rounded-2xl bg-foreground/[0.09]")}
					{THEME_PRESETS.map((p, i) => {
						const c = p.colors[mode];
						const value = toThemeAccent(p.name);
						const selected = color === value;
						return (
							<Cell key={p.name} row={1 + (i >> 1)} col={i & 1}>
								<button
									type="button"
									aria-pressed={selected}
									data-pill-active={selected || undefined}
									data-pill-hover={hovered === p.name || undefined}
									onPointerEnter={() => setHovered(p.name)}
									onFocus={() => setHovered(p.name)}
									onBlur={() => setHovered(null)}
									onClick={() => onChange(selected ? "primary" : value)}
									style={{ background: c.background, color: c.foreground, borderColor: c.border }}
									className={cn(
										"relative flex w-full flex-col gap-3 rounded-2xl border p-3 text-left cursor-pointer",
										selected && !pill.ready && "after:pointer-events-none after:absolute after:inset-0 after:rounded-2xl after:bg-foreground/[0.09]",
									)}>
									<span className="flex -space-x-2">
										{[c.primary, c.secondary, c.accent, c.muted].map((fill, j) => (
											<span
												key={j}
												className="size-6 rounded-full shadow-[0_1px_2px_rgb(0_0_0/0.18)] ring-2"
												style={{ background: fill, ["--tw-ring-color" as string]: c.background }}
											/>
										))}
									</span>
									<span className="flex items-center justify-between gap-2">
										<span className="truncate text-xs font-medium">{p.label}</span>
										{selected && (
											<svg viewBox="0 0 12 12" aria-hidden className="size-3 shrink-0">
												<path
													d="m2.5 6.2 2.2 2.2 4.8-4.8"
													fill="none"
													stroke="currentColor"
													strokeWidth="1.6"
													strokeLinecap="round"
													strokeLinejoin="round"
												/>
											</svg>
										)}
									</span>
								</button>
							</Cell>
						);
					})}
					{hover.pill("z-10 rounded-2xl bg-foreground/[0.05]")}
				</div>
			)}
		</Shell>
	);
}
