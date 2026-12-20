"use client";

import { ErrorStatusBoard } from "@/components/custom/blocks/ErrorStatusBoardBlock";

// A 503 page for a platform that publishes its own incident status.
export default function IncidentPage() {
  return (
    <ErrorStatusBoard
      errorId="INC-2048"
      title="Payments are having trouble"
      description="A database failover did not complete. A fix is rolling out, and checkout may be slow or fail until it finishes."
      services={[
        { name: "Web app", status: "operational", latency: "84 ms" },
        { name: "Public API", status: "operational", latency: "121 ms" },
        { name: "Payments", status: "outage", latency: "timeout" },
        { name: "Notifications", status: "degraded", latency: "1.8 s" },
      ]}
      updates={[
        { time: "09:12", label: "Investigating elevated error rates on Payments", state: "done" },
        { time: "09:31", label: "Cause identified: a database failover did not complete", state: "done" },
        { time: "09:48", label: "Fix is rolling out to all regions", state: "current" },
        { time: "10:15", label: "Monitoring recovery, then we will close the incident", state: "next" },
      ]}
      onRetry={() => window.location.reload()}
      onHome={() => (window.location.href = "/")}
      onSupport={() => (window.location.href = "/status/subscribe")}
    />
  );
}
