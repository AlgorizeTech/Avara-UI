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
