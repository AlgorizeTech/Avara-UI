"use client";

import {
  CashCalendar,
  type CashEntry,
  type CashEntryType,
  type CashUser,
} from "@/components/custom/blocks/CashCalendar";

const FACE = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/";

// Faces from the Avatar Stack demo; customers without a photo show as initials.
const USERS: CashUser[] = [
  { name: "Cobalt Freight", avatar: `${FACE}v1790145142/pexels-photo-2043590-1790145143488.jpg` },
  { name: "Kestrel Foods", avatar: `${FACE}v1790145139/pexels-photo-1036623-1790145143487.jpg` },
  { name: "Halcyon Studio", avatar: `${FACE}v1790145139/pexels-photo-3775534-1790145143488.jpg` },
  { name: "Marlow & Sons", avatar: `${FACE}v1790082180/pexels-photo-1520760-1790082180553.jpg` },
  { name: "Brightwater Co", avatar: `${FACE}v1790145141/pexels-photo-6311475-1790145143489.jpg` },
  { name: "Juniper Dental", avatar: `${FACE}v1790145139/pexels-photo-1587009-1790145143488.jpg` },
  { name: "Northwind Retail" },
  { name: "Ardent Labs" },
  { name: "Harbor & Pine" },
  { name: "Orchid Interiors" },
  { name: "Linden Works" },
  { name: "Quartz Logistics" },
];

const avatarOf = (name: string) => USERS.find((u) => u.name === name)?.avatar;

const now = new Date();
const year = now.getFullYear();
const month = now.getMonth();
const pad = (n: number) => String(n).padStart(2, "0");

// [day of the month, type, customer, amount, note?]
const SEED: [number, CashEntryType, string, number, string?][] = [
  [1, "sales", "Halcyon Studio", 4200, "Invoice paid"],
  [2, "sales", "Kestrel Foods", 6000, "Repeat order"],
  [3, "sales", "Northwind Retail", 3100],
  [5, "due", "Cobalt Freight", 5800, "Net 30"],
  [6, "sales", "Ardent Labs", 2400],
  [8, "sales", "Harbor & Pine", 11200, "Spring order"],
  [8, "due", "Juniper Dental", 3600, "Net 15"],
  [9, "due", "Juniper Dental", 6400, "Net 30"],
  [10, "sales", "Brightwater Co", 9800, "Final payment"],
  [10, "due", "Ardent Labs", 5200, "Net 15"],
  [10, "due", "Orchid Interiors", 3900],
  [11, "due", "Kestrel Foods", 13500, "Pallet 3 of 3"],
  [13, "due", "Halcyon Studio", 2800],
  [14, "due", "Marlow & Sons", 7200],
  [15, "sales", "Cobalt Freight", 22000, "Year-end payment"],
  [15, "sales", "Kestrel Foods", 14800, "Pallet 3 of 3"],
  [15, "due", "Halcyon Studio", 8200, "Promised by email"],
  [15, "due", "Marlow & Sons", 5000, "Net 30"],
  [15, "due", "Brightwater Co", 2000],
  [16, "due", "Juniper Dental", 10400],
  [17, "due", "Northwind Retail", 5900],
  [18, "due", "Brightwater Co", 18900, "Net 45"],
  [18, "due", "Orchid Interiors", 3700],
  [21, "due", "Ardent Labs", 4100],
  [22, "due", "Harbor & Pine", 2300],
  [23, "due", "Cobalt Freight", 5200],
  [24, "due", "Kestrel Foods", 3400],
  [25, "due", "Juniper Dental", 7600, "Net 30"],
  [28, "due", "Halcyon Studio", 8700],
  [29, "due", "Northwind Retail", 12500],
  [30, "due", "Brightwater Co", 9200],
];

/** Built from today's month so the demo is never empty, whenever it is opened. */
const DEMO_ENTRIES: CashEntry[] = SEED.filter(
  ([day]) => day <= new Date(year, month + 1, 0).getDate(),
).map(([day, type, party, amount, note], i) => ({
  id: `seed-${i}`,
  date: `${year}-${pad(month + 1)}-${pad(day)}`,
  type,
  party,
  amount,
  note,
  avatar: avatarOf(party),
}));

export default function CashCalendarDemo({
  currency = "USD",
  weekStartsOn = 1,
  color = "primary",
}: {
  currency?: string;
  weekStartsOn?: 0 | 1;
  /** The docs colour picker. "primary" is its Default, which the calendar shows as the theme primary. */
  color?: string;
}) {
  // The cards are white and lit by a shadow, so they sit on the soft stone stage
  // (transparent in dark mode).
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-full">
        <CashCalendar
          key={`${currency}-${weekStartsOn}`}
          currency={currency}
          weekStartsOn={weekStartsOn}
          color={color}
          users={USERS}
          defaultEntries={DEMO_ENTRIES}
        />
      </div>
    </div>
  );
}
