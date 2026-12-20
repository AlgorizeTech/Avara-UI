"use client";

import { PricingBuilder, PricingCards, PricingData, PricingDotPattern, PricingPlans, PricingPlansPro, PricingScale, PricingSlider, PricingTable, PricingTableData, PricingTypographic, PricingVariant } from "@/components/custom/blocks/Pricing";
import { PricingSpotlight } from "@/components/custom/blocks/PricingSpotlightBlock";
import { PricingEngagement } from "@/components/custom/blocks/PricingEngagementBlock";
import { PricingRetainer } from "@/components/custom/blocks/PricingRetainerBlock";
import { PricingColor } from "@/components/custom/ui/pricing-theme";

type LayoutType =
  | "cards"
  | "scale"
  | "dot-pattern"
  | "plans-pro"
  | "builder"
  | "table"
  | "slider"
  | "typographic"
  | "plans"
  | "spotlight"
  | "engagement"
  | "retainer";

const sampleCardsData: PricingData = {
  tabs: [
    {
      id: "monthly",
      label: "Monthly",
      plans: [
        {
          id: "startup",
          title: "Startup",
          subtitle: "Perfect for small teams.",
          price: "$29",
          period: "mo",
          buttonText: "Get Started",
          popular: false,
          icon: "Rocket",
          features: [
            "10 projects",
            "Up to 2,000 subscribers",
            "Basic analytics",
            "24-hour support",
          ],
        },
        {
          id: "pro",
          title: "Pro",
          subtitle: "For scaling businesses.",
          price: "$59",
          period: "mo",
          buttonText: "Upgrade to Pro",
          popular: true,
          icon: "Zap",
          features: [
            "25 projects",
            "Up to 10,000 subscribers",
            "Custom reporting",
            "1-hour support",
          ],
        },
        {
          id: "enterprise",
          title: "Enterprise",
          subtitle: "For larger organizations.",
          price: "$99",
          period: "mo",
          buttonText: "Contact Sales",
          popular: false,
          icon: "Building",
          features: [
            "Unlimited projects",
            "Unlimited subscribers",
            "Dedicated manager",
            "24/7 support",
          ],
        },
      ],
    },
    {
      id: "annually",
      label: "Annually (Save 20%)",
      plans: [
        {
          id: "startup-annual",
          title: "Startup",
          subtitle: "Perfect for small teams.",
          price: "$279",
          period: "yr",
          buttonText: "Get Started",
          popular: false,
          icon: "Rocket",
          features: [
            "10 projects",
            "Up to 2,000 subscribers",
            "Basic analytics",
            "24-hour support",
          ],
        },
        {
          id: "pro-annual",
          title: "Pro",
          subtitle: "For scaling businesses.",
          price: "$569",
          period: "yr",
          buttonText: "Upgrade to Pro",
          popular: true,
          icon: "Zap",
          features: [
            "25 projects",
            "Up to 10,000 subscribers",
            "Custom reporting",
            "1-hour support",
          ],
        },
        {
          id: "enterprise-annual",
          title: "Enterprise",
          subtitle: "For larger organizations.",
          price: "$949",
          period: "yr",
          buttonText: "Contact Sales",
          popular: false,
          icon: "Building",
          features: [
            "Unlimited projects",
            "Unlimited subscribers",
            "Dedicated manager",
            "24/7 support",
          ],
        },
      ],
    },
  ],
};

const sampleTableData: PricingTableData = {
  plans: [
    { id: "starter", title: "Starter", price: "$12", buttonText: "Start free" },
    {
      id: "team",
      title: "Team",
      price: "$36",
      buttonText: "Upgrade to Team",
      featured: true,
    },
    {
      id: "business",
      title: "Business",
      price: "$89",
      buttonText: "Talk to sales",
    },
  ],
  sections: [
    {
      features: [
        { name: "Team seats", values: ["Up to 3", "Up to 25", "Unlimited"] },
        { name: "Active projects", values: ["5", "50", "Unlimited"] },
        {
          name: "Storage",
          helpText: "Total storage across all projects",
          values: ["10 GB", "250 GB", "2 TB"],
        },
        { name: "Version history", values: ["7 days", "90 days", "1 year"] },
        { name: "Custom domain", values: [false, true, true] },
        { name: "Single sign-on (SSO)", values: [false, false, true] },
        { name: "Audit logs", values: [false, false, true] },
        { name: "Support", values: ["Community", "Email, 24h", "Priority, 1h"] },
      ],
    },
  ],
};

const sampleTypographicData = [
  {
    id: "m1",
    billingCycle: "monthly",
    name: "Creator",
    price: 29,
    description: "Everything you need to kickstart your portfolio.",
    features: ["1 User", "5 Projects", "Basic Support"],
    isFeatured: false,
  },
  {
    id: "m2",
    billingCycle: "monthly",
    name: "Agency",
    price: 149,
    description: "Advanced tools for scaling design teams.",
    features: [
      "10 Users",
      "Unlimited Projects",
      "Priority Support",
      "Custom Domain",
    ],
    isFeatured: true,
  },
  {
    id: "m3",
    billingCycle: "monthly",
    name: "Enterprise",
    price: 499,
    description: "Dedicated infrastructure and account management.",
    features: [
      "Unlimited Everything",
      "24/7 SLA Support",
      "SSO & SAML",
      "Dedicated Manager",
    ],
    isFeatured: false,
  },
  {
    id: "y1",
    billingCycle: "yearly",
    name: "Creator",
    price: 19,
    description: "Everything you need to kickstart your portfolio.",
    features: ["1 User", "5 Projects", "Basic Support"],
    isFeatured: false,
  },
  {
    id: "y2",
    billingCycle: "yearly",
    name: "Agency",
    price: 129,
    description: "Advanced tools for scaling design teams.",
    features: [
      "10 Users",
      "Unlimited Projects",
      "Priority Support",
      "Custom Domain",
    ],
    isFeatured: true,
  },
  {
    id: "y3",
    billingCycle: "yearly",
    name: "Enterprise",
    price: 399,
    description: "Dedicated infrastructure and account management.",
    features: [
      "Unlimited Everything",
      "24/7 SLA Support",
      "SSO & SAML",
      "Dedicated Manager",
    ],
    isFeatured: false,
  },
];

export default function PricingDemo({
  layout = "cards",
  variant = "default",
  color = "primary",
  counting = true,
}: {
  layout?: LayoutType;
  variant?: PricingVariant;
  color?: PricingColor;
  counting?: boolean;
}) {
  return (
    <>
      {layout === "cards" && (
        <PricingCards
          key={`cards-${variant}-${color}-${counting}`}
          variant={variant}
          color={color}
          counting={counting}
          data={sampleCardsData}
        />
      )}
      {layout === "builder" && (
        <PricingBuilder key={`builder-${color}-${counting}`} variant={variant} color={color} counting={counting} />
      )}
      {layout === "table" && (
        <PricingTable key={`table-${color}-${counting}`} variant={variant} color={color} counting={counting} data={sampleTableData} />
      )}
      {layout === "slider" && (
        <PricingSlider key={`slider-${color}-${counting}`} variant={variant} color={color} counting={counting} />
      )}
      {layout === "typographic" && (
        <PricingTypographic
          key={`type-${color}-${counting}`}
          variant={variant}
          packages={sampleTypographicData}
          color={color}
          counting={counting}
        />
      )}
      {layout === "plans" && (
        <PricingPlans key={`plans-${color}-${counting}`} variant={variant} color={color} counting={counting} />
      )}
      {layout === "scale" && (
        <PricingScale key={`scale-${color}-${counting}`} variant={variant} color={color} counting={counting} />
      )}
      {layout === "dot-pattern" && (
        <PricingDotPattern key={`dot-${color}-${counting}`} variant={variant} color={color} counting={counting} />
      )}
      {layout === "spotlight" && (
        <PricingSpotlight key={`spotlight-${color}-${counting}`} color={color} counting={counting} />
      )}
      {layout === "engagement" && (
        <PricingEngagement key={`engagement-${color}-${counting}`} color={color} counting={counting} />
      )}
      {layout === "retainer" && (
        <PricingRetainer key={`retainer-${color}-${counting}`} color={color} counting={counting} />
      )}
      {layout === "plans-pro" && (
        <PricingPlansPro key={`plans-pro-${color}-${counting}`} variant={variant} color={color} counting={counting} />
      )}
    </>
  );
}
