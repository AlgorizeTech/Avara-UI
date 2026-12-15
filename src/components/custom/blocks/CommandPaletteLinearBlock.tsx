"use client";

import {
  useId,
  useRef,
  useState,
} from "react";
import { cn } from "@/lib/utils";
import {
  ChartNoAxesColumnIcon,
  HomeIcon,
  InboxIcon,
  LayersIcon,
  PlusIcon,
  SearchIcon,
  SettingsIcon,
  UserPlusIcon,
} from "@/components/custom/ui/animated-icons";
import {
  SCROLL,
  matches,
  moveActive,
  ResultList,
  SearchField,
  Hints,
  MOVE_KEYS,
  ENTER_KEY,
  Shell,
  type CommandPaletteItemType,
  type ShellProps,
  type PaletteRow,
  type PaletteGroup,
} from "@/components/custom/ui/command-palette-parts";

export interface CommandPaletteGroupType {
  heading: string;
  items: CommandPaletteItemType[];
}

export const DEFAULT_COMMAND_PALETTE_GROUPS: CommandPaletteGroupType[] = [
  {
    heading: "Go to",
    items: [
      { id: "goto-home", label: "Home", icon: HomeIcon, shortcuts: ["G", "H"], keywords: ["dashboard", "main", "overview"] },
      { id: "goto-inbox", label: "Inbox", icon: InboxIcon, shortcuts: ["G", "I"], keywords: ["notifications", "messages", "alerts"] },
      { id: "goto-projects", label: "Projects", icon: LayersIcon, shortcuts: ["G", "P"], keywords: ["kanban", "boards", "tasks"] },
      { id: "goto-reports", label: "Reports", icon: ChartNoAxesColumnIcon, shortcuts: ["G", "R"], keywords: ["insights", "data", "sales", "analytics"] },
      { id: "goto-settings", label: "Settings", icon: SettingsIcon, shortcuts: ["G", "S"], keywords: ["preferences", "account", "profile"] },
    ],
  },
  {
    heading: "Actions",
    items: [
      { id: "action-new-project", label: "New project", icon: PlusIcon, shortcuts: ["C"], keywords: ["create", "add", "make", "new"] },
      { id: "action-invite", label: "Invite teammates", icon: UserPlusIcon, shortcuts: ["I"], keywords: ["team", "member", "share", "people"] },
    ],
  },
];

export interface CommandPaletteLinearProps extends ShellProps {
  /** Search field placeholder. */
  placeholder?: string;
  /** Grouped commands. */
  groups?: CommandPaletteGroupType[];
  /** Called when a command is chosen. */
  onSelect?: (item: CommandPaletteItemType) => void;
}

export function CommandPaletteLinear({
  placeholder = "Search pages, projects and actions",
  groups = DEFAULT_COMMAND_PALETTE_GROUPS,
  onSelect,
  ...shell
}: CommandPaletteLinearProps) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);

  const q = query.trim().toLowerCase();
  const result: PaletteGroup[] = groups
    .map((group) => ({
      heading: group.heading,
      rows: group.items
        .filter((item) => matches(q, item.label, item.tag, item.keywords))
        .map<PaletteRow>((item) => {
          const Icon = item.icon ?? SearchIcon;
          return {
            id: item.id,
            label: item.label,
            tag: item.tag,
            keys: item.shortcuts,
            disabled: item.disabled,
            leading: <Icon className="size-4" />,
            onSelect: () => {
              item.onSelect?.();
              onSelect?.(item);
            },
          };
        }),
    }))
    .filter((group) => group.rows.length > 0);

  const flat = result.flatMap((group) => group.rows);
  const current = Math.min(active, Math.max(0, flat.length - 1));

  return (
    <Shell
      {...shell}
      variant="linear"
      onKeyDown={(e) => {
        if (moveActive(e, flat.length, setActive)) return;
        if (e.key === "Enter") {
          e.preventDefault();
          const row = flat[current];
          if (row && !row.disabled) row.onSelect();
        } else if (e.key === "Escape" && query) {
          e.preventDefault();
          setQuery("");
        }
      }}
    >
      <SearchField
        inputRef={inputRef}
        value={query}
        onValueChange={(value) => {
          setQuery(value);
          setActive(0);
        }}
        placeholder={placeholder}
        listId={listId}
        activeId={flat.length ? `${listId}-${current}` : undefined}
        lead={<SearchIcon className="size-4" />}
      />
      <ResultList
        groups={result}
        activeIndex={flat.length ? current : -1}
        onActiveChange={setActive}
        listId={listId}
        empty={<p>No results for &ldquo;{query.trim()}&rdquo;</p>}
        className={cn("h-[26rem]", SCROLL)}
      />
      <Hints
        items={[
          { keys: MOVE_KEYS, label: "Move" },
          { keys: ENTER_KEY, label: "Open" },
        ]}
      />
    </Shell>
  );
}

export default CommandPaletteLinear;
