"use client";

/**
 * @deprecated Use `DesignsToolkitGrid` from `DesignsToolkitGridBlock` (item `designs-toolkit-grid`)
 * or `RoadmapBoard` from `RoadmapBoardBlock` (item `roadmap-board`). This wrapper keeps the old
 * `variant` prop working and installs both.
 */
import React from "react";
import {
  DesignsToolkitGrid,
  type DesignsToolkitGridProps,
} from "@/components/custom/blocks/DesignsToolkitGridBlock";
import {
  RoadmapBoard,
  type RoadmapBoardProps,
} from "@/components/custom/blocks/RoadmapBoardBlock";
import type { ToolkitItem, FooterNote } from "@/components/custom/ui/pin-board";

export type { ToolkitItem, FooterNote };
export {
  FreepikLogo,
  PinterestLogo,
  EnvatoLogo,
  DribbbleLogo,
  FlaticonLogo,
  MockupWorldLogo,
  CREATIVE_TOOLKIT_ITEMS,
  DEVELOPER_TOOLKIT_ITEMS,
  DEFAULT_TOOLKIT_ITEMS,
} from "@/components/custom/blocks/DesignsToolkitGridBlock";
export { ROADMAP_TOOLKIT_ITEMS } from "@/components/custom/blocks/RoadmapBoardBlock";

export interface DesignsToolkitProps
  extends DesignsToolkitGridProps,
    Omit<RoadmapBoardProps, keyof DesignsToolkitGridProps> {
  variant?: "grid" | "roadmap";
}

export default function DesignsToolkitBlock({
  variant = "grid",
  showGrid,
  footerNote,
  ...props
}: DesignsToolkitProps) {
  if (variant === "roadmap") {
    void showGrid;
    return <RoadmapBoard footerNote={footerNote} {...props} />;
  }
  void footerNote;
  return <DesignsToolkitGrid showGrid={showGrid} {...props} />;
}
