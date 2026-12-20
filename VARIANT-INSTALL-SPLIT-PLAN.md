# Plan: one install per preview for the Website Sections

Product Details is the model. Its 4 variants plus 4 Pro variants were one `variant` prop on two items. They are now 8 items (`product-details-split-gallery`, `product-details-pro-color-sync`, and so on), one per preview. Each has its own block file, demo, registry entry and `<Installation>`, with the shared engine in `ui-product-details-kit` and `ui-product-details-pro-kit`.

This plan does the same for every other Website Sections page where several previews share one install. It builds on [SPLIT-AUDIT-PLAN.md](SPLIT-AUDIT-PLAN.md) and design.md section 9 "Executing a split". Where this file is stricter, this file wins.

## Why

Website sections are copy-paste sections, not variants. A user who wants one layout should install only that layout, with no other designs' code, and no `variant` prop to set.

## Scope: 28 previews without their own install (audited 2026-12-20)

158 previews across the Website Sections pages (Product Details excluded). 130 already have their own install. 41 previews sit in 13 `<ExampleShowcase>` blocks that each install one shared item. 28 of them need a new item, because one preview in each block keeps the existing item.

| Page | Previews sharing an install | Shared item today | New items needed |
|---|---|---|---|
| auth-forms | 5 | `login-form` | 4 |
| auth-forms | 6 | `register-form` | 5 |
| footer | 5 + 2 | `footer` | 4 + 1 |
| component-wall | 4 | `component-wall` | 3 |
| cta-section | 3 + 2 | `cta-section` | 2 + 1 |
| hover-peek | 3 | `hover-peek-popup` | 2 |
| pricing | 3 | `pricing-cards` | 2 |
| navbar | 2 | `navbar-simple` | 1 |
| support-dashboard | 2 | `support-dashboard` | 1 |
| newsletter | 2 | `newsletter` | 1 |
| waitlist | 2 | `waitlist` | 1 |
| **Total** | **41** | | **28** |

The other 15 pages are already complete: arc-process, bento-showcase, book-appointment, portfolio-showcase, dashboard, counter-section, flavour-carousel, data-flow, faq-section, error, not-found, hero, platform-grid, profile-page, radial-orbital-timeline, reviews, sidebar, top-destinations. Leave them alone.

Recount before starting with the script at `C:\Users\Sadiqur Rahman\AppData\Local\Temp\claude\s\191093540383\scratchpad\audit.ts`. Copy it into `src/scripts/` first if you want to keep it. Re-run it after each batch, and a page is done when its "withoutOwnInstall" is 0.

## The rule that outranks everything: the preview is the truth

The preview (what the visitor sees, rendered from `src/preview/demos/<slug>-demo.tsx` with the example's `props`) must look and behave exactly as it does today.

1. **Never change a preview to fit a snippet.** Do not restyle, re-tune or re-theme a demo or a component default to make a split easier. If a split changes a default, the demo passes the old value explicitly so the preview stays pixel-identical.
2. **Usage must reproduce the preview.** A user who installs the item and pastes the Usage code must get exactly the view they saw in the preview. Same layout, same sample data and images, same copy, same colours, same motion, same sizes.
3. **If the preview and the usage disagree, fix the Usage tab only.** Add the missing props, data constants, imports and wrapper markup to the snippet. Do not edit the demo or the component look. If the snippet cannot match without changing the component (an export missing, a prop that does not exist), stop and record it in the batch notes. Do not paper over it.
4. A new item's component may default to the sample content, as the Product Details blocks do ("Ships a sample shoe so the first render is complete"), so that the minimal snippet renders the same as the preview. Either way, parity is judged on what renders.
5. Both the TypeScript and JavaScript Usage versions must be correct. JavaScript has no type syntax left. After install and paste there are no TypeScript, runtime or console errors, in Next.js and in Vite.

## Per-item checklist (every new item, in this order)

Follow the Product Details change as the worked example (`git diff` and the 8 `ProductDetails*Block.tsx` files).

1. **Decision note** (design.md section 9) at the top of the batch notes: what stays shared, what separates.
2. **Block file.** `src/components/custom/blocks/<Page><Design>Block.tsx` (a Motion twin goes under `blocks/motion/` with the same name). Move only that design's props, data and parts. Anything two or more designs need goes to a small shared file in `src/components/custom/ui/` (like `product-details-kit.tsx`), never copied. No `next/*` imports. Theme tokens only. Honour `prefers-reduced-motion`.
3. **Names.** Kebab-case, named for the design (`footer-glass-dock`), matching the Product Details pattern `<page>-<design>`. Use `NAME_OVERRIDES` in `src/scripts/registry-meta.ts` only if the filename differs.
4. **Registry prose.** One `META` entry per item in `src/scripts/registry-meta.ts` (description, categories, docs with the named exports and props). Put each new entry directly beside that page's existing entry so parallel batches never edit the same lines.
5. **Demo.** One `src/preview/demos/<slug>-demo.tsx` per item. If it already exists under the old name, rename it. Do not alter what it renders.
6. **Docs page.** In `src/app/docs/[framework]/<page>/page.mdx`, each example gets its own `installation={<Installation name="<new-slug>" usage="below" />}` and its own `usage`. Remove the `variant` prop from the examples and the props table where the item no longer takes it. Keep the page title, URL and metadata. Keep intros short (see the docs-descriptions memory).
7. **Old install name (user decided 2026-12-20: either is fine).** Default to the simplest. If the old name matches the first design, keep it as that design's real item. Otherwise delete it, as Product Details did, and remove its `public/r/` file through the rebuild. Do not write wrappers unless something in the repo still imports the old name.
8. **Agent file.** `src/agent/variants/<page>.ts` must name the item each design installs and offer every item the page installs. `check:variants` fails otherwise.
9. **Navigation and keywords.** `src/constants/navigation.ts` keeps the one sidebar entry per page. Add keywords only if search needs them. Do not add pages.
10. **Parity check.** `npx tsx src/scripts/audit-usage.ts <page-slug>` prints MATCH for every example. WRAPPED must be explained. A DIFFERS result is fixed by editing the Usage tab only (rule 3). This script is safe to run in parallel.

## Batches (run in parallel)

Five batches that share no page, no block file and no docs slug. Sizes are balanced by new items. Each batch is one conversation or subagent.

| Batch | Pages | New items | Notes |
|---|---|---|---|
| A | auth-forms | 9 | Largest. Two families (login 5, register 6). Merge the two theme files only if the split needs it; shared pieces stay in `ui/auth-flow-parts.tsx`. |
| B | footer | 5 | 7 designs chosen by `variant` in two showcases. The 8 template footers are already separate: do not touch them. |
| C | component-wall, cta-section | 3 + 3 | Both pages have showcases that share `component-wall` and `cta-section`. CTA has aliases that SPLIT-AUDIT E24 wants dropped: do not drop anything here, only add items. |
| D | hover-peek, pricing, navbar | 2 + 2 + 1 | Pricing was split before (E01 Done): only the 3 `pricing-cards` previews are left. Navbar: only the 2 `navbar-simple` previews. |
| E | support-dashboard, newsletter, waitlist | 1 + 1 + 1 | Smallest. Use it to also take any leftover from the recount. |

### Rules so the batches never collide

- A batch edits only its own pages' block files, demos, `page.mdx` and `src/agent/variants/<slug>.ts`, plus its own new `META` entries in `registry-meta.ts` (placed beside its page's existing entry, edited with unique anchors).
- A batch **never** runs `generate:*`, `build:*` or `npm run build`, and never edits generated files (`registry.json`, `public/r/`, `public/docs-md/`, `src/preview/names.ts`, `src/preview/registry.tsx`, `src/preview/v0-items.json`). Those are rebuilt once, by the integrator.
- A batch never stages or commits. The integrator does that.
- A batch may run `npx tsc --noEmit` on its own files and `npx tsx src/scripts/audit-usage.ts <its-page-slugs>` only after the integrator's first rebuild, because `audit-usage` reads the generated registry. Until then, compare Usage to the demo by reading.
- Do not start a second dev server (two dev servers corrupt `.next`). If a visual check is needed, look first at which port is already live (see the verify-against-the-right-port memory).
- Each batch writes a short `split-install/batch-<letter>.md` listing: new items, anything that could not be made to match without changing a component, and the usage fixes it made.

### Prompt template for each batch

> Read `VARIANT-INSTALL-SPLIT-PLAN.md` and follow it exactly. Your batch is **<letter>**: pages <list>. For every preview that shares an install, make it its own registry item, following the Product Details change as the example. The preview must not change by a pixel. If Usage and preview disagree, change the Usage tab only. Do not run generate or build scripts, do not touch generated files, do not commit. Write `split-install/batch-<letter>.md` when done.

## Integration (once, after A to E finish)

One conversation, in this order:

1. `npm run generate:registry`, then `npm run build:registry` with the default host (not `REGISTRY_BASE_URL`).
2. `npm run generate:preview`, `npm run build:md`.
3. `npx tsc --noEmit`, `npm run lint`, `npm run check:registry`, `npm run check:frameworks`, `npm run check:types`, `npm run check:variants`.
4. `npx tsx src/scripts/audit-usage.ts <every touched page>`. Every example is MATCH or an explained WRAPPED. Fix DIFFERS in the Usage tab only.
5. Re-run the audit script from "Scope": every touched page shows `withoutOwnInstall=0`.
6. Fresh-consumer test per [TESTING.md](TESTING.md): install two or three of the new items, paste the Usage code, and compare against the preview, in Next.js and Vite.
7. Eyeball every touched preview once in the live site (maximized window, never fullscreen), then confirm with the user before presenting.
8. Update the component count markers via `build:registry`. Do not hand-edit them.

## Decisions (user, 2026-12-20)

1. Old item names may be kept or deleted, whichever is simpler per item.
2. Naming is left to us: use the standard `<page>-<design>` kebab-case pattern from Product Details. Rename an item if a clearer name fits, but keep one name per design.
