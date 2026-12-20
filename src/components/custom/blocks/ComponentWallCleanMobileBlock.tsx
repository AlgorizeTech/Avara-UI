"use client";

import { forwardRef } from "react";
import {
  ComponentWallBase,
  type ComponentWallProps as ComponentWallBaseProps,
} from "@/components/custom/ui/component-wall-kit";

export type { ComponentWallItem } from "@/components/custom/ui/component-wall-kit";

export type ComponentWallCleanMobileProps = Omit<ComponentWallBaseProps, "layout" | "showMobileWall">;

/** Centred copy between two walls; the walls are hidden below lg so phones stay clean. */
export const ComponentWallCleanMobile = forwardRef<HTMLElement, ComponentWallCleanMobileProps>((props, ref) => (
  <ComponentWallBase {...props} ref={ref} layout="center" showMobileWall={false} />
));
ComponentWallCleanMobile.displayName = "ComponentWallCleanMobile";

export default ComponentWallCleanMobile;
