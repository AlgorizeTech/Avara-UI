/** Vertical placement of a demo in a preview card taller than the demo. */
export type SandboxAlign = "center" | "top" | "bottom";

/** Flex main-axis class for each placement; shared by the inline frame and the sandbox route. */
export const SANDBOX_ALIGN_CLASS: Record<SandboxAlign, string> = {
  center: "justify-center",
  top: "justify-start",
  bottom: "justify-end",
};
