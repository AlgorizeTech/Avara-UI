"use client";

import type { DrawerProps } from "@/components/custom/blocks/Drawer";
import CartDrawer from "./drawer-examples/cart";
import FiltersDrawer from "./drawer-examples/filters";
import InboxDrawer from "./drawer-examples/inbox";
import OrderDrawer from "./drawer-examples/order";

export type DrawerExample = "order" | "inbox" | "cart" | "filters";

/** The edge an example uses is a prop of the component itself. */
export type DrawerSide = NonNullable<DrawerProps["side"]>;

/**
 * Each docs example shows one of the files in ./drawer-examples, and its Usage
 * tab is that same file. Edit the example there, not here, so the preview and
 * the code a reader copies cannot drift apart.
 */
const EXAMPLES: Record<DrawerExample, React.ComponentType> = {
  order: OrderDrawer,
  inbox: InboxDrawer,
  cart: CartDrawer,
  filters: FiltersDrawer,
};

export default function DrawerDemo({ example = "order" }: { example?: DrawerExample }) {
  const Example = EXAMPLES[example] ?? OrderDrawer;
  return <Example />;
}
