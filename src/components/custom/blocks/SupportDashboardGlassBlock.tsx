"use client";

import SupportDashboard, {
  type SupportDashboardProps,
} from "./Support-dashboard";

export type {
  SupportColor,
  SupportData,
  SupportLayout,
  Ticket,
  TicketContact,
  TicketMessage,
  TicketSLA,
} from "./Support-dashboard";

export type SupportDashboardGlassProps = Omit<SupportDashboardProps, "variant">;

/** The ticket workspace as a frosted card floating over a photo (`bgImage`). */
export function SupportDashboardGlass(props: SupportDashboardGlassProps) {
  return <SupportDashboard {...props} variant="glass" />;
}

export default SupportDashboardGlass;
