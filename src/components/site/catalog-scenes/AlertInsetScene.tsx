"use client";

import { Alert, AlertAction } from "@/components/custom/blocks/Alerts";

/**
 * The Alert catalog card's scene: four of the inset alerts, the last ones kept
 * short so the stack stays compact. Card-only; the docs demo shows all of them.
 */
export default function AlertInsetScene() {
  return (
    <div className="mx-auto flex h-fit w-full max-w-3xl flex-col gap-3 p-4">
      <Alert
        variant="inset"
        type="neutral"
        title="New features available"
        message="Check out our latest updates including dark mode support and improved accessibility features."
      />
      <Alert
        variant="inset"
        type="info"
        title="Update available"
        message="A new version is available. Refresh to get the latest features and fixes."
        action={
          <>
            <AlertAction appearance="outline">Later</AlertAction>
            <AlertAction>Refresh</AlertAction>
          </>
        }
      />
      <Alert
        variant="inset"
        type="danger"
        title="Unable to connect to server"
        message="We're having connection issues. Please try again."
        action={<AlertAction>Retry</AlertAction>}
      />
      <Alert
        variant="inset"
        type="loading"
        title="Processing your request"
        message="Please wait while we sync your data."
      />
    </div>
  );
}
