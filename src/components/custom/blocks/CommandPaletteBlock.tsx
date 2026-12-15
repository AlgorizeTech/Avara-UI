"use client";

/**
 * @deprecated Command Palette is now three separate registry items, one per
 * behaviour: command-palette-linear, command-palette-nested and
 * command-palette-ai. This file keeps `CommandPalette` and its `variant`
 * values working for one release by rendering the matching item. Import from
 * the per-palette files in new code.
 */
import type { HTMLAttributes } from "react";
import {
  CommandPaletteAi,
} from "./CommandPaletteAiBlock";
import {
  CommandPaletteLinear,
  DEFAULT_COMMAND_PALETTE_GROUPS,
  type CommandPaletteGroupType,
} from "./CommandPaletteLinearBlock";
import {
  CommandPaletteNested,
  type NestedPaletteState,
} from "./CommandPaletteNestedBlock";
import type {
  CommandPaletteItemType,
  CommandPaletteVariant,
} from "@/components/custom/ui/command-palette-parts";

export type {
  CommandPaletteItemType,
  CommandPaletteVariant,
} from "@/components/custom/ui/command-palette-parts";
export {
  CommandPaletteAi,
  type CommandPaletteAiProps,
} from "./CommandPaletteAiBlock";
export {
  CommandPaletteLinear,
  DEFAULT_COMMAND_PALETTE_GROUPS,
  type CommandPaletteGroupType,
  type CommandPaletteLinearProps,
} from "./CommandPaletteLinearBlock";
export {
  CommandPaletteNested,
  DEFAULT_NESTED_PALETTE_STATE,
  PriorityIcon,
  StatusIcon,
  type CommandPaletteNestedProps,
  type NestedPaletteState,
} from "./CommandPaletteNestedBlock";

type ShellProps = Omit<HTMLAttributes<HTMLDivElement>, "onSelect" | "onKeyDown">;

export interface CommandPaletteProps extends ShellProps {
  /**
   * @deprecated Import the palette you want instead: `"linear"` (CommandPaletteLinear),
   * `"nested"` (CommandPaletteNested) or `"ai"` (CommandPaletteAi). Defaults to `"linear"`.
   */
  variant?: CommandPaletteVariant;
  /** Search field placeholder. Each variant has its own default. */
  placeholder?: string;
  /** Grouped commands for the `linear` variant. */
  groups?: CommandPaletteGroupType[];
  /** Called when a command, page or source is chosen. */
  onSelect?: (item: CommandPaletteItemType) => void;
  /** `nested`: the record's identifier, shown beside the search field. */
  contextId?: string;
  /** `nested`: the record's title, the heading of the first group. */
  contextTitle?: string;
  /** `nested`: current status, assignee, priority and project. */
  nestedState?: NestedPaletteState;
  /** `nested`: called when an option is chosen in a sub-menu. */
  onNestedStateChange?: (next: NestedPaletteState) => void;
}

export function CommandPalette({
  variant = "linear",
  placeholder,
  groups = DEFAULT_COMMAND_PALETTE_GROUPS,
  onSelect,
  contextId = "",
  contextTitle = "Rewrite the welcome email",
  nestedState,
  onNestedStateChange,
  ...shell
}: CommandPaletteProps) {
  if (variant === "nested") {
    return (
      <CommandPaletteNested
        {...shell}
        placeholder={placeholder}
        contextId={contextId}
        contextTitle={contextTitle}
        nestedState={nestedState}
        onNestedStateChange={onNestedStateChange}
        onSelect={onSelect}
      />
    );
  }
  if (variant === "ai") {
    return <CommandPaletteAi {...shell} placeholder={placeholder} onSelect={onSelect} />;
  }
  return <CommandPaletteLinear {...shell} placeholder={placeholder} groups={groups} onSelect={onSelect} />;
}

export default CommandPalette;
