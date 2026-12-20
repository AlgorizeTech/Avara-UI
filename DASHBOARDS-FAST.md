# Dashboards: fast mode (Conv 3 to 7)

Conv 1 and 2 are built. Their code is the template. Do **not** re-derive the system: copy it.

## Read only this
1. This file.
2. Your section in `DASHBOARDS-PLAN.md` (the "Conv N" block at the bottom) plus sections 2 (decisions) and 6 (data contract). Skip the rest of the plan.
3. The most recent finished pair as the template: `src/components/custom/blocks/DashboardLogisticsBlock.tsx` (or the closest name), its demo in `src/preview/demos/`, its `sidebar-*` block, and `src/components/custom/ui/dashboard-kit.tsx`. Copy their structure: props shape, `data` typing, container-query classes, loading/empty handling, sidebar collapse logic, docs example block in `dashboard/page.mdx` and `sidebar/page.mdx`.
4. Do **not** read design.md, CLAUDE.md, CONTRIBUTING.md or invoke the impeccable skill. Their rules are already baked into the template. Only grep design.md if you hit a specific question.

## Rules that still apply (short)
- Theme tokens only (`primary`, `foreground`, `card`, `WELL`, `chart-kit` colours). Black becomes `bg-foreground text-background`.
- Reuse Avara blocks (Select, Popover, Collapsible, Tabs, Dialog, Button, InputBlock, Table parts, chart-kit) and `dashboard-kit` primitives. Add a missing primitive to `dashboard-kit.tsx` (append only).
- No hard-coded data in the component; sample data only in the demo. Container queries, smaller fonts at narrow widths, table scroll with `[overflow-x:auto]`.
- Sidebar items (if any): expanded, icon-rail collapsed with an icon toggle, mobile drawer; same API as the finished sidebars.
- No new docs page. Append to `dashboard/page.mdx` and `sidebar/page.mdx`, `navigation.ts` keywords and badge. Short copy.

## Verification (one pass, not per region)
1. Build, then **one** overlay screenshot at the reference's native width using the existing scratchpad script from Conv 0 (reuse it, do not rewrite it). Fix the largest visible differences only. Stop when boxes are within about 3 px and colours/shapes read the same. No per-region table, no zoomed crops unless a region is clearly off.
2. One quick look at 390 px wide and one dark-mode screenshot. Fix only breakage (overflow, overlap, unreadable).
3. Gates, run once at the end: `npx tsc --noEmit`, `npm run lint`, `npm run generate:preview`, `npm run build:registry`, `npm run check:registry`, `npm run build:md`. Skip `check:types` and `check:usage-parity` unless a gate above fails or you added a shipped file with new imports.
4. Do not commit.

## Final message (5 lines max)
What was added (files), gate results, and a one-line list of deviations from the reference. Nothing else.

## Token savers
- Do not re-read files you just wrote. Use targeted edits.
- Measure the reference once (a few crops), write numbers down, build. No second measuring pass.
- Do not preview each part separately; build the whole dashboard, then iterate on the overlay.
