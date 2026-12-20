"use client";

import { createElement, useRef, useState, type ElementType, type MutableRefObject, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { CreditCardIcon, LogOutIcon, SettingsIcon, UserRoundIcon } from "@/components/custom/ui/animated-icons";
import { useSwapBlur } from "@/lib/animate";
import { CommandPaletteNested } from "@/components/custom/blocks/CommandPaletteNestedBlock";
import { Dialog, DialogContent, DialogTitle } from "@/components/custom/blocks/DialogBlock";
import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverItem,
  PopoverList,
  PopoverSeparator,
  PopoverTabs,
  PopoverTrigger,
} from "@/components/custom/blocks/PopoverBlock";

// The three top-bar menus every dashboard shares: the account menu, the
// notifications panel and the search palette. Each one wraps the trigger you
// already draw, so a dashboard keeps its own button.

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

// ==========================================
// ACCOUNT MENU
// ==========================================
export interface AccountMenuUser {
  name: string;
  email?: string;
  /** Photo URL. Without one the initials show. */
  image?: string;
  /** A small chip beside the name, such as `Pro`. */
  plan?: string;
}

export interface AccountMenuEntry {
  id: string;
  label: string;
  icon?: ReactNode;
  /** A shortcut or a note on the right. */
  trailing?: string;
  destructive?: boolean;
}

/** Profile, billing, settings and log out: for a dashboard that has no menu of its own. */
export const DEFAULT_ACCOUNT_ITEMS: AccountMenuEntry[] = [
  { id: "profile", label: "Profile", icon: <UserRoundIcon className="size-[18px]" /> },
  { id: "billing", label: "Billing", icon: <CreditCardIcon className="size-[18px]" /> },
  { id: "settings", label: "Settings", icon: <SettingsIcon className="size-[18px]" /> },
  { id: "logout", label: "Log out", icon: <LogOutIcon className="size-[18px]" />, destructive: true },
];

export interface DashboardAccountMenuProps {
  /** The element that opens the menu, usually the avatar button. */
  children: ReactNode;
  user: AccountMenuUser;
  items: AccountMenuEntry[];
  /** Called with the chosen item's id. */
  onSelect?: (id: string) => void;
  /** Shows a photo; pass your framework's image component here. */
  imageComponent?: ElementType<{ src: string; alt: string; className?: string }>;
  className?: string;
}

/** The avatar in the account menu's header. */
function MenuFace({ user, imageComponent: Img }: Pick<DashboardAccountMenuProps, "user" | "imageComponent">) {
  if (user.image) {
    return Img ? (
      createElement(Img, { src: user.image, alt: "", className: "size-10 rounded-full object-cover" })
    ) : (
      <img src={user.image} alt="" className="size-10 rounded-full object-cover" />
    );
  }
  return (
    <span aria-hidden className="grid size-10 place-items-center rounded-full bg-primary/15 text-xs font-semibold text-primary">
      {initialsOf(user.name)}
    </span>
  );
}

/**
 * The account popover: a face with name and email, a plan chip, then the entries.
 * Destructive ones (log out) sit in their own group at the end.
 */
export function DashboardAccountMenu({ children, user, items, onSelect, imageComponent, className }: DashboardAccountMenuProps) {
  const main = items.filter((item) => !item.destructive);
  const danger = items.filter((item) => item.destructive);
  const row = (item: AccountMenuEntry) => (
    <PopoverItem
      key={item.id}
      leading={item.icon}
      label={item.label}
      trailing={item.trailing}
      destructive={item.destructive}
      onClick={() => onSelect?.(item.id)}
    />
  );
  return (
    <Popover>
      <PopoverTrigger className="rounded-full">{children}</PopoverTrigger>
      <PopoverContent side="bottom" align="end" portal className={cn("w-[17.5rem]", className)}>
        <PopoverHeader
          leading={<MenuFace user={user} imageComponent={imageComponent} />}
          title={user.name}
          description={user.email}
          trailing={
            user.plan ? (
              <span className="rounded-full bg-[#F7F7F6] px-2 py-0.5 text-[11px] font-medium text-muted-foreground dark:bg-background/50">
                {user.plan}
              </span>
            ) : undefined
          }
        />
        {main.length > 0 && (
          <>
            <PopoverSeparator />
            <PopoverList>{main.map(row)}</PopoverList>
          </>
        )}
        {danger.length > 0 && (
          <>
            <PopoverSeparator />
            <PopoverList>{danger.map(row)}</PopoverList>
          </>
        )}
      </PopoverContent>
    </Popover>
  );
}

// ==========================================
// NOTIFICATIONS
// ==========================================
export interface NotificationEntry {
  id: string;
  title: string;
  body: string;
  /** Relative time, for example `2m`. */
  time: string;
  /** A face, logo or icon before the row. Initials of the title show without one. */
  leading?: ReactNode;
}

export interface NotificationTab {
  id: string;
  label: string;
  items: NotificationEntry[];
}

export interface DashboardNotificationsProps {
  /** The bell button. */
  children: ReactNode;
  title?: string;
  /** Line under the title, for example `3 new today`. */
  description?: string;
  tabs?: NotificationTab[];
  onOpenItem?: (id: string) => void;
  className?: string;
}

const SAMPLE_TABS: NotificationTab[] = [
  {
    id: "inbox",
    label: "Inbox",
    items: [
      { id: "n1", title: "Daniel mentioned you", body: "In #launch: can you review the copy?", time: "2m" },
      { id: "n2", title: "New comment on Onboarding", body: "Priya left feedback on frame 4", time: "18m" },
      { id: "n3", title: "Task moved to Review", body: "Assigned to you by Maya", time: "1h" },
    ],
  },
  {
    id: "billing",
    label: "Billing",
    items: [
      { id: "n4", title: "Invoice paid", body: "Orbit Studio paid $480.00", time: "3h" },
      { id: "n5", title: "Card expiring", body: "Visa ending 4242 expires in 30 days", time: "1d" },
    ],
  },
];

function NoteFace({ title }: { title: string }) {
  return (
    <span
      aria-hidden
      className="grid size-8 place-items-center rounded-full bg-card text-[11px] font-semibold text-primary shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-8px_rgba(0,0,0,0.2)] sm:size-9"
    >
      {initialsOf(title)}
    </span>
  );
}

/** The notifications popover: tabs under a header, and a list that blurs in on every switch. */
export function DashboardNotifications({
  children,
  title = "Notifications",
  description,
  tabs = SAMPLE_TABS,
  onOpenItem,
  className,
}: DashboardNotificationsProps) {
  const [tab, setTab] = useState(tabs[0]?.id ?? "");
  const body = useRef<HTMLDivElement>(null);
  useSwapBlur(body, tab, 0, 1.7);
  const active = tabs.find((t) => t.id === tab) ?? tabs[0];
  return (
    <Popover>
      <PopoverTrigger className="relative rounded-full">{children}</PopoverTrigger>
      <PopoverContent side="bottom" align="end" portal className={cn("w-[21rem] max-w-[calc(100vw-1.5rem)]", className)}>
        <PopoverHeader title={title} description={description} />
        {tabs.length > 1 && (
          <div className="px-2 pb-1">
            <PopoverTabs tabs={tabs.map((t) => ({ id: t.id, label: t.label }))} value={tab} onValueChange={setTab} />
          </div>
        )}
        <div ref={body}>
          <PopoverList data-swap="" className="pt-1">
            {active?.items.map((note) => (
              <PopoverItem
                key={note.id}
                closeOnSelect={false}
                leading={note.leading ?? <NoteFace title={note.title} />}
                label={note.title}
                description={note.body}
                trailing={note.time}
                onClick={() => onOpenItem?.(note.id)}
              />
            ))}
          </PopoverList>
        </div>
      </PopoverContent>
    </Popover>
  );
}

// ==========================================
// SEARCH
// ==========================================
export interface DashboardSearchProps {
  /** Draws the trigger. Spread nothing: pass `open` to its click and `ref` to the element. */
  children: (control: { open: () => void; ref: MutableRefObject<HTMLElement | null> }) => ReactNode;
  /** Names the dialog for screen readers. */
  label?: string;
  placeholder?: string;
}

/**
 * Opens the command palette in a dialog that grows out of the trigger. The palette
 * drills into sub-menus and filters as you type.
 */
export function DashboardSearch({ children, label = "Search", placeholder = "Search or run a command" }: DashboardSearchProps) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLElement | null>(null);
  return (
    <Dialog open={open} onOpenChange={setOpen} triggerRef={ref}>
      {children({ open: () => setOpen(true), ref })}
      <DialogContent size="lg" closeButton={false} className="overflow-hidden p-0">
        <DialogTitle className="sr-only">{label}</DialogTitle>
        <CommandPaletteNested
          placeholder={placeholder}
          contextTitle={label}
          onSelect={() => setOpen(false)}
          className="max-w-none rounded-none bg-transparent shadow-none ring-0"
        />
      </DialogContent>
    </Dialog>
  );
}

// ==========================================
// TOP ACTIONS
// ==========================================
/**
 * Gives a top-bar button the menu its id calls for: `search` opens the command
 * palette, `notifications` opens the inbox. Any other id returns the button as it is.
 */
export function TopActionMenu({
  id,
  label,
  notifications,
  children,
}: {
  id: string;
  label?: string;
  notifications?: Omit<DashboardNotificationsProps, "children">;
  children: ReactNode;
}) {
  if (id === "notifications") return <DashboardNotifications {...notifications}>{children}</DashboardNotifications>;
  if (id === "search")
    return (
      <DashboardSearch label={label}>
        {({ open, ref }) => (
          <span ref={ref as MutableRefObject<HTMLSpanElement | null>} onClick={open} className="inline-flex rounded-full">
            {children}
          </span>
        )}
      </DashboardSearch>
    );
  return <>{children}</>;
}
