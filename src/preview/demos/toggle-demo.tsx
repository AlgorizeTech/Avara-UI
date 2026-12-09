"use client";

import { Toggle } from "@/components/custom/blocks/ToggleBlock";
import { BellIcon, BoldIcon, BookmarkIcon, ItalicIcon, MailIcon, MicIcon, MicOffIcon, ScreenShareIcon, SmartphoneIcon, UnderlineIcon, VideoIcon, VideoOffIcon } from "@/components/custom/ui/animated-icons";
import { BrandMark } from "@/components/custom/ui/brand-marks";
import { useState } from "react";

export default function ToggleDemo({ example = "save" }: { example?: "save" | "call" | "formatting" | "notify" | "tools" | "sizes" | "disabled" }) {
  const [saved, setSaved] = useState(false);
  const [muted, setMuted] = useState(false);
  const [cameraOff, setCameraOff] = useState(false);
  const [sharing, setSharing] = useState(false);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <div className="mx-auto flex w-fit max-w-full items-center justify-center rounded-[1.75rem] bg-card px-4 py-3.5 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] sm:px-6 sm:py-5 dark:ring-border/60">
          {example === "save" && (
            <div className="flex w-full max-w-sm items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">Designing calm interfaces</p>
                <p className="text-xs text-muted-foreground">6 min read</p>
              </div>
              <Toggle pressed={saved} onPressedChange={setSaved}>
                <BookmarkIcon />
                {saved ? "Saved" : "Save"}
              </Toggle>
            </div>
          )}
          {example === "call" && (
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <Toggle variant="solid" pressed={muted} onPressedChange={setMuted}>
                {muted ? <MicOffIcon /> : <MicIcon />}
                {muted ? "Muted" : "Mute"}
              </Toggle>
              <Toggle variant="solid" pressed={cameraOff} onPressedChange={setCameraOff}>
                {cameraOff ? <VideoOffIcon /> : <VideoIcon />}
                {cameraOff ? "Camera off" : "Camera"}
              </Toggle>
              <Toggle pressed={sharing} onPressedChange={setSharing}>
                <ScreenShareIcon />
                {sharing ? "Sharing" : "Share"}
              </Toggle>
            </div>
          )}
          {example === "formatting" && (
            <div className="flex items-center justify-center gap-2">
              <Toggle iconOnly aria-label="Bold" defaultPressed>
                <BoldIcon />
              </Toggle>
              <Toggle iconOnly aria-label="Italic">
                <ItalicIcon />
              </Toggle>
              <Toggle iconOnly aria-label="Underline">
                <UnderlineIcon />
              </Toggle>
            </div>
          )}
          {example === "notify" && (
            <div className="flex w-full max-w-sm flex-col gap-3">
              <p className="text-sm font-medium text-foreground">Notify me by</p>
              <div className="flex flex-wrap gap-2">
                <Toggle indicator defaultPressed>
                  <MailIcon />
                  Email
                </Toggle>
                <Toggle indicator defaultPressed>
                  <BellIcon />
                  Push
                </Toggle>
                <Toggle indicator>
                  <SmartphoneIcon />
                  SMS
                </Toggle>
              </div>
            </div>
          )}
          {example === "tools" && (
            <div className="flex w-full max-w-md flex-col gap-3">
              <p className="text-sm font-medium text-foreground">Connected tools</p>
              <div className="flex flex-wrap gap-2">
                <Toggle variant="solid" indicator defaultPressed>
                  <BrandMark name="react" />
                  React
                </Toggle>
                <Toggle variant="solid" indicator defaultPressed>
                  <BrandMark name="typescript" />
                  TypeScript
                </Toggle>
                <Toggle variant="solid" indicator>
                  <BrandMark name="tailwind" />
                  Tailwind
                </Toggle>
              </div>
            </div>
          )}
          {example === "sizes" && (
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <Toggle size="sm" indicator defaultPressed>
                <BellIcon />
                Small
              </Toggle>
              <Toggle size="md" indicator defaultPressed>
                <BellIcon />
                Medium
              </Toggle>
              <Toggle size="lg" indicator defaultPressed>
                <BellIcon />
                Large
              </Toggle>
            </div>
          )}
          {example === "disabled" && (
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <Toggle indicator disabled defaultPressed>
                <MailIcon />
                Email
              </Toggle>
              <Toggle indicator disabled>
                <SmartphoneIcon />
                SMS
              </Toggle>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
