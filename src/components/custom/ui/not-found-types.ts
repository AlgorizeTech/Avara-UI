import type React from "react";

/** One quick link in the shortcuts list of a not-found design. */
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

/** A page offered by the search design, filed under a category tab. */
export interface NotFoundSuggestion {
  label: string;
  /** One line under the label, usually the path or what the page covers. */
  description?: string;
  href: string;
  /** Becomes a tab. Suggestions without one only show under "All". */
  category?: string;
  icon?: React.ReactNode;
}

/** The props every not-found design shares. */
export interface NotFoundBaseProps extends React.HTMLAttributes<HTMLElement> {
  /** The status code shown large, defaults to "404" */
  code?: string;
  /** Main heading */
  title?: string;
  /** One or two sentences that explain what happened and what to do */
  description?: string;
  /** Primary button */
  primaryAction?: NotFoundAction;
  /** Secondary button */
  secondaryAction?: NotFoundAction;
  /** Accent colour. Leave it out to follow the theme's primary. */
  color?: string;
  /**
   * Component used for every link, so a router can take over. Defaults to a
   * plain `<a>`. Pass `Link` from next/link or react-router.
   */
  linkComponent?: React.ElementType;
}

/** The shortcuts list, read by the designs that have one. */
export interface NotFoundShortcutProps {
  /** Label above the shortcut links */
  shortcutsTitle?: string;
  /** Quick links back into the site */
  shortcuts?: ShortcutItem[];
  /** Hide the shortcuts without losing the list */
  showShortcuts?: boolean;
}
