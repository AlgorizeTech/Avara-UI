"use client";

import {
  DataMaps,
  type DataMapsMetric,
  type DataPoint,
} from "@/components/custom/blocks/DataMapsBlock";

const metrics = (customersColor: string): DataMapsMetric[] => [
  { id: "customers", label: "Customers", color: customersColor, format: (n) => `${n}K customers` },
  { id: "offices", label: "Offices", color: "#10b981", format: (n) => `${n} people` },
  { id: "partners", label: "Partners", color: "#f59e0b", format: (n) => `${n} partners` },
];

// Each country only carries the filters it belongs to, so every filter lights up
// a different set of countries.
const SAMPLE_DATA: DataPoint[] = [
  { id: "USA", name: "United States", values: { customers: 38, offices: 420 }, trends: { customers: "up", offices: "up" } },
  { id: "GBR", name: "United Kingdom", values: { customers: 12, offices: 130 }, trends: { customers: "down", offices: "up" } },
  { id: "DEU", name: "Germany", values: { customers: 15, offices: 85 }, trends: { customers: "up", offices: "up" } },
  { id: "FRA", name: "France", values: { customers: 9, partners: 14 }, trends: { customers: "up", partners: "up" } },
  { id: "CAN", name: "Canada", values: { customers: 7, offices: 25 }, trends: { customers: "up", offices: "up" } },
  { id: "BRA", name: "Brazil", values: { customers: 11, offices: 55 }, trends: { customers: "up", offices: "down" } },
  { id: "IND", name: "India", values: { customers: 22, offices: 260 }, trends: { customers: "up", offices: "up" } },
  { id: "JPN", name: "Japan", values: { customers: 10, offices: 40 }, trends: { customers: "down", offices: "down" } },
  { id: "AUS", name: "Australia", values: { customers: 6, offices: 30 }, trends: { customers: "up", offices: "up" } },
  { id: "MEX", name: "Mexico", values: { customers: 5, partners: 11 }, trends: { customers: "up", partners: "up" } },
  { id: "ESP", name: "Spain", values: { customers: 6, partners: 9 }, trends: { customers: "down", partners: "up" } },
  { id: "ITA", name: "Italy", values: { customers: 5, partners: 8 }, trends: { customers: "up", partners: "down" } },
  { id: "ZAF", name: "South Africa", values: { customers: 3, partners: 6 }, trends: { customers: "up", partners: "up" } },
  { id: "NGA", name: "Nigeria", values: { partners: 4 }, trends: { partners: "up" } },
  { id: "KOR", name: "South Korea", values: { partners: 12 }, trends: { partners: "up" } },
  { id: "TUR", name: "Turkey", values: { partners: 5 }, trends: { partners: "down" } },
];

// Convert semantic color to actual hex for the map highlight if needed
const getHexForColor = (c: string) => {
  if (c.startsWith("#")) return c;
  if (c === "primary" || c === "default") return "#6366f1";
  const colors: Record<string, string> = {
    primary: "var(--primary)",
    default: "var(--primary)",
    blue: "#2563eb",
    emerald: "#10b981",
    lavender: "#9b8afb",
    rose: "#e11d48",
    violet: "#7c3aed",
  };
  return colors[c] || "var(--primary)";
};

export default function DataMapsDemo({
  variant = "fill",
  color = "primary",
  zoomable = false,
  mapId,
}: {
  variant?: "fill" | "dots";
  color?: string;
  zoomable?: boolean;
  mapId?: string;
}) {
  return (
    <div className="w-full p-4 sm:p-6 md:p-8">
      <div className="h-[500px] w-full">
        <DataMaps
          variant={variant}
          zoomable={zoomable}
          scrollWheelZoom={zoomable}
          dataPoints={SAMPLE_DATA}
          metrics={metrics(getHexForColor(color))}
          zoom={2}
          center={[30, 0]}
          mapId={mapId}
        />
      </div>
    </div>
  );
}
