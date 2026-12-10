"use client";

import { UserOrgGraph } from "@/components/custom/blocks/UserOrgGraphBlock";

export default function UserOrgGraphDemo({
  color = "primary",
  folded,
}: {
  color?: string;
  /** Starts two teams folded away, with a third person selected. */
  folded?: boolean;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        <UserOrgGraph
          color={color}
          {...(folded ? { defaultCollapsedIds: ["marcus", "priya"], defaultSelectedId: "nora" } : {})}
        />
      </div>
    </div>
  );
}
