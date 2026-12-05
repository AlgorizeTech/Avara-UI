"use client";

import ConfirmDialog from "./dialog-examples/confirm";
import InvoiceDialog from "./dialog-examples/invoice";
import SettingsDialog from "./dialog-examples/settings";
import ShareDialog from "./dialog-examples/share";

export type DialogExample = "confirm" | "share" | "settings" | "invoice";

/**
 * Each docs example shows one of the files in ./dialog-examples, and its Usage
 * tab is that same file. Edit the example there, not here, so the preview and
 * the code a reader copies cannot drift apart.
 */
const EXAMPLES: Record<DialogExample, React.ComponentType> = {
  confirm: ConfirmDialog,
  share: ShareDialog,
  settings: SettingsDialog,
  invoice: InvoiceDialog,
};

export default function DialogDemo({ example = "confirm" }: { example?: DialogExample }) {
  const Example = EXAMPLES[example] ?? ConfirmDialog;
  return <Example />;
}
