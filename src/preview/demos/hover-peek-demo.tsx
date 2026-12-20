"use client";

import React, { useState, useEffect } from "react";
import {
  HoverPeek,
  DEFAULT_HOVER_PEEK_HIGHLIGHTS,
  DEFAULT_STATEMENT,
} from "@/components/custom/blocks/HoverPeekBlock";
import { resolveAccent, accentStyle } from "@/lib/accent";
import HoverPeekChatExample from "./hover-peek-examples/chat";
import HoverPeekContactExample from "./hover-peek-examples/contact";
import HoverPeekNewsletterExample from "./hover-peek-examples/newsletter";

function DeckDemo({
  themeColor,
  color,
}: {
  themeColor?: string;
  color?: string;
}) {
  const chosen = color || themeColor;
  const isDefault = !chosen || chosen === "primary" || chosen === "default";
  const resolved = resolveAccent(chosen);
  const activeColor = !isDefault
    ? resolved || (chosen?.startsWith("#") ? chosen : chosen)
    : undefined;

  const [isFullscreen, setIsFullscreen] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsFullscreen(document.body.dataset.fullscreen === "true");
    };
    check();
    window.addEventListener("sandbox:fullscreen", check);
    return () => window.removeEventListener("sandbox:fullscreen", check);
  }, []);

  return (
    <div
      style={{
        ...accentStyle(chosen),
        ...(activeColor
          ? ({ "--theme-color": activeColor } as React.CSSProperties)
          : {}),
      }}
      className={
        isFullscreen
          ? "w-full h-screen min-h-screen flex flex-col justify-center items-center rounded-[1.75rem] overflow-hidden bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
          : "w-full h-[680px] sm:h-[700px] flex flex-col justify-center items-center rounded-[1.75rem] overflow-hidden bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
      }
    >
      <HoverPeek
        badge="(Our Philosophy)"
        statement={DEFAULT_STATEMENT}
        highlights={DEFAULT_HOVER_PEEK_HIGHLIGHTS}
        themeColor={activeColor}
        className="w-full h-full min-h-0 py-12 sm:py-16"
      />
    </div>
  );
}

export type HoverPeekExample = "deck" | "newsletter" | "contact" | "chat";

/**
 * "deck" is the original photo stack. The popup examples render the files in
 * ./hover-peek-examples, and their Usage tab is that same file, so the preview
 * and the code a reader copies cannot drift apart. The docs colour picker
 * repoints the theme tokens for them too.
 */
export default function HoverPeekDemo({
  example = "deck",
  themeColor,
  color,
}: {
  example?: HoverPeekExample;
  themeColor?: string;
  color?: string;
}) {
  if (example === "deck") return <DeckDemo themeColor={themeColor} color={color} />;
  const Example = {
    newsletter: HoverPeekNewsletterExample,
    contact: HoverPeekContactExample,
    chat: HoverPeekChatExample,
  }[example];
  return (
    <div style={accentStyle(color || themeColor)} className="w-full">
      <Example />
    </div>
  );
}
