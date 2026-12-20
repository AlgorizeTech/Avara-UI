"use client";

import { useEffect } from "react";
import { ErrorUnplugged } from "@/components/custom/blocks/ErrorUnpluggedBlock";

// app/global-error.tsx style fallback for a consumer app.
export default function ErrorPage({
  error,
  reset,
}: {
  error?: Error & { digest?: string };
  reset?: () => void;
}) {
  useEffect(() => {
    if (error) console.error(error);
  }, [error]);

  return (
    <ErrorUnplugged
      errorCode="500"
      title="We lost the connection"
      description="Something unplugged on our end while loading your trips. Nothing you did caused it, and nothing was lost. Give it another go."
      errorId={error?.digest ?? "ERR_0x9481FA"}
      onRetry={() => (reset ? reset() : window.location.reload())}
      onHome={() => (window.location.href = "/")}
      onSupport={() => (window.location.href = "mailto:help@acme.com")}
    />
  );
}
