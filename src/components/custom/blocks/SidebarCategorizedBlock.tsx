"use client";

import { useState, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CheckIcon, ChevronsUpDownIcon } from "@/components/custom/ui/animated-icons";
import {
  GroupedSidebar,
  GroupedSidebarProvider,
  GroupedSidebarTrigger,
  type GroupedSidebarChild,
  type GroupedSidebarGroup,
  type GroupedSidebarItem,
  type GroupedSidebarLabels,
} from "./SidebarGroupedBlock";
import {
  CompactSidebarFooter,
  type CompactSidebarTheme,
  type CompactSidebarUser,
} from "./SidebarCompactBlock";
import { Popover, PopoverContent, PopoverItem, PopoverLabel, PopoverList, PopoverTrigger } from "./PopoverBlock";

// ==========================================
// TYPES
// ==========================================
export type CategorizedSidebarGroup = GroupedSidebarGroup;
export type CategorizedSidebarItem = GroupedSidebarItem;
export type CategorizedSidebarChild = GroupedSidebarChild;
export type CategorizedSidebarUser = CompactSidebarUser;
export type CategorizedSidebarTheme = CompactSidebarTheme;

export interface CategorizedSidebarWorkspace {
  id: string;
  name: string;
  /** A plan or tier chip: "Pro", "Free". */
  badge?: string;
  /** Second line in the switcher list: "Pro plan". */
  description?: string;
}

export interface CategorizedSidebarLabels extends GroupedSidebarLabels {
  /** Heading of the workspace list and the name of the switcher button. */
  workspaces: string;
  light: string;
  dark: string;
  /** Name of the Light / Dark switch for screen readers. */
  theme: string;
}

export interface CategorizedSidebarProps {
  /** One workspace shows a plain brand; two or more turn it into a switcher. */
  workspaces: CategorizedSidebarWorkspace[];
  /** Selected workspace id. Controlled with `onWorkspaceChange`. */
  workspaceId?: string;
  defaultWorkspaceId?: string;
  onWorkspaceChange?: (workspace: CategorizedSidebarWorkspace) => void;
  /** The categories. Each `label` is a group heading. */
  groups: CategorizedSidebarGroup[];
  labels: CategorizedSidebarLabels;
  user: CategorizedSidebarUser;
  /** Selected item id. Controlled with `onNavigate`. */
  activeId?: string;
  defaultActiveId?: string;
  onNavigate?: (id: string, item: CategorizedSidebarItem | CategorizedSidebarChild) => void;
  theme?: CategorizedSidebarTheme;
  defaultTheme?: CategorizedSidebarTheme;
  onThemeChange?: (theme: CategorizedSidebarTheme) => void;
  collapsed?: boolean;
  defaultCollapsed?: boolean;
  onCollapsedChange?: (collapsed: boolean) => void;
  /** The drawer shown below the shell's narrow step. */
  mobileOpen?: boolean;
  onMobileOpenChange?: (open: boolean) => void;
  linkComponent?: ElementType;
  className?: string;
}

// ==========================================
// SHELL PARTS: the provider and the drawer trigger are the grouped sidebar's
// ==========================================
/** The `@container/shell` that holds the sidebar and the page. Same as `GroupedSidebarProvider`. */
export const CategorizedSidebarProvider = GroupedSidebarProvider;
/** The round button that opens the drawer below the shell's narrow step. */
export const CategorizedSidebarTrigger = GroupedSidebarTrigger;

// ==========================================
// WORKSPACE SWITCHER
// ==========================================
function WorkspaceMark({ name, className }: { name: string; className?: string }) {
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center rounded-full bg-primary font-semibold text-primary-foreground",
        className,
      )}
    >
      {name.charAt(0)}
    </span>
  );
}

function WorkspaceSwitcher({
  workspace,
  workspaces,
  onSelect,
  label,
}: {
  workspace: CategorizedSidebarWorkspace;
  workspaces: CategorizedSidebarWorkspace[];
  onSelect: (workspace: CategorizedSidebarWorkspace) => void;
  label: string;
}): ReactNode {
  if (workspaces.length < 2) return workspace.name;
  return (
    <Popover className="min-w-0">
      <PopoverTrigger
        aria-label={label}
        className="flex min-w-0 items-center gap-1 rounded-md in-data-[collapsed=true]:pointer-events-none"
      >
        <span className="truncate">{workspace.name}</span>
        {workspace.badge ? (
          <span className="hidden rounded-full bg-primary/12 px-1 py-px text-[8px] font-semibold leading-none text-primary @5xl/shell:inline-flex">
            {workspace.badge}
          </span>
        ) : null}
        <ChevronsUpDownIcon className="size-2.5 shrink-0 text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent portal side="bottom" align="start" sideOffset={10} className="w-56 p-1.5">
        <PopoverLabel>{label}</PopoverLabel>
        <PopoverList>
          {workspaces.map((item) => (
            <PopoverItem
              key={item.id}
              compact={!item.description}
              leading={<WorkspaceMark name={item.name} className="size-6 text-[10px]" />}
              label={item.name}
              description={item.description}
              trailing={item.id === workspace.id ? <CheckIcon className="size-3.5 text-primary" /> : item.badge}
              onClick={() => onSelect(item)}
            />
          ))}
        </PopoverList>
      </PopoverContent>
    </Popover>
  );
}

// ==========================================
// SIDEBAR
// ==========================================
/**
 * The categorized dashboard sidebar: a workspace switcher on top, labelled
 * categories with count badges, and a profile bar with the Light / Dark switch.
 * It is `GroupedSidebar` with the workspace and the profile filled in, so the
 * sliding active pill, the icon rail and the drawer behave the same as every
 * other sidebar here. Put it inside `CategorizedSidebarProvider`.
 */
export function CategorizedSidebar({
  workspaces,
  workspaceId: workspaceIdProp,
  defaultWorkspaceId,
  onWorkspaceChange,
  groups,
  labels,
  user,
  theme,
  defaultTheme,
  onThemeChange,
  ...rest
}: CategorizedSidebarProps) {
  const [localId, setLocalId] = useState(defaultWorkspaceId ?? workspaces[0]?.id);
  const id = workspaceIdProp ?? localId;
  const workspace = workspaces.find((item) => item.id === id) ?? workspaces[0];
  if (!workspace) return null;

  const select = (next: CategorizedSidebarWorkspace) => {
    if (workspaceIdProp === undefined) setLocalId(next.id);
    onWorkspaceChange?.(next);
  };

  return (
    <GroupedSidebar
      {...rest}
      variant="tint"
      groups={groups}
      labels={labels}
      brand={{
        name: <WorkspaceSwitcher workspace={workspace} workspaces={workspaces} onSelect={select} label={labels.workspaces} />,
        logo: <WorkspaceMark name={workspace.name} className="size-[22px] text-[10px]" />,
      }}
      footer={({ collapsed }) => (
        <CompactSidebarFooter
          collapsed={collapsed}
          user={user}
          labels={labels}
          theme={theme}
          defaultTheme={defaultTheme}
          onThemeChange={onThemeChange}
        />
      )}
    />
  );
}
