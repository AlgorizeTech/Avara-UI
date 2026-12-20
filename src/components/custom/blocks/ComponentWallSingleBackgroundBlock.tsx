"use client";

import { forwardRef } from "react";
import {
  ComponentWallBase,
  type ComponentWallProps as ComponentWallBaseProps,
} from "@/components/custom/ui/component-wall-kit";

export type { ComponentWallItem } from "@/components/custom/ui/component-wall-kit";

export type ComponentWallSingleBackgroundProps = Omit<ComponentWallBaseProps, "layout" | "singleBackground" | "showMobileWall">;

/** Centred copy over one full-width background wall, hidden below lg. */
export const ComponentWallSingleBackground = forwardRef<HTMLElement, ComponentWallSingleBackgroundProps>((props, ref) => (
  <ComponentWallBase {...props} ref={ref} layout="center" singleBackground showMobileWall={false} />
));
ComponentWallSingleBackground.displayName = "ComponentWallSingleBackground";

export default ComponentWallSingleBackground;
