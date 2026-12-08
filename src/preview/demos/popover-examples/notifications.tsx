"use client";

import {
  Popover,
  PopoverContent,
  PopoverHeader,
  PopoverItem,
  PopoverList,
  PopoverTabs,
  PopoverTrigger,
} from "@/components/custom/blocks/PopoverBlock";
import { BellIcon } from "@/components/custom/ui/animated-icons";
import { useSwapBlur } from "@/lib/animate";
import { useRef, useState } from "react";

const LOGO = (name: string) => `https://svgl.app/library/${name}.svg`;

type Note = {
  id: string;
  logo: string;
  title: string;
  body: string;
  time: string;
};

const INBOX: Note[] = [
  {
    id: "1",
    logo: LOGO("slack"),
    title: "Daniel mentioned you",
    body: "in #launch: can you review the copy?",
    time: "2m",
  },
  {
    id: "2",
    logo: LOGO("figma"),
    title: "New comment on Onboarding",
    body: "Priya left feedback on frame 4",
    time: "18m",
  },
  {
    id: "3",
    logo: LOGO("linear"),
    title: "AVA-214 moved to Review",
    body: "Assigned to you by Maya",
    time: "1h",
  },
];

const BILLING: Note[] = [
  {
    id: "4",
    logo: LOGO("stripe"),
    title: "Invoice paid",
    body: "Orbit Studio paid $480.00",
    time: "3h",
  },
  {
    id: "5",
    logo: LOGO("stripe"),
    title: "Card expiring",
    body: "Visa ending 4242 expires in 30 days",
    time: "1d",
  },
];

function Logo({ src }: { src: string }) {
  return (
    <span className="grid size-8 place-items-center rounded-full bg-white shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-8px_rgba(0,0,0,0.2)] sm:size-9">
      <img src={src} alt="" className="size-[18px] sm:size-5" />
    </span>
  );
}

const List = ({ notes }: { notes: Note[] }) => (
  <PopoverList data-swap="" className="pt-1">
    {notes.map((n) => (
      <PopoverItem
        key={n.id}
        closeOnSelect={false}
        leading={<Logo src={n.logo} />}
        label={n.title}
        description={n.body}
        trailing={n.time}
      />
    ))}
  </PopoverList>
);

const TABS = [
  { id: "inbox", label: "Inbox" },
  { id: "billing", label: "Billing" },
];

export default function NotificationsPopover() {
  const [tab, setTab] = useState("inbox");
  const body = useRef<HTMLDivElement>(null);
  // The list blurs in each time the tab changes.
  useSwapBlur(body, tab, 0, 1.7);

  return (
    <div className="mx-auto flex min-h-[560px] w-full max-w-xl items-start justify-center p-4 pt-10 sm:p-6 sm:pt-10">
      <Popover>
        <PopoverTrigger className="relative rounded-full">
          <span className="grid size-11 place-items-center rounded-full bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
            <BellIcon className="size-5" />
          </span>
          <span className="absolute right-0.5 top-0.5 flex size-3">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500/40 motion-reduce:animate-none" />
            <span className="relative inline-flex size-3 rounded-full bg-emerald-500 ring-2 ring-card" />
          </span>
        </PopoverTrigger>

        <PopoverContent side="bottom" avoidCollisions={false} align="end" className="w-[21rem]">
          <PopoverHeader title="Notifications" description="3 new today" />
          <div className="px-2 pb-1">
            <PopoverTabs tabs={TABS} value={tab} onValueChange={setTab} />
          </div>
          <div ref={body}>
            <List notes={tab === "inbox" ? INBOX : BILLING} />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
