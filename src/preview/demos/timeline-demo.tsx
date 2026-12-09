"use client";

import {
  TimelineBlock,
  TimelineItemType,
  TimelineLayout,
  TimelineVariant,
} from "@/components/custom/blocks/TimelineBlock";
import {
  CheckCircle2Icon,
  DownloadIcon,
  MapPinIcon,
  PackageIcon,
  RocketIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TruckIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";

const orderEvents: TimelineItemType[] = [
  {
    id: "1",
    title: "Order placed",
    date: "Oct 12, 10:24 AM",
    description: "We have received your order #ORD-4021.",
    icon: PackageIcon,
    status: "completed",
    action: (
      <button
        type="button"
        className="inline-flex h-8 items-center gap-2 rounded-full bg-[#F7F7F6] px-3.5 text-xs font-medium text-foreground transition-colors duration-500 hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70"
      >
        <DownloadIcon className="size-3.5" />
        Receipt
      </button>
    ),
  },
  {
    id: "2",
    title: "Payment processed",
    date: "Oct 12, 10:25 AM",
    description: "Payment successful via Visa ending 4242.",
    icon: CheckCircle2Icon,
    status: "completed",
  },
  {
    id: "3",
    title: "Out for delivery",
    date: "Oct 14, 08:30 AM",
    description: "Your package is on the way.",
    icon: TruckIcon,
    status: "current",
    defaultOpen: true,
    content: (
      <div className="flex flex-col gap-1.5">
        <p className="font-medium">
          The driver is 4 stops away. Expect it between 1:00 PM and 3:00 PM.
        </p>
        <p className="text-xs text-muted-foreground">
          Tracking FX-992184-US · FedEx Express
        </p>
      </div>
    ),
  },
  {
    id: "4",
    title: "Delivered",
    date: "Pending",
    description: "Left at the front porch, with a photo sent to you.",
    icon: MapPinIcon,
    status: "upcoming",
  },
];

const releaseEvents: TimelineItemType[] = [
  {
    id: "1",
    title: "Public beta opens",
    date: "Jan 14",
    description: "Anyone can sign up and invite their team.",
    icon: RocketIcon,
    status: "completed",
  },
  {
    id: "2",
    title: "Realtime sync",
    date: "Mar 3",
    description: "Edits land on every device in under 100 ms.",
    icon: ZapIcon,
    status: "completed",
  },
  {
    id: "3",
    title: "SOC 2 Type II",
    date: "May 21",
    description: "Audit complete, report available on request.",
    icon: ShieldCheckIcon,
    status: "completed",
  },
  {
    id: "4",
    title: "AI summaries",
    date: "In progress",
    description: "Weekly digests written from your team's activity.",
    icon: SparklesIcon,
    status: "current",
    defaultOpen: true,
    content: (
      <p className="font-medium">
        Rolling out to 20% of workspaces this week. Turn it on from Settings,
        then Labs.
      </p>
    ),
  },
  {
    id: "5",
    title: "Public API v2",
    date: "Q4",
    description: "Webhooks, scoped keys and a typed SDK.",
    icon: CheckCircle2Icon,
    status: "upcoming",
  },
];

export default function TimelineDemo({
  variant = "default",
  layout = "left",
  color = "primary",
  animate = true,
  filterable = false,
  expand = "multiple",
  data = "order",
}: {
  variant?: TimelineVariant;
  layout?: TimelineLayout;
  color?: string;
  animate?: boolean;
  filterable?: boolean;
  expand?: "multiple" | "single";
  data?: "order" | "releases";
}) {
  const timeline = (
    <TimelineBlock
      key={`${variant}-${layout}-${color}-${animate}-${data}`}
      items={data === "releases" ? releaseEvents : orderEvents}
      variant={variant}
      layout={layout}
      color={color}
      animate={animate}
      filterable={filterable}
      expand={expand}
    />
  );

  if (variant === "glass") {
    return (
      <div
        className="w-full rounded-2xl bg-cover bg-center p-4 sm:p-10"
        style={{
          backgroundImage:
            'url("https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg")',
        }}
      >
        <div className="mx-auto w-full max-w-2xl">{timeline}</div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div
        className={`mx-auto w-full p-4 sm:p-6 md:p-8 ${layout === "center" ? "max-w-4xl" : "max-w-2xl"}`}
      >
        {timeline}
      </div>
    </div>
  );
}
