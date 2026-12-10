"use client";

import { Tabs, type TabsProps, type TabsVariant } from "./Tabs";

export type { TabItem, TabsColor, TabsOrientation } from "./Tabs";

/** The nine looks the block shipped as `VerticalTabs`, before it became `Tabs`. */
export type VerticalTabsVariant =
  | TabsVariant
  | "default"
  | "minimal"
  | "bordered"
  | "segmented"
  | "elevated";

const FROM_LEGACY: Record<string, TabsVariant> = {
  default: "solid",
  minimal: "soft",
  bordered: "pill",
  segmented: "pill",
  elevated: "solid",
};

export interface VerticalTabsProps extends Omit<TabsProps, "variant"> {
  variant?: VerticalTabsVariant;
}

/**
 * @deprecated Renamed to `Tabs` (`@/components/custom/blocks/Tabs`). This wrapper
 * maps the old `variant` names onto the new ones and will be removed in a later release.
 */
export function VerticalTabs({ variant = "default", ...props }: VerticalTabsProps) {
  return <Tabs variant={FROM_LEGACY[variant] ?? (variant as TabsVariant)} {...props} />;
}
