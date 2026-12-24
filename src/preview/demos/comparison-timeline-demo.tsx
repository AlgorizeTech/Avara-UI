"use client";

import {
  ComparisonTimeline,
  type ComparisonLane,
  type ComparisonOurs,
} from "@/components/custom/blocks/ComparisonTimelineBlock";
import Button from "@/components/custom/blocks/Button";
import {
  CreditCard,
  LayoutDashboard,
  Mail,
  ShieldCheck,
  Timer,
  Users,
  Zap,
} from "lucide-react";

const LANES: ComparisonLane[] = [
  {
    id: "boltkit",
    name: "BoltKit",
    mark: <Zap className="size-full" />,
    steps: [
      {
        id: "admin",
        label: "Admin dashboard",
        description: "One screen to manage your users, content and site settings.",
        note: "Not included",
        icon: LayoutDashboard,
        duration: 50,
      },
      {
        id: "roles",
        label: "Roles and permissions",
        short: "Roles",
        description: "Decide who can see and change what, per team member.",
        note: "Only user and admin, no custom roles",
        icon: ShieldCheck,
        duration: 40,
        coverage: "partial",
      },
      {
        id: "invites",
        label: "Team invites",
        short: "Invites",
        description: "Invite people by email and let them join a workspace.",
        note: "Not included",
        icon: Users,
        duration: 30,
      },
      {
        id: "emails",
        label: "Email editor",
        short: "Emails",
        description: "Edit the emails your product sends without a deploy.",
        note: "Templates live in code",
        icon: Mail,
        duration: 50,
        coverage: "partial",
      },
    ],
  },
  {
    id: "stackly",
    name: "Stackly",
    mark: <CreditCard className="size-full" />,
    steps: [
      {
        id: "roles",
        label: "Roles and permissions",
        short: "Roles",
        description: "Decide who can see and change what, per team member.",
        note: "Only user and admin, no custom roles",
        icon: ShieldCheck,
        duration: 40,
        coverage: "partial",
      },
      {
        id: "invites",
        label: "Team invites",
        short: "Invites",
        description: "Invite people by email and let them join a workspace.",
        note: "Not included",
        icon: Users,
        duration: 30,
      },
      {
        id: "emails",
        label: "Email editor",
        short: "Emails",
        description: "Edit the emails your product sends without a deploy.",
        note: "Templates live in code",
        icon: Mail,
        duration: 50,
        coverage: "partial",
      },
    ],
  },
];

const OURS: ComparisonOurs = {
  name: "Your starter",
  mark: <Timer className="size-full" />,
  label: "Your own product",
  milestones: [
    { at: 0.16, label: "First sign-ups" },
    { at: 0.42, label: "First feedback" },
    { at: 0.72, label: "Features they asked for" },
  ],
};

export default function ComparisonTimelineDemo() {
  return (
    <div className="mx-auto w-full max-w-5xl">
      <div className="h-[760px] overflow-y-auto overflow-x-hidden rounded-[1.75rem] border border-border [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ComparisonTimeline
          lanes={LANES}
          ours={OURS}
          eyebrow="Why choose us"
          title="Same idea, three launch dates."
          highlight="Yours can be this week."
          description="Every block is something you would still build yourself before launch. Scroll to watch where the weeks go, and hover a block to see what it is."
          runway="28rem"
          stageHeight="760px"
          footer={
            <>
              <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
                Hours are rough estimates for one experienced developer at 8 hours a day.
              </p>
              <Button variant="default">Start building</Button>
            </>
          }
        />
      </div>
    </div>
  );
}
