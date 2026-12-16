"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { LogOut } from "lucide-react";
import { inter, plusJakartaSans } from "@/assets/fonts";
import { cn } from "@/lib/utils";
import {
  TemplatePage,
  type TemplatePreviewTab,
} from "@/components/site/TemplatePage";
import { downloadDesignOfficeProject } from "@/lib/build-design-office-zip";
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

function DesignOfficeDashboardPreview({
  theme = "light",
}: {
  theme?: "light" | "dark";
}) {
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
        "@container relative flex h-[min(820px,84dvh)] min-h-[560px] [[role=dialog]_&]:h-[calc(100dvh-49px)] w-full overflow-hidden bg-[var(--do-bg)] text-[color:var(--do-text)] antialiased transition-colors duration-200",
        isDark
          ? "[--do-primary:#fafafa] [--do-primary-fg:#09090b] [--do-primary-hover:#e4e4e7] [--do-pill-from:#2c2c34] [--do-pill-to:#1c1c22]"
          : "[--do-primary:#18181b] [--do-primary-fg:#ffffff] [--do-primary-hover:#27272a] [--do-pill-from:#2c2c30] [--do-pill-to:#09090b]",
        "[[data-color-mode='custom']_&]:[--do-primary:var(--primary)]",
        "[[data-color-mode='custom']_&]:[--do-primary-fg:#ffffff]",
        "[[data-color-mode='custom']_&]:[--do-primary-hover:color-mix(in_srgb,var(--primary)_88%,black)]",
        "[[data-color-mode='custom']_&]:[--do-pill-from:var(--primary)]",
        "[[data-color-mode='custom']_&]:[--do-pill-to:color-mix(in_srgb,var(--primary)_82%,black)]",
        inter.className,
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
              {/* 4-Column KPI Summary Row */}
              <KpiCardsSection
                periodMultiplier={periodMultiplier * channelMultiplier}
                searchQuery={searchQuery}
              />

              {/* Lower Asymmetric Grid */}
              <div className="grid grid-cols-1 gap-3.5 @3xl:grid-cols-12">
                {/* Left Column: Channel Performance + Recent Activity */}
                <div className="flex flex-col gap-3.5 @3xl:col-span-4">
                  <ChannelPerformanceSection selectedChannel={selectedChannel} />
                  <RecentActivitySection searchQuery={searchQuery} />
                </div>

                {/* Right Column: Average Sales + Top 3 Product / Total Visitor */}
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
                <span className="flex size-8 items-center justify-center rounded-xl bg-[var(--do-red-bg)] text-[color:var(--do-red-text)]">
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

const DESIGN_OFFICE_PAGES: TemplatePreviewTab[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/",
    render: (theme) => <DesignOfficeDashboardPreview theme={theme} />,
  },
];

export function DesignOfficeDashboardView({
  starterFiles,
}: {
  starterFiles?: Record<string, string>;
}) {
  return (
    <TemplatePage
      category={data.meta.category}
      tier="Free"
      isNew
      title={data.meta.title}
      description={data.meta.description}
      demoDomain={data.meta.demoDomain}
      defaultPrimaryColor="#18181b"
      defaultFont={{
        className: cn(inter.className, plusJakartaSans.className),
        fontFamily: inter.style.fontFamily,
        headingFontFamily: plusJakartaSans.style.fontFamily,
      }}
      pages={DESIGN_OFFICE_PAGES}
      whatYouGet={{
        description: data.meta.whatYouGetDescription,
        techStack: [
          { name: "Next.js", version: "16", iconKey: "nextjs" },
          { name: "React", version: "19", iconKey: "react" },
          { name: "Tailwind CSS", version: "v4", iconKey: "tailwind" },
          { name: "TypeScript", version: "5", iconKey: "typescript" },
          { name: "Motion", iconKey: "motion" },
          { name: "MDX", version: "3", iconKey: "mdx" },
        ],
        features: data.meta.features,
      }}
      pagesOverview={{
        subtitle:
          "A complete 8-section, 9-view workspace dashboard built for light and dark themes.",
        items: [
          {
            id: "dashboard",
            number: "01",
            path: "/",
            title: "Dashboard Overview",
            description:
              "4 KPI summary cards, Channel Performance bar, interactive Average Sales chart, Recent Activity, Top 3 Product bars, and Total Visitor heatmap.",
          },
          {
            id: "product",
            number: "02",
            path: "/products",
            title: "Products",
            description:
              "Full inventory catalog with status & sort filters, bulk selection & delete, pagination, and Add Product modal.",
          },
          {
            id: "order",
            number: "03",
            path: "/orders",
            title: "Orders & Invoices",
            description:
              "Order management table with payment & sort filters, bulk actions, and printable invoice preview modal.",
          },
          {
            id: "analytics",
            number: "04",
            path: "/analytics",
            title: "Sales Analytics",
            description:
              "Interactive Revenue, Profit & Orders chart, conversion funnel, and regional breakdown heatmap.",
          },
          {
            id: "customer",
            number: "05",
            path: "/customers",
            title: "Customer Insights",
            description:
              "Customer segments, retention metrics, feedback ratings, and customer detail modal.",
          },
          {
            id: "reports",
            number: "06",
            path: "/reports",
            title: "Reports",
            description:
              "Custom report generator, format selector, scheduled exports, and live report preview modal.",
          },
          {
            id: "setting",
            number: "07",
            path: "/settings",
            title: "Settings",
            description:
              "Profile, workspace, billing, notifications, and security configuration tabs.",
          },
          {
            id: "members",
            number: "08",
            path: "/members",
            title: "Team Members",
            description:
              "Team directory with role & status filters, member quick actions, and invite member modal.",
          },
          {
            id: "help",
            number: "09",
            path: "/help",
            title: "Help Center",
            description:
              "Topic cards, searchable FAQ accordion, and priority support ticket submission form.",
          },
        ],
      }}
      pricingSection={{
        subtitle:
          "Both are one payment, with every update to this dashboard included.",
        options: [
          {
            label: "This dashboard",
            badge: "Single license",
            price: "$160",
            description:
              "The Design Office dashboard on its own, ready to customize and deploy.",
            features: [
              "Full Next.js 16 & React 19 source code",
              "All 8 dashboard sections & 8 sidebar pages",
              "Centralized data.json with Light & Dark themes",
              "Commercial license for unlimited projects",
              "Lifetime updates for this dashboard",
            ],
            ctaLabel: "Buy for $160",
          },
          {
            label: "All Access",
            badge: "Best value",
            price: "$200",
            description:
              "This dashboard, every template to come, and every Pro block and component.",
            features: [
              "Everything in This dashboard",
              "Every future dashboard & website template included",
              "All Pro UI components & marketing blocks",
              "Priority support & early-access drops",
              "Unlimited commercial & client projects",
            ],
            ctaLabel: "Get All Access",
            featured: true,
          },
        ],
      }}
      afterYouBuy={{
        subtitle:
          "You're taken to your downloads right after checkout. Come back any time with the email you bought with.",
        steps: [
          "Download the zip and unpack it.",
          "Install and start it (Node.js 20.9 or newer).",
          <span key="step-3">
            Customize your brand, metrics, and copy in{" "}
            <code className="rounded bg-foreground/[0.06] px-1.5 py-0.5 font-mono text-[12px] text-foreground">
              src/components/dashboard/data.json
            </code>
            .
          </span>,
        ],
        terminalCommand: "npm install\nnpm run dev",
      }}
      onDownload={
        starterFiles
          ? (opts) => downloadDesignOfficeProject(starterFiles, opts)
          : undefined
      }
    />
  );
}
