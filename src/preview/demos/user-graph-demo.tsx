"use client";

import { UserGraph } from "@/components/custom/blocks/UserGraphBlock";

export default function UserGraphDemo({
  color = "primary",
  defaultSelectedTool,
}: {
  color?: string;
  defaultSelectedTool?: string;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <UserGraph color={color} defaultSelectedTool={defaultSelectedTool} />
      </div>
    </div>
  );
}
