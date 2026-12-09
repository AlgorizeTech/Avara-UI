import { VerifyBadge } from "@/components/custom/blocks/VerifyBadgeBlock";

const rows = [
  { size: "sm", text: "text-xs", name: "Comment author", note: "14 px, beside small text" },
  { size: "md", text: "text-sm", name: "Feed and list rows", note: "16 px, the default" },
  { size: "lg", text: "text-base", name: "Card and profile titles", note: "20 px" },
  { size: "xl", text: "text-lg sm:text-xl", name: "Profile page header", note: "24 px, 28 px on desktop" },
] as const;

export default function BadgeSizes() {
  return (
    <div className="mx-auto w-full max-w-md rounded-[1.75rem] bg-card p-2 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
      {rows.map((row) => (
        <div
          key={row.size}
          className="flex items-center justify-between gap-3 rounded-2xl px-3 py-3 sm:px-4"
        >
          <div className="flex min-w-0 items-center gap-2">
            <span className={`${row.text} truncate font-semibold tracking-tight text-foreground`}>
              {row.name}
            </span>
            <VerifyBadge size={row.size} />
          </div>
          <span className="shrink-0 text-[11px] text-muted-foreground sm:text-xs">
            {row.note}
          </span>
        </div>
      ))}
    </div>
  );
}
