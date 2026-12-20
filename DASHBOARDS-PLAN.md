# Dashboards Plan: 7 pixel-perfect dashboards, Avara theme, Avara components

Seven reference dashboards (PNGs in [design-refs/dashboards/](design-refs/dashboards/)) rebuilt as registry items. Each one is **one conversation**, run **in order, one at a time**, so shared files never conflict. Every conversation reads this file first and builds only its own section.

Read before starting any section: [CLAUDE.md](CLAUDE.md), [design.md](design.md) (house style; sections 2, 4, 6, 7, 8, 9 matter most), [CONTRIBUTING.md](CONTRIBUTING.md) ("Adding a component"), and invoke the **`impeccable`** skill first. The skill never overrides design.md.

---

## 1. Goal and acceptance

Each design ships as:

1. **A dashboard item** (the page content only: top bar, cards, charts, tables) on the existing **Dashboard** docs page (`dashboard`). Family page, one `<ExampleShowcase>` per item (design.md section 8, "One page for a family").
2. **A sidebar item** (only for designs that have a sidebar or icon rail) on the existing **Sidebar** docs page (`sidebar`). The dashboard item does **not** contain its sidebar; the example on the Dashboard page composes the dashboard with the sidebar item so the preview matches the reference.

Done means all of this is true:

- **Pixel match:** at the reference's native width, every region is within the tolerances in section 5, proven with the overlay check.
- **Theme only:** no hex or oklch literal for colour except the one fixed well gray (`WELL` in `chart-kit`). Switch the docs colour picker and one non-default theme preset: the whole dashboard restyles.
- **Avara components everywhere** a component exists (section 4 map). Nothing re-implemented inline that a block already does.
- **Data-driven:** no hard-coded strings, numbers, series or rows inside the component (section 6).
- **Responsive** from the container width down to 320 px, with smaller fonts where needed (section 7).
- **Sidebar** (where present) expands, collapses to an icon rail with an icon toggle, and becomes a drawer on small widths (section 8).
- **Gates green:** `npx tsc --noEmit`, `npm run lint`, `npm run build:registry`, `npm run check:registry`, `npm run check:frameworks`, `npm run check:types`, `npm run generate:preview`, `npm run build:md`, `npm run check:usage-parity`.

Non-goals: new animation libraries, a Motion twin (GSAP/CSS only unless asked), dark-mode pixel matching (references are light; dark must work and look sound, not match), real data fetching.

---

## 2. Decisions already made (do not re-litigate)

| Topic | Decision |
| :---- | :------- |
| Names | Generic, never the reference brand. No logos, brand names or the people's names from the images. Sample people are neutral (use the `PEOPLE` list in the Avatar Stack demo for faces). |
| Accent colour | Every reference accent (green, orange, purple, lime) becomes **`primary`**. Tints are `color-mix(in oklab, var(--primary) N%, transparent)` or `bg-primary/N`. Never a new hue. |
| Black elements | Reference black buttons, active nav pills and dark chips use **`bg-foreground text-background`**, so they follow the theme. |
| Multi-colour series | Reference charts with several hues (Organic / Referral / Direct, profit / loss) use `chart-kit`'s `colorMap` / `ramp` / `seriesColor`, never new hex. |
| Status colours | Positive, negative, pending keep the repo's semantic tokens: `emerald-500`, `text-destructive`, `amber-500` (design.md "Status uses a dot or chip"). Not brand colour. |
| Borders | The one deliberate deviation from "exact". design.md bans outlines. A reference **outlined pill** (outlined status badge, bordered select) becomes a tonal chip or the `WELL` fill. A reference **hairline divider** inside a card becomes an `h-px bg-muted` separator, not a border. Report every such substitution in the final message. |
| Fonts | Site body font (`font-sans`, DM Sans) for everything, including headings (do not use the serif heading face in dashboards). Match size, weight, tracking and line-height by measurement; glyph shapes differ from the reference and that is accepted. |
| Where the code lives | Shipped registry code. Dashboard: `src/components/custom/blocks/<Name>DashboardBlock.tsx`. Sidebar: `src/components/custom/blocks/Sidebar<Style>Block.tsx` (its own item, like `SidebarCurvedWaveBlock.tsx`). Shared parts: `src/components/custom/ui/<name>-parts.tsx`. The registry scan is **not recursive**: no subfolders. |
| Not site-only | Unlike `src/components/site/dashboards/design-office/`, these ship to consumers. No `next/*`, links via `linkComponent`, images via `imageComponent`. |
| Sizing | Components size themselves to their **container** with Tailwind v4 container queries (`@container`, `@md:`, `@3xl:`), not viewport breakpoints, because the docs iframe, a consumer's content area beside their own sidebar and a phone are all different widths. No `100vh`/`svh`. |
| Motion | design.md section 3: blur-in stagger, slow ease, hover pill via `useHoverPill`, sliding pill tabs, `prefers-reduced-motion`. CSS/GSAP only. |
| Icons | Animated Lucide set in `animated-icons.tsx` (design.md section 4). If an icon is missing, add one in that file following its pattern. |

---

## 3. Delivery order and file map

| Conv | Design (reference PNG, native width) | Dashboard item (registry name) | Sidebar item (registry name) |
| :--- | :----------------------------------- | :----------------------------- | :--------------------------- |
| 0 | Foundation (no design) | none | none |
| 1 | `01-finance-overview.png` (886) | `dashboard-finance` | `sidebar-grouped` |
| 2 | `02-logistics.png` (877) | `dashboard-logistics` | `sidebar-compact` |
| 3 | `03-banking-overview.png` (1137) | `dashboard-banking` | `sidebar-floating-rail` |
| 4 | `04-sales-analytics.png` (877) | `dashboard-sales` | `sidebar-indicator` |
| 5 | `05-invoice-dashboard.png` (987) | `dashboard-invoice` | none (top navigation) |
| 6 | `06-commerce-overview.png` (917) | `dashboard-commerce` | none (top navigation) |
| 7 | `07-wallet-dashboard.png` (1178) | `dashboard-wallet` | `sidebar-pill-rail` |

Conflict rules (this is why conversations run one at a time):

- **Shared files, edit append-only:** `src/constants/navigation.ts`, `src/scripts/registry-meta.ts`, `src/app/docs/[framework]/dashboard/page.mdx`, `src/app/docs/[framework]/sidebar/page.mdx`, `src/components/custom/ui/dashboard-kit.tsx` (from Conv 0). Add; never rename, reorder or change an existing export.
- **Generated files** (`registry.json`, `public/r/`, `public/docs-md/`, `src/preview/names.ts`, `src/preview/registry.tsx`): never hand-edit. Each conversation regenerates them as its last step.
- If a conversation needs a primitive that does not exist, it adds it to `dashboard-kit.tsx` (append), records it in the inventory in section 10, and moves on.
- Do not commit. Leave changes in the working tree unless asked.

---

## 4. Avara component map (use these, extend if short)

| Reference element | Use | Notes |
| :---------------- | :-- | :---- |
| Select / dropdown field (currency, "This Year", "All Status") | `SelectBlock` (`variant="well"`) | Options from props; `renderOption` for flags and dots. |
| Menu, "...", filter popup, notifications, user menu | `Popover` + `PopoverItem` (`portal` when a scroller would clip) | design.md section 3, "Menus, dropdowns and filter popups". Trigger ends in a chevron when labelled. |
| Collapsible rows (email reminders, order "Deliveries", savings goals, sidebar groups) | `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent` | |
| Tabs (Monthly/Annually, Generate by prompt/file, currency pills) | `Tabs variant="pill"` (panels) or `SegmentedTabs` from `chart-kit` (state only) | One sliding pill on a well track. No underline or per-option background tabs. |
| Modal / dialog (Add wallet, Send money, Create order, Export) | `Dialog` block, growing out of its trigger | design.md section 3, "Modal-style popup opening". |
| Buttons | `Button` + `button-variants` | Primary, well (secondary), foreground (black), icon-round. No new button markup. |
| Inputs, search, textarea | `InputBlock` (`default`/`soft`/`bare`) | Soft focus ring, `Kbd` block for the shortcut hint. |
| Table | `TableBlock`, else its `table-parts` (`TH`, `TD`, `TableCheckbox`, `TableBadge`, `TablePerson`, `TableMenu`, `TableSortButton`) | Columns are config, rows are props. |
| Charts | `chart-kit` primitives (`niceScale`, `curvePath`, `barPath`, `useWidth`, `Tooltip`, `ChartCard`, `DeltaBadge`, `SegmentedTabs`) and `ChartBlock` types | Add missing chart shapes to `dashboard-kit.tsx` built from these helpers, not from a new chart library. |
| Progress, goals | `Progress` / `MultiProgress` | Striped variants as a new `variant` here if needed. |
| Avatars | `avatar`, `AvatarGroup`, `AvatarStack` | |
| Badges, status chips, deltas | `badge`, `TableBadge`, `DeltaBadge` | |
| Date range | `date-range-picker`, `Calendar` | |
| Map | `map-kit` | |
| Tooltip | `TooltipBlock`, `chart-kit` `Tooltip` | |
| Sidebar | `SidebarBlock` parts, `sidebar-context.ts`, `ui/sheet.tsx` for the drawer | |

If an existing block cannot reach the reference look, **extend it with a prop or variant in its own file** after the design.md section 9 decision note. Never fork a one-off copy inside a dashboard. Cards, radii, shadows and wells come from design.md section 2 (Surface/Tray shadow strings, `rounded-[1.75rem]` / `[1.25rem]`).

---

## 5. Pixel-perfect protocol (every conversation)

The references are small PNGs. **1 image pixel = 1 CSS pixel at the reference width.** Build, then prove.

1. **Measure first.** Crop the reference into regions (sharp or a canvas in a throwaway script in the scratchpad, never the repo) and zoom 3x. Write a measurement table before coding: each card's x, y, w, h, radius, padding; gaps; type sizes, weights and colours; icon-chip sizes; chart plot box; row heights. Colours map to a token, not a sampled hex.
2. **Build the shell and grid first**, matching region boxes, then fill each card.
3. **Overlay check.** Find the real dev server first (memory: `:3000` can be a stale static serve; check the listening process). The preview route only renders inside an iframe: `/preview/<demo-name>` embedded in a page of width W. Script with `playwright-core` headless (throwaway profile): render the reference `<img>` and the iframe stacked, `mix-blend-mode: difference`, plus a 50 % opacity pass. Screenshot both. Inspect each quadrant at zoom.
4. **Tolerances at native width W:** region boxes +/-2 px; gaps, paddings and radii +/-1 px; text baselines +/-1 px; font size exact; icon and chip sizes exact; chart bar positions +/-2 px; colours map to the correct token and tone (judge by eye in the difference image: mid-grey noise is fine, edges and blocks of colour are not).
5. **Record deviations** in the final message: each unavoidable difference (font glyphs, outline-to-tonal, supplied imagery) in one line.
6. **Dark mode and one non-default theme preset** after the light match is signed off.

Region sign-off table (copy into the conversation, tick each): top bar, sidebar or rail, greeting row, each card, each chart, each table, footer promo.

---

## 6. API-ready data contract (every dashboard)

- One typed `data` object (or a few typed props) holds **everything visible**: user, greeting parts, KPIs, series, rows, options, labels. The component never contains a sample number or name. Types are exported (`<Name>DashboardData`, row and series types) and documented in Props Reference.
- Sample data lives only in the demo file (`src/preview/demos/<slug>-demo.tsx`) as a clearly marked constant. The usage tab equals the preview (design.md section 7).
- Numbers are numbers, dates are ISO strings. Format with `Intl.NumberFormat` / `Intl.DateTimeFormat` using `locale` and `currency` props (helpers in `chart-kit`: `formatMoney`, `compactFormat`).
- Icons arrive as `ReactNode` or from a string key map the consumer can extend; brand logos in table rows arrive as `ReactNode` or an image URL through `imageComponent`.
- Callbacks for every interaction: `onPeriodChange`, `onFilterChange`, `onSort`, `onRowAction`, `onExport`, `onSend`, `onNavigate`. Controlled or uncontrolled state where it applies (`value` / `defaultValue`).
- **Loading, empty, error** states: a `loading` prop renders the skeleton (`SkeletonBlock` style, blur swap to content); empty arrays render a short empty state; a failed series renders `role="alert"` text. No layout shift between them.
- `linkComponent` and `imageComponent` props default to `<a>` / `<img>`.

---

## 7. Responsiveness rules

- Container queries only (section 2). Define three or four steps for each dashboard from its own grid: the reference layout at the native width, then stack to fewer columns, then single column at phone width.
- **Type scale steps down**, never shrinks below 11 px for secondary text and 12 px for body, via container-query classes or `clamp()`. Big numbers step down first (for example 36 px to 28 px to 24 px). Icon chips and paddings step down one size with them.
- Tables: first column sticky, the rest scrolls inside the card with `[overflow-x:auto]` (the bare `overflow-x-auto` class is globally restyled, see CLAUDE.md Gotchas). Optionally a stacked card list under the smallest step if the table has fewer than six columns.
- Charts: width from `useWidth`, labels thin out (every other tick) instead of overlapping; the tooltip stays inside the card.
- Top navigation pills collapse to a menu button (Popover or Sheet) at the narrow step.
- Check at container widths 1440, 1024, 768, 390, 320. No horizontal page overflow, no overlapping, no clipped text, tap targets at least 36 px.

---

## 8. Sidebar contract (every sidebar item)

- **Three states:** expanded (labels), collapsed icon rail (icons only, tooltips for labels), and a mobile drawer (Sheet) below the container's narrow step, opened by `MobileSidebarTrigger`.
- **Icon toggle:** a round icon button (chevron or panel icon, animated) switches expanded and collapsed. It animates the width over about 500 ms on the Soft settle curve; labels blur out, then width shrinks; icons stay put (design.md "Make room, don't scroll").
- Controlled and uncontrolled: `collapsed` / `defaultCollapsed` / `onCollapsedChange`. Builds on `SidebarProvider` and `sidebar-context.ts` so a page can drive it from anywhere.
- Data: `groups: { label?, items: { id, label, icon, href?, badge?, children? }[] }[]`, `activeId`, `onNavigate`, plus `header`, `footer` and `promo` slots (user card, upgrade card, theme toggle). Items with `children` use `Collapsible`.
- Active item uses the sliding pill (`useHoverPill` for hover; a shared-layout pill for active). `aria-current="page"`, roving focus, Escape closes the drawer.
- Collapsed state hides the promo card and shows the upgrade as an icon; the user footer shrinks to the avatar.
- The sidebar docs example shows the sidebar next to a short placeholder content column so collapse and expand are visible; the **dashboard** docs example composes the dashboard with the sidebar.

---

## 9. Docs and registry steps (every conversation)

1. Follow CONTRIBUTING "Adding a component" for each new item: component file, demo, registry-meta entry, `generate:preview`, then `generate:registry` before opening the docs page.
2. **Do not create a new docs page.** Add the dashboard example, props, agent note and FAQ to `dashboard/page.mdx`, and the sidebar example to `sidebar/page.mdx` (design.md section 8 family rules). Examples: `ground: "stone"`, `installation={<Installation name="<item>" usage="below" />}`, title `Dashboard: <what it is>`, usage constants per item, `code: extractCode(...)`.
3. Update the existing sidebar entries' `keywords` and set `badge: "Updated"` with today's `updatedOn` in `navigation.ts`.
4. Short copy (memory: docs descriptions stay short): one-sentence subheadings, 1 to 3 notes, no repeating the props table. FAQ questions are specific to the item.
5. Run `npm run build:registry` (default host, never the localhost override), `npm run build:md`, then the gates in section 1.
6. Look at the page in the real dev server, light and dark, at the reference width and at 390.

---

## 10. Primitive inventory (Conv 0 filled this in; later conversations append)

Conv 0 audited `chart-kit.tsx`, `table-parts.tsx`, `animated-icons.tsx`, `map-kit.tsx` and the section 4 blocks. Everything marked **new** lives in `src/components/custom/ui/dashboard-kit.tsx` (registry item `ui-dashboard-kit`, installed automatically as a dependency by any item that imports it). A scratch test bed renders every one at `/preview/dashboard-kit-scratch` (`src/preview/demos/dashboard-kit-scratch-demo.tsx`, not on a docs page). Sizes follow the container (`@container`), colours are theme tokens, every text and number is a prop, and motion honours reduced motion. Later conversations: append only; delete the scratch demo's sections you no longer need only in the last conversation.

### Already existed (reuse, do not rebuild)

| Need | Use | File |
| :--- | :-- | :--- |
| Card surface (Tray shadow and ring), well, raised shadow, focus string | `SURFACE`, `WELL`, `RAISED`, `FOCUS`, `EASE` | `chart-kit` |
| Chart card with title, caption, action | `ChartCard` (fine for plain chart cards; `DashCard` adds loading, empty, error) | `chart-kit` |
| Gradient vertical bars, stacked, smooth area with gradient, dashed average, active bar, tooltip | `Cartesian` (`mode="bars"` or `"area"`, `stacked`, `average`) | `chart-kit` |
| Scales, curves, rounded bar path, width and reveal hooks, tooltip, delta chip | `niceScale`, `curvePath`, `barPath`, `useWidth`, `useReveal`, `Tooltip`, `DeltaBadge` | `chart-kit` |
| Period and currency pills (state only) | `SegmentedTabs` | `chart-kit` |
| Share allocation and categorical colours | `makeShares`, `allocateUnits`, `colorMap`, `ramp`, `seriesColor`, `mix` | `chart-kit` |
| Money, compact and change formatters (en-US only) | `formatMoney`, `compactFormat`, `formatChange` (locale-aware versions are new, below) | `chart-kit` |
| Table cells, checkbox, badge, person, menu, sort button, search, selection bar, row exit | `TH`, `TD`, `TableCheckbox`, `TableBadge`, `TablePerson`, `TableMenu`, `TableSortButton`, `TableSearch`, `TableSelectionBar`, `TableNotice`, `useRowExit`, `downloadCsv` | `table-parts` |
| Map canvas, route line, markers, zoom controls, fit, badges | `MapCanvas`, `MapLine`, `MapMarker`, `MapControls`, `MapFit`, `MapBadge` | `map-kit` |
| Progress, multi progress, circular progress | `Progress`, `MultiProgress`, `CircularProgress` | `ProgressBlock` |
| Avatars | `Avatar`, `AvatarGroup`, `AvatarStack` | `avatar-stack-kit`, `AvatarGroupBlock` |
| Skeleton and blur swap | `Skeleton`, `SkeletonSwap` | `SkeletonBlock` |
| Icons present in `animated-icons` | Activity, ArrowUpRight, Bell, Calendar, ChartLine, ChartColumnBig, Check, ChevronDown/Left/Right, Clock, Coins, CreditCard, Crown, Download, Ellipsis, Eye, Gauge, Globe, Home, Inbox, Layers, LayoutGrid, LifeBuoy, LogOut, Mail, MapPin, Maximize2, MessageCircle, Moon, Navigation2, Package, PanelLeftClose/Open, Phone, Plus, ReceiptText, RefreshCw, Rocket, Search, Send, Settings, Share2, SlidersHorizontal, Sun, Tag, Target, Truck, TrendingUp, User, Users, Wallet, Warehouse, X, ZoomIn, ZoomOut | `animated-icons` |
| Select, popover, dialog, collapsible, tabs, input, kbd, date range, button | `SelectBlock`, `Popover*`, `Dialog*`, `Collapsible*`, `Tabs`, `InputBlock`, `Kbd`, `date-range-picker`, `Button` | blocks |

### Added by Conv 0 in `dashboard-kit.tsx`

| Primitive | What it is | Needed by |
| :-------- | :--------- | :-------- |
| `DashCard` | Tray card, header (title, subtitle, icon, action), body with `loading` (blur swap), `empty`, `error` (`role="alert"`) and `bodyMinHeight` so nothing shifts. Padding steps by card width. `padded={false}` for tables | all |
| `StatTile` | Icon chip, label, value slot, delta + caption, footer link (`linkComponent`), `tone` card / primary / plain, children slot (mini chart) | all |
| `IconChip` | Tones tint, primary, foreground, well, card; sizes sm, md, lg; circle or rounded | all |
| `RoundIconButton` | Round icon-only button, tones well, card, foreground, primary; `label` required; unread `dot`; smallest size 36 px | all |
| `HatchPattern`, `hatchBackground` | SVG `<pattern>` and CSS background of diagonal hatch in a theme colour | 3, 4, 5, 6, 7 |
| `HatchedBarChart` | Hatched bars with rounded or pill tops, solid active bar, optional solid base (stacked), dashed average with a tag, tag over the active bar, hover tooltip, arrow keys, `tone` primary or muted | 3, 4, 5, 6, 7 |
| `SemiGauge` | `solid` (arc, light `secondary` segment, hatched remainder) or `segmented` (rounded segments graded by tint); centre children | 4, 6 |
| `TickGauge` | Radial tick ring with fill, long `markers` (average), centre children | 2 |
| `Heatmap` | Rows by columns, tint levels from values, optional labels and click | 4 |
| `MiniChart` | `bars`, `range` (floating) and `dots` (dotted smooth line) sparklines | 2 |
| `AreaLineChart` | Axis-less smooth line with gradient fill, hover dot and tooltip | 7 |
| `BarcodeBars` | Ticks split among shares by size, one colour each, hover lights a share | 6 |
| `StripedProgress` | Striped fill on a well track | 3 |
| `CreditCard` | Card face at 1.586 ratio, tones foreground, primary, well; slots for brand, chip, network | 3, 7 |
| `RouteCard`, `StepTimeline` | Primary-gradient route card with progress; vertical step list with done, current, pending | 2 |
| `FlagBadge` | Round flag from an ISO code (`flagSrc`, `imageComponent`, initials fallback) | 1, 3 |
| `Money`, `Percent` | Locale-aware amount with muted decimals; signed percent | 1, 3, 4, 7 |
| `formatCurrency`, `formatNumber`, `formatPercent`, `formatDate` | `Intl` helpers taking `locale`, `currency`, `compact`, `decimals`; date-only ISO strings are read as that calendar day in every time zone | all |
| `useControllableState` | `value` / `defaultValue` / `onChange` in one hook | all |
| `GradientBarChart` | Pale gradient bars with one solid active bar (dot, line, hover card), `bottomPad`, label thinning by band width. Added in Conv 1 | 1 |
| `FlagMark` | Px-sized round flag scaled from `FlagBadge`. Added in Conv 1 | 1 |
| Icons `FunnelIcon`, `ListTodoIcon`, `ShieldUserIcon`, `EllipsisVerticalIcon` | Appended to `animated-icons.tsx` in Conv 1 | 1 |
| `SelectBlock size="xs"`, `InputBlock inputSize="xs"` | Dense scale (10px text, `min-h-5` select, 23px input) used by the Conv 1 top bar and card selects | 1 |
| `GroupedSidebar`, `GroupedSidebarProvider`, `GroupedSidebarTrigger` | Item `sidebar-grouped` (`SidebarGroupedBlock.tsx`): groups, sliding pill, rail, drawer, promo. Reuse for any dashboard shell (shell container is `@container/shell`) | 1, 2+ |
| `TickRings`, `TickRing` | Concentric rounded-tick rings in `dashboard-kit.tsx` (Conv 2 speed statistic): `rings` with `value` / `max` / `tone` | 2 |
| `RouteCard` (reworked), `StepTimeline` (reworked) | `RouteStop.caption` and `progressLabel` added; both are container-query sized and shrink below 12 to 14rem. Done steps are `bg-primary/40`, only the current step is emphasised | 2 |
| `CircularProgress thickness` | Optional px override of `barSize` in `ProgressBlock.tsx` | 2 |
| Icons `GiftIcon`, `ChevronsRightIcon`, `ChevronUpIcon`, `RouteIcon` | Appended to `animated-icons.tsx` in Conv 2 | 2 |
| `GroupedSidebar variant="solid"` | A skin (lookup table `SKINS`) on the grouped structure: filled active row, chevron, tighter metrics | 2 |
| `CompactSidebar`, `CompactSidebarFooter` | Item `sidebar-compact` (`SidebarCompactBlock.tsx`): the solid skin plus a user card and Light / Dark switch (one round button in the rail) | 2 |
| `LogisticsDashboard` | Item `dashboard-logistics`. Map line colours go through a `useThemeColor` hook (canvas to `rgb()`) because MapLibre cannot read CSS variables or oklch. Reuse the hook for any map paint | 2 |

### Not built (leave for the conversation that needs it)

| Item | Why | Who |
| :--- | :-- | :-- |
| Icons missing from `animated-icons` (checked): TrendingDown, Percent, ChartPie (Filter and ListTodo were added in Conv 1) | Each dashboard adds the few it needs to `animated-icons.tsx` (design.md section 4) | 1 to 7 |
| Striped variant on `Progress` | `StripedProgress` covers the Conv 3 look without touching a 600-line block | 3 |
| Brand and network marks for cards | `ui/brand-marks.tsx` exists; pass a mark as `brand` / `network` | 3, 7 |
| Muted-decimal figure for non-money numbers | Use `Money` for money; plain numbers use `formatNumber` | 4, 7 |

### Known limits to remember

- `useReveal` waits until the element is on screen, so charts below the fold animate when scrolled to. Capture with reduced motion (the overlay script does) or scroll first.
- `HatchedBarChart` moves its active bar on hover and keeps it on leave (the references show a persistent highlight). Pass `activeIndex` to control it.
- `DashCard` does not clip its content, so a `Popover` or `SelectBlock` menu can overflow it. Charts clip their own tooltip sideways.
- `TickGauge` was planned for Conv 2 but the reference needed `TickRings` instead; `TickGauge` was not built.
- The logistics layout keeps its native type density up to about 900 px of dashboard width; the demo caps the shell at 880 px.
- Tooltips come from `chart-kit` and measure `max-w-60`; very long titles wrap.

---

# Sections (one per conversation)

Each section lists regions and special parts. Measure everything exactly from the PNG; the text below is the checklist of what exists, not a substitute for measuring.

## Conv 0: Foundation

Audit, then build only what the inventory in section 10 shows missing, in `src/components/custom/ui/dashboard-kit.tsx`, plus `data` helpers (formatters, `Money`, `Percent`). Demo each primitive on a scratch preview (not published as an item). Deliver the filled-in inventory table and the verified overlay script (a reusable throwaway script in the scratchpad plus its usage, so later conversations skip step 3 setup). No docs page change. Skip this conversation if the audit shows everything needed already exists.

## Conv 1: Finance overview (`01-finance-overview.png`, 886 x 613)

Accent: green to primary. Sidebar item `sidebar-grouped`; dashboard item `dashboard-finance`.

**Sidebar (about 163 px expanded):** brand row with a round collapse toggle at the right; groups **MAIN MENU** (Dashboard active, Analytics with count badge, Transactions, Invoices), **FEATURES** (Recurring with badge, Subscriptions, Feedback), **GENERAL** (Settings, Help Desk, Log out); bottom **promo card** filled with primary (crown, title, two lines, white Upgrade button). Active item is a tinted pill with primary text. Group labels are small caps.

**Dashboard:** top bar (search input with Kbd shortcut, three round icon buttons, avatar with chevron menu). Greeting row (H1, subtitle, date pill, foreground Export button). Grid: **Account Balance** card (currency `SelectBlock` with flag, large amount, delta chip, Send Money primary button, Request Money well button, **My Wallet** header with Add New, a 2 x 2 wallet tile grid each with flag, code, amount, Active/Inactive status text); two **KPI cards** (Total Expenses, Total Savings: icon chip, menu "...", value, delta chip with "from last month"); **Overview** chart card (earnings `SelectBlock` with dot, period `SelectBlock`, menu; vertical gradient bars with rounded tops, y labels `$0k` to `$40k`, month labels, dashed gridlines, one highlighted bar with a dot and a tooltip "Earnings $x"); **My Savings Plan** (goal rows with icon chip, name, `$current/$target`, percent, `Progress`, each a `Collapsible`); **Recent Transaction** table (Filter button with `Popover`, columns Activity with brand icon, Date, Price, Status chip, row menu).

Special: gradient bars (primary at the top fading to a tint), highlighted bar, flag badges, savings rows. Modals: Send Money, Request Money and Add New each open a `Dialog`.

## Conv 2: Logistics (`02-logistics.png`, 877 x 557)

Accent: purple to primary. Sidebar item `sidebar-compact`; dashboard item `dashboard-logistics`.

**Sidebar (about 140 px):** brand; nav (Dashboard, Orders active as a filled primary pill with a chevron, Shipments, Map Overview, Messages with count, Settings); footer: user (avatar, name, location) and a **Light / Dark segmented toggle** (sliding pill, foreground active) wired to a `onThemeChange` prop.

**Dashboard:** header (greeting, subtitle, three round foreground icon buttons: bell, search, chat; primary "Create new order" pill opening a `Dialog`). Row of three **KPI cards**, each with a foreground icon chip, big value, delta, and a mini chart (bars, range bars, dotted scatter line). **Package Details** (tiles for weight, width, length; receiver `TablePerson` with a round call button). **Order Info** (a primary gradient **route card**: origin and destination codes, truck icon, progress slider, depart and arrive times; right column order id and a 4-step **timeline** with times and an active step; below it a "60% Completed" row that is a `Collapsible` revealing "Deliveries"). **Map Overview** (`map-kit` with the route polyline, origin and destination labels, zoom +/- round buttons, distance read-out, fullscreen button). **Speed Statistic** (radial **TickGauge**, centre value and unit, Average / Current legend). **Vehicle card** (title, model, spec grid, up/down round buttons, vehicle image via an `imageSrc` prop).

Special: the vehicle illustration cannot be reproduced; use the `imageSrc` prop with a neutral placeholder in the demo and say so in the final message. Route card, tick gauge, mini charts.

## Conv 3: Banking overview (`03-banking-overview.png`, 1137 x 777)

Accent: orange to primary. Sidebar item `sidebar-floating-rail`; dashboard item `dashboard-banking`.

**Sidebar:** floating vertical **icon rail** made of separate rounded pills: a theme-toggle pill (sun / moon), a nav pill (active icon in a foreground circle: grid, calendar, mail, document, users, layers, settings), a footer pill (help, log out). Expands to a labelled panel; collapse toggle is an icon button on the rail. Items and their order are data.

**Dashboard:** floating **top bar** pill: brand, centred nav pill (active item foreground), right pill (search, bell with dot, alert, user pill with name, email, chevron). Greeting (H1, subtitle). **Total Balance** card (currency `SelectBlock`, amount, delta, Transfer foreground button, Request well button, **Wallets** sub-panel with three tiles). 2 x 2 **KPI tiles**: the first filled with primary and white text, the rest white with an icon chip. **Total Income** card (stacked bars: solid foreground base, hatched primary top, legend Profit / Loss, y labels, month labels). **Monthly Spending Limit** (striped progress, spent and limit labels). **My Cards** (Add new button; horizontally scrolling **CreditCard** faces: one foreground, one primary, Active chip, brand mark, number, EXP, CVV). **Recent Activities** table (search input, Filter popover, selectable rows with `TableCheckbox`, header on a gray well row, ID, activity with icon, price, status dot, date, row menu; a selected row tinted).

Special: stacked hatched bars, striped progress, card faces, pill-shaped chrome. Top bar nav collapses to a menu at the narrow step.

## Conv 4: Sales analytics (`04-sales-analytics.png`, 877 x 623)

Accent: red-orange to primary. Sidebar item `sidebar-indicator`; dashboard item `dashboard-sales`.

**Sidebar (about 165 px):** brand; **Main Menu** label; items with a **left active indicator bar** plus tinted row (Dashboard, Products, Order, Customers, Chat with count); divider; **Other** (Account, Settings, Help Center); bottom **promo card** with a soft gradient (title, black rocket circle, Upgrade Now white pill).

**Dashboard:** header (H1 Dashboard, subtitle, primary Export button with icon, round bell, round filter button opening a `Popover`). Three **KPI cards** (label, big value whose decimals are muted, round arrow button, divider, date range text). **Transaction Activity** (big value, period `SelectBlock`, legend dots, **hatched grey bars**, one solid primary bar for the selected month, dashed average line with a black "Avg" tag, y labels, month labels). **Sale Performance** (**SemiGauge**: solid primary arc, light segment, hatched remainder, centre 76 %, "Since yesterday", two legend rows). **Active User** (**Heatmap** 5 x 9, primary tint levels from values). **Recent Transaction** table (ID, product, sales, amount, status chip; outlined badges become tonal chips).

Special: muted-decimal number component, hatched bars with average line and tag, semi gauge, heatmap.

## Conv 5: Invoice dashboard (`05-invoice-dashboard.png`, 987 x 691)

Accent: orange to primary. **No sidebar**; top navigation. Dashboard item `dashboard-invoice`.

**Top bar:** brand, nav pill (active primary filled: Overview, Payment, Invoice, Clients, Report, Email), search input with Kbd, gear, bell with dot, avatar. Greeting (H1, date line) beside three **inline stats** (icon chip, label, value, delta with "from last month"). Control row: date-range pill (`date-range-picker`), **AvatarGroup** with "+3", icon buttons (grid, share, refresh), round primary plus opening a `Dialog`. **Current Balances** (open arrow, big value with currency, currency pills as `SegmentedTabs` with a More `Popover`, delta, **hatched bars** with an active primary hatched bar, dashed line, tooltip, y labels). **Email Reminders** (people list; first row expanded: message, time, "See Detail"; red unread dot; each row a `Collapsible`). **Invoice Generator** (`Tabs variant="pill"`: Generate by prompt / by file, textarea with `0 / 200 words` counter, gradient primary Generate Invoice button). **Invoices Template** (list cards with thumbnail via `imageComponent`, usage count, round primary plus). **All Invoices** table (filters: client and status and date `SelectBlock`s, search with Kbd; columns checkbox, ID sortable, client with avatar, date, total amount, status chip Due / Paid, edit and delete icon actions).

Special: gradient button from the primary token only, textarea word counter, expandable list.

## Conv 6: Commerce overview (`06-commerce-overview.png`, 917 x 640)

Accent: lime to primary. **No sidebar**; top navigation. Dashboard item `dashboard-commerce`.

**Top bar:** brand, nav pill (active primary), bell with dot, user (avatar, name, role, chevron). Greeting (H1 with emoji slot, subtitle), well Export Report button. 2 x 2 **KPI tiles** (label, icon chip, value, delta with "vs Last Week", "Details" link with arrow). **Total Profit Overview** (value, delta chip, legend, hatched bars with one solid active bar, tooltip with two rows). **Success Rate** (**SemiGauge** with rounded segments graded by tint, centre 72.5 %, "Sales Growth", two small stat tiles with icon, value, delta chip). **Recent Orders** (title, subtitle, search, category `SelectBlock`, Filter popover; table: checkbox, product with thumbnail and sub text, customer, date, payment method, amount, status chips Completed / Pending / Cancelled, row menu). **Sales Overview** (three segment stats with `chart-kit` series colours, **BarcodeBars**, product list with thumbnail, percent, earnings).

Special: segmented rounded gauge, barcode bars (reuse the visitors-by-country approach), categorical colours from `chart-kit`.

## Conv 7: Wallet dashboard (`07-wallet-dashboard.png`, 1178 x 821)

Accent: green to primary. Sidebar item `sidebar-pill-rail`; dashboard item `dashboard-wallet`.

**Sidebar:** two vertical **pill rails** (nav pill: active icon in a primary circle: grid, chart, wallet, tasks; second pill: wallet, mail, percent) and a footer pill (settings, log out). Expands to a labelled panel; icon toggle collapses it back. Order and groups are data.

**Dashboard:** floating top bar pill (brand, centred nav pill with a white active well, search and bell round buttons, avatar with chevron). Large greeting whose second word is muted, date-range pill, "Add New Wallet" pill opening a `Dialog`. **Payment Goal** card (open arrow, filled primary **CreditCard** with brand, label, amount, masked digits, EXP). **Weekly Revenue** (label, value, delta chip). **Engagement Rate** (icon, `SegmentedTabs` Monthly / Annually, open arrow, tall pill-shaped hatched bars with the active bar solid and a dot and "+17.8 %" tooltip, y labels 0 to 5k, month labels). **Payment Goal (balance)** (value with muted decimals, **AreaLineChart** smooth with gradient fill, Send primary / Receive toggle). **Amount of credit** (icon, value with delta chip, Mandatory Payments sub-card with `AvatarGroup` "+2"). **Payment History** table (name with brand logo and delta, date, time, status dot, amount; one highlighted row).

Special: pill-shaped bars, area line with gradient, muted-decimal numbers, card face.

---

# Appendix: prompts

Run Conv 0 first (skip it if the audit says nothing is missing), then 1 to 7 in order, one conversation each. Paste one block per conversation. Replace `N` and the design name as shown.

**Conv 0**

```
Read DASHBOARDS-PLAN.md fully, then design.md, CLAUDE.md and CONTRIBUTING.md. Invoke the impeccable skill. Do only "Conv 0: Foundation": audit the existing chart-kit, table-parts, animated-icons, map-kit and blocks against section 10, build only the missing primitives in src/components/custom/ui/dashboard-kit.tsx, fill in the inventory table in section 10 of the plan, and produce the reusable overlay-check script in the scratchpad with usage notes. Do not build any dashboard. Follow section 5 to 7 rules for the primitives. Run tsc, lint, check:types. Do not commit.
```

**Conv 1 to 7** (same prompt, change the section name and the reference file)

```
Read DASHBOARDS-PLAN.md fully, then design.md, CLAUDE.md and CONTRIBUTING.md. Invoke the impeccable skill. Do only "Conv N: <name>" from the plan, using design-refs/dashboards/<file>.png as the reference. Follow every rule in sections 1 to 9: theme tokens only, my Avara components from the section 4 map, container-query responsiveness with smaller fonts at narrow widths, API-ready data props (no hard-coded data in the component, sample data only in the demo), the sidebar contract in section 8 (expand, collapse to icon rail with an icon toggle, mobile drawer) for the sidebar item, and the pixel-perfect protocol in section 5 (measure first, then the overlay check at the native width, light and dark, one non-default preset). Put the dashboard on the existing dashboard docs page and the sidebar on the existing sidebar docs page, append-only to shared files. Reuse and append to dashboard-kit.tsx and update the section 10 inventory. Run every gate in section 1 and the docs steps in section 9. Do not commit. End with the region sign-off table and a list of deviations (outline to tonal, fonts, supplied imagery).
```

Section names: `Conv 1: Finance overview` (01-finance-overview), `Conv 2: Logistics` (02-logistics), `Conv 3: Banking overview` (03-banking-overview), `Conv 4: Sales analytics` (04-sales-analytics), `Conv 5: Invoice dashboard` (05-invoice-dashboard), `Conv 6: Commerce overview` (06-commerce-overview), `Conv 7: Wallet dashboard` (07-wallet-dashboard).
