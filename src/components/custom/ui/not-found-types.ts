import type React from "react";

/** One quick link in the shortcuts card of a not-found design. */
export interface ShortcutItem {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
}

/** A primary or secondary button on a not-found design. */
export interface NotFoundAction {
  label: string;
  href?: string;
  onClick?: () => void;
  icon?: React.ReactNode;
}

/** The copy props the not-found designs with a headline share. */
export interface NotFoundBaseProps extends React.HTMLAttributes<HTMLElement> {
  /** Numerical error code, defaults to "404" */
  code?: string;
  /** Floating badge text */
  badge?: string;
  /** Main heading title */
  title?: string;
  /** Explanatory description */
  description?: string;
  /** Primary button action */
  primaryAction?: NotFoundAction;
  /** Secondary button action */
  secondaryAction?: NotFoundAction;
  /** Optional theme accent color string */
  color?: string;
}

/** The shortcuts card, read only by the hyperspace, animated beam and quantum hologram designs. */
export interface NotFoundShortcutProps {
  /** Section heading for shortcut quicklinks */
  shortcutsTitle?: string;
  /** List of shortcut links */
  shortcuts?: ShortcutItem[];
  /** Toggle visibility of shortcut quicklinks card */
  showShortcuts?: boolean;
}

/** The component wall is decoration only: it has no copy, just an accent colour. */
export interface NotFoundWallProps extends React.HTMLAttributes<HTMLElement> {
  /** Optional theme accent color string */
  color?: string;
}
