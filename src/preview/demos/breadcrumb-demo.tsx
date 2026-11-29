"use client";

import {
  BreadcrumbBlock,
  BreadcrumbColor,
  BreadcrumbVariant,
} from "@/components/custom/blocks/BreadcrumbBlock";
import {
  FileTextIcon as FileText,
  FolderIcon as Folder,
  HomeIcon as Home,
  SettingsIcon as Settings,
} from "@/components/custom/ui/animated-icons";
import type React from "react";

// Mock Paths
const shortPath = [
  { label: "Home", href: "#", icon: Home },
  { label: "Settings", href: "#", icon: Settings },
  { label: "Profile", href: "#" },
];

const longPath = [
  { label: "Home", href: "#", icon: Home },
  { label: "Dashboard", href: "#" },
  { label: "Projects", href: "#", icon: Folder },
  { label: "Nexus UI Kit", href: "#" },
  { label: "Components", href: "#" },
  { label: "Breadcrumb.tsx", href: "#", icon: FileText },
];

/** Soft stone stage, so the white pill and its shadow read in the preview. */
function Stage({
  wide,
  children,
}: {
  wide?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="w-full p-4 md:p-8">
      <div
        className={`mx-auto w-full ${wide ? "max-w-2xl" : "max-w-md"} rounded-3xl bg-[#F5F5F4] p-4 sm:p-6 md:p-8 dark:bg-transparent`}
      >
        {children}
      </div>
    </div>
  );
}

export default function BreadcrumbDemo({
  variant = "classic",
  color = "primary",
  isLongPath = false,
  maxItems = 4,
  showAll,
}: {
  variant?: BreadcrumbVariant;
  color?: BreadcrumbColor | string;
  isLongPath?: boolean;
  maxItems?: number;
  /** Render-all mode: every visual variant stacked in one frame. */
  showAll?: "variants";
}) {
  const items = isLongPath ? longPath : shortPath;

  if (showAll === "variants") {
    const variants: BreadcrumbVariant[] = [
      "classic",
      "slash",
      "solid",
      "ghost",
    ];

    return (
      <Stage>
        <div className="flex flex-col items-center justify-center gap-8 py-8 text-center">
          {variants.map((v) => (
            <BreadcrumbBlock
              key={v}
              variant={v}
              color={color}
              items={items}
              maxItems={maxItems}
            />
          ))}
        </div>
      </Stage>
    );
  }

  return (
    <Stage wide={isLongPath}>
      <div className="flex items-center justify-center py-8 text-center">
        {/* Key forces re-render so the "expansion" state resets when user changes length */}
        <BreadcrumbBlock
          key={`${variant}-${color}-${isLongPath}-${maxItems}`}
          variant={variant}
          color={color}
          items={items}
          maxItems={maxItems}
        />
      </div>
    </Stage>
  );
}
