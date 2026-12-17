import fs from "node:fs";
import path from "node:path";

const DESIGN_OFFICE_DIR = path.join(
  process.cwd(),
  "src/components/site/dashboards/design-office",
);

const INCLUDE_FILES = [
  "data.json",
  "CountUpNumber.tsx",
  "sections/SidebarSection.tsx",
  "sections/TopbarSection.tsx",
  "sections/KpiCardsSection.tsx",
  "sections/ChannelPerformanceSection.tsx",
  "sections/AverageSalesSection.tsx",
  "sections/RecentActivitySection.tsx",
  "sections/TopProductsSection.tsx",
  "sections/TotalVisitorSection.tsx",
  "pages/ProductsPageView.tsx",
  "pages/OrdersInvoicesPageView.tsx",
  "pages/SalesAnalyticsPageView.tsx",
  "pages/CustomerInsightsPageView.tsx",
  "pages/ReportsPageView.tsx",
  "pages/TeamMembersPageView.tsx",
  "pages/SettingsPageView.tsx",
  "pages/HelpCenterPageView.tsx",
];

/**
 * Reads the modular Design Office dashboard files at build/server time so
 * the static docs page can bundle them into a standalone Next.js starter ZIP.
 */
export function getDesignOfficeStarterFiles(): Record<string, string> {
  const result: Record<string, string> = {};
  for (const rel of INCLUDE_FILES) {
    const absPath = path.join(DESIGN_OFFICE_DIR, rel);
    if (fs.existsSync(absPath)) {
      result[`src/components/dashboard/${rel}`] = fs.readFileSync(
        absPath,
        "utf8",
      );
    }
  }
  return result;
}
