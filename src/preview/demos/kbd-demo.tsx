"use client";

import { Kbd, Shortcut, ShortcutList } from "@/components/custom/blocks/KbdBlock";

export default function KbdDemo({
  example = "shortcut",
}: {
  example?: "shortcut" | "text" | "sizes" | "live" | "inline" | "sheet" | "key";
}) {
  if (example === "key") {
    return (
      <div className="w-full">
        <div className="mx-auto flex w-full max-w-xl items-center justify-center gap-3 p-4 sm:p-6 md:p-8">
          <Kbd icon="command" />
          <Kbd icon="shift" />
          <Kbd icon="tab" />
          <Kbd icon="enter" />
          <Kbd>K</Kbd>
          <Kbd>Esc</Kbd>
        </div>
      </div>
    );
  }

  if (example === "text") {
    return (
      <div className="w-full">
        <div className="mx-auto flex w-full max-w-xl flex-wrap items-center justify-center gap-x-8 gap-y-4 p-4 sm:p-6 md:p-8">
          <Shortcut keys="mod+k" legend="text" size="lg" />
          <Shortcut keys="mod+shift+enter" legend="text" size="lg" />
        </div>
      </div>
    );
  }

  if (example === "sizes") {
    return (
      <div className="w-full">
        <div className="mx-auto flex w-full max-w-xl flex-wrap items-center justify-center gap-x-8 gap-y-4 p-4 sm:p-6 md:p-8">
          <Shortcut keys="mod+shift+p" size="sm" />
          <Shortcut keys="mod+shift+p" size="md" />
          <Shortcut keys="mod+shift+p" size="lg" />
        </div>
      </div>
    );
  }

  if (example === "live") {
    return (
      <div className="w-full">
        <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-4 p-4 sm:p-6 md:p-8">
          <Shortcut keys="mod+shift+k" size="lg" listen />
          <p className="text-center text-xs text-muted-foreground sm:text-sm">
            Hold the keys on your keyboard.
          </p>
        </div>
      </div>
    );
  }

  if (example === "inline") {
    return (
      <div className="w-full">
        <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
          <p className="text-center text-sm leading-8 text-foreground/80">
            Press <Shortcut keys="mod+k" size="sm" /> to search, or{" "}
            <Shortcut keys="esc" size="sm" /> to close.
          </p>
        </div>
      </div>
    );
  }

  if (example === "sheet") {
    return (
      <div className="w-full">
        <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
          <ShortcutList
            title="Editor shortcuts"
            items={[
              { label: "Command palette", keys: "mod+k" },
              { label: "Quick open", keys: "mod+p" },
              { label: "Toggle sidebar", keys: "mod+b" },
              { label: "Find in files", keys: "mod+shift+f" },
              { label: "Close tab", keys: "mod+w" },
              { label: "Dismiss", keys: "esc" },
            ]}
          />
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-xl items-center justify-center p-4 sm:p-6 md:p-8">
        <Shortcut keys="mod+k" size="lg" />
      </div>
    </div>
  );
}
