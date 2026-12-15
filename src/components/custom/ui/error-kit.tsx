"use client";

import type React from "react";
import { useState } from "react";

/** One micro-service line on the error screens that show service health. */
export interface ServiceStatusItem {
  name: string;
  status: "operational" | "degraded" | "outage";
  latency?: string;
}

/** The props every error design shares. Each design adds only what it reads. */
export interface ErrorSectionBaseProps extends React.HTMLAttributes<HTMLElement> {
  /** Main heading. Each design has its own default. */
  title?: string;
  /** Explanatory message. Each design has its own default. */
  description?: string;
  /** Technical error stack or raw message to show in the trace viewer. */
  errorDetails?: string;
  /** Digest or incident ID. */
  errorId?: string;
  /** Called when the user clicks the retry / reboot action. */
  onRetry?: () => void;
  /** Called when the user clicks the home action. */
  onHome?: () => void;
  /** Called when the user clicks the support link. */
  onSupport?: () => void;
}

/** The copy-to-clipboard and retry state every error design shares. */
export function useErrorActions({
  errorId,
  errorDetails,
  onRetry,
}: {
  errorId: string;
  errorDetails?: string;
  onRetry?: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const [retrying, setRetrying] = useState(false);

  const sampleDetails =
    errorDetails ||
    `[KernelRuntimeException]: Minified React error #301
  at renderWithHooksAgain (react-dom.production.min.js:4133:61)
  at updateFunctionComponent (react-dom.production.min.js:5523:21)
  at performUnitOfWork (react-dom.production.min.js:6892:12)
  thread_context: 0x8849bf | origin: avara.ui/runtime
  incident_digest: "${errorId}"`;

  const copyIncidentId = () => {
    if (typeof navigator !== "undefined") {
      navigator.clipboard.writeText(`${errorId}\n${sampleDetails}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleRetry = () => {
    setRetrying(true);
    if (onRetry) {
      onRetry();
    }
    setTimeout(() => setRetrying(false), 1200);
  };

  return { copied, retrying, sampleDetails, copyIncidentId, handleRetry };
}
