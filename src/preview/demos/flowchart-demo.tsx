"use client";

import {
  FlowCanvas,
  Flowchart,
  FlowConnection,
  FlowNode,
} from "@/components/custom/blocks/FlowchartBlock";
import {
  BotIcon,
  CheckCircle2Icon,
  CircleAlertIcon,
  CpuIcon,
  DatabaseIcon,
  LayersIcon,
  TerminalIcon,
  WebhookIcon,
} from "@/components/custom/ui/animated-icons";

export default function FlowchartDemo({
  color: pickedColor = "primary",
  replayKey = 0,
  initialActivePath = "success-path",
  example,
}: {
  color?:
    | "primary"
    | "blue"
    | "indigo"
    | "rose"
    | "emerald"
    | "zinc"
    | "lavender";
  replayKey?: number;
  /** null leaves every route idle until a node is clicked. */
  initialActivePath?: string | null;
  /** "linear" renders the minimal three-node pipeline. "convergence" renders the curved AI agent pipeline. */
  example?: "branching" | "linear" | "convergence";
}) {
  // The flowchart has no lavender palette of its own. Its "primary" palette
  // follows --primary, which the sandbox points at the picked swatch.
  const color = pickedColor === "lavender" ? "primary" : pickedColor;

  if (example === "convergence") {
    const activeRoute =
      initialActivePath === null
        ? null
        : initialActivePath === "success-path"
          ? "agent-exec-path"
          : initialActivePath;

    return (
      <div className="w-full">
        <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
          <Flowchart
            key={`${replayKey}-${color}-${activeRoute}`}
            initialActivePath={activeRoute}
            color={color}
          >
            <FlowCanvas>
              {/* Curved input routes converging into the orchestrator */}
              <FlowConnection
                id="agent-exec-path"
                path="M 270 110 C 305 110, 295 200, 330 200"
              />
              <FlowConnection
                id="agent-eval-path"
                path="M 270 290 C 305 290, 295 200, 330 200"
              />

              {/* Curved output routes diverging to execution & artifacts */}
              <FlowConnection
                id="agent-exec-path"
                path="M 570 200 C 605 200, 595 110, 630 110"
              />
              <FlowConnection
                id="agent-eval-path"
                path="M 570 200 C 605 200, 595 290, 630 290"
              />
            </FlowCanvas>

            {/* Input Layer */}
            <FlowNode
              id="prompt-agent"
              title="Autonomous Agent"
              description="Goal decomposition & reasoning"
              icon={BotIcon}
              connectedPaths={["agent-exec-path"]}
              className="left-[30px] top-[76px]"
            />
            <FlowNode
              id="vector-memory"
              title="Vector Memory"
              description="Hybrid semantic search"
              icon={DatabaseIcon}
              connectedPaths={["agent-eval-path"]}
              className="left-[30px] top-[256px]"
            />

            {/* Central Orchestrator */}
            <FlowNode
              id="orchestrator"
              title="Runtime Coordinator"
              description="Dynamic tool selection loop"
              icon={CpuIcon}
              connectedPaths={["agent-exec-path", "agent-eval-path"]}
              className="left-[330px] top-[166px]"
            />

            {/* Execution & Output Layer */}
            <FlowNode
              id="code-sandbox"
              title="Code Sandbox"
              description="Isolated micro-container"
              icon={TerminalIcon}
              connectedPaths={["agent-exec-path"]}
              className="left-[630px] top-[76px]"
            />
            <FlowNode
              id="artifacts"
              title="Artifact Stream"
              description="Verified real-time components"
              icon={LayersIcon}
              connectedPaths={["agent-eval-path"]}
              className="left-[630px] top-[256px]"
            />
          </Flowchart>
        </div>
      </div>
    );
  }
  if (example === "linear") {
    return (
      <div className="w-full">
        <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
          <Flowchart
            key={`${replayKey}-${color}-linear`}
            initialActivePath={initialActivePath === null ? null : "main-route"}
            color={color}
          >
            <FlowCanvas>
              <FlowConnection id="main-route" path="M 280 200 L 340 200" />
              <FlowConnection id="main-route" path="M 580 200 L 640 200" />
            </FlowCanvas>

            <FlowNode
              id="trigger"
              title="Webhook Trigger"
              description="Inbound secure POST"
              icon={WebhookIcon}
              connectedPaths={["main-route"]}
              className="left-[40px] top-[166px]"
            />
            <FlowNode
              id="compute"
              title="Compute Cluster"
              description="Normalizing JSON data"
              icon={CpuIcon}
              connectedPaths={["main-route"]}
              className="left-[340px] top-[166px]"
            />
            <FlowNode
              id="commit"
              title="Sync Database"
              description="Committed to cluster"
              icon={CheckCircle2Icon}
              connectedPaths={["main-route"]}
              className="left-[640px] top-[166px]"
            />
          </Flowchart>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        <Flowchart
          key={`${replayKey}-${color}-${initialActivePath}`}
          initialActivePath={initialActivePath}
          color={color}
        >
          <FlowCanvas>
            {/* Perfectly mathematically routed right-angle paths matching ports */}
            <FlowConnection
              id="success-path"
              path="M 280 200 L 310 200 L 310 114 L 340 114"
            />
            <FlowConnection id="success-path" path="M 580 114 L 640 114" />

            <FlowConnection
              id="fail-path"
              path="M 280 200 L 310 200 L 310 284 L 340 284"
            />
            <FlowConnection id="fail-path" path="M 580 284 L 640 284" />
          </FlowCanvas>

          {/* Column 1 */}
          <FlowNode
            id="webhook"
            title="Webhook Trigger"
            description="Inbound secure POST"
            icon={WebhookIcon}
            connectedPaths={["success-path", "fail-path"]}
            className="left-[40px] top-[166px]"
          />

          {/* Column 2 */}
          <FlowNode
            id="transform"
            title="Transform Payload"
            description="Normalizing JSON data"
            icon={CpuIcon}
            connectedPaths={["success-path"]}
            className="left-[340px] top-[80px]"
          />
          <FlowNode
            id="error"
            title="Validation Check"
            description="Checking metadata schema"
            icon={TerminalIcon}
            connectedPaths={["fail-path"]}
            className="left-[340px] top-[250px]"
          />

          {/* Column 3 */}
          <FlowNode
            id="success"
            title="Sync Database"
            description="Committed to cluster"
            icon={CheckCircle2Icon}
            connectedPaths={["success-path"]}
            className="left-[640px] top-[80px]"
          />
          <FlowNode
            id="fail"
            title="Dead Letter Queue"
            description="Retrying delivery pool"
            icon={CircleAlertIcon}
            connectedPaths={["fail-path"]}
            className="left-[640px] top-[250px]"
          />
        </Flowchart>
      </div>
    </div>
  );
}
