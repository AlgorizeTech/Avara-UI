---
title: "Shadcn Drawer"
description: "A panel that floats in from the edge and becomes a draggable bottom sheet on phones, with tabs and rows that slide a soft highlight. Free shadcn/ui component."
url: https://avaraui.com/docs/nextjs/drawer
---

# Shadcn Drawer

A panel that floats in from the edge of the screen and becomes a draggable bottom sheet on phones.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/drawer.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/drawer
```

## Right Drawer: Order details

An admin order panel. Tabs slide a pill between Summary, Items and Timeline.

- `swapKey=tab` on `DrawerBody` blurs the content in again whenever the tab changes.
- `media` on `DrawerItem` swaps the icon chip for a face or a product image.

```tsx
"use client";

import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerItem,
  DrawerSection,
  DrawerTabs,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/custom/blocks/Drawer";
import {
  CheckCircle2Icon,
  CreditCardIcon,
  PackageIcon,
  PrinterIcon,
  ReceiptTextIcon,
  ShoppingBagIcon,
  TruckIcon,
} from "@/components/custom/ui/animated-icons";
import { useState } from "react";

const TABS = [
  { value: "summary", label: "Summary", icon: ReceiptTextIcon },
  { value: "items", label: "Items", icon: ShoppingBagIcon, count: 3 },
  { value: "timeline", label: "Timeline", icon: TruckIcon },
];

const ITEMS = [
  { name: "Linen overshirt", note: "Sand · M · Qty 1", price: "$128.00", tone: "oklch(0.8 0.08 75), oklch(0.66 0.11 55)" },
  { name: "Canvas weekender", note: "Olive · Qty 1", price: "$215.00", tone: "oklch(0.74 0.08 135), oklch(0.58 0.1 150)" },
  { name: "Merino socks, 3 pack", note: "Charcoal · L · Qty 2", price: "$46.00", tone: "oklch(0.7 0.03 260), oklch(0.5 0.05 260)" },
];

const TIMELINE = [
  { icon: TruckIcon, title: "Out for delivery", note: "Courier is 4 stops away", time: "Today, 09:12" },
  { icon: PackageIcon, title: "Left the warehouse", note: "Rotterdam sorting centre", time: "Tue, 18:40" },
  { icon: CreditCardIcon, title: "Payment captured", note: "Visa ending in 4242", time: "Mon, 09:42" },
  { icon: CheckCircle2Icon, title: "Order placed", note: "Confirmation sent to Mara", time: "Mon, 09:41" },
];

export default function OrderDrawer() {
  const [tab, setTab] = useState("summary");

  return (
    <div className="flex min-h-[560px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <Drawer>
        <DrawerTrigger>
          <ReceiptTextIcon className="size-4" />
          View order #48213
        </DrawerTrigger>

        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Order #48213</DrawerTitle>
            <DrawerDescription>Placed on 10 June · Standard shipping</DrawerDescription>
          </DrawerHeader>

          <DrawerTabs tabs={TABS} value={tab} onValueChange={setTab} />

          <DrawerBody swapKey={tab}>
            {tab === "summary" && (
              <>
                <div className="flex items-center justify-between px-2 pb-3 pt-2">
                  <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                    <span className="relative flex size-2">
                      <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/60 motion-reduce:animate-none" />
                      <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                    </span>
                    Out for delivery
                  </span>
                  <span className="text-xs text-muted-foreground">Arrives today by 18:00</span>
                </div>

                <div className="rounded-[1.25rem] bg-[#F7F7F6] p-2 dark:bg-background/50">
                  <DrawerSection className="py-0">
                    <DrawerItem
                      media={
                        <img
                          src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg"
                          alt=""
                          className="size-9 rounded-full object-cover"
                        />
                      }
                      title="Mara Jade"
                      description="mara.jade@studio.co"
                    />
                    <DrawerItem icon={<TruckIcon className="size-4" />} title="Ship to" description="14 Keizersgracht, 1015 CJ Amsterdam" />
                    <DrawerItem icon={<CreditCardIcon className="size-4" />} title="Visa ending in 4242" description="Billed to the same address" />
                  </DrawerSection>
                </div>

                <dl className="px-2 pb-1 pt-4 text-sm">
                  {[
                    ["Subtotal", "$389.00"],
                    ["Shipping", "$8.00"],
                    ["Tax", "$31.20"],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between py-1">
                      <dt className="text-muted-foreground">{label}</dt>
                      <dd className="text-foreground">{value}</dd>
                    </div>
                  ))}
                  <div className="flex justify-between pt-2 font-medium text-foreground">
                    <dt>Total</dt>
                    <dd>$428.20</dd>
                  </div>
                </dl>
              </>
            )}

            {tab === "items" && (
              <DrawerSection title="In this order" count={3}>
                {ITEMS.map((item) => (
                  <DrawerItem
                    key={item.name}
                    media={<span style={{ background: `linear-gradient(135deg, ${item.tone})` }} className="block size-12 rounded-xl" />}
                    title={item.name}
                    description={item.note}
                    trailing={<span className="text-sm font-medium text-foreground">{item.price}</span>}
                  />
                ))}
              </DrawerSection>
            )}

            {tab === "timeline" && (
              <DrawerSection title="Shipment" count={TIMELINE.length}>
                {TIMELINE.map(({ icon: Icon, title, note, time }) => (
                  <DrawerItem key={title} icon={<Icon className="size-4" />} title={title} description={note} trailing={time} />
                ))}
              </DrawerSection>
            )}
          </DrawerBody>

          <DrawerFooter>
            <DrawerClose>
              <PrinterIcon className="size-4" />
              Print label
            </DrawerClose>
            <DrawerClose variant="primary">
              <TruckIcon className="size-4" />
              Track shipment
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
```

## Left Drawer: Notifications

A working inbox from the left edge. Filter tabs, unread dots and mark all as read.

- `side="left"` moves the panel to the left edge. `right` is the default.
- `DrawerClose` closes the drawer. Call `preventDefault()` in `onClick` to keep it open, as Mark all as read does.

```tsx
"use client";

import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerItem,
  DrawerSection,
  DrawerTabs,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/custom/blocks/Drawer";
import { BellIcon, CheckCheckIcon } from "@/components/custom/ui/animated-icons";
import { useState } from "react";

type Note = { id: number; who: string; photo?: string; text: string; where: string; time: string; mention?: boolean; read: boolean };

const PHOTO = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/";

const NOTES: Note[] = [
  { id: 1, who: "Ana Watson", photo: `${PHOTO}v1790145139/pexels-photo-1036623-1790145143487.jpg`, text: "mentioned you in Q3 roadmap", where: "“@you can we lock the scope today?”", time: "2m", mention: true, read: false },
  { id: 2, who: "Tom Hardy", photo: `${PHOTO}v1790145142/pexels-photo-2043590-1790145143488.jpg`, text: "approved your pull request", where: "feat: billing portal · #2841", time: "18m", read: false },
  { id: 3, who: "Finance", text: "sent invoice INV-0412", where: "$2,480.00 · due 28 June", time: "1h", read: false },
  { id: 4, who: "Leo Silva", photo: `${PHOTO}v1790145139/pexels-photo-3775534-1790145143488.jpg`, text: "replied to your comment", where: "“Shipping the beta on Friday.”", time: "3h", mention: true, read: true },
  { id: 5, who: "June Carter", photo: `${PHOTO}v1790082180/pexels-photo-1520760-1790082180553.jpg`, text: "invited you to Design Team", where: "12 members", time: "Yesterday", read: true },
];

/** A stable colour per name, so a sender without a photo keeps theirs everywhere. */
const hue = (name: string) => [...name].reduce((sum, ch) => sum * 31 + ch.charCodeAt(0), 7) % 360;

const Face = ({ note }: { note: Note }) =>
  note.photo ? (
    <img src={note.photo} alt="" className="size-10 rounded-full object-cover" />
  ) : (
    <span
      style={{ background: `oklch(0.62 0.15 ${hue(note.who)})` }}
      className="grid size-10 place-items-center rounded-full text-xs font-medium text-white"
    >
      {note.who.slice(0, 2).toUpperCase()}
    </span>
  );

export default function InboxDrawer() {
  const [notes, setNotes] = useState(NOTES);
  const [filter, setFilter] = useState("all");

  const unread = notes.filter((n) => !n.read);
  const shown = notes.filter((n) => (filter === "unread" ? !n.read : filter === "mentions" ? n.mention : true));
  const read = (id: number) => setNotes((all) => all.map((n) => (n.id === id ? { ...n, read: true } : n)));

  const tabs = [
    { value: "all", label: "All" },
    { value: "mentions", label: "Mentions", count: notes.filter((n) => n.mention).length },
    { value: "unread", label: "Unread", count: unread.length },
  ];

  const row = (n: Note) => (
    <DrawerItem
      key={n.id}
      media={<Face note={n} />}
      title={`${n.who} ${n.text}`}
      description={n.where}
      trailing={n.read ? n.time : <span className="size-2 rounded-full bg-primary" aria-label="Unread" />}
      onClick={() => read(n.id)}
    />
  );

  return (
    <div className="flex min-h-[560px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <Drawer side="left">
        <DrawerTrigger>
          <BellIcon className="size-4" />
          Notifications
        </DrawerTrigger>

        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Notifications</DrawerTitle>
            <DrawerDescription>{unread.length ? `${unread.length} new since you last looked.` : "You are all caught up."}</DrawerDescription>
          </DrawerHeader>

          <DrawerTabs tabs={tabs} value={filter} onValueChange={setFilter} />

          <DrawerBody swapKey={filter}>
            {shown.some((n) => !n.read) && <DrawerSection title="New" count={shown.filter((n) => !n.read).length}>{shown.filter((n) => !n.read).map(row)}</DrawerSection>}
            {shown.some((n) => n.read) && <DrawerSection title="Earlier" count={shown.filter((n) => n.read).length}>{shown.filter((n) => n.read).map(row)}</DrawerSection>}
            {shown.length === 0 && <p className="px-2 py-10 text-center text-sm text-muted-foreground">Nothing here. Enjoy the quiet.</p>}
          </DrawerBody>

          <DrawerFooter>
            <DrawerClose
              onClick={(e) => {
                e.preventDefault();
                setNotes((all) => all.map((n) => ({ ...n, read: true })));
              }}
            >
              <CheckCheckIcon className="size-4" />
              Mark all as read
            </DrawerClose>
            <DrawerClose variant="primary">Done</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
```

## Right Drawer: Shopping cart

A store cart with quantity steppers, a free-shipping meter, a promo code and live totals.

```tsx
"use client";

import {
  Drawer,
  DrawerBody,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerItem,
  DrawerSection,
  DrawerTitle,
  DrawerTrigger,
  DrawerClose,
} from "@/components/custom/blocks/Drawer";
import { MinusIcon, PlusIcon, ShoppingBagIcon, TagIcon, TruckIcon } from "@/components/custom/ui/animated-icons";
import { useState } from "react";

const START = [
  { id: "bag", name: "Canvas weekender", note: "Olive", price: 215, qty: 1, tone: "oklch(0.74 0.08 135), oklch(0.58 0.1 150)" },
  { id: "shirt", name: "Linen overshirt", note: "Sand · M", price: 128, qty: 1, tone: "oklch(0.8 0.08 75), oklch(0.66 0.11 55)" },
  { id: "socks", name: "Merino socks, 3 pack", note: "Charcoal · L", price: 23, qty: 2, tone: "oklch(0.7 0.03 260), oklch(0.5 0.05 260)" },
];

const FREE_SHIPPING = 400;
const money = (n: number) => `$${n.toFixed(2)}`;

export default function CartDrawer() {
  const [lines, setLines] = useState(START);
  const [promo, setPromo] = useState(false);

  const count = lines.reduce((sum, l) => sum + l.qty, 0);
  const subtotal = lines.reduce((sum, l) => sum + l.price * l.qty, 0);
  const discount = promo ? subtotal * 0.1 : 0;
  const total = subtotal - discount;
  const left = Math.max(0, FREE_SHIPPING - total);

  const step = (id: string, by: number) =>
    setLines((all) => all.map((l) => (l.id === id ? { ...l, qty: l.qty + by } : l)).filter((l) => l.qty > 0));

  const stepper = "grid size-7 cursor-pointer place-items-center rounded-full bg-card text-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-card/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

  return (
    <div className="flex min-h-[560px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <Drawer>
        <DrawerTrigger>
          <ShoppingBagIcon className="size-4" />
          Cart · {count}
        </DrawerTrigger>

        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Your cart</DrawerTitle>
            <DrawerDescription>{count} {count === 1 ? "item" : "items"} · reserved for 15 minutes</DrawerDescription>
          </DrawerHeader>

          <DrawerBody>
            <div className="mx-2 mb-2 mt-1 rounded-[1.25rem] bg-[#F7F7F6] p-4 dark:bg-background/50">
              <p className="flex items-center gap-2 text-sm text-foreground">
                <TruckIcon className="size-4 text-muted-foreground" />
                {left > 0 ? `${money(left)} away from free shipping` : "You unlocked free shipping"}
              </p>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-foreground/10">
                <div
                  className="h-full rounded-full bg-primary transition-[width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                  style={{ width: `${Math.min(100, (total / FREE_SHIPPING) * 100)}%` }}
                />
              </div>
            </div>

            <DrawerSection title="Items" count={lines.length}>
              {lines.map((l) => (
                <DrawerItem
                  key={l.id}
                  media={<span style={{ background: `linear-gradient(135deg, ${l.tone})` }} className="block size-14 rounded-xl" />}
                  title={l.name}
                  description={`${l.note} · ${money(l.price)}`}
                  trailing={
                    <span className="flex items-center gap-1 rounded-full bg-[#F7F7F6] p-0.5 dark:bg-background/50">
                      <button type="button" aria-label={`Remove one ${l.name}`} onClick={() => step(l.id, -1)} className={stepper}>
                        <MinusIcon className="size-3.5" />
                      </button>
                      <span className="w-5 text-center text-sm font-medium tabular-nums text-foreground">{l.qty}</span>
                      <button type="button" aria-label={`Add one ${l.name}`} onClick={() => step(l.id, 1)} className={stepper}>
                        <PlusIcon className="size-3.5" />
                      </button>
                    </span>
                  }
                />
              ))}
              {lines.length === 0 && <li className="px-2 py-10 text-center text-sm text-muted-foreground">Your cart is empty.</li>}
            </DrawerSection>

            <DrawerSection>
              <DrawerItem
                icon={<TagIcon className="size-4" />}
                title={promo ? "SUMMER10 applied" : "Add a promo code"}
                description={promo ? "10% off your order" : "Try SUMMER10"}
                trailing={promo ? "Remove" : "Apply"}
                onClick={() => setPromo((p) => !p)}
              />
            </DrawerSection>
          </DrawerBody>

          <DrawerFooter className="flex-col sm:flex-col sm:justify-start">
            <dl data-arrive="" className="space-y-1 text-sm">
              {promo && (
                <div className="flex justify-between">
                  <dt className="text-muted-foreground">Discount</dt>
                  <dd className="text-emerald-600 dark:text-emerald-400">−{money(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between font-medium text-foreground">
                <dt>Total</dt>
                <dd className="tabular-nums">{money(total)}</dd>
              </div>
            </dl>
            <DrawerClose variant="primary" disabled={lines.length === 0} className="w-full">
              Checkout · {money(total)}
            </DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
```

## Left Drawer: Product filters

Category chips, a price switch with a sliding pill, ratings and a toggle, with a live result count.

```tsx
"use client";

import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerItem,
  DrawerSection,
  DrawerTabs,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/custom/blocks/Drawer";
import { CheckIcon, SlidersHorizontalIcon, StarIcon } from "@/components/custom/ui/animated-icons";
import { useState } from "react";

const CATEGORIES = ["Outerwear", "Shirts", "Bags", "Shoes", "Accessories", "Knitwear"];
const PRICES = [
  { value: "any", label: "Any" },
  { value: "50", label: "Under $50" },
  { value: "150", label: "$50–150" },
  { value: "150+", label: "$150+" },
];
const RATINGS = [4, 3];

const RESULTS: Record<string, number> = { any: 128, "50": 34, "150": 61, "150+": 33 };

export default function FiltersDrawer() {
  const [categories, setCategories] = useState<string[]>(["Shirts"]);
  const [price, setPrice] = useState("any");
  const [rating, setRating] = useState<number | null>(4);
  const [inStock, setInStock] = useState(true);

  const toggle = (c: string) => setCategories((all) => (all.includes(c) ? all.filter((x) => x !== c) : [...all, c]));
  const active = categories.length + (price !== "any" ? 1 : 0) + (rating ? 1 : 0) + (inStock ? 1 : 0);
  const results = Math.max(6, Math.round((RESULTS[price] * (categories.length ? 0.35 + categories.length * 0.1 : 1) * (rating ? 0.7 : 1))));

  return (
    <div className="flex min-h-[560px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <Drawer side="left">
        <DrawerTrigger variant="soft">
          <SlidersHorizontalIcon className="size-4" />
          Filters{active > 0 && ` · ${active}`}
        </DrawerTrigger>

        <DrawerContent>
          <DrawerHeader>
            <DrawerTitle>Filters</DrawerTitle>
            <DrawerDescription>Narrow down the spring collection.</DrawerDescription>
          </DrawerHeader>

          <DrawerBody>
            <section className="px-2 pb-4 pt-2">
              <h3 data-arrive="" className="pb-2.5 text-xs text-muted-foreground">Category</h3>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((c) => {
                  const on = categories.includes(c);
                  return (
                    <button
                      key={c}
                      type="button"
                      data-arrive=""
                      aria-pressed={on}
                      onClick={() => toggle(c)}
                      className={`inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full px-4 text-sm font-medium transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                        on ? "bg-primary text-primary-foreground" : "bg-[#F7F7F6] text-foreground hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70"
                      }`}
                    >
                      {on && <CheckIcon className="size-3.5" />}
                      {c}
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="px-2 pb-4">
              <h3 data-arrive="" className="pb-2.5 text-xs text-muted-foreground">Price</h3>
              <DrawerTabs tabs={PRICES} value={price} onValueChange={setPrice} className="mx-0 mb-0" />
            </section>

            <DrawerSection title="Customer rating">
              {RATINGS.map((r) => (
                <DrawerItem
                  key={r}
                  icon={<StarIcon className="size-4" />}
                  title={`${r} stars & up`}
                  trailing={rating === r ? <CheckIcon className="size-4 text-foreground" /> : undefined}
                  onClick={() => setRating(rating === r ? null : r)}
                />
              ))}
            </DrawerSection>

            <DrawerSection title="Availability">
              <DrawerItem
                title="In stock only"
                description="Hide items that ship in 2+ weeks"
                trailing={
                  <span
                    aria-hidden
                    className={`flex h-6 w-10 items-center rounded-full p-0.5 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${inStock ? "bg-primary" : "bg-foreground/15"}`}
                  >
                    <span className={`size-5 rounded-full bg-card shadow-sm transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${inStock ? "translate-x-4" : ""}`} />
                  </span>
                }
                role="switch"
                aria-checked={inStock}
                onClick={() => setInStock((v) => !v)}
              />
            </DrawerSection>
          </DrawerBody>

          <DrawerFooter>
            <DrawerClose
              onClick={(e) => {
                e.preventDefault();
                setCategories([]);
                setPrice("any");
                setRating(null);
                setInStock(false);
              }}
            >
              Reset
            </DrawerClose>
            <DrawerClose variant="primary">Show {results} results</DrawerClose>
          </DrawerFooter>
        </DrawerContent>
      </Drawer>
    </div>
  );
}
```

## About Shadcn Drawer

**What it is.** A panel that floats over the page on a soft, blurred veil. It is a side panel on a wide screen and a bottom sheet with a drag handle under 640 px, so one component covers menus, details, notifications and filters.

**How it is built.** React and the Web Animations API, no animation library. The panel rises out of a blur, its parts arrive top to bottom, and it leaves the same way. It is a labelled modal dialog: focus moves in, Tab stays inside, Escape closes and focus returns to the trigger.

**When to use it.** A panel that should not take over the page. Use [Dialog](https://avaraui.com/docs/nextjs/dialog) for a centred prompt.

## For AI agents

**When to use**

- A side panel, mobile menu, filter panel, detail view or bottom sheet that opens over the page

**When not to use**

- A centred confirmation or form: use [Dialog](https://avaraui.com/docs/nextjs/dialog)
- A panel that stays on screen next to the content: use [Sidebar](https://avaraui.com/docs/nextjs/sidebar)

**Agent notes**

- Named exports: `Drawer`, `DrawerTrigger`, `DrawerContent`, `DrawerHeader`, `DrawerTitle`, `DrawerDescription`, `DrawerBody`, `DrawerFooter`, `DrawerClose`, `DrawerTabs`, `DrawerSection`, `DrawerItem` (`media` for a face or image)
- One look: there are no variants. `side` is `right` or `left`; under 640 px it is always a bottom sheet
- Uncontrolled by default (`DrawerTrigger` opens it); pass `open` and `onOpenChange` to control it
- Render `DrawerTitle` and `DrawerDescription` so the dialog is labelled
- Page scroll is locked while open. Honours `prefers-reduced-motion`

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `Drawer` | `open / defaultOpen` | `boolean` | `false` | Controlled or initial state. |
| `Drawer` | `onOpenChange` | `(open: boolean) => void` | - | Called on Escape, a veil click, a close button or a sheet drag. |
| `Drawer` | `side` | `"right" \| "left"` | `"right"` | The edge on a wide screen. |
| `DrawerTrigger / DrawerClose` | `variant` | `"primary" \| "soft" \| "plain"` | `"primary"` / `"soft"` | `plain` adds no styling, for your own button. |
| `DrawerBody` | `swapKey` | `Key` | - | Blurs the content in when it changes. |
| `DrawerTabs` | `tabs` | `{ value, label, icon?, count? }[]` | Required | The options. |
| `DrawerTabs` | `value / defaultValue / onValueChange` | `string` | first tab | Controlled or initial tab. |
| `DrawerSection` | `title / count` | `string / number` | - | Group label, like `New · 3`. |
| `DrawerItem` | `icon / media / title / description / trailing` | `ReactNode / string` | title required | The row. A link with `href`, a button with `onClick`. |

## Works with other components

- Open a [Form](https://avaraui.com/docs/nextjs/form) inside `DrawerBody` for filters or quick edits.
- Use [Dialog](https://avaraui.com/docs/nextjs/dialog) for a centred prompt and the drawer for a panel.
- Pair the navigation drawer with [Navbar](https://avaraui.com/docs/nextjs/navbar) as its mobile menu.

## How do I open and close the Drawer?

Put a `DrawerTrigger` inside `Drawer`, or hold the state yourself and pass `open` with `onOpenChange`. It calls `onOpenChange(false)` on Escape, a veil click, the close button and a sheet drag.

## Is it a bottom sheet on mobile?

Yes, automatically. Under 640 px the panel sits at the bottom with a handle: pull it down past 110 px, or flick it, to close. A shorter pull springs back.

## Does the Drawer trap focus and support the keyboard?

Yes. It is a modal dialog labelled by `DrawerTitle`. Focus moves to the close button when it opens, Tab stays inside, Escape closes it and focus returns to where it came from.

## How do I change the width or add scrolling content?

Pass `className` to `DrawerContent`, for example `sm:w-[32rem]`. Put long content in `DrawerBody`, which scrolls while the header and footer stay put.

## Does the Drawer respect reduced motion?

Yes. With `prefers-reduced-motion` the panel appears and leaves at once and its parts show without the blur sequence.

---

Live previews and every example: https://avaraui.com/docs/nextjs/drawer
