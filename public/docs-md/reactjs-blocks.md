---
title: "Shadcn Blocks"
description: "Free shadcn/ui blocks for React and Tailwind CSS: hero, pricing, footer, FAQ and app page sections you install with the shadcn CLI."
url: https://avaraui.com/docs/nextjs/blocks
---

# Shadcn Blocks

Website sections for React and Tailwind CSS that you install with the shadcn CLI:
heroes, pricing, footers, FAQs, sign-in forms and whole app pages. Each block is
built from Avara UI's own components, so installing one also installs its pieces.

## All blocks

**Data Display**

- [Orbital Timeline](https://avaraui.com/docs-md/nextjs-radial-orbital-timeline.md): A roadmap on an orbit: logo milestones circle a central hub, with a status filter, a detail card and a list that share one selection.

**Hero Sections**

- [Component Wall](https://avaraui.com/docs-md/nextjs-component-wall.md): A landing hero with two endless walls of screenshots and a copyable install line.
- [Portfolio Showcase](https://avaraui.com/docs-md/nextjs-portfolio-showcase.md): An endless, draggable masonry canvas for portfolios, with a project modal.
- [Flavour Carousel](https://avaraui.com/docs-md/nextjs-flavour-carousel.md): A product hero where flavour tiles turn a ring around one cup.
- [Hero](https://avaraui.com/docs-md/nextjs-hero.md): Ask the user to pick one of 16 hero variants: https://avaraui.com/view/hero. This is the Honeycomb hero.

**Marketing Sections**

- [Bento Showcase](https://avaraui.com/docs-md/nextjs-bento-showcase.md): A six-card marketing bento grid for agency and services landing pages.
- [Counter Section](https://avaraui.com/docs-md/nextjs-counter-section.md): Stats sections whose figures roll, blur or count up when scrolled into view: growth cards, feature tiles, impact cards, a divider grid and two kinds…
- [CTA Section](https://avaraui.com/docs-md/nextjs-cta-section.md): A closing call-to-action section: a newsletter card with a liquid-fill subscribe button and a hanging sponsor tab, plus the scorecard, portal, offer…
- [Data Flow](https://avaraui.com/docs-md/nextjs-data-flow.md): A section that draws sources, a core and results, joined by connectors measured from the cards.
- [FAQ Section](https://avaraui.com/docs-md/nextjs-faq-section.md): An FAQ section with an expandable question list, in three layouts that each install on their own.
- [Platform Grid](https://avaraui.com/docs-md/nextjs-platform-grid.md): A hairline grid of product tiles and 2×2 features, with a pointer spotlight.
- [Pricing Section](https://avaraui.com/docs-md/nextjs-pricing.md): Responsive pricing sections in fourteen layouts, from a spotlight plan grid to a comparison table and a quote builder, in light and dark.
- [Review Section](https://avaraui.com/docs-md/nextjs-reviews.md): Sixteen testimonial layouts, from a drifting card marquee to a wall of posts and six editorial quotes from our templates, each its own install.
- [Blog Details](https://avaraui.com/docs-md/nextjs-blog-details.md): The page of a single blog article: a header, a cover, a styled body and a sidebar with the author and related articles, each its own part.
- [Newsletter](https://avaraui.com/docs-md/nextjs-newsletter.md): A newsletter sign-up section in three layouts, plus a photo-led Crowd variant, built from the library's own pieces. (Motion build available)
- [Waitlist](https://avaraui.com/docs-md/nextjs-waitlist.md): Five waitlists for a pre-launch page: a full-bleed coming-soon scene, a referral pass with a reward ladder, a countdown panel, a compact card and a…

**Headers & Footers**

- [Footer](https://avaraui.com/docs-md/nextjs-footer.md): Fifteen responsive footers for marketing, product and studio sites. Each is its own install, so you only take the design you want.
- [Navbar](https://avaraui.com/docs-md/nextjs-navbar.md): Six navbars: an online-store header, a floating pill, a SaaS mega menu, a plain bar with dropdowns, the same bar on frosted glass, and a SaaS bar…
- [Sidebar Section](https://avaraui.com/docs-md/nextjs-sidebar.md): App sidebars that fold to an icon rail on desktop and open as a drawer on a phone.

**Pages & App Screens**

- [Auth Forms](https://avaraui.com/docs-md/nextjs-auth-forms.md): Eleven login and register forms for React: a passwordless or stepped flow, a minimal form, glass over a photo, or a split layout with drifting…
- [Book Appointment](https://avaraui.com/docs-md/nextjs-book-appointment.md): A booking page that works like a real clinic's: a profile card for the practitioner, a short wizard for the visit and the patient's details, then a…
- [Dashboard](https://avaraui.com/docs-md/nextjs-dashboard.md): An admin dashboard home driven entirely by props.
- [Product Details](https://avaraui.com/docs-md/nextjs-product-details.md): Eight e-commerce product page sections, four classic and four Pro. Each is its own install, so you only take the layout you want.
- [Profile Page](https://avaraui.com/docs-md/nextjs-profile-page.md): Two profile page layouts on one page: a cover banner with tabs, and a sticky identity column beside tabs.
- [Support Dashboard](https://avaraui.com/docs-md/nextjs-support-dashboard.md): Helpdesk dashboards: a modern support desk with SLA timers and AI replies, and a classic ticket workspace with a table view, both in the same soft…

**More Sections**

- [Arc Process](https://avaraui.com/docs-md/nextjs-arc-process.md): Three ways to show a process on a website: a scroll-driven `ArcProcess`, a vertical `ProcessTimeline` with a filling beam, and a tabbed…
- [Comparison Timeline](https://avaraui.com/docs-md/nextjs-comparison-timeline.md): A scroll-driven comparison of launch times: a playhead crosses a ruler of weeks while each competitor's lane fills block by block with the work it…
- [Error](https://avaraui.com/docs-md/nextjs-error.md): Full-page error screens in four designs, for error boundaries, incident pages and maintenance windows.
- [Not Found](https://avaraui.com/docs-md/nextjs-not-found.md): Four animated 404 pages with soft blur-in motion and links back into your site.
- [Hover Peek](https://avaraui.com/docs-md/nextjs-hover-peek.md): An editorial statement where a highlighted phrase blurs in a stack of photos under the cursor, or opens a soft newsletter, contact or chat panel.
- [Top Destinations](https://avaraui.com/docs-md/nextjs-top-destinations.md): Two destination showcases on one page: `TopDestinations`, scroll-driven rows of photo cards, and `DestinationBento`, a bento grid with glass price… (Motion build available)

## What is a shadcn block?

A block is a larger piece of an interface than a single component: a hero, a
pricing table, a footer or a dashboard page. Avara UI lists these as website
sections. Like every other Avara UI item, a block is copied into your project
as source code, so you can edit it like any other file.

## How do I install a block?

Register the registry once with the shadcn CLI, then add a block by name with
`npx shadcn@latest add @avara-ui/name`. The CLI installs the
npm packages and the other Avara UI components that block uses. The
[Installation guide](https://avaraui.com/docs/reactjs/installation) has the one-time setup.

## Are the blocks free?

Yes. Every block is free and MIT-licensed, and needs no account or license key.

---

Live previews and every example: https://avaraui.com/docs/nextjs/blocks
