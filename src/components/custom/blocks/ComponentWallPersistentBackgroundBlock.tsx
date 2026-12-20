"use client";

import { forwardRef } from "react";
import {
  ComponentWallBase,
  type ComponentWallProps as ComponentWallBaseProps,
} from "@/components/custom/ui/component-wall-kit";

export type { ComponentWallItem } from "@/components/custom/ui/component-wall-kit";

export type ComponentWallPersistentBackgroundProps = Omit<ComponentWallBaseProps, "layout" | "persistentBackground">;

/** Centred copy with the walls kept behind it on every screen size. */
export const ComponentWallPersistentBackground = forwardRef<HTMLElement, ComponentWallPersistentBackgroundProps>((props, ref) => (
  <ComponentWallBase {...props} ref={ref} layout="center" persistentBackground />
));
ComponentWallPersistentBackground.displayName = "ComponentWallPersistentBackground";

export default ComponentWallPersistentBackground;
