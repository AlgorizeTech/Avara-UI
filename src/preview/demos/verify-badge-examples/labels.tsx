import { VerifyBadge } from "@/components/custom/blocks/VerifyBadgeBlock";

const listings = [
  {
    name: "Northwind Studio",
    note: "Brand and product design, 214 projects",
    badge: <VerifyBadge label="Verified seller" variant="soft" className="self-start" />,
  },
  {
    name: "Kite & Co. Ceramics",
    note: "Handmade tableware, ships in 2 days",
    badge: <VerifyBadge label="Verified maker" variant="well" className="self-start" />,
  },
  {
    name: "Halden Labs",
    note: "Hardware sensors for smart homes",
    badge: <VerifyBadge label="Verified business" variant="solid" tone="emerald" className="self-start" />,
  },
] as const;

export default function VerifiedLabels() {
  return (
    <div className="mx-auto w-full max-w-lg rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      <p className="px-3 pb-1 pt-3 text-xs text-muted-foreground sm:px-4">
        Trusted sellers · 3
      </p>
      {listings.map((item) => (
        <div
          key={item.name}
          className="flex flex-col gap-2 rounded-2xl px-3 py-2.5 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted/50 sm:flex-row sm:items-center sm:justify-between sm:px-4"
        >
          <div className="min-w-0">
            <p className="truncate text-sm font-medium text-foreground">{item.name}</p>
            <p className="truncate text-xs text-muted-foreground">{item.note}</p>
          </div>
          {item.badge}
        </div>
      ))}
    </div>
  );
}
