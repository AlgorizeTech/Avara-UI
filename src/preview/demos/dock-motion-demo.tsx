"use client";

import { Dock, DockItem } from "@/components/custom/blocks/motion/DockBlock";
import {
  CodeIcon,
  CompassIcon,
  GitBranchIcon,
  HomeIcon,
  MailIcon,
  SettingsIcon,
  SparklesIcon,
  TerminalIcon,
} from "@/components/custom/ui/animated-icons";
import { useState } from "react";

export default function DockMotionDemo({
  activeTab = "home",
  baseSize = 46,
  magnification = 84,
  distance = 135,
  gap = 12,
  containerHeight = 80,
  itemSet = "full",
}: {
  activeTab?: string;
  /** Resting icon size in px. */
  baseSize?: number;
  /** Peak icon size under the cursor, in px. */
  magnification?: number;
  /** How far from the cursor the magnification reaches, in px. */
  distance?: number;
  gap?: number;
  containerHeight?: number;
  /** "compact" renders a four-app dock instead of the full desktop set. */
  itemSet?: "full" | "compact";
}) {
  const [active, setActive] = useState(activeTab);

  const allItems: DockItem[] = [
    {
      id: "home",
      label: "Dashboard",
      icon: <HomeIcon className="w-full h-full" />,
      isActive: active === "home",
      onClick: () => setActive("home"),
    },
    {
      id: "compass",
      label: "Explore",
      icon: <CompassIcon className="w-full h-full" />,
      isActive: active === "compass",
      onClick: () => setActive("compass"),
    },
    {
      id: "mail",
      label: "Messages",
      icon: <MailIcon className="w-full h-full" />,
      badge: 3,
      isActive: active === "mail",
      onClick: () => setActive("mail"),
    },
    {
      id: "terminal",
      label: "Terminal",
      icon: <TerminalIcon className="w-full h-full" />,
      isActive: active === "terminal",
      onClick: () => setActive("terminal"),
    },
    {
      id: "projects",
      label: "Repositories",
      icon: <GitBranchIcon className="w-full h-full" />,
      isActive: active === "projects",
      onClick: () => setActive("projects"),
    },
    {
      id: "ai",
      label: "AI Assistant",
      icon: <SparklesIcon className="w-full h-full" />,
      isActive: active === "ai",
      onClick: () => setActive("ai"),
    },
    {
      id: "code",
      label: "Code",
      icon: <CodeIcon className="w-full h-full" />,
      isActive: active === "code",
      onClick: () => setActive("code"),
    },
    {
      id: "settings",
      label: "Settings",
      icon: <SettingsIcon className="w-full h-full" />,
      isActive: active === "settings",
      onClick: () => setActive("settings"),
    },
  ];

  const sampleItems =
    itemSet === "compact"
      ? allItems.filter((item) =>
          ["home", "mail", "terminal", "settings"].includes(item.id),
        )
      : allItems;

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-2xl p-4 sm:p-6 md:p-8">
        <div className="relative flex min-h-[180px] w-full flex-col items-center justify-end sm:min-h-[246px]">
          <div className="absolute left-0 top-0 text-xs text-muted-foreground">
            Active app:{" "}
            <span className="font-medium text-foreground">{active}</span>
          </div>

          <Dock
            items={sampleItems}
            containerHeight={containerHeight}
            baseSize={baseSize}
            magnification={magnification}
            distance={distance}
            gap={gap}
          />
        </div>
      </div>
    </div>
  );
}
