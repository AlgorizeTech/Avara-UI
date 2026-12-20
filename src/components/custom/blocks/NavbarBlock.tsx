"use client";

import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import {
  ArrowRightIcon,
  CheckIcon,
  ChevronDownIcon,
  HeartIcon,
  MenuIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon,
  ShoppingBagIcon,
  StarIcon,
  TagIcon,
  TruckIcon,
  UserIcon,
} from "@/components/custom/ui/animated-icons";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "./DialogBlock";
import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "./Drawer";
import { Popover, PopoverContent, PopoverTrigger } from "./PopoverBlock";
import { getThemeStyles } from "./navbar-theme";
import {
  DEFAULT_CART,
  DEFAULT_CATEGORIES,
  DEFAULT_LINKS,
  DEFAULT_SEARCH_ITEMS,
  DEFAULT_TRENDING,
  type NavbarCartItem,
  type NavbarCategory,
  type NavbarLink,
  type NavbarProduct,
  type NavbarSearchItem,
} from "./navbar-data";

export type {
  NavbarCartItem,
  NavbarCategory,
  NavbarLink,
  NavbarLinkGroup,
  NavbarProduct,
  NavbarPromo,
  NavbarSearchItem,
} from "./navbar-data";

export type NavbarColor = "primary" | "indigo" | "rose" | "emerald" | "zinc" | (string & {});

export interface NavbarProps {
  /** Accent for the announcement bar, chips and buttons: a named theme, `primary`, or any hex. */
  color?: NavbarColor;
  /** Brand name, shown when `logo` is not set. */
  logoText?: string;
  /** Your own logo element. Replaces `logoText`. */
  logo?: React.ReactNode;
  /** Where the logo links to. */
  homeHref?: string;
  /** Mega-menu categories. Each one opens a panel with products, link groups and a promo. */
  categories?: NavbarCategory[];
  /** Plain links after the categories. */
  links?: NavbarLink[];
  /** What the search dialog can find. */
  searchItems?: NavbarSearchItem[];
  /** Suggested searches shown before anything is typed. */
  trending?: string[];
  searchPlaceholder?: string;
  /** The cart's starting contents. The block keeps the live cart and reports changes through `onCartChange`. */
  cartItems?: NavbarCartItem[];
  onCartChange?: (items: NavbarCartItem[]) => void;
  /** Where the cart's "Checkout" button goes. */
  checkoutHref?: string;
  /** Spend that unlocks free delivery. Drives the cart's progress bar. */
  freeShippingThreshold?: number;
  /** The strip above the bar. Pass `null` to remove it. */
  announcement?: string | null;
  /** ISO 4217 code used to format prices. */
  currency?: string;
  /** Keep the bar fixed to the top while the page scrolls. */
  sticky?: boolean;
  /**
   * The element used for links. Defaults to a plain `a`, so this works in any
   * React app. In Next.js pass `next/link`: `linkComponent={Link}`.
   */
  linkComponent?: React.ElementType;
  /** The element used for product images. Defaults to `img`; pass `next/image` if you prefer it. */
  imageComponent?: React.ElementType;
}

const EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const ICON_BUTTON = cn(
  "relative grid size-10 shrink-0 cursor-pointer place-items-center rounded-full text-foreground transition-colors duration-500",
  EASE,
  FOCUS,
);
const HOVER_PILL = "pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0";
const SOFT_SHADOW = "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_12px_28px_-20px_rgb(0_0_0/0.22)]";

// Soft arrival: parts rise out of a blur, staggered by `--i`. Fill mode is
// `backwards`, so nothing (no resting `filter`) is left on the element after.
const NAVBAR_CSS = `
@keyframes nb-rise {
  from { opacity: 0; transform: translateY(10px); filter: blur(8px); }
  to { opacity: 1; transform: none; filter: blur(0); }
}
.nb-rise { animation: nb-rise 0.4s cubic-bezier(0.22, 1, 0.36, 1) backwards; animation-delay: calc(var(--i, 0) * 32ms); }
@keyframes nb-pop {
  0% { transform: scale(0.5); filter: blur(3px); opacity: 0; }
  60% { transform: scale(1.18); filter: blur(0); opacity: 1; }
  100% { transform: none; }
}
.nb-pop { animation: nb-pop 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) backwards; }
@media (prefers-reduced-motion: reduce) {
  .nb-rise, .nb-pop { animation: none; }
}
`;

const rise = (i: number) => ({ "--i": i }) as React.CSSProperties;

function formatMoney(value: number, currency: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency }).format(value);
}

function discountOf(p: NavbarProduct) {
  return p.originalPrice && p.originalPrice > p.price
    ? Math.round((1 - p.price / p.originalPrice) * 100)
    : 0;
}

type Theme = ReturnType<typeof getThemeStyles>["theme"];

// ──────────────────────────────────────────────────────────────────────────
// Product card (mega menu)
// ──────────────────────────────────────────────────────────────────────────
function QuickAdd({ product, theme, onAdd }: { product: NavbarProduct; theme: Theme; onAdd: () => void }) {
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);
  return (
    <button
      type="button"
      aria-label={`Add ${product.name} to cart`}
      onClick={() => {
        onAdd();
        setAdded(true);
        if (timer.current) clearTimeout(timer.current);
        timer.current = setTimeout(() => setAdded(false), 1400);
      }}
      className={cn(
        "absolute bottom-2.5 right-2.5 grid size-9 translate-y-1 cursor-pointer place-items-center rounded-full opacity-0 shadow-lg transition-[opacity,transform,background-color] duration-500 focus-visible:translate-y-0 focus-visible:opacity-100 group-hover/card:translate-y-0 group-hover/card:opacity-100",
        EASE,
        FOCUS,
        theme.bg,
      )}
    >
      {added ? <CheckIcon animateOnMount className="size-4" /> : <PlusIcon className="size-4" />}
    </button>
  );
}

function ProductCard({
  product,
  index,
  theme,
  currency,
  Link,
  Img,
  onAdd,
}: {
  product: NavbarProduct;
  index: number;
  theme: Theme;
  currency: string;
  Link: React.ElementType;
  Img: React.ElementType;
  onAdd: () => void;
}) {
  const pct = discountOf(product);
  const chip = pct ? `-${pct}%` : product.tag;
  return (
    <div className="nb-rise group/card relative" style={rise(index + 2)}>
      <Link href={product.href} className={cn("flex flex-col gap-3 rounded-2xl", FOCUS)}>
        <span className={cn("relative block aspect-square w-full overflow-hidden rounded-2xl", WELL)}>
          <Img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className={cn("size-full object-cover transition-transform duration-700 group-hover/card:scale-105", EASE)}
          />
          {chip && (
            <span
              className={cn(
                "absolute left-2.5 top-2.5 rounded-full px-2 py-0.5 text-[10px] font-semibold",
                pct ? "bg-destructive text-white" : "bg-background/90 text-foreground backdrop-blur-sm",
              )}
            >
              {chip}
            </span>
          )}
        </span>
        <span className="flex flex-col gap-0.5">
          <span className="truncate text-sm font-semibold text-foreground transition-colors duration-500 group-hover/card:text-[var(--navbar-accent)]">
            {product.name}
          </span>
          <span className="truncate text-xs text-muted-foreground">{product.subtitle}</span>
          <span className="mt-1 flex items-center justify-between gap-2">
            <span className="flex items-baseline gap-1.5">
              <span className="text-sm font-bold text-foreground">{formatMoney(product.price, currency)}</span>
              {product.originalPrice ? (
                <span className="text-xs text-muted-foreground line-through">
                  {formatMoney(product.originalPrice, currency)}
                </span>
              ) : null}
            </span>
            {product.rating ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-muted-foreground">
                <StarIcon animated={false} className="size-3 fill-amber-400 text-amber-400" />
                {product.rating.toFixed(1)}
              </span>
            ) : null}
          </span>
        </span>
      </Link>
      <QuickAdd product={product} theme={theme} onAdd={onAdd} />
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Mega panel content
// ──────────────────────────────────────────────────────────────────────────
function MegaContent({
  category,
  theme,
  currency,
  Link,
  Img,
  onAdd,
}: {
  category: NavbarCategory;
  theme: Theme;
  currency: string;
  Link: React.ElementType;
  Img: React.ElementType;
  onAdd: (p: NavbarProduct) => void;
}) {
  const { promo } = category;
  const base = category.products.length + 2;
  return (
    <div className="mx-auto grid max-w-6xl grid-cols-[minmax(0,1fr)_16rem] gap-8 px-6 py-8 xl:px-10">
      <div className="flex min-w-0 flex-col gap-6">
        <div className="nb-rise flex items-end justify-between gap-4" style={rise(0)}>
          <h3 className="text-lg font-bold tracking-tight text-foreground">{category.heading}</h3>
          <Link
            href={category.href}
            className={cn("group inline-flex items-center gap-1.5 rounded-full text-sm font-semibold", FOCUS, theme.text)}
          >
            View all
            <ArrowRightIcon
              animated={false}
              className={cn("size-4 transition-transform duration-500 group-hover:translate-x-0.5", EASE)}
            />
          </Link>
        </div>

        <div className="grid grid-cols-4 gap-4">
          {category.products.slice(0, 4).map((p, i) => (
            <ProductCard
              key={p.id}
              product={p}
              index={i}
              theme={theme}
              currency={currency}
              Link={Link}
              Img={Img}
              onAdd={() => onAdd(p)}
            />
          ))}
        </div>

        <div className="grid grid-cols-2 gap-6 pt-1">
          {category.groups.slice(0, 2).map((group, gi) => (
            <div key={group.title} className="nb-rise flex flex-col gap-2.5" style={rise(base + gi)}>
              <span className={cn("text-[11px] font-bold uppercase tracking-[0.12em]", theme.text)}>
                {group.title}
              </span>
              <div className="flex flex-wrap gap-2">
                {group.links.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className={cn(
                      "rounded-full px-3 py-1.5 text-xs font-medium text-foreground transition-colors duration-500 hover:bg-[var(--navbar-accent)] hover:text-[var(--theme-on-color,var(--primary-foreground))]",
                      EASE,
                      FOCUS,
                      WELL,
                    )}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Link
        href={promo.href}
        className={cn(
          "nb-rise group relative flex flex-col gap-4 overflow-hidden rounded-3xl p-3.5",
          FOCUS,
          "bg-[linear-gradient(to_bottom,color-mix(in_oklab,var(--navbar-accent)_8%,var(--background)),color-mix(in_oklab,var(--navbar-accent)_16%,var(--background)))]",
        )}
        style={rise(base + 1)}
      >
        <span className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-2xl bg-background/90 p-4">
          <span
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,color-mix(in_oklab,var(--navbar-accent)_14%,transparent),transparent_70%)]"
          />
          <Img
            src={promo.image}
            alt={promo.title}
            loading="lazy"
            className={cn("relative size-full object-contain transition-transform duration-700 group-hover:scale-105", EASE)}
          />
          <span className={cn("absolute left-2.5 top-2.5 rounded-full px-2.5 py-1 text-[10px] font-semibold", theme.bg)}>
            {promo.tag}
          </span>
        </span>
        <span className="flex flex-col gap-1 px-0.5">
          <span className="text-base font-bold leading-snug tracking-tight text-foreground">{promo.title}</span>
          <span className="line-clamp-2 text-xs leading-relaxed text-muted-foreground">{promo.subtitle}</span>
        </span>
        <span className={cn("inline-flex w-full items-center justify-center gap-2 rounded-xl py-2.5 text-xs font-semibold", theme.bg)}>
          {promo.cta}
          <ArrowRightIcon
            animated={false}
            className={cn("size-3.5 transition-transform duration-500 group-hover:translate-x-0.5", EASE)}
          />
        </span>
      </Link>
    </div>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Cart popover
// ──────────────────────────────────────────────────────────────────────────
function CartMenu({
  items,
  count,
  subtotal,
  threshold,
  currency,
  checkoutHref,
  theme,
  Link,
  Img,
  onQty,
}: {
  items: NavbarCartItem[];
  count: number;
  subtotal: number;
  threshold: number;
  currency: string;
  checkoutHref: string;
  theme: Theme;
  Link: React.ElementType;
  Img: React.ElementType;
  onQty: (id: string, qty: number) => void;
}) {
  const remaining = Math.max(0, threshold - subtotal);
  const progress = threshold > 0 ? Math.min(100, (subtotal / threshold) * 100) : 100;
  const stepper = cn(
    "grid size-6 cursor-pointer place-items-center rounded-full text-foreground transition-colors duration-500 hover:bg-foreground/10",
    EASE,
    FOCUS,
  );

  return (
    <PopoverContent align="end" sideOffset={10} className="w-[min(24rem,calc(100vw-1.5rem))] p-4 sm:p-4">
      <div data-arrive className="flex items-center justify-between pb-3">
        <span className="text-sm font-semibold text-foreground">
          Your cart <span className="font-normal text-muted-foreground">· {count} {count === 1 ? "item" : "items"}</span>
        </span>
      </div>

      {items.length === 0 ? (
        <div data-arrive className="flex flex-col items-center gap-2 py-8 text-center">
          <span className={cn("grid size-11 place-items-center rounded-full", WELL)}>
            <ShoppingBagIcon className="size-5 text-muted-foreground" />
          </span>
          <p className="text-sm font-medium text-foreground">Your cart is empty</p>
          <p className="text-xs text-muted-foreground">Add something from the menu to see it here.</p>
        </div>
      ) : (
        <>
          <div data-arrive className="mb-3 rounded-2xl bg-[color-mix(in_oklab,var(--navbar-accent)_8%,transparent)] px-3 py-2.5">
            <p className="flex items-center gap-1.5 text-xs font-medium text-foreground">
              <TruckIcon className={cn("size-3.5", theme.text)} />
              {remaining > 0
                ? `You are ${formatMoney(remaining, currency)} away from free delivery`
                : "You have unlocked free delivery"}
            </p>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-foreground/10">
              <div
                className={cn("h-full rounded-full bg-[var(--navbar-accent)] transition-[width] duration-700", EASE)}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <ul className="flex max-h-64 flex-col gap-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden [overflow-y:auto]">
            {items.map((item) => (
              <li key={item.id} data-arrive className="flex items-center gap-3">
                <span className={cn("size-14 shrink-0 overflow-hidden rounded-xl", WELL)}>
                  <Img src={item.image} alt={item.name} className="size-full object-cover" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-foreground">{item.name}</span>
                  <span className="block truncate text-xs text-muted-foreground">{item.variant}</span>
                  <span className={cn("mt-1.5 inline-flex items-center gap-1 rounded-full p-0.5", WELL)}>
                    <button type="button" aria-label={`Remove one ${item.name}`} onClick={() => onQty(item.id, item.qty - 1)} className={stepper}>
                      <MinusIcon className="size-3" />
                    </button>
                    <span className="min-w-4 text-center text-xs font-semibold tabular-nums text-foreground">{item.qty}</span>
                    <button type="button" aria-label={`Add one ${item.name}`} onClick={() => onQty(item.id, item.qty + 1)} className={stepper}>
                      <PlusIcon className="size-3" />
                    </button>
                  </span>
                </span>
                <span className="text-sm font-semibold tabular-nums text-foreground">
                  {formatMoney(item.price * item.qty, currency)}
                </span>
              </li>
            ))}
          </ul>

          <div data-arrive className="mt-4 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-bold tabular-nums text-foreground">{formatMoney(subtotal, currency)}</span>
          </div>
          <Link
            data-arrive
            href={checkoutHref}
            className={cn(
              "mt-3 flex h-11 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold transition-opacity duration-500 active:scale-[0.98]",
              FOCUS,
              theme.bg,
            )}
          >
            Checkout
            <ArrowRightIcon className="size-4" />
          </Link>
        </>
      )}
    </PopoverContent>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// Search dialog
// ──────────────────────────────────────────────────────────────────────────
function SearchDialog({
  open,
  onOpenChange,
  triggerRef,
  items,
  trending,
  placeholder,
  currency,
  style,
  Link,
  Img,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  triggerRef: React.MutableRefObject<HTMLElement | null>;
  items: NavbarSearchItem[];
  trending: string[];
  placeholder: string;
  currency: string;
  style: React.CSSProperties;
  Link: React.ElementType;
  Img: React.ElementType;
}) {
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();

  const q = query.trim().toLowerCase();
  const results = useMemo(
    () =>
      (q ? items.filter((i) => `${i.title} ${i.hint ?? ""}`.toLowerCase().includes(q)) : items).slice(0, 5),
    [items, q],
  );

  // A fresh dialog starts empty, with the field focused once the drop has landed.
  useEffect(() => {
    if (!open) return;
    setQuery("");
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 120);
    return () => clearTimeout(t);
  }, [open]);

  useEffect(() => hide(), [q, hide]);

  const rows = () => Array.from(listRef.current?.querySelectorAll<HTMLElement>("[data-pill]") ?? []);
  const walk = (e: React.KeyboardEvent, from: number) => {
    const list = rows();
    if (e.key === "ArrowDown") {
      e.preventDefault();
      list[from + 1]?.focus();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (from <= 0) inputRef.current?.focus();
      else list[from - 1]?.focus();
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange} triggerRef={triggerRef}>
      <DialogContent size="md" style={style}>
        <div className="sr-only">
          <DialogTitle>Search products</DialogTitle>
          <DialogDescription>Type to search the catalogue, then press Enter to open the first result.</DialogDescription>
        </div>

        <div data-row className="shrink-0 pb-2 pl-4 pr-16 pt-1 sm:pl-6 sm:pt-6">
          <label
            data-arrive
            className={cn(
              "flex h-11 items-center gap-3 rounded-full px-4 transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30",
              EASE,
              WELL,
            )}
          >
            <SearchIcon className={cn("size-4 shrink-0", "text-[var(--navbar-accent)]")} />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "ArrowDown") walk(e, -1);
                if (e.key === "Enter") rows()[0]?.click();
              }}
              placeholder={placeholder}
              aria-label="Search products"
              autoComplete="off"
              className="min-w-0 flex-1 bg-transparent text-[13px] text-foreground outline-none placeholder:text-muted-foreground sm:text-sm"
            />
          </label>
        </div>

        <div data-dialog-body className="min-h-0 flex-1 px-2 pb-4 pt-1 sm:px-4 [overflow-y:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {!q && trending.length > 0 && (
            <div data-arrive className="px-3 pb-3 pt-1">
              <p className="mb-2 text-xs text-muted-foreground">Trending</p>
              <div className="flex flex-wrap gap-2">
                {trending.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setQuery(t);
                      inputRef.current?.focus();
                    }}
                    className={cn(
                      "cursor-pointer rounded-full px-3 py-1.5 text-xs font-medium text-foreground transition-colors duration-500 hover:bg-[#EFEFED] dark:hover:bg-background/70",
                      EASE,
                      FOCUS,
                      WELL,
                    )}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>
          )}

          <p data-arrive className="px-3 pb-1.5 pt-1 text-xs text-muted-foreground">
            {q ? (results.length ? `${results.length} ${results.length === 1 ? "result" : "results"}` : "No results") : "Popular products"}
          </p>

          {results.length === 0 ? (
            <p data-arrive className="px-3 py-6 text-center text-sm text-muted-foreground">
              Nothing matches “{query.trim()}”. Try a flavour or a product type.
            </p>
          ) : (
            <div ref={listRef} {...containerProps} className="relative flex flex-col">
              <span ref={pillRef} aria-hidden className={cn(HOVER_PILL, "rounded-2xl")} />
              {results.map((item, i) => (
                <Link
                  key={`${item.title}-${i}`}
                  data-pill
                  data-arrive
                  href={item.href}
                  onClick={() => onOpenChange(false)}
                  onKeyDown={(e: React.KeyboardEvent) => walk(e, i)}
                  className={cn(
                    "group relative z-10 flex items-center gap-3 rounded-2xl px-3 py-2 outline-none focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring/60",
                  )}
                >
                  {item.image ? (
                    <span className={cn("size-11 shrink-0 overflow-hidden rounded-xl", WELL)}>
                      <Img src={item.image} alt="" className="size-full object-cover" />
                    </span>
                  ) : (
                    <span className={cn("grid size-11 shrink-0 place-items-center rounded-xl", WELL)}>
                      <TagIcon className="size-4 text-muted-foreground" />
                    </span>
                  )}
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">{item.title}</span>
                    {item.hint && <span className="block truncate text-xs text-muted-foreground">{item.hint}</span>}
                  </span>
                  {item.price != null && (
                    <span className="text-sm font-semibold tabular-nums text-foreground">
                      {formatMoney(item.price, currency)}
                    </span>
                  )}
                </Link>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ──────────────────────────────────────────────────────────────────────────
// NavbarBlock
// ──────────────────────────────────────────────────────────────────────────
export function NavbarBlock({
  color = "primary",
  logoText = "NUTRIFY",
  logo,
  homeHref = "#",
  categories = DEFAULT_CATEGORIES,
  links = DEFAULT_LINKS,
  searchItems = DEFAULT_SEARCH_ITEMS,
  trending = DEFAULT_TRENDING,
  searchPlaceholder = "Search for protein, creatine…",
  cartItems = DEFAULT_CART,
  onCartChange,
  checkoutHref = "#",
  freeShippingThreshold = 80,
  announcement,
  currency = "USD",
  sticky = true,
  linkComponent: Link = "a",
  imageComponent: Img = "img",
}: NavbarProps) {
  const { theme, style } = getThemeStyles(color);
  const notice =
    announcement === undefined
      ? `Free delivery from ${formatMoney(freeShippingThreshold, currency)}`
      : announcement;

  const [activeId, setActiveId] = useState<string | null>(null);
  const [lastId, setLastId] = useState(categories[0]?.id ?? "");
  const [expanded, setExpanded] = useState<string | null>(categories[0]?.id ?? null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [cart, setCart] = useState(cartItems);

  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const searchTriggerRef = useRef<HTMLElement | null>(null);
  const mobileSearchRef = useRef<HTMLButtonElement>(null);
  const categoryPill = useHoverPill<HTMLElement>();
  const actionPill = useHoverPill<HTMLDivElement>();

  const isOpen = activeId !== null;
  const shown = categories.find((c) => c.id === (activeId ?? lastId)) ?? categories[0];
  const count = cart.reduce((n, i) => n + i.qty, 0);
  const subtotal = cart.reduce((n, i) => n + i.price * i.qty, 0);

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = null;
  };
  const openMenu = (id: string) => {
    cancelClose();
    setActiveId(id);
    setLastId(id);
  };
  const closeMenu = () => {
    cancelClose();
    setActiveId(null);
    categoryPill.hide();
  };
  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = setTimeout(closeMenu, 180);
  };
  useEffect(() => cancelClose, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeMenu();
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const openSearch = (origin: HTMLElement | null) => {
    closeMenu();
    setCartOpen(false);
    searchTriggerRef.current = origin ?? searchTriggerRef.current ?? mobileSearchRef.current;
    setSearchOpen(true);
  };

  const commitCart = (next: NavbarCartItem[]) => {
    setCart(next);
    onCartChange?.(next);
  };
  const setQty = (id: string, qty: number) =>
    commitCart(qty <= 0 ? cart.filter((i) => i.id !== id) : cart.map((i) => (i.id === id ? { ...i, qty } : i)));
  const addProduct = (p: NavbarProduct) => {
    const found = cart.find((i) => i.id === p.id);
    commitCart(
      found
        ? cart.map((i) => (i.id === p.id ? { ...i, qty: i.qty + 1 } : i))
        : [...cart, { id: p.id, name: p.name, variant: p.subtitle, price: p.price, qty: 1, image: p.image }],
    );
  };

  const closeDrawer = () => setMobileOpen(false);

  return (
    <header
      style={style}
      className={cn("z-50 w-full bg-background/85 font-sans text-foreground backdrop-blur-xl transition-shadow duration-500", EASE, sticky && "sticky top-0", scrolled ? SOFT_SHADOW : "shadow-[0_1px_0_rgb(0_0_0/0.04)]")}
    >
      <style>{NAVBAR_CSS}</style>

      {/* Announcement: folds away once the page scrolls. */}
      {notice && (
        <div className={cn("grid transition-[grid-template-rows] duration-500", EASE, scrolled ? "grid-rows-[0fr]" : "grid-rows-[1fr]")}>
          <div className="min-h-0 overflow-hidden">
            <div className={cn("flex items-center justify-center gap-2 px-4 py-2 text-[11px] font-medium sm:text-xs", theme.bg)}>
              <TruckIcon className="size-3.5" />
              <span className="truncate">{notice}</span>
            </div>
          </div>
        </div>
      )}

      {/* Bar: menu · logo · search · actions */}
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-2 px-3 sm:h-16 sm:gap-3 sm:px-6 lg:h-[72px] xl:px-10">
        <Drawer open={mobileOpen} onOpenChange={setMobileOpen} side="left">
          <DrawerTrigger variant="plain" aria-label="Open menu" className={cn(ICON_BUTTON, "-ml-2 lg:hidden")}>
            <MenuIcon className="size-5" />
          </DrawerTrigger>
          <DrawerContent style={style}>
            <DrawerHeader>
              <DrawerTitle className={cn("text-xl font-bold tracking-tight", theme.text)}>{logo ?? logoText}</DrawerTitle>
              <DrawerDescription>Shop by category</DrawerDescription>
            </DrawerHeader>
            <DrawerBody className="px-3">
              <button
                type="button"
                onClick={() => {
                  closeDrawer();
                  setTimeout(() => openSearch(mobileSearchRef.current), 320);
                }}
                className={cn("mb-2 flex h-11 w-full cursor-pointer items-center gap-3 rounded-full px-4 text-left text-[13px] text-muted-foreground", FOCUS, WELL)}
              >
                <SearchIcon className="size-4 text-[var(--navbar-accent)]" />
                {searchPlaceholder}
              </button>

              {categories.map((cat) => {
                const on = expanded === cat.id;
                return (
                  <div key={cat.id}>
                    <button
                      type="button"
                      aria-expanded={on}
                      onClick={() => setExpanded(on ? null : cat.id)}
                      className={cn("flex w-full cursor-pointer items-center justify-between rounded-2xl px-3 py-3.5 text-left text-[15px] font-medium", FOCUS)}
                    >
                      {cat.name}
                      <ChevronDownIcon animated={false} className={cn("size-4 text-muted-foreground transition-transform duration-500", EASE, on && "rotate-180")} />
                    </button>
                    <div className={cn("grid transition-[grid-template-rows] duration-500", EASE, on ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}>
                      <div className="min-h-0 overflow-hidden" inert={!on}>
                        <div className="flex flex-col gap-4 px-1 pb-4 pt-1">
                          <div className="grid grid-cols-2 gap-3">
                            {cat.products.slice(0, 4).map((p) => {
                              const pct = discountOf(p);
                              return (
                                <Link key={p.id} href={p.href} onClick={closeDrawer} className={cn("flex min-w-0 flex-col gap-1.5 rounded-xl", FOCUS)}>
                                  <span className={cn("relative block aspect-square overflow-hidden rounded-xl", WELL)}>
                                    <Img src={p.image} alt={p.name} loading="lazy" className="size-full object-cover" />
                                    {(pct || p.tag) && (
                                      <span className={cn("absolute left-2 top-2 rounded-full px-1.5 py-0.5 text-[9px] font-semibold leading-none", pct ? "bg-destructive text-white" : "bg-background/90 text-foreground")}>
                                        {pct ? `-${pct}%` : p.tag}
                                      </span>
                                    )}
                                  </span>
                                  <span className="truncate text-xs font-semibold text-foreground">{p.name}</span>
                                  <span className="flex items-baseline gap-1.5">
                                    <span className="text-xs font-bold text-foreground">{formatMoney(p.price, currency)}</span>
                                    {p.originalPrice ? <span className="text-[10px] text-muted-foreground line-through">{formatMoney(p.originalPrice, currency)}</span> : null}
                                  </span>
                                </Link>
                              );
                            })}
                          </div>
                          {cat.groups.slice(0, 2).map((g) => (
                            <div key={g.title} className="flex flex-col gap-2">
                              <span className={cn("text-[10px] font-bold uppercase tracking-[0.12em]", theme.text)}>{g.title}</span>
                              <div className="flex flex-wrap gap-2">
                                {g.links.map((l) => (
                                  <Link key={l.name} href={l.href} onClick={closeDrawer} className={cn("rounded-full px-3 py-1.5 text-xs font-medium text-foreground", FOCUS, WELL)}>
                                    {l.name}
                                  </Link>
                                ))}
                              </div>
                            </div>
                          ))}
                          <Link href={cat.promo.href} onClick={closeDrawer} className={cn("flex items-center gap-3 rounded-2xl bg-[color-mix(in_oklab,var(--navbar-accent)_10%,var(--background))] p-3", FOCUS)}>
                            <span className="grid size-14 shrink-0 place-items-center overflow-hidden rounded-xl bg-background/90 p-1.5">
                              <Img src={cat.promo.image} alt="" loading="lazy" className="size-full object-contain" />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className={cn("mb-1 inline-block rounded-full px-2 py-0.5 text-[9px] font-semibold", theme.bg)}>{cat.promo.tag}</span>
                              <span className="block truncate text-sm font-bold leading-tight text-foreground">{cat.promo.title}</span>
                              <span className="block truncate text-[11px] text-muted-foreground">{cat.promo.cta}</span>
                            </span>
                            <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}

              {links.map((l) => (
                <Link key={l.name} href={l.href} onClick={closeDrawer} className={cn("flex items-center justify-between rounded-2xl px-3 py-3.5 text-[15px] font-medium text-foreground", FOCUS)}>
                  {l.name}
                  <ArrowRightIcon className="size-4 text-muted-foreground" />
                </Link>
              ))}
            </DrawerBody>
            <DrawerFooter className="gap-2.5 px-4 pb-5 sm:flex-col sm:justify-start">
              <Link
                href={checkoutHref}
                onClick={closeDrawer}
                data-arrive
                className={cn("flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-semibold transition-opacity duration-500 active:scale-[0.98]", FOCUS, theme.bg)}
              >
                <ShoppingBagIcon className="size-4" />
                View cart · {formatMoney(subtotal, currency)}
              </Link>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { label: "Account", Icon: UserIcon },
                  { label: "Wishlist", Icon: HeartIcon },
                ].map(({ label, Icon }) => (
                  <Link
                    key={label}
                    href="#"
                    onClick={closeDrawer}
                    data-arrive
                    className={cn("flex h-10 items-center justify-center gap-1.5 rounded-full text-xs font-medium text-foreground transition-colors duration-500 hover:bg-[#EFEFED] dark:hover:bg-background/70", EASE, FOCUS, WELL)}
                  >
                    <Icon className="size-4" />
                    {label}
                  </Link>
                ))}
              </div>
            </DrawerFooter>
          </DrawerContent>
        </Drawer>

        <Link href={homeHref} className={cn("shrink-0 rounded-md", FOCUS)}>
          {logo ?? (
            <span className={cn("select-none text-xl font-bold tracking-tight sm:text-[22px]", theme.text)}>{logoText}</span>
          )}
        </Link>

        <div className="hidden flex-1 justify-center px-4 lg:flex">
          <button
            type="button"
            onClick={(e) => openSearch(e.currentTarget)}
            className={cn(
              "flex h-10 w-full max-w-md cursor-text items-center gap-3 rounded-full px-4 text-left text-sm text-muted-foreground transition-colors duration-500 hover:bg-[#EFEFED] dark:hover:bg-background/70",
              EASE,
              FOCUS,
              WELL,
            )}
          >
            <SearchIcon className="size-4 shrink-0 text-[var(--navbar-accent)]" />
            <span className="flex-1 truncate">{searchPlaceholder}</span>
            <kbd className="hidden rounded-md bg-background/80 px-1.5 py-0.5 text-[10px] font-medium text-muted-foreground xl:inline">⌘K</kbd>
          </button>
        </div>

        <div {...actionPill.containerProps} className="relative z-20 ml-auto flex items-center lg:ml-0">
          <span ref={actionPill.pillRef} aria-hidden className={HOVER_PILL} />
          <button
            ref={mobileSearchRef}
            type="button"
            data-pill
            aria-label="Search"
            onClick={(e) => openSearch(e.currentTarget)}
            className={cn(ICON_BUTTON, "z-10 lg:hidden")}
          >
            <SearchIcon className="size-5" />
          </button>
          <Link href="#" data-pill aria-label="Account" className={cn(ICON_BUTTON, "z-10 hidden sm:grid")}>
            <UserIcon className="size-5" />
          </Link>
          <Link href="#" data-pill aria-label="Wishlist" className={cn(ICON_BUTTON, "z-10 hidden sm:grid")}>
            <HeartIcon className="size-5" />
          </Link>
          <Popover open={cartOpen} onOpenChange={setCartOpen}>
            <PopoverTrigger data-pill aria-label={`Cart, ${count} ${count === 1 ? "item" : "items"}`} className="block rounded-full">
              <span className={ICON_BUTTON}>
                <ShoppingBagIcon className="size-5" />
                {count > 0 && (
                  <span
                    key={count}
                    className={cn("nb-pop absolute right-0.5 top-0.5 grid h-4 min-w-4 place-items-center rounded-full px-1 text-[9px] font-bold leading-none", theme.bg)}
                  >
                    {count}
                  </span>
                )}
              </span>
            </PopoverTrigger>
            <CartMenu
              items={cart}
              count={count}
              subtotal={subtotal}
              threshold={freeShippingThreshold}
              currency={currency}
              checkoutHref={checkoutHref}
              theme={theme}
              Link={Link}
              Img={Img}
              onQty={setQty}
            />
          </Popover>
        </div>
      </div>

      {/* Categories + mega panel (desktop) */}
      <nav
        aria-label="Shop categories"
        {...categoryPill.containerProps}
        className="relative hidden lg:block"
        onMouseLeave={scheduleClose}
      >
        <ul className="relative mx-auto flex h-12 w-fit items-center justify-center gap-1 pb-1">
          <span ref={categoryPill.pillRef} aria-hidden className={cn(HOVER_PILL, "bg-[color-mix(in_oklab,var(--navbar-accent)_10%,transparent)]")} />
          <li>
            <Link
              href="#"
              data-pill
              onMouseEnter={scheduleClose}
              className={cn("relative z-10 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-semibold text-foreground", FOCUS)}
            >
              <TagIcon className={cn("size-4", theme.text)} />
              Deals
            </Link>
          </li>
          {categories.map((cat) => {
            const on = activeId === cat.id;
            return (
              <li key={cat.id} onMouseEnter={() => openMenu(cat.id)}>
                <button
                  type="button"
                  data-pill
                  aria-expanded={on}
                  aria-controls="navbar-mega-panel"
                  onClick={() => (on ? closeMenu() : openMenu(cat.id))}
                  onKeyDown={(e) => {
                    if (e.key !== "ArrowDown") return;
                    e.preventDefault();
                    openMenu(cat.id);
                    requestAnimationFrame(() => panelRef.current?.querySelector<HTMLElement>("a, button")?.focus());
                  }}
                  className={cn(
                    "relative z-10 flex cursor-pointer items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-500",
                    EASE,
                    FOCUS,
                    on ? "text-[var(--navbar-accent)]" : "text-foreground",
                  )}
                >
                  {cat.name}
                  <ChevronDownIcon
                    animated={false}
                    className={cn("size-3.5 opacity-60 transition-[transform,opacity] duration-500", EASE, on && "rotate-180 opacity-100")}
                  />
                </button>
              </li>
            );
          })}
          {links.map((l) => (
            <li key={l.name}>
              <Link
                href={l.href}
                data-pill
                onMouseEnter={scheduleClose}
                className={cn("relative z-10 block rounded-full px-3.5 py-1.5 text-sm font-medium text-foreground", FOCUS)}
              >
                {l.name}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mounted once. Height eases 0fr to 1fr and the content blurs in again per category. */}
        {shown && (
          <div
            id="navbar-mega-panel"
            ref={panelRef}
            inert={!isOpen}
            onMouseEnter={cancelClose}
            className={cn(
              "absolute left-0 right-0 top-full z-50 grid transition-[grid-template-rows,opacity,filter] duration-500",
              EASE,
              isOpen ? "grid-rows-[1fr] opacity-100 [filter:none]" : "pointer-events-none grid-rows-[0fr] opacity-0 [filter:blur(6px)]",
            )}
          >
            <div className="min-h-0 overflow-hidden">
              <div className="bg-background shadow-[0_32px_64px_-32px_rgb(0_0_0/0.35)]">
                <MegaContent key={shown.id} category={shown} theme={theme} currency={currency} Link={Link} Img={Img} onAdd={addProduct} />
              </div>
            </div>
          </div>
        )}
      </nav>

      <SearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        triggerRef={searchTriggerRef}
        items={searchItems}
        trending={trending}
        placeholder={searchPlaceholder}
        currency={currency}
        style={style}
        Link={Link}
        Img={Img}
      />
    </header>
  );
}
