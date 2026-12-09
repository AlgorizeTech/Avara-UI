import { VerifyBadge } from "@/components/custom/blocks/VerifyBadgeBlock";
import { VerticalTabs } from "@/components/custom/blocks/VerticalTabs";

function Tier({
  name,
  handle,
  note,
  tone,
  label,
}: {
  name: string;
  handle: string;
  note: string;
  tone: "primary" | "gold" | "slate";
  label: string;
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <div className="flex items-center gap-1.5">
          <span className="truncate text-sm font-semibold tracking-tight text-foreground sm:text-base">
            {name}
          </span>
          <VerifyBadge tone={tone} size="md" />
        </div>
        <p className="text-xs text-muted-foreground">{handle}</p>
        <p className="mt-2 max-w-xs text-xs leading-relaxed text-muted-foreground">{note}</p>
      </div>
      <VerifyBadge tone={tone} label={label} size="md" className="self-start" />
    </div>
  );
}

export default function VerificationTiers() {
  return (
    <div className="mx-auto w-full max-w-lg rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-4">
      <VerticalTabs
        variant="pill"
        bare
        contentClassName="p-3 pt-5 shadow-none bg-transparent ring-0 border-transparent sm:p-4"
        tabs={[
          {
            id: "individual",
            label: "Individual",
            content: (
              <Tier
                name="Maya Chen"
                handle="@mayachen"
                tone="primary"
                label="Verified person"
                note="ID checked and email confirmed. For creators, writers and public figures."
              />
            ),
          },
          {
            id: "business",
            label: "Business",
            content: (
              <Tier
                name="Northwind Studio"
                handle="@northwind"
                tone="gold"
                label="Verified business"
                note="Legal entity and domain confirmed. For companies, shops and teams."
              />
            ),
          },
          {
            id: "official",
            label: "Official",
            content: (
              <Tier
                name="City of Portland"
                handle="@portland_gov"
                tone="slate"
                label="Official account"
                note="Confirmed by a public body. For governments and public services."
              />
            ),
          },
        ]}
      />
    </div>
  );
}
