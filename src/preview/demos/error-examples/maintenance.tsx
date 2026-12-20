"use client";

import { ErrorMaintenance } from "@/components/custom/blocks/ErrorMaintenanceBlock";

// A maintenance page: set resumeAt to the end of your window.
const BACK_AT = Date.now() + 47 * 60_000;

export default function MaintenancePage() {
  return (
    <ErrorMaintenance
      errorCode="503"
      title="We're upgrading, back shortly"
      description="We're moving to faster infrastructure. Your work is saved, and the app comes back by itself when we finish."
      resumeAt={BACK_AT}
      onNotify={async (email) => {
        await fetch("/api/notify", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        });
      }}
    />
  );
}
