"use client";

import Inbox from "./resizable-examples/inbox";
import Workspace from "./resizable-examples/workspace";
import Dashboard from "./resizable-examples/dashboard";
import Notes from "./resizable-examples/notes";

/**
 * Each docs example shows one of the files in ./resizable-examples, and its
 * Usage tab is that same file. Edit the example there, not here.
 */
const EXAMPLES = {
  inbox: Inbox,
  workspace: Workspace,
  dashboard: Dashboard,
  notes: Notes,
};

export default function ResizableDemo({
  example = "inbox",
}: {
  example?: keyof typeof EXAMPLES;
}) {
  const Example = EXAMPLES[example] ?? Inbox;
  return <Example />;
}
