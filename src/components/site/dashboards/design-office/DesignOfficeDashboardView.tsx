"use client";

import React, { useState } from "react";
import { inter, plusJakartaSans } from "@/assets/fonts";
import { cn } from "@/lib/utils";
import {
  TemplatePage,
  type TemplatePreviewTab,
} from "@/components/site/TemplatePage";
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

function DesignOfficeDashboardPreview() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPeriod, setSelectedPeriod] = useState(
    data.topbar.periods[1]?.id ?? "30d",
  );
  const [selectedChannel, setSelectedChannel] = useState(
    data.topbar.channelFilters[0] ?? "All Channels",
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const periodMultiplier =
    data.topbar.periods.find((p) => p.id === selectedPeriod)?.multiplier ?? 1;
  const channelProfile =
    data.topbar.channelProfiles[
      selectedChannel as keyof typeof data.topbar.channelProfiles
    ] ?? data.topbar.channelProfiles["All Channels"];
  const channelMultiplier = channelProfile.multiplier;

  return (
    <div
      className={cn(
        "@container relative flex h-[min(820px,84dvh)] min-h-[560px] [[role=dialog]_&]:h-[calc(100dvh-49px)] w-full overflow-hidden bg-white text-[#111827] antialiased",
        inter.className,
      )}
    >
      {/* Left Navigation Sidebar */}
      <SidebarSection
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      {/* Main Content Area */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col bg-white">
        <TopbarSection
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedPeriod={selectedPeriod}
          onPeriodChange={setSelectedPeriod}
          selectedChannel={selectedChannel}
          onChannelChange={setSelectedChannel}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="min-h-0 flex-1 space-y-3.5 overflow-y-auto p-3.5 @md:p-4 @4xl:p-5 [scrollbar-width:thin] [scrollbar-color:#d4d4d8_transparent] [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#d4d4d8] hover:[&::-webkit-scrollbar-thumb]:bg-[#a1a1aa]">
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
    </div>
  );
}

const DESIGN_OFFICE_PAGES: TemplatePreviewTab[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    path: "/",
    render: () => <DesignOfficeDashboardPreview />,
  },
];

export function DesignOfficeDashboardView() {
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
          { name: "MDX", version: "3", iconKey: "mdx" },
        ],
        features: data.meta.features,
      }}
    />
  );
}
