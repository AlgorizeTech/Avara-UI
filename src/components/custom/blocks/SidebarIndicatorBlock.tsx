"use client";

import {
  GroupedSidebar,
  GroupedSidebarProvider,
  GroupedSidebarTrigger,
  type GroupedSidebarBrand,
  type GroupedSidebarChild,
  type GroupedSidebarGroup,
  type GroupedSidebarItem,
  type GroupedSidebarLabels,
  type GroupedSidebarProps,
  type GroupedSidebarPromo,
} from "./SidebarGroupedBlock";

// ==========================================
// TYPES
// ==========================================
export type IndicatorSidebarItem = GroupedSidebarItem;
export type IndicatorSidebarChild = GroupedSidebarChild;
export type IndicatorSidebarGroup = GroupedSidebarGroup;
export type IndicatorSidebarBrand = GroupedSidebarBrand;
export type IndicatorSidebarLabels = GroupedSidebarLabels;
/** `icon` fills the round chip, `actionIcon` follows the action label. */
export type IndicatorSidebarPromo = GroupedSidebarPromo;
export type IndicatorSidebarProps = Omit<GroupedSidebarProps, "variant">;

// ==========================================
// SHELL PARTS: the provider and the drawer trigger are the grouped sidebar's
// ==========================================
/** The `@container/shell` that holds the sidebar and the page. Same as `GroupedSidebarProvider`. */
export const IndicatorSidebarProvider = GroupedSidebarProvider;
/** The round button that opens the drawer below the shell's narrow step. */
export const IndicatorSidebarTrigger = GroupedSidebarTrigger;

// ==========================================
// SIDEBAR
// ==========================================
/**
 * Navigation with a primary bar on the left edge of the active row, sentence-case
 * group labels split by a divider, count badges and a gradient promo card at the
 * bottom. It is the `indicator` skin of `GroupedSidebar`, so the icon rail, the
 * drawer and the keyboard behaviour are the same.
 */
export function IndicatorSidebar(props: IndicatorSidebarProps) {
  return <GroupedSidebar {...props} variant="indicator" />;
}
