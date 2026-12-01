"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { useHoverPill } from "@/lib/animate";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleIndicator,
  CollapsibleTrigger,
} from "@/components/custom/blocks/CollapsibleBlock";
import {
  BellIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  FileIcon,
  FolderIcon,
  FolderOpenIcon,
  GitBranchIcon,
  LockIcon,
  RefreshCwIcon,
  RotateCcwIcon,
  ShieldCheckIcon,
  ShieldIcon,
  ShoppingBagIcon,
  SlidersHorizontalIcon,
  SparklesIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";

const colorMap: Record<string, string> = {
  indigo: "#4f46e5",
  rose: "#e11d48",
  emerald: "#10b981",
  lavender: "#9b8afb",
  amber: "#f59e0b",
  blue: "#3b82f6",
};

const getThemeColor = (color: string) => colorMap[color] ?? color;

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";

/** Stone stage so the white card and its shadow read in the preview. */
function Stage({
  narrow,
  children,
}: {
  narrow?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="w-full">
      <div
        className={cn(
          "mx-auto w-full rounded-3xl bg-[#F5F5F4] p-4 sm:p-6 md:p-8 dark:bg-transparent",
          narrow ? "max-w-md" : "max-w-xl",
        )}
      >
        {children}
      </div>
    </div>
  );
}

/** Icon tile, note and title for a trigger, with the morphing chip on the right. */
function Header({
  icon,
  title,
  note,
  aside,
}: {
  icon: React.ReactNode;
  title: string;
  note: string;
  /** Always-visible detail to the left of the chip, such as a total or a count. */
  aside?: React.ReactNode;
}) {
  return (
    <>
      <span className="flex min-w-0 items-center gap-4">
        <span
          className={cn(
            "flex size-10 shrink-0 items-center justify-center rounded-full bg-muted text-muted-foreground",
            "transition-[background-color,color,box-shadow] duration-500",
            SOFT,
            "group-hover:bg-primary/10 group-hover:text-primary",
            "group-data-[state=open]:bg-primary group-data-[state=open]:text-primary-foreground group-data-[state=open]:shadow-lg group-data-[state=open]:shadow-primary/30",
          )}
        >
          {icon}
        </span>
        <span className="min-w-0 text-left">
          <span className="block truncate text-[15px] font-medium tracking-[-0.01em] text-foreground">
            {title}
          </span>
          <span className="block text-xs text-muted-foreground">{note}</span>
        </span>
      </span>
      <span className="flex shrink-0 items-center gap-3">
        {aside}
        <CollapsibleIndicator />
      </span>
    </>
  );
}

function Switch({
  on,
  onChange,
}: {
  on: boolean;
  onChange: (on: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={() => onChange(!on)}
      className={cn(
        "relative h-6 w-10 shrink-0 rounded-full transition-colors duration-500",
        SOFT,
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        on ? "bg-primary" : "bg-foreground/15",
      )}
    >
      <span
        className={cn(
          "absolute left-0.5 top-0.5 size-5 rounded-full bg-primary-foreground shadow-[0_1px_2px_rgba(0,0,0,0.2)] transition-transform duration-500",
          SOFT,
          on && "translate-x-4",
        )}
      />
    </button>
  );
}

function SettingRow({
  title,
  note,
  defaultChecked = false,
}: {
  title: string;
  note: string;
  defaultChecked?: boolean;
}) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-1.5">
      <span>
        <span className="block text-sm font-medium text-foreground">{title}</span>
        <span className="block text-xs text-muted-foreground">{note}</span>
      </span>
      <Switch on={on} onChange={setOn} />
    </label>
  );
}

const TRAY =
  "rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";

// ---------------------------------------------------------------------------
// Project explorer: folders nest, the open folder swaps its icon, one pill
// follows the pointer, and the chosen file sits in a well.
// ---------------------------------------------------------------------------
type TreeNode = {
  name: string;
  status?: "modified" | "new";
  open?: boolean;
  children?: TreeNode[];
};

const PROJECT: TreeNode[] = [
  {
    name: "src",
    open: true,
    children: [
      {
        name: "app",
        open: true,
        children: [
          { name: "layout.tsx" },
          { name: "page.tsx", status: "modified" },
          { name: "globals.css" },
        ],
      },
      {
        name: "components",
        children: [
          { name: "Button.tsx" },
          { name: "Card.tsx", status: "new" },
          { name: "Collapsible.tsx", status: "modified" },
        ],
      },
      { name: "lib", children: [{ name: "utils.ts" }] },
    ],
  },
  { name: "public", children: [{ name: "logo.svg" }] },
  { name: "package.json", status: "modified" },
  { name: "README.md" },
];

const STATUS_DOT = { modified: "bg-amber-500", new: "bg-emerald-500" } as const;

const countFiles = (nodes: TreeNode[]): number =>
  nodes.reduce((sum, node) => sum + (node.children ? countFiles(node.children) : 1), 0);

const countChanges = (nodes: TreeNode[]): number =>
  nodes.reduce(
    (sum, node) => sum + (node.children ? countChanges(node.children) : node.status ? 1 : 0),
    0,
  );

const TREE_ROW =
  "relative z-10 flex h-9 w-full items-center gap-2.5 rounded-xl px-2.5 text-left text-sm transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-ring";

function TreeItem({
  node,
  path,
  selected,
  onSelect,
}: {
  node: TreeNode;
  path: string;
  selected: string;
  onSelect: (path: string) => void;
}) {
  if (!node.children) {
    const dot = node.name.lastIndexOf(".");
    const active = selected === path;
    return (
      <button
        type="button"
        data-pill
        aria-current={active ? "true" : undefined}
        onClick={() => onSelect(path)}
        className={cn(
          TREE_ROW,
          "pl-9 transition-[color,background-color] duration-500",
          SOFT,
          active
            ? "bg-[#F7F7F6] font-medium text-foreground dark:bg-muted"
            : "text-muted-foreground hover:text-foreground",
        )}
      >
        <FileIcon className="size-4 shrink-0" />
        <span className="min-w-0 truncate">
          {node.name.slice(0, dot)}
          <span className="opacity-55">{node.name.slice(dot)}</span>
        </span>
        {node.status && (
          <span className={cn("ml-auto size-1.5 shrink-0 rounded-full", STATUS_DOT[node.status])}>
            <span className="sr-only">{node.status}</span>
          </span>
        )}
      </button>
    );
  }

  return (
    <Collapsible defaultOpen={node.open}>
      <CollapsibleTrigger data-pill className={cn(TREE_ROW, "justify-start text-foreground")}>
        <ChevronRightIcon
          animated={false}
          className={cn(
            "size-4 shrink-0 text-muted-foreground transition-transform duration-500",
            SOFT,
            "group-data-[state=open]:rotate-90",
          )}
        />
        {/* The closed and open folder share one cell and trade places as it opens. */}
        <span className="grid size-4 shrink-0 *:col-start-1 *:row-start-1">
          <FolderIcon
            className={cn(
              "size-4 text-primary transition-[opacity,scale,filter] duration-500",
              SOFT,
              "group-data-[state=open]:scale-75 group-data-[state=open]:opacity-0 group-data-[state=open]:blur-[2px]",
            )}
          />
          <FolderOpenIcon
            className={cn(
              "size-4 scale-75 text-primary opacity-0 blur-[2px] transition-[opacity,scale,filter] duration-500",
              SOFT,
              "group-data-[state=open]:scale-100 group-data-[state=open]:opacity-100 group-data-[state=open]:[filter:none]",
            )}
          />
        </span>
        <span className="font-medium">{node.name}</span>
        <span className="ml-auto text-xs tabular-nums text-muted-foreground">
          {countFiles(node.children)}
        </span>
      </CollapsibleTrigger>
      {/* The before: rule draws this level's guide line under the chevron. */}
      <CollapsibleContent className="relative pl-6 before:absolute before:inset-y-1 before:left-4.5 before:w-px before:bg-foreground/10">
        {node.children.map((child) => (
          <TreeItem
            key={child.name}
            node={child}
            path={path + "/" + child.name}
            selected={selected}
            onSelect={onSelect}
          />
        ))}
      </CollapsibleContent>
    </Collapsible>
  );
}

function FileTree() {
  const { containerProps, pillRef, hide } = useHoverPill<HTMLDivElement>();
  const [selected, setSelected] = useState("src/app/page.tsx");
  const changes = countChanges(PROJECT);

  return (
    // Folders opening or closing move the rows under the pointer, so hide the pill then.
    <div {...containerProps} onClick={hide} className={cn("relative p-2", TRAY)}>
      <span
        ref={pillRef}
        aria-hidden
        className="pointer-events-none absolute left-0 top-0 rounded-xl bg-foreground/[0.06] opacity-0"
      />
      <div className="flex items-center justify-between gap-3 px-2.5 pb-2.5 pt-2">
        <span className="text-[15px] font-medium tracking-[-0.01em] text-foreground">avara-ui</span>
        <span className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7F7F6] px-2.5 py-1 text-xs text-muted-foreground dark:bg-background/50">
            <GitBranchIcon className="size-3.5" />
            main
          </span>
          <span className="text-xs tabular-nums text-muted-foreground">{changes} changes</span>
        </span>
      </div>
      {PROJECT.map((node) => (
        <TreeItem key={node.name} node={node} path={node.name} selected={selected} onSelect={setSelected} />
      ))}
    </div>
  );
}

const SURFACE_SHADOW =
  "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

// ---------------------------------------------------------------------------
// Order summary: the total stays visible while the line items are folded away.
// ---------------------------------------------------------------------------
const ORDER_LINES = [
  { name: "Linen overshirt", note: "Sand, size M", price: 89 },
  { name: "Canvas tote, 2 pack", note: "Natural", price: 38 },
  { name: "Wool socks, 3 pack", note: "Charcoal, size L", price: 21 },
];

function OrderSummary() {
  const subtotal = ORDER_LINES.reduce((sum, line) => sum + line.price, 0);
  const shipping = 6;
  const tax = Math.round(subtotal * 0.08 * 100) / 100;

  return (
    <Collapsible variant="card">
      <CollapsibleTrigger>
        <Header
          icon={<ShoppingBagIcon className="size-5" />}
          title="Order summary"
          note={`${ORDER_LINES.length} items`}
          aside={
            <span className="text-sm font-medium tabular-nums text-foreground">
              {money.format(subtotal + shipping + tax)}
            </span>
          }
        />
      </CollapsibleTrigger>
      <CollapsibleContent>
        {ORDER_LINES.map((line) => (
          <div key={line.name} className="flex items-center justify-between gap-4 py-1.5">
            <span>
              <span className="block text-sm font-medium text-foreground">{line.name}</span>
              <span className="block text-xs">{line.note}</span>
            </span>
            <span className="text-sm tabular-nums text-foreground">{money.format(line.price)}</span>
          </div>
        ))}
        <div className="mt-1 space-y-1 py-1.5 text-xs">
          <p className="flex justify-between">
            Shipping <span className="tabular-nums">{money.format(shipping)}</span>
          </p>
          <p className="flex justify-between">
            Estimated tax <span className="tabular-nums">{money.format(tax)}</span>
          </p>
        </div>
        <div
          className={cn(
            "mt-1 flex items-center justify-between rounded-full bg-card px-4 py-2.5 text-sm font-medium text-foreground",
            SURFACE_SHADOW,
          )}
        >
          Total
          <span className="tabular-nums">{money.format(subtotal + shipping + tax)}</span>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

// ---------------------------------------------------------------------------
// Advanced filters: the count of active filters stays visible while closed.
// ---------------------------------------------------------------------------
function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "h-9 rounded-full px-4 text-sm font-medium transition-[background-color,color,box-shadow] duration-500",
        SOFT,
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
        active
          ? "bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]"
          : "bg-foreground/[0.05] text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </button>
  );
}

const toggled = (set: Set<string>, value: string) => {
  const next = new Set(set);
  if (!next.delete(value)) next.add(value);
  return next;
};

const CATEGORIES = ["Sneakers", "Boots", "Loafers", "Sandals"];
const SIZES = ["7", "8", "9", "10", "11"];

function AdvancedFilters() {
  const [categories, setCategories] = useState(() => new Set(["Sneakers"]));
  const [sizes, setSizes] = useState(() => new Set(["9"]));
  const [inStock, setInStock] = useState(true);
  const active = categories.size + sizes.size + (inStock ? 1 : 0);

  return (
    <Collapsible variant="card" defaultOpen>
      <CollapsibleTrigger>
        <Header
          icon={<SlidersHorizontalIcon className="size-5" />}
          title="Advanced filters"
          note="Narrow down the catalogue"
          aside={
            active > 0 ? (
              <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium tabular-nums text-primary">
                {active} active
              </span>
            ) : null
          }
        />
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div>
          <p className="mb-2 text-xs">Category</p>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((name) => (
              <Chip key={name} active={categories.has(name)} onClick={() => setCategories(toggled(categories, name))}>
                {name}
              </Chip>
            ))}
          </div>
        </div>
        <div className="mt-4">
          <p className="mb-2 text-xs">Size</p>
          <div className="flex flex-wrap gap-2">
            {SIZES.map((size) => (
              <Chip key={size} active={sizes.has(size)} onClick={() => setSizes(toggled(sizes, size))}>
                {size}
              </Chip>
            ))}
          </div>
        </div>
        <label className="mt-3 flex cursor-pointer items-center justify-between gap-4 py-1.5">
          <span className="text-sm font-medium text-foreground">In stock only</span>
          <Switch on={inStock} onChange={setInStock} />
        </label>
        <div className="mt-2 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => {
              setCategories(new Set());
              setSizes(new Set());
              setInStock(false);
            }}
            className="inline-flex h-10 items-center gap-2 rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors duration-500 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            <RotateCcwIcon className="size-4" />
            Clear all
          </button>
          <button
            type="button"
            className="inline-flex h-10 items-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors duration-500 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            Show results
          </button>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}

// ---------------------------------------------------------------------------
// Release notes: independent entries, so several can be open at once.
// ---------------------------------------------------------------------------
const CHANGE_DOT = { New: "bg-emerald-500", Improved: "bg-primary", Fixed: "bg-amber-500" } as const;

const RELEASES: {
  version: string;
  date: string;
  title: string;
  icon: React.ReactNode;
  latest?: boolean;
  changes: { tag: keyof typeof CHANGE_DOT; text: string }[];
}[] = [
  {
    version: "2.4.0",
    date: "Nov 24",
    title: "Saved views and shared filters",
    icon: <SparklesIcon className="size-5" />,
    latest: true,
    changes: [
      { tag: "New", text: "Save any filter combination as a view and share its link with your team." },
      { tag: "Improved", text: "Search results keep their scroll position when you come back to them." },
      { tag: "Fixed", text: "Exports no longer drop the last row of a view with 1,000 results." },
    ],
  },
  {
    version: "2.3.2",
    date: "Nov 9",
    title: "Faster dashboards",
    icon: <ZapIcon className="size-5" />,
    changes: [
      { tag: "Improved", text: "Charts load in about half the time on accounts with a year of history." },
      { tag: "Fixed", text: "Date ranges that cross a daylight saving change now show every day." },
    ],
  },
  {
    version: "2.3.0",
    date: "Oct 21",
    title: "Single sign-on",
    icon: <ShieldCheckIcon className="size-5" />,
    changes: [
      { tag: "New", text: "Sign in with your company identity provider over SAML." },
      { tag: "New", text: "Admins can require SSO for every member of a workspace." },
    ],
  },
];

function ReleaseNotes() {
  return (
    <div className="space-y-3">
      {RELEASES.map((release) => (
        <Collapsible key={release.version} variant="card" defaultOpen={release.latest}>
          <CollapsibleTrigger>
            <Header
              icon={release.icon}
              title={release.title}
              note={`v${release.version}, ${release.date}`}
              aside={
                release.latest ? (
                  <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-medium text-primary">
                    Latest
                  </span>
                ) : null
              }
            />
          </CollapsibleTrigger>
          <CollapsibleContent>
            {release.changes.map((change) => (
              <p key={change.text} className="flex items-start gap-3 py-1.5 leading-relaxed">
                <span className="mt-[3px] inline-flex w-20 shrink-0 items-center gap-2 text-xs font-medium text-foreground">
                  <span className={cn("size-1.5 rounded-full", CHANGE_DOT[change.tag])} />
                  {change.tag}
                </span>
                <span>{change.text}</span>
              </p>
            ))}
          </CollapsibleContent>
        </Collapsible>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Team list: the first rows always show, the trigger sits below and unfolds the rest.
// ---------------------------------------------------------------------------
const FACE = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/";

type Member = {
  name: string;
  role: string;
  status: "online" | "away" | "pending";
  src?: string;
};

const TEAM: Member[] = [
  { name: "Ana Watson", role: "Owner", status: "online", src: FACE + "v1790145139/pexels-photo-1036623-1790145143487.jpg" },
  { name: "Tom Hardy", role: "Engineering", status: "online", src: FACE + "v1790145142/pexels-photo-2043590-1790145143488.jpg" },
  { name: "Mara Jade", role: "Design", status: "away", src: FACE + "v1790145139/pexels-photo-1587009-1790145143488.jpg" },
  { name: "Leo Silva", role: "Finance", status: "online", src: FACE + "v1790145139/pexels-photo-3775534-1790145143488.jpg" },
  { name: "June Carter", role: "Support", status: "away", src: FACE + "v1790082180/pexels-photo-1520760-1790082180553.jpg" },
  { name: "Priya Nair", role: "Invite sent", status: "pending" },
];

const VISIBLE_MEMBERS = 3;

/** A stable hue per name, so a person keeps their colour everywhere. */
const hueOf = (name: string) =>
  [...name].reduce((hue, char) => hue + char.charCodeAt(0) * 17, 0) % 360;

function Face({ member }: { member: Member }) {
  if (member.src) {
    return <img src={member.src} alt="" loading="lazy" className="size-9 shrink-0 rounded-full object-cover" />;
  }
  const pending = member.status === "pending";
  return (
    <span
      aria-hidden
      style={pending ? undefined : { background: `oklch(0.62 0.15 ${hueOf(member.name)})` }}
      className={cn(
        "flex size-9 shrink-0 items-center justify-center rounded-full text-xs font-medium",
        pending ? "border border-dashed border-muted-foreground/50 text-muted-foreground" : "text-white",
      )}
    >
      {member.name.split(" ").map((part) => part[0]).join("")}
    </span>
  );
}

function Status({ status }: { status: Member["status"] }) {
  if (status === "pending") return <span className="text-xs text-muted-foreground">Pending</span>;
  return (
    <span className="flex items-center gap-2 text-xs text-muted-foreground">
      <span className="relative flex size-2">
        {status === "online" && (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:animate-none" />
        )}
        <span
          className={cn("relative size-2 rounded-full", status === "online" ? "bg-emerald-500" : "bg-muted-foreground/40")}
        />
      </span>
      {status === "online" ? "Online" : "Away"}
    </span>
  );
}

function MemberRow({ member }: { member: Member }) {
  return (
    <div
      className={cn(
        "flex items-center gap-3 rounded-2xl px-2 py-1.5 transition-colors duration-500 hover:bg-muted/50",
        SOFT,
        member.status === "pending" && "opacity-60",
      )}
    >
      <Face member={member} />
      <span className="min-w-0 flex-1">
        <span className="block truncate text-sm font-medium text-foreground">{member.name}</span>
        <span className="block text-xs text-muted-foreground">{member.role}</span>
      </span>
      <Status status={member.status} />
    </div>
  );
}

function TeamList() {
  const [open, setOpen] = useState(false);
  const hidden = TEAM.length - VISIBLE_MEMBERS;

  return (
    <Collapsible open={open} onOpenChange={setOpen} className={cn("p-3", TRAY)}>
      <p className="px-2 pb-2 pt-1 text-xs text-muted-foreground">Team · {TEAM.length}</p>
      {TEAM.slice(0, VISIBLE_MEMBERS).map((member) => (
        <MemberRow key={member.name} member={member} />
      ))}
      <CollapsibleContent>
        {TEAM.slice(VISIBLE_MEMBERS).map((member) => (
          <MemberRow key={member.name} member={member} />
        ))}
      </CollapsibleContent>
      <CollapsibleTrigger
        className={cn(
          "mt-2 h-11 w-full justify-center gap-2 rounded-full bg-[#F7F7F6] text-sm font-medium text-foreground dark:bg-background/50",
          "transition-colors duration-500 hover:bg-[#EFEFED] dark:hover:bg-background/70",
          SOFT,
        )}
      >
        {open ? "Show less" : `Show ${hidden} more`}
        <ChevronDownIcon
          animated={false}
          className={cn(
            "size-4 text-muted-foreground transition-transform duration-500",
            SOFT,
            "group-data-[state=open]:rotate-180",
          )}
        />
      </CollapsibleTrigger>
    </Collapsible>
  );
}

export default function CollapsibleDemo({
  layout = "basic",
  color = "primary",
}: {
  layout?:
    | "basic"
    | "settings"
    | "filetree"
    | "minimal"
    | "disabled"
    | "order"
    | "filters"
    | "releases"
    | "team";
  color?: string;
}) {
  const themeColor = getThemeColor(color);
  const containerStyle =
    color && color !== "primary" && color !== "default"
      ? ({
          "--primary": themeColor,
          "--primary-foreground": "#ffffff",
        } as React.CSSProperties)
      : undefined;

  return (
    <div style={containerStyle} className="w-full">
      {layout === "minimal" && (
        <Stage>
          <Collapsible>
            <CollapsibleTrigger
              className={cn(
                "h-11 gap-2 rounded-full bg-card px-5 text-sm font-medium text-foreground transition-colors duration-500 hover:bg-muted/60",
                "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
                SOFT,
              )}
            >
              Show details
              <ChevronDownIcon
                animated={false}
                className={cn(
                  "size-4 text-muted-foreground transition-transform duration-500",
                  SOFT,
                  "group-data-[state=open]:rotate-180",
                )}
              />
            </CollapsibleTrigger>
            <CollapsibleContent>
              <p className="px-2 pt-4 text-sm leading-relaxed text-muted-foreground">
                This content was hidden until you asked for it. It grows out of
                the trigger and blurs in once the panel has started to open.
              </p>
            </CollapsibleContent>
          </Collapsible>
        </Stage>
      )}

      {layout === "disabled" && (
        <Stage>
          <div className="space-y-3">
            <Collapsible variant="card" disabled>
              <CollapsibleTrigger>
                <Header
                  icon={<LockIcon className="size-5" />}
                  title="Billing history"
                  note="Locked on the free plan"
                />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <p className="leading-relaxed">
                  You will never see this, because the trigger ignores clicks.
                </p>
              </CollapsibleContent>
            </Collapsible>

            <Collapsible variant="card">
              <CollapsibleTrigger>
                <Header
                  icon={<ShieldIcon className="size-5" />}
                  title="Invoices"
                  note="This one still opens"
                />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <p className="leading-relaxed">
                  Open it to compare the two states side by side.
                </p>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </Stage>
      )}

      {layout === "basic" && (
        <Stage>
          <div className="space-y-3">
            <Collapsible variant="card" defaultOpen>
              <CollapsibleTrigger>
                <span className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
                  Can I use this UI kit in open source?
                </span>
                <CollapsibleIndicator />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <p className="leading-relaxed">
                  Absolutely. The code is dependency-free and yours to own. Copy
                  it into your personal, commercial or open-source repositories.
                </p>
              </CollapsibleContent>
            </Collapsible>

            <Collapsible variant="card">
              <CollapsibleTrigger>
                <span className="text-[15px] font-medium tracking-[-0.01em] text-foreground">
                  How does the animation work?
                </span>
                <CollapsibleIndicator />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <p className="leading-relaxed">
                  The height eases from 0fr to 1fr on a CSS grid, so nothing is
                  measured in JavaScript. The content then blurs in while the
                  panel is still growing.
                </p>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </Stage>
      )}

      {layout === "settings" && (
        <Stage>
          <div className="space-y-3">
            <Collapsible variant="card" defaultOpen>
              <CollapsibleTrigger>
                <Header
                  icon={<BellIcon className="size-5" />}
                  title="Push notifications"
                  note="Manage your alert preferences"
                />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <SettingRow title="Email alerts" note="Summaries and mentions" defaultChecked />
                <SettingRow title="SMS alerts" note="Only for urgent incidents" />
              </CollapsibleContent>
            </Collapsible>

            <Collapsible variant="card">
              <CollapsibleTrigger>
                <Header
                  icon={<ShieldIcon className="size-5" />}
                  title="Security & API"
                  note="Tokens and authentication"
                />
              </CollapsibleTrigger>
              <CollapsibleContent>
                <p className="text-xs">Production key</p>
                <div className="mt-2 flex gap-2">
                  <input
                    type="password"
                    value="sk_live_123456789"
                    readOnly
                    aria-label="Production key"
                    className="h-10 min-w-0 flex-1 rounded-full bg-foreground/[0.05] px-4 text-sm text-muted-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                  <button
                    type="button"
                    className="inline-flex h-10 items-center gap-2 rounded-full bg-primary px-4 text-sm font-medium text-primary-foreground transition-colors duration-500 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <RefreshCwIcon className="size-4" />
                    Roll
                  </button>
                </div>
              </CollapsibleContent>
            </Collapsible>
          </div>
        </Stage>
      )}

      {layout === "order" && (
        <Stage>
          <OrderSummary />
        </Stage>
      )}

      {layout === "filters" && (
        <Stage>
          <AdvancedFilters />
        </Stage>
      )}

      {layout === "releases" && (
        <Stage>
          <ReleaseNotes />
        </Stage>
      )}

      {layout === "team" && (
        <Stage narrow>
          <TeamList />
        </Stage>
      )}

      {layout === "filetree" && (
        <Stage narrow>
          <FileTree />
        </Stage>
      )}
    </div>
  );
}
