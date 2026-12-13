"use client";

import AIChatWorkspace, {
  type WorkspaceColor,
  type WorkspaceEffortLevel,
  type WorkspaceMessage,
  type WorkspacePlan,
} from "@/components/custom/blocks/AiChatWorkspace";

const sampleChatHistory = [
  { id: 1, title: "Rewrite onboarding emails in a warmer tone", date: "Today" },
  { id: 2, title: "Plan a two-week launch checklist", date: "Today" },
  { id: 3, title: "Compare three pricing page layouts", date: "Today" },
  { id: 4, title: "Explain OAuth to a new teammate", date: "Yesterday" },
  { id: 5, title: "Draft release notes for v2.4", date: "Yesterday" },
  { id: 6, title: "Summarize last quarter's support tickets", date: "Yesterday" },
  { id: 7, title: "Outline a talk on design systems", date: "Yesterday" },
  { id: 8, title: "Name ideas for a budgeting app", date: "Last week" },
  { id: 9, title: "Review a SQL migration for risks", date: "Last week" },
  { id: 10, title: "Cover letter for a product design role", date: "Last week" },
];

// A thread long enough for the timeline rail to be worth using.
const timelineThread: WorkspaceMessage[] = [
  { id: "t1", role: "user", time: "9:02 AM", content: "Our onboarding emails read like a legal notice. Can you make them warmer?" },
  { id: "t2", role: "ai", time: "9:02 AM", content: "Happy to. Send me the current welcome email and tell me who it goes to, and I will rewrite it in a friendlier voice." },
  { id: "t3", role: "user", time: "9:04 AM", content: "It goes to new team admins. Here it is: 'Your account has been provisioned. Please complete the required setup steps.'" },
  { id: "t4", role: "ai", time: "9:04 AM", content: "Here is a warmer version:\n\n**Subject:** Welcome aboard, your workspace is ready\n\nHi there, we set up your workspace so you can start inviting people. Three quick steps and you are done." },
  { id: "t5", role: "user", time: "9:06 AM", content: "Nice. Can the second email, the one on day three, nudge them to invite a teammate?" },
  { id: "t6", role: "ai", time: "9:06 AM", content: "Sure. On day three people have usually looked around, so the nudge works best as one clear ask: invite one teammate, with a link straight to the invite screen." },
  { id: "t7", role: "user", time: "9:09 AM", content: "Shorter subject lines please, under 40 characters." },
  { id: "t8", role: "ai", time: "9:09 AM", content: "Subject lines under 40 characters:\n\n- Welcome aboard\n- Invite your first teammate\n- Your week one checklist" },
  { id: "t9", role: "user", time: "9:12 AM", content: "Last one: a re-engagement email for admins who have not logged in for two weeks." },
  { id: "t10", role: "ai", time: "9:12 AM", content: "Here is a gentle re-engagement email. It leads with what changed since they left, then offers one button back into the workspace, and no guilt." },
];

export default function AIChatWorkspaceDemo({
  color = "primary",
  defaultEffort = "medium",
  defaultPlan = "free",
  timeline = false,
}: {
  color?: WorkspaceColor;
  defaultEffort?: WorkspaceEffortLevel;
  defaultPlan?: WorkspacePlan;
  timeline?: boolean;
}) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full">
      <AIChatWorkspace
        key={`${color}-${defaultEffort}-${defaultPlan}-${timeline}`}
        color={color}
        defaultEffort={defaultEffort}
        defaultPlan={defaultPlan}
        // Start below the paid tiers so picking Pro or Ultra plays its flourish.
        defaultModelId="core"
        chatHistory={sampleChatHistory}
        timeline={timeline}
        defaultThreadId={timeline ? 1 : undefined}
        messagesByThread={timeline ? { 1: timelineThread } : undefined}
        user={{
          name: "Maya Chen",
          email: "maya.chen@example.com",
          avatarUrl:
            "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=96&h=96&fit=crop&crop=faces",
        }}
      />
      </div>
    </div>
  );
}
