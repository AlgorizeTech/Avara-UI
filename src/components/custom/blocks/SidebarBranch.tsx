"use client";

import { useState, type ReactNode } from "react";
import { Collapsible, CollapsibleContent } from "./CollapsibleBlock";

/** Any navigation node that can hold nested links, to any depth. */
export interface SidebarTreeNode {
  id: string;
  children?: SidebarTreeNode[];
}

/** True when `activeId` is somewhere below `node`, at any depth. */
export function hasActiveDescendant(node: SidebarTreeNode, activeId: string | undefined): boolean {
  if (!activeId || !node.children) return false;
  return node.children.some((child) => child.id === activeId || hasActiveDescendant(child, activeId));
}

/**
 * One expandable level of a sidebar tree. It starts open when the active link
 * is inside it, and stays closed while `folded` (an icon rail has no room for
 * nested links; the parent's trigger should widen the rail instead). The
 * trigger must be a `CollapsibleTrigger`; its click opens the branch.
 */
export function SidebarBranch({
  node,
  activeId,
  folded = false,
  trigger,
  children,
}: {
  node: SidebarTreeNode;
  activeId: string | undefined;
  folded?: boolean;
  trigger: ReactNode;
  /** The nested list. Rendered inside the animated panel. */
  children: ReactNode;
}) {
  const [open, setOpen] = useState(() => hasActiveDescendant(node, activeId));
  return (
    <Collapsible open={open && !folded} onOpenChange={setOpen}>
      {trigger}
      {folded ? null : <CollapsibleContent>{children}</CollapsibleContent>}
    </Collapsible>
  );
}
