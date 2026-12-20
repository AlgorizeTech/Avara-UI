"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, KeyboardEvent } from "react";
import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  BookOpenIcon,
  CodeIcon,
  HistoryIcon,
  HomeIcon,
  LifeBuoyIcon,
  SearchIcon,
  TagIcon,
  TerminalIcon,
} from "@/components/custom/ui/animated-icons";
import {
  NOT_FOUND_EASE,
  NOT_FOUND_TRAY,
  NOT_FOUND_WELL,
  NotFoundActions,
  NotFoundShell,
  rise,
} from "@/components/custom/ui/not-found-parts";
import type {
  NotFoundBaseProps,
  NotFoundSuggestion,
} from "@/components/custom/ui/not-found-types";

export interface SearchNotFoundSectionProps extends NotFoundBaseProps {
  /** Pages to offer. Each `category` becomes a tab. */
  suggestions?: NotFoundSuggestion[];
  /** Placeholder of the search field */
  placeholder?: string;
  /** Called with the query when the visitor submits the search field. */
  onSearch?: (query: string) => void;
}

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const ALL = "All";

/** The house pill switch: one pill glides to the active tab, a fainter one follows the pointer. */
function CategoryTabs({
  tabs,
  value,
  onChange,
}: {
  tabs: string[];
  value: string;
  onChange: (tab: string) => void;
}) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [box, setBox] = useState({ left: 0, width: 0 });
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();

  useIsoLayoutEffect(() => {
    const measure = () => {
      const el = refs.current[value];
      if (el) setBox({ left: el.offsetLeft, width: el.offsetWidth });
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [value, tabs]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = tabs[(tabs.indexOf(value) + step + tabs.length) % tabs.length];
    if (next === undefined) return;
    onChange(next);
    refs.current[next]?.focus();
  };

  return (
    <div
      {...containerProps}
      role="tablist"
      aria-label="Page categories"
      onKeyDown={onKeyDown}
      className={cn(
        "relative flex w-fit max-w-full gap-0.5 rounded-full p-1 [overflow-x:auto] [overflow-y:hidden] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
        NOT_FOUND_WELL,
      )}
    >
      <span ref={pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0" />
      <span
        aria-hidden
        className={`pointer-events-none absolute bottom-1 top-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[left,width] duration-700 ${NOT_FOUND_EASE} motion-reduce:transition-none`}
        style={{ left: box.left, width: box.width }}
      />
      {tabs.map((tab) => (
        <button
          key={tab}
          ref={(el) => {
            refs.current[tab] = el;
          }}
          data-pill
          type="button"
          role="tab"
          aria-selected={tab === value}
          tabIndex={tab === value ? 0 : -1}
          onClick={() => onChange(tab)}
          className={cn(
            "relative z-10 shrink-0 rounded-full px-3.5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
            tab === value ? "text-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}

export function SearchNotFoundSection({
  code = "404",
  title = "We couldn't find that page",
  description = "It may have moved or never existed. Search the site, or jump to one of these.",
  primaryAction,
  secondaryAction = { label: "Back to home", href: "/", icon: <HomeIcon className="size-4" /> },
  suggestions = [
    { label: "Getting started", description: "/docs/getting-started", href: "/docs/getting-started", category: "Docs", icon: <BookOpenIcon /> },
    { label: "Installation", description: "/docs/installation", href: "/docs/installation", category: "Docs", icon: <TerminalIcon /> },
    { label: "API reference", description: "/docs/api", href: "/docs/api", category: "Docs", icon: <CodeIcon /> },
    { label: "Pricing", description: "/pricing", href: "/pricing", category: "Product", icon: <TagIcon /> },
    { label: "Changelog", description: "/changelog", href: "/changelog", category: "Product", icon: <HistoryIcon /> },
    { label: "Contact support", description: "/support", href: "/support", category: "Help", icon: <LifeBuoyIcon /> },
  ],
  placeholder = "Search pages, guides and components",
  onSearch,
  color,
  linkComponent: Link = "a",
  className,
  ...props
}: SearchNotFoundSectionProps) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState(ALL);
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();

  const tabs = useMemo(
    () => [ALL, ...Array.from(new Set(suggestions.map((s) => s.category).filter((c): c is string => !!c)))],
    [suggestions],
  );

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    return suggestions
      .filter((s) => tab === ALL || s.category === tab)
      .filter((s) => !q || `${s.label} ${s.description ?? ""}`.toLowerCase().includes(q))
      .slice(0, 5);
  }, [suggestions, tab, query]);

  // The rows under the pointer are replaced, so the hover pill lets go.
  useEffect(() => hide(), [tab, query, hide]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    onSearch?.(query.trim());
  };

  return (
    <NotFoundShell color={color} className={className} {...props}>
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-[18%] -z-10 size-[min(80vw,520px)] -translate-x-1/2 rounded-full bg-primary/10 blur-[110px]"
      />
      <div className="flex w-full max-w-xl flex-col items-center">
        <h1
          className="nf-focus select-none text-[clamp(4rem,16vw,6rem)] font-semibold leading-none tracking-[-0.04em]"
          style={rise(0)}
        >
          {code}
        </h1>
        <h2 className="nf-rise mt-5 text-balance text-[clamp(1.375rem,4vw,2rem)] font-medium leading-[1.15] tracking-[-0.02em]" style={rise(2)}>
          {title}
        </h2>
        <p className="nf-rise mt-2.5 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground sm:text-[15px]" style={rise(3)}>
          {description}
        </p>

        <div className={cn("nf-rise mt-8 w-full p-2 text-left sm:p-3", NOT_FOUND_TRAY)} style={rise(4)}>
          <form
            role="search"
            onSubmit={submit}
            className={cn(
              "flex items-center gap-2 rounded-full p-1.5 pl-4 transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30",
              NOT_FOUND_WELL,
            )}
          >
            <SearchIcon className="size-4 shrink-0 text-muted-foreground" animated={false} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={placeholder}
              aria-label="Search the site"
              className="h-9 min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              aria-label="Search"
              className={`grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-[transform,background-color] duration-500 ${NOT_FOUND_EASE} hover:bg-primary/90 active:scale-[0.96] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
            >
              <ArrowRightIcon className="size-4" />
            </button>
          </form>

          {tabs.length > 2 && (
            <div className="mt-3 px-1">
              <CategoryTabs tabs={tabs} value={tab} onChange={setTab} />
            </div>
          )}

          <div {...containerProps} className="relative mt-2" role="tabpanel">
            <span ref={pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0" />
            {rows.length === 0 ? (
              <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                No pages match &ldquo;{query.trim()}&rdquo;. Press enter to search the whole site.
              </p>
            ) : (
              rows.map((row, i) => (
                <Link
                  key={`${tab}|${query}|${row.href}`}
                  data-pill
                  href={row.href}
                  className="nf-rise group/row relative z-10 flex items-center gap-3 rounded-2xl px-2.5 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  style={rise(i)}
                >
                  <span className={cn("grid size-9 shrink-0 place-items-center rounded-xl text-muted-foreground transition-colors duration-500 group-hover/row:text-foreground [&_svg]:size-4", NOT_FOUND_WELL)}>
                    {row.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">{row.label}</span>
                    {row.description && <span className="block truncate text-xs text-muted-foreground">{row.description}</span>}
                  </span>
                  <ArrowUpRightIcon className="size-4 shrink-0 text-muted-foreground opacity-0 transition-opacity duration-500 group-hover/row:opacity-100 group-focus-visible/row:opacity-100" />
                </Link>
              ))
            )}
          </div>
        </div>

        <NotFoundActions
          className="mt-6"
          primary={primaryAction}
          secondary={secondaryAction}
          linkComponent={Link}
          index={5}
        />
      </div>
    </NotFoundShell>
  );
}

export default SearchNotFoundSection;
