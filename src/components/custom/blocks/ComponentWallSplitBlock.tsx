"use client";

import { forwardRef } from "react";
import {
  ComponentWallBase,
  type ComponentWallProps as ComponentWallBaseProps,
} from "@/components/custom/ui/component-wall-kit";

export type { ComponentWallItem } from "@/components/custom/ui/component-wall-kit";

export type ComponentWallSplitProps = Omit<ComponentWallBaseProps, "layout">;

/** Copy on the left, one wall filling the right; a band under the copy on small screens. */
export const ComponentWallSplit = forwardRef<HTMLElement, ComponentWallSplitProps>((props, ref) => (
  <ComponentWallBase {...props} ref={ref} layout="split" />
));
ComponentWallSplit.displayName = "ComponentWallSplit";

export default ComponentWallSplit;
