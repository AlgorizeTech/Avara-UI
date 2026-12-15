"use client";

import { useRef, useState } from "react";
import {
  type ChartDataPoint,
  getThemeColor,
  numberFormat,
  formatShare,
  clamp,
  useReveal,
  useHold,
  Tooltip,
  ChartCard,
  type ShareItem,
  makeShares,
  allocateUnits,
  LegendList,
  reducedSafe,
  unitRange,
} from "@/components/custom/ui/chart-kit";

const BARCODE_BARS = 60;

function Barcode({
  items,
  active,
  onActive,
  format,
}: {
  items: ShareItem[];
  active: string | null;
  onActive: (key: string | null) => void;
  format: (value: number) => string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { ready, t } = useReveal(ref);
  const shown = useHold(active);
  const keys = allocateUnits(items, BARCODE_BARS);
  const colors = new Map(items.map((item) => [item.key, item.color]));
  const focus = items.find((item) => item.key === shown);
  const range = focus ? unitRange(keys, focus.key) : null;

  return (
    <div ref={ref} className="relative">
      <div className="flex h-16 items-stretch gap-[3px]" role="img" aria-label="Share of visitors by country">
        {keys.map((key, i) => (
          <div
            key={i}
            onPointerEnter={() => onActive(key)}
            onPointerLeave={() => onActive(null)}
            className="flex-1 origin-bottom cursor-pointer rounded-full"
            style={{
              background: colors.get(key),
              transform: ready ? "scaleY(1)" : "scaleY(0.15)",
              opacity: ready ? (active !== null && active !== key ? 0.25 : 1) : 0,
              transition: reducedSafe(t("transform", 800, i * 12), t("opacity", 500, active === null ? i * 12 : 0)),
            }}
          />
        ))}
      </div>
      <Tooltip
        open={active !== null}
        x={range ? `clamp(4.5rem, ${(range.mid / BARCODE_BARS) * 100}%, calc(100% - 4.5rem))` : "50%"}
        y={0}
        place="top"
        title={focus?.label}
        rows={focus ? [{ color: focus.color, label: "", value: format(focus.value) }] : []}
        footer={focus ? { label: "Share", value: formatShare(focus.share) } : null}
      />
    </div>
  );
}

export interface VisitorsByCountryChartProps {
  data?: ChartDataPoint[];
  title?: string;
  caption?: string;
  className?: string;
  colors?: string[];
  color?: string;
  showCodes?: boolean;
  href?: string;
}

export function VisitorsByCountryChart({
  data = [
    { label: "United States", value: 4250, code: "US" },
    { label: "Germany", value: 1820, code: "DE" },
    { label: "United Kingdom", value: 1340, code: "GB" },
    { label: "India", value: 980, code: "IN" },
    { label: "Canada", value: 650, code: "CA" },
    { label: "France", value: 420, code: "FR" },
  ],
  title = "Visitors by country",
  caption = "Today",
  className,
  colors,
  color = "var(--primary)",
  showCodes = true,
  href,
}: VisitorsByCountryChartProps) {
  const [active, setActive] = useState<string | null>(null);
  const items = makeShares(data, getThemeColor(color), colors, true).map((item) =>
    showCodes ? item : { ...item, code: undefined },
  );
  const format = (value: number) => `${numberFormat.format(value)} ${value === 1 ? "visit" : "visits"}`;

  return (
    <ChartCard title={title} caption={caption} href={href} className={className}>
      <Barcode items={items} active={active} onActive={setActive} format={format} />
      <LegendList
        items={items}
        active={active}
        onActive={setActive}
        format={(value) => numberFormat.format(value)}
        showShare
        className="mt-6"
      />
    </ChartCard>
  );
}
