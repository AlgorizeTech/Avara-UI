"use client";

import { DesignComponentsFolder } from "@/components/custom/blocks/DesignComponentsFolder";

export default function DesignComponentsFolderDemo({
  color = "primary",
}: {
  color?: string;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <DesignComponentsFolder color={color} disableLinks={true} />
      </div>
    </div>
  );
}
