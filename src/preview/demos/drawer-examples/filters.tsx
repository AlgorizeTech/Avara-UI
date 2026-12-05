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
