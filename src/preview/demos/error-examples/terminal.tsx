"use client";

import { useEffect } from "react";
import { ErrorTerminal } from "@/components/custom/blocks/ErrorTerminalBlock";

// app/error.tsx: the boundary Next.js shows when a route throws.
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
    <ErrorTerminal
      errorCode="500"
      title="Something broke on our side"
      description="The server hit an unexpected error while loading your orders. Your data is safe, and the details below are what our engineers need to fix it."
      errorDetails={error?.stack}
      errorId={error?.digest ?? "ERR_0x9481FA"}
      onRetry={() => (reset ? reset() : window.location.reload())}
      onHome={() => (window.location.href = "/")}
      onSupport={() => (window.location.href = "mailto:support@acme.com")}
    />
  );
}
