"use client";

import {
  CalendarColor,
  CalendarDashboard,
  CalendarNoteSeed,
  CalendarVariant,
} from "@/components/custom/blocks/Calendar";
import { cn } from "@/lib/utils";

const now = new Date();
const currentYear = now.getFullYear();
const currentMonth = now.getMonth() + 1;

const DEMO_EVENTS: Record<string, string[]> = {
  [`${currentYear}-${currentMonth}-2`]: ["pentest", "kickoff"],
  [`${currentYear}-${currentMonth}-10`]: ["pentest", "kickoff"],
  [`${currentYear}-${currentMonth}-15`]: ["pentest", "kickoff", "pentest", "kickoff"],
  [`${currentYear}-${currentMonth}-24`]: ["kickoff", "pentest"],
};

const DEMO_NOTES: Record<string, CalendarNoteSeed[]> = {
  [`${currentYear}-${currentMonth}-2`]: [
    {
      title: "Scope the audit",
      description: "Confirm the in-scope hosts with the client and collect the VPN credentials.",
      time: "10:00",
      type: "important",
    },
  ],
  [`${currentYear}-${currentMonth}-10`]: [
    {
      title: "Kick-off agenda",
      description: "Introductions, timeline, reporting cadence and escalation contacts.",
      time: "09:30",
      type: "reminder",
    },
    {
      title: "Send the NDA",
      description: "Legal needs the signed copy before the call.",
      time: "11:00",
      type: "urgent",
    },
    { title: "Book the demo room", time: "15:30" },
  ],
  [`${currentYear}-${currentMonth}-15`]: [
    {
      title: "Findings review",
      description: "Walk through the critical issues first, then the medium ones.",
      time: "14:00",
      type: "idea",
    },
  ],
  [`${currentYear}-${currentMonth}-24`]: [
    {
      title: "Retest window",
      description: "Retest the fixed issues and update the report before sign-off.",
      time: "16:30",
      type: "followup",
    },
  ],
};

const PHOTO =
  'url("https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg")';

export default function CalendarDemo({
  variant = "default",
  color = "primary",
  showEvents = true,
  showNotes = false,
  mockEvents = DEMO_EVENTS,
  mockNotes = DEMO_NOTES,
}: {
  variant?: CalendarVariant;
  color?: CalendarColor | string;
  showEvents?: boolean;
  showNotes?: boolean;
  /** Override the seeded events — pass {} for the empty state. */
  mockEvents?: Record<string, string[]>;
  /** Override the seeded notes — pass {} for the empty state. */
  mockNotes?: Record<string, CalendarNoteSeed[]>;
}) {
  const isGlass = variant === "glass" || variant === "liquid-glass";

  // `key` re-seeds the calendar when the theme changes, so state never goes stale.
  const calendar = (
    <CalendarDashboard
      key={`${variant}-${color}`}
      variant={variant}
      color={color}
      showEvents={showEvents}
      showNotes={showNotes}
      mockEvents={mockEvents}
      mockNotes={mockNotes}
    />
  );

  // Glass sits on a photograph that bleeds to the edges of the frame.
  if (isGlass) {
    return (
      <div className="relative -mx-4 -my-6 flex w-[calc(100%+2rem)] min-w-[calc(100%+2rem)] max-w-none items-center justify-center overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 z-0 h-full w-full bg-cover bg-center"
          style={{ backgroundImage: PHOTO }}
        />
        <div className="pointer-events-none absolute inset-0 z-0 bg-black/25" />
        <div className="relative z-10 w-full p-4 sm:p-8">{calendar}</div>
      </div>
    );
  }

  // The default card is white and lit by a shadow, so it sits on the soft stone
  // stage (transparent in dark mode). Minimal has no surface of its own: no stage.
  return (
    <div className="w-full">
      <div
        className={cn(
          "mx-auto w-full",
          variant === "default" &&
            "rounded-3xl bg-[#F5F5F4] p-4 sm:p-6 md:p-8 dark:bg-transparent",
        )}
      >
        {calendar}
      </div>
    </div>
  );
}
