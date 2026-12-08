"use client";

import InviteModal from "./modal-examples/invite";
import RemoveMemberModal from "./modal-examples/remove-member";
import ProjectSettingsModal from "./modal-examples/settings";
import StorageModal from "./modal-examples/storage";
import UpdateModal from "./modal-examples/update";
import UpgradeModal from "./modal-examples/upgrade";

export type ModalExample = "update" | "invite" | "remove" | "settings" | "storage" | "upgrade";

/**
 * Each docs example shows one of the files in ./modal-examples, and its Usage
 * tab is that same file. Edit the example there, not here, so the preview and
 * the code a reader copies cannot drift apart.
 */
const EXAMPLES: Record<ModalExample, React.ComponentType> = {
  update: UpdateModal,
  invite: InviteModal,
  remove: RemoveMemberModal,
  settings: ProjectSettingsModal,
  storage: StorageModal,
  upgrade: UpgradeModal,
};

export default function ModalDemo({ example = "update" }: { example?: ModalExample }) {
  const Example = EXAMPLES[example] ?? UpdateModal;
  return <Example />;
}
