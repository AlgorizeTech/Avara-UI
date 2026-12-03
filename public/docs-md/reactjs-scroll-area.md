---
title: "Shadcn Scroll Area"
description: "Shadcn Scroll Area. A cross-browser styled scroll container (`ScrollAreaBlock`) supporting vertical, horizontal (with mouse-wheel panning)."
url: https://avaraui.com/docs/nextjs/scroll-area
---

# Shadcn Scroll Area

A cross-browser styled scroll container (`ScrollAreaBlock`) supporting vertical, horizontal (with mouse-wheel panning), and dual-axis scrollbars plus `minimal`, `glass`, and `autoHide` modes.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/scroll-area.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/scroll-area
```

## Scroll area

The styled scrollbar is scoped to a generated class, so global scrollbars are untouched.

- `className` is where the height or width constraint goes — without one there is nothing to scroll.

```tsx
import { ScrollAreaBlock } from "@/components/custom/blocks/ScrollAreaBlock";

// The accent the preview themes its badges and pills with.
const accent = {
  badge: "bg-primary/10 text-primary border-primary/20",
  pill: "bg-primary text-primary-foreground",
};

const messages = [
  {
    id: 1,
    name: "Elena Rostova",
    time: "12:45 PM",
    unread: 2,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
    status: "online",
    message: "Hey! Just pushed the updated Next.js typography engine.",
  },
  {
    id: 2,
    name: "Alex Rivers",
    time: "11:30 AM",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
    status: "online",
    message: "The new scroll area components look super clean!",
  },
  {
    id: 3,
    name: "Sophia Chen",
    time: "Yesterday",
    unread: 1,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
    status: "offline",
    message: "Can we review the Figma tokens for dark mode theme colors?",
  },
  {
    id: 4,
    name: "Marcus Vance",
    time: "Yesterday",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158814/photo-1500648767791-00dcc994a43e-1790158812212.jpg",
    status: "online",
    message: "Merged PR #108. All responsive unit tests are passing.",
  },
  {
    id: 5,
    name: "Aria Thorne",
    time: "Aug 15",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158814/photo-1438761681033-6461ffad8d80-1790158812210.jpg",
    status: "offline",
    message: "Great work on the 60fps cursor animation performance fix!",
  },
  {
    id: 6,
    name: "Lucas Meyer",
    time: "Aug 14",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158813/photo-1472099645785-5658abf4ff4e-1790158812210.jpg",
    status: "offline",
    message: "Deployed the latest documentation suite to production.",
  },
  {
    id: 7,
    name: "Daniel Kim",
    time: "Aug 13",
    unread: 3,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790159965/photo-1519085360753-af0119f7cbe7-1790159970113.jpg",
    status: "online",
    message: "Updated GraphQL schema resolvers for real-time notifications.",
  },
  {
    id: 8,
    name: "Maya Lin",
    time: "Aug 12",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150481/photo-1517841905240-472988babdf9-1790150482277.jpg",
    status: "online",
    message: "Added automated E2E test suites for all interactive blocks.",
  },
  {
    id: 9,
    name: "Liam O'Connor",
    time: "Aug 11",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150480/photo-1506794778202-cad84cf45f1d-1790150482275.jpg",
    status: "offline",
    message: "Optimized bundle size by tree-shaking icon dependencies.",
  },
  {
    id: 10,
    name: "Nina Patel",
    time: "Aug 10",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150482/photo-1524504388940-b1c1722653e1-1790150482279.jpg",
    status: "online",
    message: "Configured Vercel Analytics and Sentry error monitoring.",
  },
  {
    id: 11,
    name: "Ethan Wright",
    time: "Aug 09",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158814/photo-1522075469751-3a6694fb2f61-1790158812213.jpg",
    status: "offline",
    message: "Refactored theme customizer with HSL CSS variables.",
  },
  {
    id: 12,
    name: "Olivia Zhang",
    time: "Aug 08",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150478/photo-1544005313-94ddf0286df2-1790150482273.jpg",
    status: "offline",
    message: "Published release notes for v2.4.0 UI component library.",
  },
];

function DirectMessages() {
  return (
    <div className="pr-2 flex flex-col gap-2">
      <div className="flex items-center justify-between pb-2 mb-1 border-b border-border">
        <h4 className="text-sm font-semibold leading-none text-foreground">
          Direct Messages
        </h4>
        <span className={"text-[11px] px-2.5 py-0.5 rounded-full font-semibold border " + accent.badge}>
          3 Unread
        </span>
      </div>

      {messages.map((item) => (
        <div
          key={item.id}
          className="group p-3 rounded-xl border cursor-pointer transition-all duration-200 flex items-start gap-3 bg-muted/60 border-border hover:border-foreground/20"
        >
          <div className="relative shrink-0">
            <img
              src={item.avatar}
              alt={item.name}
              className="w-9 h-9 rounded-full object-cover border border-border"
            />
            <span
              className={
                "absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-card " +
                (item.status === "online" ? "bg-emerald-500" : "bg-muted-foreground")
              }
            />
          </div>

          <div className="flex flex-col gap-0.5 flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold truncate">{item.name}</span>
              <span className="text-[10px] whitespace-nowrap text-muted-foreground/70">
                {item.time}
              </span>
            </div>
            <p className="text-xs truncate leading-snug text-muted-foreground">
              {item.message}
            </p>
          </div>

          {item.unread > 0 && (
            <span className={"shrink-0 w-4 h-4 rounded-full text-[10px] font-semibold flex items-center justify-center " + accent.pill}>
              {item.unread}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function MessageList() {
  return (
    <ScrollAreaBlock
      className="rounded-2xl border bg-card text-card-foreground border-border shadow-sm h-[500px] w-full max-w-md sm:max-w-lg pl-4 pt-4 pb-4 pr-1"
    >
      <DirectMessages />
    </ScrollAreaBlock>
  );
}
```

## Horizontal

- Set `orientation="horizontal"` to apply the matching overflow utilities and move the bar to the bottom edge. The inner row needs `w-max` to overflow.
- `wheelToHorizontal={true}` is on by default here: a mouse wheel pans the row left and right. Once the row hits either end the wheel scrolls the page again.

```tsx
import { ScrollAreaBlock } from "@/components/custom/blocks/ScrollAreaBlock";

const artwork = [
  {
    id: 1,
    title: "Alpine Lake Reflection",
    author: "Julian Vance",
    category: "Mountain",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
  },
  {
    id: 2,
    title: "Misty Evergreen Forest",
    author: "Elena Rostova",
    category: "Forest",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
  },
  {
    id: 3,
    title: "Northern Aurora Borealis",
    author: "Sophia Chen",
    category: "Aurora",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790150482/photo-1531366936337-7c912a4589a7-1790150482280.jpg",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
  },
  {
    id: 4,
    title: "Tropical Ocean Sunset",
    author: "David K.",
    category: "Beach",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158814/photo-1500648767791-00dcc994a43e-1790158812212.jpg",
  },
  {
    id: 5,
    title: "Golden Autumn Wilderness",
    author: "Aria Thorne",
    category: "Autumn",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158814/photo-1438761681033-6461ffad8d80-1790158812210.jpg",
  },
  {
    id: 6,
    title: "Cascading Canyon Falls",
    author: "Lucas Meyer",
    category: "Waterfall",
    image: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_600,c_limit/v1790145141/photo-1434394354979-a235cd36269d-1790145143490.jpg",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158813/photo-1472099645785-5658abf4ff4e-1790158812210.jpg",
  },
];

function ArtworkRail() {
  return (
    <div className="flex w-max space-x-4 sm:space-x-5 pb-2.5 pt-2 px-1">
      {artwork.map((art) => (
        <div
          key={art.id}
          className="group relative w-[200px] sm:w-[230px] shrink-0 rounded-2xl overflow-hidden border cursor-pointer transition-all duration-200 bg-card border-border hover:border-foreground/30"
        >
          <div className="relative h-[160px] sm:h-[190px] w-full overflow-hidden bg-muted">
            <img
              src={art.image}
              alt={art.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-[10px] font-semibold tracking-wide uppercase bg-black/50 backdrop-blur-md text-white border border-white/20">
              {art.category}
            </span>
          </div>

          <div className="p-3.5 sm:p-4 flex flex-col gap-2">
            <h4 className="text-sm font-semibold truncate leading-snug">{art.title}</h4>
            <div className="flex items-center gap-2 pt-1 border-t border-border">
              <img
                src={art.avatar}
                alt={art.author}
                className="w-5 h-5 rounded-full object-cover border border-border"
              />
              <span className="text-xs truncate text-muted-foreground">
                {art.author}
              </span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function ArtworkScroller() {
  // A horizontal area needs content wider than the box - w-max on the row.
  return (
    <ScrollAreaBlock
      orientation="horizontal"
      className="rounded-2xl border bg-card text-card-foreground border-border shadow-sm w-full max-w-[650px] p-6"
    >
      <ArtworkRail />
    </ScrollAreaBlock>
  );
}
```

## Both axes

- Set `orientation="both"` to render and style a scrollbar on each axis.

```tsx
import { ScrollAreaBlock } from "@/components/custom/blocks/ScrollAreaBlock";

// The accent the preview themes its badges and pills with.
const accent = {
  badge: "bg-primary/10 text-primary border-primary/20",
  pill: "bg-primary text-primary-foreground",
};

const columns = [
  {
    column: "Backlog",
    tasks: [
      { name: "Figma UI Token Export", tag: "Design", size: "3.1 MB" },
      { name: "GraphQL Schema Draft", tag: "API", size: "1.8 MB" },
      { name: "Unit Tests for ScrollArea", tag: "Testing", size: "2.4 MB" },
      { name: "Lighthouse Performance Audit", tag: "SEO", size: "4.0 MB" },
      { name: "Redis Cache Layer Setup", tag: "Backend", size: "2.9 MB" },
      { name: "i18n Multi-language Specs", tag: "Locale", size: "1.2 MB" },
      { name: "Storybook UI Documentation", tag: "Docs", size: "3.7 MB" },
    ],
  },
  {
    column: "In Progress",
    tasks: [
      { name: "OAuth 2.0 Auth Flow", tag: "Security", size: "4.2 MB" },
      { name: "Stripe Billing Portal", tag: "Payments", size: "2.8 MB" },
      { name: "Dark Mode Theme Tokens", tag: "Styling", size: "1.5 MB" },
      { name: "Websocket Event Hub", tag: "Backend", size: "5.1 MB" },
      { name: "Notification Push Service", tag: "Infra", size: "3.3 MB" },
      { name: "Search Index Optimization", tag: "Algolia", size: "6.4 MB" },
      { name: "Realtime Analytics Engine", tag: "Telemetry", size: "4.8 MB" },
    ],
  },
  {
    column: "Under Review",
    tasks: [
      { name: "Scroll Area Both Axes", tag: "UI Block", size: "3.4 MB" },
      { name: "Motion Physics", tag: "Animation", size: "6.0 MB" },
      { name: "PostgreSQL Migration", tag: "Database", size: "8.2 MB" },
      { name: "S3 Asset Optimizer", tag: "Storage", size: "1.9 MB" },
      { name: "JWT Token Rotation Spec", tag: "Auth", size: "2.2 MB" },
      { name: "Docker Container Health", tag: "DevOps", size: "5.5 MB" },
      { name: "Tailwind CSS Plugin Sync", tag: "Styling", size: "1.6 MB" },
    ],
  },
  {
    column: "QA Testing",
    tasks: [
      { name: "Mobile Safari Touch Test", tag: "Mobile", size: "2.3 MB" },
      { name: "Keyboard Nav Accessibility", tag: "a11y", size: "1.7 MB" },
      { name: "Cross Browser Flex Layout", tag: "CSS", size: "3.9 MB" },
      { name: "Image Lazy Load Verify", tag: "Perf", size: "2.0 MB" },
      { name: "E2E Playwright Automation", tag: "Testing", size: "7.1 MB" },
      { name: "API Error Fallback Check", tag: "Resilience", size: "1.4 MB" },
      { name: "Form Validation Edge Cases", tag: "Forms", size: "2.5 MB" },
    ],
  },
  {
    column: "Approved",
    tasks: [
      { name: "Typography System Engine", tag: "Core UI", size: "2.1 MB" },
      { name: "Cursor Animation Fix", tag: "Physics", size: "1.1 MB" },
      { name: "Custom Code Block Line Steps", tag: "Docs", size: "4.5 MB" },
      { name: "Data Grid Sorting Filter", tag: "Table", size: "7.3 MB" },
      { name: "Skeleton Profile Centering", tag: "Layout", size: "1.3 MB" },
      { name: "Resizable Sandbox Drag", tag: "UX", size: "3.0 MB" },
      { name: "Header Sticky Navigation", tag: "Site", size: "2.7 MB" },
    ],
  },
  {
    column: "Production",
    tasks: [
      { name: "Vercel Edge Deployment", tag: "DevOps", size: "12.4 MB" },
      { name: "CDN Cache Headers", tag: "Network", size: "0.8 MB" },
      { name: "Global Design Tokens v2", tag: "Design", size: "5.6 MB" },
      { name: "Production Analytics Hook", tag: "Telemetry", size: "3.2 MB" },
      { name: "Sentry Error Monitoring", tag: "Observability", size: "4.1 MB" },
      { name: "SSL TLS Certificate Auto", tag: "Security", size: "0.5 MB" },
      { name: "Zero Downtime Deploy Script", tag: "CI/CD", size: "6.8 MB" },
    ],
  },
];

function Board() {
  return (
    <div className="flex w-max space-x-5 pb-5 pr-5">
      {columns.map((col) => (
        <div key={col.column} className="flex flex-col gap-3.5 w-[210px] shrink-0">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-semibold">{col.column}</span>
            <span className={"text-[10px] px-2 py-0.5 rounded-full font-semibold border " + accent.badge}>
              {col.tasks.length}
            </span>
          </div>

          {col.tasks.map((task) => (
            <div
              key={task.name}
              className="p-3.5 rounded-xl border cursor-pointer transition-all duration-200 flex flex-col gap-2 bg-muted/60 border-border hover:border-foreground/20 text-foreground"
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/70">
                  {task.tag}
                </span>
                <span className="text-[10px] text-muted-foreground/70">
                  {task.size}
                </span>
              </div>
              <span className="text-xs font-semibold leading-snug">{task.name}</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default function BoardScroller() {
  // Content taller AND wider than the box, so both bars appear.
  return (
    <ScrollAreaBlock
      orientation="both"
      className="rounded-2xl border bg-card text-card-foreground border-border shadow-sm h-[500px] w-full p-6"
    >
      <Board />
    </ScrollAreaBlock>
  );
}
```

## Minimal

- Set `variant="minimal"` to slim the thumb down for dense UI.

```tsx
import { ScrollAreaBlock } from "@/components/custom/blocks/ScrollAreaBlock";

// The accent the preview themes its badges and pills with.
const accent = {
  badge: "bg-primary/10 text-primary border-primary/20",
  pill: "bg-primary text-primary-foreground",
};

const messages = [
  {
    id: 1,
    name: "Elena Rostova",
    time: "12:45 PM",
    unread: 2,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
    status: "online",
    message: "Hey! Just pushed the updated Next.js typography engine.",
  },
  {
    id: 2,
    name: "Alex Rivers",
    time: "11:30 AM",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
    status: "online",
    message: "The new scroll area components look super clean!",
  },
  {
    id: 3,
    name: "Sophia Chen",
    time: "Yesterday",
    unread: 1,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
    status: "offline",
    message: "Can we review the Figma tokens for dark mode theme colors?",
  },
  {
    id: 4,
    name: "Marcus Vance",
    time: "Yesterday",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158814/photo-1500648767791-00dcc994a43e-1790158812212.jpg",
    status: "online",
    message: "Merged PR #108. All responsive unit tests are passing.",
  },
  {
    id: 5,
    name: "Aria Thorne",
    time: "Aug 15",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158814/photo-1438761681033-6461ffad8d80-1790158812210.jpg",
    status: "offline",
    message: "Great work on the 60fps cursor animation performance fix!",
  },
  {
    id: 6,
    name: "Lucas Meyer",
    time: "Aug 14",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158813/photo-1472099645785-5658abf4ff4e-1790158812210.jpg",
    status: "offline",
    message: "Deployed the latest documentation suite to production.",
  },
  {
    id: 7,
    name: "Daniel Kim",
    time: "Aug 13",
    unread: 3,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790159965/photo-1519085360753-af0119f7cbe7-1790159970113.jpg",
    status: "online",
    message: "Updated GraphQL schema resolvers for real-time notifications.",
  },
  {
    id: 8,
    name: "Maya Lin",
    time: "Aug 12",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150481/photo-1517841905240-472988babdf9-1790150482277.jpg",
    status: "online",
    message: "Added automated E2E test suites for all interactive blocks.",
  },
  {
    id: 9,
    name: "Liam O'Connor",
    time: "Aug 11",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150480/photo-1506794778202-cad84cf45f1d-1790150482275.jpg",
    status: "offline",
    message: "Optimized bundle size by tree-shaking icon dependencies.",
  },
  {
    id: 10,
    name: "Nina Patel",
    time: "Aug 10",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150482/photo-1524504388940-b1c1722653e1-1790150482279.jpg",
    status: "online",
    message: "Configured Vercel Analytics and Sentry error monitoring.",
  },
  {
    id: 11,
    name: "Ethan Wright",
    time: "Aug 09",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158814/photo-1522075469751-3a6694fb2f61-1790158812213.jpg",
    status: "offline",
    message: "Refactored theme customizer with HSL CSS variables.",
  },
  {
    id: 12,
    name: "Olivia Zhang",
    time: "Aug 08",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150478/photo-1544005313-94ddf0286df2-1790150482273.jpg",
    status: "offline",
    message: "Published release notes for v2.4.0 UI component library.",
  },
];

function DirectMessages() {
  return (
    <div className="pr-2 flex flex-col gap-2">
      <div className="flex items-center justify-between pb-2 mb-1 border-b border-border">
        <h4 className="text-sm font-semibold leading-none text-foreground">
          Direct Messages
        </h4>
        <span className={"text-[11px] px-2.5 py-0.5 rounded-full font-semibold border " + accent.badge}>
          3 Unread
        </span>
      </div>

      {messages.map((item) => (
        <div
          key={item.id}
          className="group p-3 rounded-xl border cursor-pointer transition-all duration-200 flex items-start gap-3 bg-muted/60 border-border hover:border-foreground/20"
        >
          <div className="relative shrink-0">
            <img
              src={item.avatar}
              alt={item.name}
              className="w-9 h-9 rounded-full object-cover border border-border"
            />
            <span
              className={
                "absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-card " +
                (item.status === "online" ? "bg-emerald-500" : "bg-muted-foreground")
              }
            />
          </div>

          <div className="flex flex-col gap-0.5 flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold truncate">{item.name}</span>
              <span className="text-[10px] whitespace-nowrap text-muted-foreground/70">
                {item.time}
              </span>
            </div>
            <p className="text-xs truncate leading-snug text-muted-foreground">
              {item.message}
            </p>
          </div>

          {item.unread > 0 && (
            <span className={"shrink-0 w-4 h-4 rounded-full text-[10px] font-semibold flex items-center justify-center " + accent.pill}>
              {item.unread}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function MinimalScroller() {
  // Thinner thumb, no track chrome.
  return (
    <ScrollAreaBlock
      variant="minimal"
      className="rounded-2xl border bg-card text-card-foreground border-border shadow-sm h-[500px] w-full max-w-md sm:max-w-lg pl-4 pt-4 pb-4 pr-1"
    >
      <DirectMessages />
    </ScrollAreaBlock>
  );
}
```

## Glass

- Set `variant="glass"` to tint the bar for use over frosted surfaces.

```tsx
import { ScrollAreaBlock } from "@/components/custom/blocks/ScrollAreaBlock";

// The accent the preview themes its badges and pills with.
const accent = {
  badge: "bg-primary/10 text-primary border-primary/20",
  pill: "bg-primary text-primary-foreground",
};

const messages = [
  {
    id: 1,
    name: "Elena Rostova",
    time: "12:45 PM",
    unread: 2,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
    status: "online",
    message: "Hey! Just pushed the updated Next.js typography engine.",
  },
  {
    id: 2,
    name: "Alex Rivers",
    time: "11:30 AM",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
    status: "online",
    message: "The new scroll area components look super clean!",
  },
  {
    id: 3,
    name: "Sophia Chen",
    time: "Yesterday",
    unread: 1,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
    status: "offline",
    message: "Can we review the Figma tokens for dark mode theme colors?",
  },
  {
    id: 4,
    name: "Marcus Vance",
    time: "Yesterday",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158814/photo-1500648767791-00dcc994a43e-1790158812212.jpg",
    status: "online",
    message: "Merged PR #108. All responsive unit tests are passing.",
  },
  {
    id: 5,
    name: "Aria Thorne",
    time: "Aug 15",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158814/photo-1438761681033-6461ffad8d80-1790158812210.jpg",
    status: "offline",
    message: "Great work on the 60fps cursor animation performance fix!",
  },
  {
    id: 6,
    name: "Lucas Meyer",
    time: "Aug 14",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158813/photo-1472099645785-5658abf4ff4e-1790158812210.jpg",
    status: "offline",
    message: "Deployed the latest documentation suite to production.",
  },
  {
    id: 7,
    name: "Daniel Kim",
    time: "Aug 13",
    unread: 3,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790159965/photo-1519085360753-af0119f7cbe7-1790159970113.jpg",
    status: "online",
    message: "Updated GraphQL schema resolvers for real-time notifications.",
  },
  {
    id: 8,
    name: "Maya Lin",
    time: "Aug 12",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150481/photo-1517841905240-472988babdf9-1790150482277.jpg",
    status: "online",
    message: "Added automated E2E test suites for all interactive blocks.",
  },
  {
    id: 9,
    name: "Liam O'Connor",
    time: "Aug 11",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150480/photo-1506794778202-cad84cf45f1d-1790150482275.jpg",
    status: "offline",
    message: "Optimized bundle size by tree-shaking icon dependencies.",
  },
  {
    id: 10,
    name: "Nina Patel",
    time: "Aug 10",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150482/photo-1524504388940-b1c1722653e1-1790150482279.jpg",
    status: "online",
    message: "Configured Vercel Analytics and Sentry error monitoring.",
  },
  {
    id: 11,
    name: "Ethan Wright",
    time: "Aug 09",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158814/photo-1522075469751-3a6694fb2f61-1790158812213.jpg",
    status: "offline",
    message: "Refactored theme customizer with HSL CSS variables.",
  },
  {
    id: 12,
    name: "Olivia Zhang",
    time: "Aug 08",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150478/photo-1544005313-94ddf0286df2-1790150482273.jpg",
    status: "offline",
    message: "Published release notes for v2.4.0 UI component library.",
  },
];

function DirectMessages() {
  return (
    <div className="pr-2 flex flex-col gap-2">
      <div className="flex items-center justify-between pb-2 mb-1 border-b border-border">
        <h4 className="text-sm font-semibold leading-none text-foreground">
          Direct Messages
        </h4>
        <span className={"text-[11px] px-2.5 py-0.5 rounded-full font-semibold border " + accent.badge}>
          3 Unread
        </span>
      </div>

      {messages.map((item) => (
        <div
          key={item.id}
          className="group p-3 rounded-xl border cursor-pointer transition-all duration-200 flex items-start gap-3 bg-muted/60 border-border hover:border-foreground/20"
        >
          <div className="relative shrink-0">
            <img
              src={item.avatar}
              alt={item.name}
              className="w-9 h-9 rounded-full object-cover border border-border"
            />
            <span
              className={
                "absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-card " +
                (item.status === "online" ? "bg-emerald-500" : "bg-muted-foreground")
              }
            />
          </div>

          <div className="flex flex-col gap-0.5 flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold truncate">{item.name}</span>
              <span className="text-[10px] whitespace-nowrap text-muted-foreground/70">
                {item.time}
              </span>
            </div>
            <p className="text-xs truncate leading-snug text-muted-foreground">
              {item.message}
            </p>
          </div>

          {item.unread > 0 && (
            <span className={"shrink-0 w-4 h-4 rounded-full text-[10px] font-semibold flex items-center justify-center " + accent.pill}>
              {item.unread}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function GlassScroller() {
  // The glass variant is translucent by design - put it over an image or a gradient.
  return (
    <ScrollAreaBlock
      variant="glass"
      className="rounded-2xl border bg-white/10 dark:bg-black/20 backdrop-blur-xl border-white/20 dark:border-white/10 shadow-2xl h-[500px] w-full max-w-md sm:max-w-lg pl-4 pt-4 pb-4 pr-1"
    >
      <DirectMessages />
    </ScrollAreaBlock>
  );
}
```

## Auto-hide

- Set `autoHide` to fade the thumb out until the container is hovered or scrolled.
- `hideTrack` removes the groove behind the thumb entirely.

```tsx
import { ScrollAreaBlock } from "@/components/custom/blocks/ScrollAreaBlock";

// The accent the preview themes its badges and pills with.
const accent = {
  badge: "bg-primary/10 text-primary border-primary/20",
  pill: "bg-primary text-primary-foreground",
};

const messages = [
  {
    id: 1,
    name: "Elena Rostova",
    time: "12:45 PM",
    unread: 2,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
    status: "online",
    message: "Hey! Just pushed the updated Next.js typography engine.",
  },
  {
    id: 2,
    name: "Alex Rivers",
    time: "11:30 AM",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
    status: "online",
    message: "The new scroll area components look super clean!",
  },
  {
    id: 3,
    name: "Sophia Chen",
    time: "Yesterday",
    unread: 1,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
    status: "offline",
    message: "Can we review the Figma tokens for dark mode theme colors?",
  },
  {
    id: 4,
    name: "Marcus Vance",
    time: "Yesterday",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158814/photo-1500648767791-00dcc994a43e-1790158812212.jpg",
    status: "online",
    message: "Merged PR #108. All responsive unit tests are passing.",
  },
  {
    id: 5,
    name: "Aria Thorne",
    time: "Aug 15",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158814/photo-1438761681033-6461ffad8d80-1790158812210.jpg",
    status: "offline",
    message: "Great work on the 60fps cursor animation performance fix!",
  },
  {
    id: 6,
    name: "Lucas Meyer",
    time: "Aug 14",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158813/photo-1472099645785-5658abf4ff4e-1790158812210.jpg",
    status: "offline",
    message: "Deployed the latest documentation suite to production.",
  },
  {
    id: 7,
    name: "Daniel Kim",
    time: "Aug 13",
    unread: 3,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790159965/photo-1519085360753-af0119f7cbe7-1790159970113.jpg",
    status: "online",
    message: "Updated GraphQL schema resolvers for real-time notifications.",
  },
  {
    id: 8,
    name: "Maya Lin",
    time: "Aug 12",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150481/photo-1517841905240-472988babdf9-1790150482277.jpg",
    status: "online",
    message: "Added automated E2E test suites for all interactive blocks.",
  },
  {
    id: 9,
    name: "Liam O'Connor",
    time: "Aug 11",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150480/photo-1506794778202-cad84cf45f1d-1790150482275.jpg",
    status: "offline",
    message: "Optimized bundle size by tree-shaking icon dependencies.",
  },
  {
    id: 10,
    name: "Nina Patel",
    time: "Aug 10",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150482/photo-1524504388940-b1c1722653e1-1790150482279.jpg",
    status: "online",
    message: "Configured Vercel Analytics and Sentry error monitoring.",
  },
  {
    id: 11,
    name: "Ethan Wright",
    time: "Aug 09",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790158814/photo-1522075469751-3a6694fb2f61-1790158812213.jpg",
    status: "offline",
    message: "Refactored theme customizer with HSL CSS variables.",
  },
  {
    id: 12,
    name: "Olivia Zhang",
    time: "Aug 08",
    unread: 0,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_100,c_limit/v1790150478/photo-1544005313-94ddf0286df2-1790150482273.jpg",
    status: "offline",
    message: "Published release notes for v2.4.0 UI component library.",
  },
];

function DirectMessages() {
  return (
    <div className="pr-2 flex flex-col gap-2">
      <div className="flex items-center justify-between pb-2 mb-1 border-b border-border">
        <h4 className="text-sm font-semibold leading-none text-foreground">
          Direct Messages
        </h4>
        <span className={"text-[11px] px-2.5 py-0.5 rounded-full font-semibold border " + accent.badge}>
          3 Unread
        </span>
      </div>

      {messages.map((item) => (
        <div
          key={item.id}
          className="group p-3 rounded-xl border cursor-pointer transition-all duration-200 flex items-start gap-3 bg-muted/60 border-border hover:border-foreground/20"
        >
          <div className="relative shrink-0">
            <img
              src={item.avatar}
              alt={item.name}
              className="w-9 h-9 rounded-full object-cover border border-border"
            />
            <span
              className={
                "absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full border-2 border-card " +
                (item.status === "online" ? "bg-emerald-500" : "bg-muted-foreground")
              }
            />
          </div>

          <div className="flex flex-col gap-0.5 flex-1 min-w-0">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold truncate">{item.name}</span>
              <span className="text-[10px] whitespace-nowrap text-muted-foreground/70">
                {item.time}
              </span>
            </div>
            <p className="text-xs truncate leading-snug text-muted-foreground">
              {item.message}
            </p>
          </div>

          {item.unread > 0 && (
            <span className={"shrink-0 w-4 h-4 rounded-full text-[10px] font-semibold flex items-center justify-center " + accent.pill}>
              {item.unread}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

export default function AutoHideScroller() {
  // autoHide fades the bar until you scroll or hover; hideTrack drops the groove.
  return (
    <ScrollAreaBlock
      autoHide
      hideTrack
      className="rounded-2xl border bg-card text-card-foreground border-border shadow-sm h-[500px] w-full max-w-md sm:max-w-lg pl-4 pt-4 pb-4 pr-1"
    >
      <DirectMessages />
    </ScrollAreaBlock>
  );
}
```

## About Shadcn Scroll Area

**What it is.** `ScrollAreaBlock` styles vertical, horizontal, and two-axis scrollbars consistently across WebKit and Firefox with `default`, `minimal`, and `glass` variants plus `autoHide` and `hideTrack`.

**How it is built.** Scopes scrollbar styling to a generated class so global page scrollbars are unaffected, and supports `wheelToHorizontal` so vertical mouse-wheel input pans horizontal rows cleanly until hitting an edge.

**When to use it.** Use `ScrollAreaBlock` inside fixed-height lists, chat threads, code viewers, and horizontal card rails.

## For AI agents

**When to use**

- Bounded vertical, horizontal, or two-axis scroll containers with consistent cross-browser scrollbars (`default`, `minimal`, `glass`, `autoHide`)

**When not to use**

- Virtualized huge datasets — pair with a virtualizer if rendering thousands of rows

**Agent notes**

- Named export: `import { ScrollAreaBlock } from "@/components/custom/blocks/ScrollAreaBlock"`
- Always pass a height/width constraint via `className` (and `w-max` on inner content for `orientation="horizontal"`)

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/scroll-area

**When to use it.** A scroll container with a custom, cross-browser scrollbar built in pure CSS, in three styles: the default, a slim minimal bar and a tinted glass bar.

**Gotchas:**

- All three are looks of the one `scroll-area` item: install it once and set `variant` from the index.
- The container needs a height or width constraint, or there is nothing to scroll.
- Direction is `orientation` (vertical, horizontal or both) and fading the bar out is `autoHide`: both are props on any style.

### The 3 variants

1. **Default** (`default`): The standard custom scrollbar, styled to match your theme.
   - Live: https://avaraui.com/view/scroll-area/default
   - Best for: a general scrollable panel, list or code area
   - Avoid if: the space is dense and a slimmer bar would suit better
   - Traits: default look, vertical, horizontal or both axes
   - Install: `npx shadcn@latest add @avara-ui/scroll-area`
   - Set these props: `{"variant":"default"}`
   - Docs: https://avaraui.com/docs/nextjs/scroll-area#scroll-area
2. **Minimal** (`minimal`): The thumb is slimmed down for dense interfaces.
   - Live: https://avaraui.com/view/scroll-area/minimal
   - Best for: tables, menus and dense UI where the scrollbar should take little room
   - Avoid if: a thin bar would be hard to grab
   - Traits: slim thumb
   - Install: `npx shadcn@latest add @avara-ui/scroll-area`
   - Set these props: `{"variant":"minimal"}`
   - Docs: https://avaraui.com/docs/nextjs/scroll-area#minimal
3. **Glass** (`glass`): The bar is tinted for use over frosted surfaces.
   - Live: https://avaraui.com/view/scroll-area/glass
   - Best for: scroll areas inside glass panels or over imagery
   - Avoid if: the surface is plain and solid
   - Traits: tinted bar for frosted backgrounds
   - Install: `npx shadcn@latest add @avara-ui/scroll-area`
   - Set these props: `{"variant":"glass"}`
   - Docs: https://avaraui.com/docs/nextjs/scroll-area#glass

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `ScrollAreaBlock` | `variant` | `"default" \| "minimal" \| "glass"` | `"default"` | Determines the architectural style and thickness of the scroll track and thumb. |
| `ScrollAreaBlock` | `color` | `"indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"primary"` | The color of the scrollbar thumb and hover states. Fully supports dynamic custom hex codes. |
| `ScrollAreaBlock` | `orientation` | `"vertical" \| "horizontal" \| "both"` | `"vertical"` | Defines which axis should be scrollable. This automatically applies the correct CSS overflow utilities. |
| `ScrollAreaBlock` | `hideTrack` | `boolean` | `false` | If true, forces the background scroll track to be completely transparent, showing only the thumb. |
| `ScrollAreaBlock` | `autoHide` | `boolean` | `false` | If true, the scrollbar thumb fades to transparent when the container is not being actively hovered. |
| `ScrollAreaBlock` | `wheelToHorizontal` | `boolean` | `true` | `orientation="horizontal"` only. A mouse wheel pans the content sideways; trackpad swipes and shift+wheel keep their native behaviour, and the wheel is handed back to the page at either end. |

## Works with other components

- Embed `ScrollAreaBlock` inside [Resizable](https://avaraui.com/docs/reactjs/resizable), [Drawer](https://avaraui.com/docs/reactjs/drawer), and [Command Palette](https://avaraui.com/docs/reactjs/command-palette) lists.

## How do I add a custom scrollbar with Tailwind and React?

Wrap the content in `ScrollAreaBlock` and give it a bounded height or width, then choose a `variant` of `"default"`, `"minimal"` or `"glass"`. It styles vertical, horizontal and two-axis scrollbars the same way in WebKit browsers and Firefox.

## Why isn't my horizontal ScrollAreaBlock scrolling?

`orientation` defaults to `"vertical"`, so set `orientation="horizontal"` (or `"both"`) for sideways scrolling. The content inside must also be wider than the container, for example a flex row that does not wrap, or there is nothing to scroll.

## How do I make the mouse wheel scroll sideways?

`wheelToHorizontal` is `true` by default and only applies when `orientation="horizontal"`. A vertical wheel then pans the row sideways until it reaches an edge. Trackpad swipes and shift+wheel keep their normal behaviour, and you can pass `false` to turn it off.

## How do I hide the scrollbar until the user hovers?

Set `autoHide` so the thumb fades to transparent when the container is not hovered. Add `hideTrack` to make the background track fully transparent so only the thumb shows. Both props are `false` by default and work with any `variant`.

## Will ScrollAreaBlock change my page's global scrollbar?

No. Its scrollbar styling is scoped to a generated class on that one container, so the page scrollbar and other scrollers are untouched. Use `color` (`"indigo"`, `"rose"`, `"emerald"`, `"zinc"` or a custom colour string) to tint the thumb and its hover state.

---

Live previews and every example: https://avaraui.com/docs/nextjs/scroll-area
