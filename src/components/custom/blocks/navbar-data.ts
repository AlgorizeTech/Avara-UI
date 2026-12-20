// Sample catalogue for NavbarBlock. Replace it with your own data: the block
// reads only the shapes below, so any store's categories, products and cart fit.

export interface NavbarProduct {
  id: string;
  name: string;
  /** A second line under the name: flavour, size, colour. */
  subtitle: string;
  /** In whole currency units (39.9 renders as $39.90). */
  price: number;
  /** Shown struck through. When set, the product gets an automatic "-N%" chip. */
  originalPrice?: number;
  /** A short chip such as "New" or "Bestseller". Ignored when `originalPrice` is set. */
  tag?: string;
  rating?: number;
  image: string;
  href: string;
}

export interface NavbarLink {
  name: string;
  href: string;
}

export interface NavbarLinkGroup {
  title: string;
  links: NavbarLink[];
}

export interface NavbarPromo {
  tag: string;
  title: string;
  subtitle: string;
  cta: string;
  image: string;
  href: string;
}

export interface NavbarCategory {
  id: string;
  name: string;
  /** Heading above the product row in the mega menu. */
  heading: string;
  /** Where "View all products" goes. */
  href: string;
  products: NavbarProduct[];
  groups: NavbarLinkGroup[];
  promo: NavbarPromo;
}

export interface NavbarSearchItem {
  title: string;
  href: string;
  /** In whole currency units. */
  price?: number;
  image?: string;
  /** A small label on the right, for example the category. */
  hint?: string;
}

export interface NavbarCartItem {
  id: string;
  name: string;
  variant: string;
  /** Unit price in whole currency units. */
  price: number;
  qty: number;
  image: string;
}

const CLD = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto";
const IMG_CHOCOLATE = `${CLD}/v1790509367/flavour-chocolate-1790509374070.webp`;
const IMG_COOKIE = `${CLD}/v1790509368/flavour-cookie-1790509374071.webp`;
const IMG_BERRY = `${CLD}/v1790509367/flavour-berry-1790509374070.webp`;
const IMG_MANGO = `${CLD}/v1790509367/flavour-mango-1790509374071.webp`;

export const DEFAULT_CATEGORIES: NavbarCategory[] = [
  {
    id: "protein",
    name: "Protein",
    heading: "Our protein",
    href: "#",
    products: [
      { id: "p-1", name: "Isoclear Clear Whey", subtitle: "Chocolate · 900g", price: 39.9, tag: "Bestseller", rating: 4.9, image: IMG_CHOCOLATE, href: "#" },
      { id: "p-2", name: "Designer Whey Protein", subtitle: "Cookie · 1kg", price: 34.9, rating: 4.8, image: IMG_COOKIE, href: "#" },
      { id: "p-3", name: "Vegan Protein Blend", subtitle: "Mixed berry · 750g", price: 29.9, originalPrice: 36.9, rating: 4.7, image: IMG_BERRY, href: "#" },
      { id: "p-4", name: "Clear Whey Isolate", subtitle: "Mango · 500g", price: 24.9, tag: "New", rating: 4.8, image: IMG_MANGO, href: "#" },
    ],
    groups: [
      { title: "Overview", links: [{ name: "Whey protein", href: "#" }, { name: "Vegan protein", href: "#" }, { name: "Clear whey isolate", href: "#" }] },
      { title: "Shop by goal", links: [{ name: "Muscle building", href: "#" }, { name: "Weight management", href: "#" }] },
    ],
    promo: {
      tag: "Top rated",
      title: "Protein bestsellers",
      subtitle: "Save up to 25% on our highest-rated whey and plant blends.",
      cta: "Discover now",
      image: IMG_CHOCOLATE,
      href: "#",
    },
  },
  {
    id: "bars",
    name: "Bars & snacks",
    heading: "Bars & snacks",
    href: "#",
    products: [
      { id: "b-1", name: "Crunchy Protein Bar", subtitle: "Chocolate · 12 pack", price: 27.9, tag: "Bestseller", rating: 4.9, image: IMG_CHOCOLATE, href: "#" },
      { id: "b-2", name: "Cookie Dough Bites", subtitle: "Cookie · 10 pack", price: 19.9, rating: 4.7, image: IMG_COOKIE, href: "#" },
      { id: "b-3", name: "Berry Protein Crisps", subtitle: "Mixed berry · 8 pack", price: 16.9, tag: "New", rating: 4.6, image: IMG_BERRY, href: "#" },
      { id: "b-4", name: "Mango Fruit Bar", subtitle: "Mango · 12 pack", price: 18.9, originalPrice: 22.9, rating: 4.6, image: IMG_MANGO, href: "#" },
    ],
    groups: [
      { title: "Overview", links: [{ name: "Protein bars", href: "#" }, { name: "Protein crisps", href: "#" }, { name: "Nut butters", href: "#" }] },
      { title: "Shop by need", links: [{ name: "On the go", href: "#" }, { name: "Low sugar", href: "#" }] },
    ],
    promo: {
      tag: "Just landed",
      title: "New flavours",
      subtitle: "Freshly baked protein bars and bites with zero added sugar.",
      cta: "Taste them all",
      image: IMG_BERRY,
      href: "#",
    },
  },
  {
    id: "vitamins",
    name: "Vitamins & health",
    heading: "Vitamins & health",
    href: "#",
    products: [
      { id: "v-1", name: "Daily Multivitamin", subtitle: "60 capsules", price: 21.9, tag: "Bestseller", rating: 4.8, image: IMG_BERRY, href: "#" },
      { id: "v-2", name: "Omega-3 Softgels", subtitle: "90 softgels", price: 24.9, rating: 4.7, image: IMG_MANGO, href: "#" },
      { id: "v-3", name: "Vitamin D3 + K2", subtitle: "120 capsules", price: 17.9, tag: "New", rating: 4.8, image: IMG_CHOCOLATE, href: "#" },
      { id: "v-4", name: "Greens Superfood", subtitle: "Cookie · 300g", price: 32.9, originalPrice: 39.9, rating: 4.6, image: IMG_COOKIE, href: "#" },
    ],
    groups: [
      { title: "Overview", links: [{ name: "Multivitamins", href: "#" }, { name: "Omega-3", href: "#" }, { name: "Minerals", href: "#" }] },
      { title: "Shop by goal", links: [{ name: "Immunity", href: "#" }, { name: "Sleep & recovery", href: "#" }] },
    ],
    promo: {
      tag: "Daily routine",
      title: "Health essentials",
      subtitle: "Daily micronutrients formulated for immunity and recovery.",
      cta: "Discover now",
      image: IMG_MANGO,
      href: "#",
    },
  },
  {
    id: "creatine",
    name: "Creatine",
    heading: "Our creatine",
    href: "#",
    products: [
      { id: "c-1", name: "Creatine Monohydrate", subtitle: "Mango · 500g", price: 22.9, tag: "Bestseller", rating: 4.9, image: IMG_MANGO, href: "#" },
      { id: "c-2", name: "Creatine Gummies", subtitle: "Mixed berry · 90 pcs", price: 26.9, tag: "New", rating: 4.7, image: IMG_BERRY, href: "#" },
      { id: "c-3", name: "Pre-Workout Pump", subtitle: "Chocolate · 300g", price: 29.9, rating: 4.6, image: IMG_CHOCOLATE, href: "#" },
      { id: "c-4", name: "Creatine Chewables", subtitle: "Cookie · 150 tabs", price: 19.9, originalPrice: 24.9, rating: 4.7, image: IMG_COOKIE, href: "#" },
    ],
    groups: [
      { title: "Overview", links: [{ name: "Creatine powder", href: "#" }, { name: "Creatine gummies", href: "#" }, { name: "Pre-workout", href: "#" }] },
      { title: "Shop by goal", links: [{ name: "Strength", href: "#" }, { name: "Power output", href: "#" }] },
    ],
    promo: {
      tag: "Athlete pick",
      title: "Strength stack",
      subtitle: "Ultra-pure micronised creatine for peak strength output.",
      cta: "Build your stack",
      image: IMG_COOKIE,
      href: "#",
    },
  },
];

/** Links that sit after the category menus and open no panel. */
export const DEFAULT_LINKS: NavbarLink[] = [
  { name: "Hydration", href: "#" },
  { name: "Bundles", href: "#" },
];

export const DEFAULT_CART: NavbarCartItem[] = [
  { id: "b-1", name: "Crunchy Protein Bar", variant: "Chocolate · 12 pack", price: 27.9, qty: 1, image: IMG_CHOCOLATE },
  { id: "b-4", name: "Mango Fruit Bar", variant: "Mango · 12 pack", price: 18.9, qty: 2, image: IMG_MANGO },
];

export const DEFAULT_SEARCH_ITEMS: NavbarSearchItem[] = DEFAULT_CATEGORIES.flatMap((c) =>
  c.products.map((p) => ({ title: p.name, href: p.href, price: p.price, image: p.image, hint: c.name })),
);

export const DEFAULT_TRENDING = ["Whey protein", "Creatine", "Protein bars", "Vitamin D"];
