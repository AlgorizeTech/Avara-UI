"use client";

import { createZipBlob } from "./create-zip";

export interface DesignOfficeDownloadOptions {
  color: string;
  isDefaultColor: boolean;
  theme: "light" | "dark";
}

function buildStandaloneDashboardSource(opts: DesignOfficeDownloadOptions): string {
  const customVars = opts.isDefaultColor
    ? `        isDark
          ? "[--do-primary:#fafafa] [--do-primary-fg:#09090b] [--do-primary-hover:#e4e4e7] [--do-pill-from:#2c2c34] [--do-pill-to:#1c1c22]"
          : "[--do-primary:#18181b] [--do-primary-fg:#ffffff] [--do-primary-hover:#27272a] [--do-pill-from:#2c2c30] [--do-pill-to:#09090b]",`
    : `        "[--primary:${opts.color}] [--do-primary:var(--primary)] [--do-primary-fg:#ffffff] [--do-primary-hover:color-mix(in_srgb,var(--primary)_88%,black)] [--do-pill-from:var(--primary)] [--do-pill-to:color-mix(in_srgb,var(--primary)_82%,black)]",`;

  return `"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LogOut, Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";
import data from "./data.json";
import { SidebarSection } from "./sections/SidebarSection";
import { TopbarSection } from "./sections/TopbarSection";
import { KpiCardsSection } from "./sections/KpiCardsSection";
import { ChannelPerformanceSection } from "./sections/ChannelPerformanceSection";
import { AverageSalesSection } from "./sections/AverageSalesSection";
import { RecentActivitySection } from "./sections/RecentActivitySection";
import { TopProductsSection } from "./sections/TopProductsSection";
import { TotalVisitorSection } from "./sections/TotalVisitorSection";
import { ProductsPageView } from "./pages/ProductsPageView";
import { OrdersInvoicesPageView } from "./pages/OrdersInvoicesPageView";
import { SalesAnalyticsPageView } from "./pages/SalesAnalyticsPageView";
import { CustomerInsightsPageView } from "./pages/CustomerInsightsPageView";
import { ReportsPageView } from "./pages/ReportsPageView";
import { TeamMembersPageView } from "./pages/TeamMembersPageView";
import { SettingsPageView } from "./pages/SettingsPageView";
import { HelpCenterPageView } from "./pages/HelpCenterPageView";

const LIGHT_THEME_VARS = {
  colorScheme: "light",
  "--do-bg": "#ffffff",
  "--do-card": "#ffffff",
  "--do-surface": "#f7f7f9",
  "--do-muted": "#f4f4f5",
  "--do-muted-hover": "#fafafa",
  "--do-border": "#ececef",
  "--do-border-subtle": "#f1f1f4",
  "--do-border-strong": "#e4e4e7",
  "--do-text": "#111827",
  "--do-text-secondary": "#3f3f46",
  "--do-text-muted": "#52525b",
  "--do-text-subtle": "#71717a",
  "--do-text-faint": "#9ca3af",
  "--do-tooltip": "#18181b",
  "--do-tooltip-fg": "#ffffff",
  "--do-scrollbar": "#d4d4d8",
  "--do-grid": "#f1f1f4",
  "--do-green-bg": "#e9f9ef",
  "--do-green-text": "#16a34a",
  "--do-red-bg": "#feecec",
  "--do-red-text": "#ef4444",
  "--do-amber-bg": "#fef3c7",
  "--do-amber-text": "#d97706",
  "--do-blue-bg": "#eff6ff",
  "--do-blue-text": "#2563eb",
} as React.CSSProperties;

const DARK_THEME_VARS = {
  colorScheme: "dark",
  "--do-bg": "#09090b",
  "--do-card": "#141417",
  "--do-surface": "#1b1b1f",
  "--do-muted": "#232329",
  "--do-muted-hover": "#1e1e24",
  "--do-border": "#27272a",
  "--do-border-subtle": "#222227",
  "--do-border-strong": "#3f3f46",
  "--do-text": "#fafafa",
  "--do-text-secondary": "#d4d4d8",
  "--do-text-muted": "#a1a1aa",
  "--do-text-subtle": "#a1a1aa",
  "--do-text-faint": "#71717a",
  "--do-tooltip": "#27272a",
  "--do-tooltip-fg": "#fafafa",
  "--do-scrollbar": "#3f3f46",
  "--do-grid": "#27272a",
  "--do-green-bg": "rgba(16, 185, 129, 0.14)",
  "--do-green-text": "#34d399",
  "--do-red-bg": "rgba(239, 68, 68, 0.14)",
  "--do-red-text": "#f87171",
  "--do-amber-bg": "rgba(245, 158, 11, 0.14)",
  "--do-amber-text": "#fbbf24",
  "--do-blue-bg": "rgba(59, 130, 246, 0.14)",
  "--do-blue-text": "#60a5fa",
} as React.CSSProperties;

export function DesignOfficeDashboard() {
  const [theme, setTheme] = useState<"light" | "dark">("${opts.theme}");
  const isDark = theme === "dark";
  const [activeNav, setActiveNav] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState(
    data.topbar.periods[1]?.id ?? "30d",
  );
  const [selectedChannel, setSelectedChannel] = useState(
    data.topbar.channelFilters[0] ?? "All Channels",
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const periodMultiplier =
    data.topbar.periods.find((p) => p.id === selectedPeriod)?.multiplier ?? 1;
  const channelProfile =
    data.topbar.channelProfiles[
      selectedChannel as keyof typeof data.topbar.channelProfiles
    ] ?? data.topbar.channelProfiles["All Channels"];
  const channelMultiplier = channelProfile.multiplier;

  return (
    <div
      data-theme={theme}
      style={isDark ? DARK_THEME_VARS : LIGHT_THEME_VARS}
      className={cn(
        "@container relative flex h-dvh w-full overflow-hidden bg-[var(--do-bg)] text-[color:var(--do-text)] antialiased transition-colors duration-200",
${customVars}
      )}
    >
      {/* Left Navigation Sidebar */}
      <SidebarSection
        activeNav={activeNav}
        onSelectNav={(id) => {
          if (id === "logout") {
            setShowLogoutModal(true);
            return;
          }
          setActiveNav(id);
        }}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-[var(--do-bg)]">
        <TopbarSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedPeriod={selectedPeriod}
          onPeriodChange={setSelectedPeriod}
          selectedChannel={selectedChannel}
          onChannelChange={setSelectedChannel}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="min-h-0 flex-1 space-y-3.5 overflow-y-auto p-3.5 @md:p-4 @4xl:p-5 [scrollbar-width:thin] [scrollbar-color:var(--do-scrollbar)_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[var(--do-scrollbar)]">
          {activeNav === "product" ? (
            <ProductsPageView
              searchQuery={searchQuery}
              periodMultiplier={periodMultiplier * channelMultiplier}
            />
          ) : activeNav === "order" ? (
            <OrdersInvoicesPageView
              searchQuery={searchQuery}
              periodMultiplier={periodMultiplier * channelMultiplier}
            />
          ) : activeNav === "analytics" ? (
            <SalesAnalyticsPageView
              searchQuery={searchQuery}
              periodMultiplier={periodMultiplier * channelMultiplier}
            />
          ) : activeNav === "customer" ? (
            <CustomerInsightsPageView
              searchQuery={searchQuery}
              periodMultiplier={periodMultiplier * channelMultiplier}
            />
          ) : activeNav === "reports" ? (
            <ReportsPageView
              searchQuery={searchQuery}
              periodMultiplier={periodMultiplier * channelMultiplier}
            />
          ) : activeNav === "members" ? (
            <TeamMembersPageView searchQuery={searchQuery} />
          ) : activeNav === "setting" ? (
            <SettingsPageView />
          ) : activeNav === "help" ? (
            <HelpCenterPageView searchQuery={searchQuery} />
          ) : (
            <>
              <KpiCardsSection
                periodMultiplier={periodMultiplier * channelMultiplier}
                searchQuery={searchQuery}
              />

              <div className="grid grid-cols-1 gap-3.5 @3xl:grid-cols-12">
                <div className="flex flex-col gap-3.5 @3xl:col-span-4">
                  <ChannelPerformanceSection selectedChannel={selectedChannel} />
                  <RecentActivitySection searchQuery={searchQuery} />
                </div>

                <div className="flex flex-col gap-3.5 @3xl:col-span-8">
                  <AverageSalesSection channelMultiplier={channelMultiplier} />
                  <div className="grid grid-cols-1 gap-3.5 @xl:grid-cols-2">
                    <TopProductsSection channelMultiplier={channelMultiplier} />
                    <TotalVisitorSection
                      channelMultiplier={channelMultiplier}
                      selectedChannel={selectedChannel}
                    />
                  </div>
                </div>
              </div>
            </>
          )}
        </main>
      </div>

      {/* Built-in Theme Toggle */}
      <button
        type="button"
        onClick={() => setTheme((prev) => (prev === "dark" ? "light" : "dark"))}
        aria-label="Toggle light/dark mode"
        title="Toggle light/dark mode"
        className="fixed bottom-4 right-4 z-40 flex size-9 items-center justify-center rounded-full border border-[color:var(--do-border-strong)] bg-[var(--do-card)] text-[color:var(--do-text)] shadow-lg transition-transform hover:scale-105 cursor-pointer"
      >
        {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
      </button>

      {/* Logout Confirmation Modal */}
      <AnimatePresence>
        {showLogoutModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-50 flex items-center justify-center bg-black/30 p-3 backdrop-blur-[1px]"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-[340px] rounded-2xl border border-[color:var(--do-border-strong)] bg-[var(--do-card)] p-4 shadow-[0_18px_40px_-12px_rgba(16,24,40,0.28)]"
            >
              <div className="flex items-center gap-2.5">
                <span className="flex size-8 items-center justify-center rounded-xl bg-[var(--do-red-bg)] text-[var(--do-red-text)]">
                  <LogOut className="size-4" />
                </span>
                <div>
                  <p className="text-[13px] font-semibold text-[color:var(--do-text)]">
                    Sign out of {data.brand.name}?
                  </p>
                  <p className="text-[10.5px] text-[color:var(--do-text-subtle)]">
                    Signed in as {data.user.email}
                  </p>
                </div>
              </div>
              <div className="mt-4 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowLogoutModal(false)}
                  className="h-8 rounded-lg border border-[color:var(--do-border-strong)] bg-[var(--do-card)] px-3 text-[11px] font-medium text-[color:var(--do-text-muted)] hover:bg-[var(--do-muted)] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setShowLogoutModal(false);
                    setActiveNav("dashboard");
                  }}
                  className="h-8 rounded-lg bg-[var(--do-primary)] px-3 text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
`;
}

export function downloadDesignOfficeProject(
  starterFiles: Record<string, string>,
  opts: DesignOfficeDownloadOptions,
) {
  const projectFiles: Record<string, string> = {
    "package.json": JSON.stringify(
      {
        name: "design-office-dashboard",
        version: "0.1.0",
        private: true,
        scripts: {
          dev: "next dev --turbopack",
          build: "next build",
          start: "next start",
          lint: "eslint .",
        },
        dependencies: {
          clsx: "^2.1.1",
          "lucide-react": "^1.73.0",
          motion: "^13.5.0",
          next: "^16.5.1",
          react: "^19.0.0",
          "react-dom": "^19.0.0",
          "tailwind-merge": "^3.5.0",
        },
        devDependencies: {
          "@tailwindcss/postcss": "^4.1.0",
          "@types/node": "^22.0.0",
          "@types/react": "^19.0.0",
          "@types/react-dom": "^19.0.0",
          tailwindcss: "^4.1.0",
          typescript: "^5.0.0",
        },
      },
      null,
      2,
    ),
    "tsconfig.json": JSON.stringify(
      {
        compilerOptions: {
          target: "ES2017",
          lib: ["dom", "dom.iterable", "esnext"],
          allowJs: true,
          skipLibCheck: true,
          strict: true,
          noEmit: true,
          esModuleInterop: true,
          module: "esnext",
          moduleResolution: "bundler",
          resolveJsonModule: true,
          isolatedModules: true,
          jsx: "preserve",
          incremental: true,
          plugins: [{ name: "next" }],
          paths: { "@/*": ["./src/*"] },
        },
        include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
        exclude: ["node_modules"],
      },
      null,
      2,
    ),
    "next.config.ts": `import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
};

export default nextConfig;
`,
    "postcss.config.mjs": `const config = {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};

export default config;
`,
    "README.md": `# Design Office Dashboard

Standalone Next.js 16 + React 19 + Tailwind CSS v4 starter project for the Design Office dashboard.

## Getting Started

\`\`\`bash
npm install
npm run dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Customize Data

Edit \`src/components/dashboard/data.json\` to update brand info, KPIs, charts, products, orders, team members, settings, and FAQs.
`,
    "src/app/globals.css": `@import "tailwindcss";
`,
    "src/app/layout.tsx": `import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
});

export const metadata: Metadata = {
  title: "Design Office — Marketing & Sales Dashboard",
  description: "Modular Next.js dashboard with Light & Dark themes.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={\`\${inter.variable} \${plusJakartaSans.variable}\`}>
      <body className={inter.className}>{children}</body>
    </html>
  );
}
`,
    "src/app/page.tsx": `import { DesignOfficeDashboard } from "@/components/dashboard/DesignOfficeDashboard";

export default function HomePage() {
  return <DesignOfficeDashboard />;
}
`,
    "src/lib/utils.ts": `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
`,
    "src/components/dashboard/DesignOfficeDashboard.tsx":
      buildStandaloneDashboardSource(opts),
    ...starterFiles,
  };

  const blob = createZipBlob(projectFiles);
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "design-office-dashboard.zip";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
