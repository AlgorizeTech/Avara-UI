"use client";

import {
	AlignLeftIcon,
	ArrowUpIcon,
	ChevronDownIcon,
} from "@/components/custom/ui/animated-icons";
import {
	blurIn,
	nearestScrollable,
	prefersReducedMotion,
	scrollWithin,
	useActivePill,
	useHoverPill,
	useSwapBlur,
} from "@/lib/animate";
import { cn } from "@/lib/utils";
import React, {
	useCallback,
	useEffect,
	useMemo,
	useRef,
	useState,
} from "react";

export interface TOCHeading {
	id: string;
	title: string;
	/** 1 is a main section, 2 and 3 are indented subsections. */
	level: 1 | 2 | 3;
}

export type TOCVariant = "tray" | "line" | "well";
export type TOCCollapsible = "mobile" | "always" | "never";

export interface TableOfContentsProps
	extends Omit<React.HTMLAttributes<HTMLElement>, "color"> {
	/** The outline. Leave it out and pass `contentRef` to read it from the page. */
	headings?: TOCHeading[];
	/** An element whose `h2`, `h3` and `h4` headings become the outline. Headings without an `id` get one. */
	contentRef?: React.RefObject<HTMLElement | null>;
	/** Controlled highlight. While set, the scroll spy only drives the progress bar. */
	activeId?: string;
	onSelectHeading?: (id: string) => void;
	/** `tray` is a white card lit by a shadow; `line` sits on the page beside a thin track; `well` has no surface of its own and is meant for a soft gray panel, where the active row lifts as a white pill. */
	variant?: TOCVariant;
	showProgress?: boolean;
	/** The heading above the list, and the landmark's accessible name. */
	sidebarTitle?: string;
	/** `mobile` folds into a bar below 768 px, `always` folds at every width, `never` stays open. */
	collapsible?: TOCCollapsible;
	/** Pixels kept free above a heading after a jump (the height of a sticky header). */
	offset?: number;
}

// ---- Skins: every colour, radius and shadow lives here ----------------------------------

const TRAY_SHADOW =
	"shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const PILL_SHADOW =
	"shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";

const SKINS: Record<
	TOCVariant,
	{
		root: string;
		head: string;
		chip: string;
		list: string;
		/** Extra classes for the `ul`: the line variant draws its track and fill here. */
		track: string;
		bar: boolean;
		item: string;
		indent: [string, string, string];
		hover: string;
		active: string;
		thumb: boolean;
		dot: boolean;
	}
> = {
	tray: {
		root: `rounded-[1.75rem] bg-card p-1.5 ring-1 ring-[#F7F7F6] dark:ring-border/60 ${TRAY_SHADOW}`,
		head: "rounded-[1.25rem] px-3 py-2.5",
		chip: WELL,
		list: "px-0 pb-1 pt-1",
		track: "",
		bar: true,
		item: "rounded-2xl py-2 pr-3",
		indent: ["pl-3", "pl-6", "pl-9"],
		hover: "rounded-2xl bg-foreground/[0.05]",
		active: "rounded-2xl bg-[#F7F7F6] dark:bg-background/50",
		thumb: false,
		dot: true,
	},
	line: {
		root: "",
		head: "max-md:rounded-full max-md:bg-[#F7F7F6] max-md:px-4 max-md:py-2.5 max-md:dark:bg-background/50 md:px-4 md:py-1",
		chip: WELL,
		list: "pt-1",
		track:
			"before:pointer-events-none before:absolute before:inset-y-1 before:left-0 before:w-0.5 before:rounded-full before:bg-foreground/10 after:pointer-events-none after:absolute after:inset-y-1 after:left-0 after:w-0.5 after:origin-top after:rounded-full after:bg-primary/35 after:transition-transform after:duration-500 after:ease-[cubic-bezier(0.22,1,0.36,1)] after:[transform:scaleY(var(--toc-progress))] motion-reduce:after:transition-none",
		bar: false,
		item: "rounded-r-xl py-1.5 pr-3",
		indent: ["pl-4", "pl-7", "pl-10"],
		hover: "rounded-r-xl bg-foreground/[0.04]",
		active: "rounded-r-xl bg-primary/[0.07]",
		thumb: true,
		dot: false,
	},
	well: {
		root: "",
		head: `max-md:rounded-full max-md:bg-card max-md:px-4 max-md:py-2.5 max-md:shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] md:px-3 md:py-2`,
		chip: WELL,
		list: "pt-1",
		track: "",
		bar: true,
		item: "rounded-2xl py-2 pr-3",
		indent: ["pl-3", "pl-6", "pl-9"],
		hover: "rounded-2xl bg-foreground/[0.05]",
		active: `rounded-2xl bg-card ${PILL_SHADOW}`,
		thumb: false,
		dot: true,
	},
};

const MODES: Record<
	TOCCollapsible,
	{ wrap: string; chevron: string; current: string; head: string; folds: boolean }
> = {
	mobile: {
		wrap: "md:visible md:grid-rows-[1fr]",
		chevron: "md:hidden",
		current: "md:hidden",
		head: "md:pointer-events-none",
		folds: true,
	},
	always: { wrap: "", chevron: "", current: "", head: "", folds: true },
	never: {
		wrap: "",
		chevron: "hidden",
		current: "hidden",
		head: "pointer-events-none",
		folds: false,
	},
};

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

// ---- Reading the page ---------------------------------------------------------------------

const slugify = (text: string) =>
	text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, "-")
		.replace(/^-+|-+$/g, "") || "section";

/** Every h2 to h4 under `root`, giving each one without an `id` a stable, unique one. */
function readHeadings(root: HTMLElement): TOCHeading[] {
	const used = new Set<string>();
	const found: TOCHeading[] = [];
	root.querySelectorAll<HTMLElement>("h2, h3, h4").forEach((el) => {
		const title = el.textContent?.trim();
		if (!title) return;
		let id = el.id;
		if (!id) {
			const base = slugify(title);
			id = base;
			for (let n = 2; used.has(id) || document.getElementById(id); n++) {
				id = `${base}-${n}`;
			}
			el.id = id;
		}
		used.add(id);
		found.push({ id, title, level: Math.min(3, Number(el.tagName[1]) - 1) as 1 | 2 | 3 });
	});
	return found;
}

/**
 * The element with this `id`. When the same id appears more than once on the page (two
 * outlines over two copies of an article), the one sharing the closest ancestor with
 * `from` wins, so each outline drives its own article instead of the first one in the DOM.
 */
function findHeading(id: string, from: Element | null): HTMLElement | null {
	const all = Array.from(
		document.querySelectorAll<HTMLElement>(`[id="${id.replace(/["\\]/g, "\\$&")}"]`),
	);
	if (all.length < 2 || !from) return all[0] ?? null;
	for (let node = from.parentElement; node; node = node.parentElement) {
		for (const el of all) if (node.contains(el)) return el;
	}
	return all[0] ?? null;
}

const sameHeadings = (a: TOCHeading[], b: TOCHeading[]) =>
	a.length === b.length &&
	a.every((h, i) => h.id === b[i]?.id && h.title === b[i]?.title && h.level === b[i]?.level);

// ---- Component -------------------------------------------------------------------------------

export function TableOfContentsBlock({
	headings,
	contentRef,
	activeId: controlledId,
	onSelectHeading,
	variant = "tray",
	showProgress = true,
	sidebarTitle = "On this page",
	collapsible = "mobile",
	offset = 24,
	className,
	...props
}: TableOfContentsProps) {
	const skin = SKINS[variant];
	const mode = MODES[collapsible];

	const rootRef = useRef<HTMLElement>(null);
	const headRef = useRef<HTMLElement>(null);
	const listRef = useRef<HTMLDivElement | null>(null);

	const [scanned, setScanned] = useState<TOCHeading[]>([]);
	const list = headings ?? scanned;
	const listRef2 = useRef(list);
	listRef2.current = list;
	const key = useMemo(() => list.map((h) => h.id).join("|"), [list]);

	const [spyId, setSpyId] = useState<string | undefined>(list[0]?.id);
	const [progress, setProgress] = useState(0);
	/** How far down the list the active row ends (0 to 1): the line variant's fill stops there. */
	const [fill, setFill] = useState(0);
	const [open, setOpen] = useState(false);
	const [wide, setWide] = useState(false);
	const locked = useRef(false);
	const lockTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
	const measureRef = useRef<() => void>(() => {});

	const activeId = controlledId ?? spyId ?? list[0]?.id;
	const current = list.find((h) => h.id === activeId);
	const showList = open || !mode.folds;

	const { containerProps, pillRef: hoverRef, hide } = useHoverPill<HTMLDivElement>();
	const activePillRef = useActivePill();
	useSwapBlur(headRef, current?.id, 0, 1.4);

	// Headings read from the page, kept in step as the content changes.
	useEffect(() => {
		const root = contentRef?.current;
		if (headings || !root) return;
		let frame = 0;
		const sync = () => {
			frame = 0;
			const next = readHeadings(root);
			setScanned((prev) => (sameHeadings(prev, next) ? prev : next));
		};
		sync();
		const observer = new MutationObserver(() => {
			if (!frame) frame = requestAnimationFrame(sync);
		});
		observer.observe(root, { childList: true, subtree: true, characterData: true });
		return () => {
			observer.disconnect();
			cancelAnimationFrame(frame);
		};
	}, [contentRef, headings]);

	// Scroll spy and reading progress. The reading line sits just below the jump offset.
	useEffect(() => {
		const items = listRef2.current;
		if (!items.length) return;
		const first = findHeading(items[0]!.id, rootRef.current);
		const scroller =
			(first && nearestScrollable(first)) ||
			(rootRef.current && nearestScrollable(rootRef.current)) ||
			null;
		const target: HTMLElement | Window = scroller ?? window;
		let frame = 0;

		const measure = () => {
			frame = 0;
			const top = scroller ? scroller.getBoundingClientRect().top : 0;
			// A scaled ancestor (a docs preview) shrinks rects but not scroll offsets.
			const scale = scroller && scroller.offsetHeight
				? scroller.getBoundingClientRect().height / scroller.offsetHeight || 1
				: 1;
			const y = scroller ? scroller.scrollTop : window.scrollY;
			const max = scroller
				? scroller.scrollHeight - scroller.clientHeight
				: document.documentElement.scrollHeight - window.innerHeight;
			setProgress(max > 0 ? Math.round(Math.min(1, Math.max(0, y / max)) * 200) / 200 : 0);
			if (locked.current) return;
			let id = items[0]!.id;
			for (const h of items) {
				const el = findHeading(h.id, rootRef.current);
				if (!el) continue;
				if ((el.getBoundingClientRect().top - top) / scale <= offset + 8) id = h.id;
				else break;
			}
			if (max > 0 && y >= max - 2) id = items[items.length - 1]!.id;
			setSpyId(id);
		};
		const schedule = () => {
			if (!frame) frame = requestAnimationFrame(measure);
		};
		measureRef.current = measure;
		measure();
		target.addEventListener("scroll", schedule, { passive: true });
		window.addEventListener("resize", schedule);
		return () => {
			target.removeEventListener("scroll", schedule);
			window.removeEventListener("resize", schedule);
			cancelAnimationFrame(frame);
		};
	}, [key, offset, wide]);

	useEffect(() => () => clearTimeout(lockTimer.current), []);

	useEffect(() => {
		const query = window.matchMedia("(min-width: 768px)");
		const sync = () => setWide(query.matches);
		sync();
		query.addEventListener("change", sync);
		return () => query.removeEventListener("change", sync);
	}, []);

	// The list scrolls on its own when it is taller than its box: keep the active row in view.
	useEffect(() => {
		const host = listRef.current;
		const row = host?.querySelector<HTMLElement>('[data-active="true"]');
		if (!host || !row) return;
		const behavior = prefersReducedMotion() ? "auto" : "smooth";
		if (row.offsetTop < host.scrollTop + 8) {
			host.scrollTo({ top: row.offsetTop - 8, behavior });
		} else if (row.offsetTop + row.offsetHeight > host.scrollTop + host.clientHeight - 8) {
			host.scrollTo({ top: row.offsetTop + row.offsetHeight - host.clientHeight + 8, behavior });
		}
	}, [activeId]);

	useEffect(() => {
		const row = listRef.current?.querySelector<HTMLElement>('[data-active="true"]');
		const track = row?.offsetParent as HTMLElement | null;
		if (!row || !track || track.offsetHeight <= 8) return;
		// The fill spans the track inset by 4px at each end; end it at the bottom of the active row.
		const next = (row.offsetTop + row.offsetHeight - 4) / (track.offsetHeight - 8);
		setFill(Math.min(1, Math.max(0, next)));
	}, [activeId, key, wide, open]);

	useEffect(() => hide(), [key, hide]);

	// First load: the header, then the rows top to bottom, then the pills, then the footer.
	const arrived = useRef(false);
	useEffect(() => {
		const root = rootRef.current;
		if (arrived.current || !list.length || !root) return;
		arrived.current = true;
		const rows = Array.from(root.querySelectorAll<HTMLElement>("[data-toc-label]"));
		blurIn(Array.from(root.querySelectorAll<HTMLElement>("[data-toc-head]")), 0, 0);
		blurIn(rows, 40, 120);
		blurIn(Array.from(root.querySelectorAll<HTMLElement>("[data-toc-foot]")), 0, 120 + rows.length * 40);
		const pill = activePillRef.current;
		if (pill && !prefersReducedMotion() && typeof pill.animate === "function") {
			pill.animate(
				[
					{ opacity: 0, filter: "blur(8px)" },
					{ opacity: 1, filter: "blur(0px)" },
				],
				{ duration: 450, delay: 120 + Math.min(rows.length, 8) * 40, easing: "cubic-bezier(0.22,1,0.36,1)", fill: "backwards" },
			);
		}
	}, [list.length, activePillRef]);

	const select = (event: React.MouseEvent<HTMLAnchorElement>, id: string) => {
		onSelectHeading?.(id);
		setOpen(false);
		const el = findHeading(id, rootRef.current);
		if (!el) return;
		event.preventDefault();
		locked.current = true;
		setSpyId(id);
		clearTimeout(lockTimer.current);
		lockTimer.current = setTimeout(() => {
			locked.current = false;
			measureRef.current();
		}, 900);
		scrollWithin(nearestScrollable(el), el, offset);
		try {
			history.replaceState(null, "", `#${id}`);
		} catch {
			/* sandboxed frames refuse it */
		}
	};

	const toTop = useCallback(() => {
		const first = findHeading(listRef2.current[0]?.id ?? "", rootRef.current);
		const scroller = first ? nearestScrollable(first) : null;
		const behavior = prefersReducedMotion() ? "auto" : "smooth";
		(scroller ?? window).scrollTo({ top: 0, behavior });
	}, []);

	if (!list.length) return null;

	const percent = Math.round(progress * 100);
	const folded = mode.folds && !wide;
	const HeadTag = mode.folds ? "button" : "div";
	const headProps = mode.folds
		? {
				type: "button" as const,
				"aria-expanded": folded ? open : undefined,
				tabIndex: folded ? 0 : -1,
				onClick: () => setOpen((value) => !value),
			}
		: {};

	return (
		<nav
			ref={rootRef}
			aria-label={sidebarTitle}
			className={cn("flex w-full flex-col text-foreground", skin.root, className)}
			{...props}
		>
			<HeadTag
				ref={headRef as React.Ref<never>}
				{...headProps}
				className={cn(
					"flex w-full items-center gap-3 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring/30",
					skin.head,
					mode.head,
				)}
			>
				<span data-toc-head className="flex min-w-0 flex-1 items-center gap-2.5">
					<AlignLeftIcon className="size-4 shrink-0 text-muted-foreground" />
					<span className="flex min-w-0 flex-col">
						<span className="text-xs font-medium text-muted-foreground">{sidebarTitle}</span>
						<span
							data-swap
							className={cn(
								"truncate text-[13px] font-medium leading-tight sm:text-sm",
								mode.current,
							)}
						>
							{current?.title}
						</span>
					</span>
				</span>
				{showProgress && (
					<span data-toc-head className="shrink-0 text-xs tabular-nums text-muted-foreground">
						{percent}%
					</span>
				)}
				<span
					data-toc-head
					aria-hidden
					className={cn(
						"grid size-7 shrink-0 place-items-center rounded-full text-muted-foreground transition-[transform,background-color] duration-500",
						SOFT,
						skin.chip,
						open && "rotate-180",
						mode.chevron,
					)}
				>
					<ChevronDownIcon className="size-4" />
				</span>
			</HeadTag>

			{showProgress && skin.bar && (
				<div
					role="progressbar"
					aria-label="Reading progress"
					aria-valuemin={0}
					aria-valuemax={100}
					aria-valuenow={percent}
					data-toc-head
					className={cn(
						"mx-3 h-1 overflow-hidden rounded-full bg-foreground/[0.06]",
						
					)}
				>
					<div
						className={cn(
							"h-full w-full origin-left rounded-full bg-primary transition-transform duration-500 motion-reduce:transition-none",
							SOFT,
						)}
						style={{ transform: `scaleX(${progress})` }}
					/>
				</div>
			)}

			<div
				className={cn(
					"grid min-h-0 flex-1 transition-[grid-template-rows,visibility] duration-500 motion-reduce:transition-none",
					SOFT,
					showList ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]",
					mode.wrap,
				)}
			>
				<div className="flex min-h-0 flex-col overflow-hidden">
					<div
						ref={listRef}
						{...containerProps}
						className={cn(
							"relative min-h-0 flex-1 max-h-72 [overflow-y:auto] [scrollbar-width:none] md:max-h-[28rem] [&::-webkit-scrollbar]:hidden",
							skin.list,
						)}
					>
						<span
							ref={hoverRef}
							aria-hidden
							className={cn("pointer-events-none absolute left-0 top-0 z-[1] opacity-0", skin.hover)}
						/>
						<span
							ref={activePillRef}
							aria-hidden
							className={cn("pointer-events-none absolute left-0 top-0 z-[1] opacity-0", skin.active)}
						>
							{skin.thumb && (
								<span className="absolute inset-y-1 left-0 w-0.5 rounded-full bg-primary" />
							)}
						</span>
						<ul
							className={cn("relative m-0 list-none p-0", skin.track)}
							style={{ ["--toc-progress" as string]: fill }}
						>
							{list.map((h) => {
								const active = h.id === activeId;
								return (
									<li key={h.id}>
										<a
											href={`#${h.id}`}
											data-pill
											data-active={active}
											aria-current={active ? "location" : undefined}
											onClick={(event) => select(event, h.id)}
											className={cn(
												"relative z-10 flex items-center gap-2 outline-none transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring/50 motion-reduce:transition-none",
												skin.item,
												skin.indent[h.level - 1],
												h.level === 1
													? "text-[13px] font-medium sm:text-sm"
													: "text-xs font-medium sm:text-[13px]",
												active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
											)}
										>
											<span data-toc-label className="min-w-0 flex-1 truncate">
												{h.title}
											</span>
											{skin.dot && (
												<span
													aria-hidden
													className={cn(
														"size-1.5 shrink-0 rounded-full bg-primary transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none",
														active ? "scale-100" : "scale-0",
													)}
												/>
											)}
										</a>
									</li>
								);
							})}
						</ul>
					</div>

					<div
						data-toc-foot
						className={cn(
							"mt-auto flex justify-start px-1 pb-1 pt-1.5 transition-[opacity,transform,filter] duration-500 motion-reduce:transition-none",
							SOFT,
							progress > 0.03
								? "translate-y-0 opacity-100 [filter:none]"
								: "pointer-events-none translate-y-1 opacity-0 blur-sm",
						)}
					>
						<button
							type="button"
							onClick={toTop}
							tabIndex={progress > 0.03 ? 0 : -1}
							className={cn(
								"group inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground outline-none transition-colors duration-500 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/30",
								SOFT,
								variant === "line" && "ml-1",
							)}
						>
							<ArrowUpIcon className="size-3.5" />
							Back to top
						</button>
					</div>
				</div>
			</div>
		</nav>
	);
}

export default TableOfContentsBlock;
