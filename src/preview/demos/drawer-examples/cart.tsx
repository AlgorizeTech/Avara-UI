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
