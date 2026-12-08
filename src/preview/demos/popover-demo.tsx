"use client";

import AccountPopover from "./popover-examples/account";
import IntegrationsPopover from "./popover-examples/integrations";
import NotificationsPopover from "./popover-examples/notifications";
import PlacementPopover from "./popover-examples/placement";

export type PopoverExample = "account" | "integrations" | "notifications" | "placement";

/**
 * Each docs example shows one of the files in ./popover-examples, and its Usage
 * tab is that same file. Edit the example there, not here, so the preview and
 * the code a reader copies cannot drift apart.
 */
const EXAMPLES: Record<PopoverExample, React.ComponentType> = {
  account: AccountPopover,
  integrations: IntegrationsPopover,
  notifications: NotificationsPopover,
  placement: PlacementPopover,
};

export default function PopoverDemo({ example = "account" }: { example?: PopoverExample }) {
  const Example = EXAMPLES[example] ?? AccountPopover;
  return <Example />;
}
