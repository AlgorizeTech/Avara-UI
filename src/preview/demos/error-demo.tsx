"use client";

import ErrorTerminalExample from "./error-examples/terminal";
import ErrorUnpluggedExample from "./error-examples/unplugged";
import ErrorStatusBoardExample from "./error-examples/status-board";
import ErrorMaintenanceExample from "./error-examples/maintenance";

export type ErrorDemoVariant = "terminal" | "unplugged" | "status-board" | "maintenance";

/**
 * Each docs example shows one of the files in ./error-examples, and its Usage
 * tab is that same file. Edit the example there, not here, so the preview and
 * the code a reader copies cannot drift apart.
 */
const EXAMPLES: Record<ErrorDemoVariant, React.ComponentType> = {
  terminal: ErrorTerminalExample,
  unplugged: ErrorUnpluggedExample,
  "status-board": ErrorStatusBoardExample,
  maintenance: ErrorMaintenanceExample,
};

export default function ErrorDemo({ variant = "terminal" }: { variant?: ErrorDemoVariant }) {
  const Example = EXAMPLES[variant] ?? ErrorTerminalExample;
  return <Example />;
}
