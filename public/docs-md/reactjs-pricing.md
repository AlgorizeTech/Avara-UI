---
title: "Shadcn Pricing Section"
description: "Shadcn Pricing Section. Pricing sections: tiered, dot-matrix, scale, elegant, minimal and bordered plan cards, a quote builder."
url: https://avaraui.com/docs/nextjs/pricing
---

# Shadcn Pricing Section

Responsive pricing sections in nine layouts, from tier cards to a comparison table and a quote builder.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/pricing.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/pricing
```

### Tiered cards

One card per plan, with a billing-cycle tab strip above them.

- Set `variant="default"` for the classic three-column tiered subscription layout.
- Pass `data` as `{ tabs: [{ plans: [...] }] }` — the tabs become the billing-cycle strip.
- `popular={true}` on a plan scales that card up, accents it with the theme border, and adds a subtle 3D tilt hover effect.

```tsx
import { PricingCards, type PricingData } from "@/components/custom/blocks/Pricing";

const data: PricingData = {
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

export default function Pricing() {
  return (
    <div className="w-full h-full pl-[15px] pt-[15px] pb-[15px] pr-0 box-border">
      <div
        className="w-full h-full transition-colors duration-300 py-4 md:py-8 rounded-l-lg"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--pricing-accent, #6366f1) 3%, var(--background, transparent))",
        }}
      >
        <PricingCards data={data} variant="default" color="primary" counting={true} />
      </div>
    </div>
  );
}
```

### Dot matrix cards

Minimalist cards with top dot-matrix pattern, corner frame accents, and featured glow state.

- Set `variant="dot-pattern"` for minimalist cards with a dot-matrix header pattern and corner angle brackets.
- Render `PricingDotPattern` with `plans` — each a `badgeTag`, `price`, `period`, `description` and `features` under a `featuresTitle`. `featured` gives that card the glow.

```tsx
import { PricingDotPattern, type DotPatternPlanItem } from "@/components/custom/blocks/Pricing";

const dotPatternPlans: DotPatternPlanItem[] = [
  {
    id: "basic",
    badgeTag: "BASIC",
    price: "$199",
    period: "/month",
    description: "Basic tools for content generation. Best for one just trying out.",
    buttonText: "Get Started",
    featured: false,
    featuresTitle: "What's included:",
    features: ["1 project", "Up to 3 pages", "Email support", "Basic analytics"],
  },
  {
    id: "starter",
    badgeTag: "STARTER",
    price: "$299",
    period: "/month",
    description: "Advanced tools for consistent content generation. Best for one getting started.",
    buttonText: "Get Started",
    featured: true,
    featuresTitle: "What's included:",
    features: ["1 project", "Up to 3 pages", "Email support", "Basic analytics"],
  },
  {
    id: "pro",
    badgeTag: "PRO",
    price: "$599",
    period: "/month",
    description: "Advanced tools for consistent content generation, unlimited credits. Best for teams",
    buttonText: "Get Started",
    featured: false,
    featuresTitle: "What's included:",
    features: ["1 project", "Up to 3 pages", "Email support", "Basic analytics"],
  },
];

export default function DotPatternPricing() {
  // A dot-matrix header and corner brackets on each card; featured adds the glow.
  return (
    <div className="w-full h-full pl-[15px] pt-[15px] pb-[15px] pr-0 box-border">
      <div
        className="w-full h-full transition-colors duration-300 py-4 md:py-8 rounded-l-lg"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--pricing-accent, #6366f1) 3%, var(--background, transparent))",
        }}
      >
        <PricingDotPattern
          variant="dot-pattern"
          plans={dotPatternPlans}
          color="primary"
          counting={true}
        />
      </div>
    </div>
  );
}
```

### Scale cards

Modern dual-card layout with launch & scale plans, monthly/annual toggle, and bottom strategy call CTA.

- Set `variant="scale"` for the dual-panel launch & scale cards with a bottom strategy-call banner.
- Render `PricingScale` with `plans` as `{ monthly, annually }` — two plans each. A plan's `popularBadgeText` and `featuresTitle` label the highlighted card and its list; `footerTitle`, `footerSubtitle` and `footerCtaText` / `footerCtaHref` write the strategy-call strip.

```tsx
import { PricingScale, type PricingScaleProps } from "@/components/custom/blocks/Pricing";

const scalePlansData: PricingScaleProps["plans"] = {
  monthly: [
    {
      id: "launch",
      title: "Launch Plan",
      subtitle: "Ideal for startups and solo marketers",
      price: "$299.00",
      period: "/Month",
      buttonText: "Start with Launch",
      popular: false,
      icon: "Rocket",
      featuresTitle: "WHAT'S INCLUDED:",
      features: [
        "Up to 10,000 subscribers",
        "5 automation workflows",
        "Basic A/B testing",
        "Email support",
        "Drag-and-drop builder",
      ],
    },
    {
      id: "scale",
      title: "Scale Plan",
      subtitle: "For growing teams ready to accelerate",
      price: "$899.00",
      period: "/Month",
      buttonText: "Upgrade to Scale",
      popular: true,
      popularBadgeText: "Most Popular",
      icon: "Sprout",
      featuresTitle: "INCLUDED EVERYTHING IN LAUNCH, PLUS:",
      features: [
        "Unlimited automation workflows",
        "Advanced segmentation & analytics",
        "Priority live chat support",
        "Custom branded templates",
        "Dedicated onboarding",
      ],
    },
  ],
  annually: [
    {
      id: "launch-annual",
      title: "Launch Plan",
      subtitle: "Ideal for startups and solo marketers",
      price: "$269.00",
      period: "/Month",
      buttonText: "Start with Launch",
      popular: false,
      icon: "Rocket",
      featuresTitle: "WHAT'S INCLUDED:",
      features: [
        "Up to 10,000 subscribers",
        "5 automation workflows",
        "Basic A/B testing",
        "Email support",
        "Drag-and-drop builder",
      ],
    },
    {
      id: "scale-annual",
      title: "Scale Plan",
      subtitle: "For growing teams ready to accelerate",
      price: "$809.00",
      period: "/Month",
      buttonText: "Upgrade to Scale",
      popular: true,
      popularBadgeText: "Most Popular",
      icon: "Sprout",
      featuresTitle: "INCLUDED EVERYTHING IN LAUNCH, PLUS:",
      features: [
        "Unlimited automation workflows",
        "Advanced segmentation & analytics",
        "Priority live chat support",
        "Custom branded templates",
        "Dedicated onboarding",
      ],
    },
  ],
};

export default function ScalablePricing() {
  // Two plans side by side, a monthly/annual switch, and a strategy-call footer.
  return (
    <div className="w-full h-full pl-[15px] pt-[15px] pb-[15px] pr-0 box-border">
      <div
        className="w-full h-full transition-colors duration-300 py-4 md:py-8 rounded-l-lg"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--pricing-accent, #6366f1) 3%, var(--background, transparent))",
        }}
      >
        <PricingScale variant="scale" plans={scalePlansData} color="primary" counting={true} />
      </div>
    </div>
  );
}
```

### Elegant cards

- Set `variant="elegant"` for a lighter type scale and a top-border accent that lifts on hover.
- `counting={false}` disables animated price counting for a static numeric display.

```tsx
import { PricingCards, type PricingData } from "@/components/custom/blocks/Pricing";

const data: PricingData = {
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

export default function ElegantPricing() {
  // Soft top-border accent on the popular card, lighter type.
  return (
    <div className="w-full h-full pl-[15px] pt-[15px] pb-[15px] pr-0 box-border">
      <div
        className="w-full h-full transition-colors duration-300 py-4 md:py-8 rounded-l-lg"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--pricing-accent, #6366f1) 3%, var(--background, transparent))",
        }}
      >
        <PricingCards data={data} variant="elegant" color="primary" counting={false} />
      </div>
    </div>
  );
}
```

### Minimal cards

- Set `variant="minimal"` to drop the card borders — the popular plan is marked by a single ring instead.

```tsx
import { PricingCards, type PricingData } from "@/components/custom/blocks/Pricing";

const data: PricingData = {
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

export default function MinimalPricing() {
  // No card chrome until hover — the popular plan is marked by a ring.
  return (
    <div className="w-full h-full pl-[15px] pt-[15px] pb-[15px] pr-0 box-border">
      <div
        className="w-full h-full transition-colors duration-300 py-4 md:py-8 rounded-l-lg"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--pricing-accent, #6366f1) 3%, var(--background, transparent))",
        }}
      >
        <PricingCards data={data} variant="minimal" color="primary" counting={true} />
      </div>
    </div>
  );
}
```

### Bordered cards

- Set `variant="bordered"` for the neo-brutalist take: square corners, thick borders, offset shadows.

```tsx
import { PricingCards, type PricingData } from "@/components/custom/blocks/Pricing";

const data: PricingData = {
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

export default function BorderedPricing() {
  // Hard neo-brutalist edges and offset shadows.
  return (
    <div className="w-full h-full pl-[15px] pt-[15px] pb-[15px] pr-0 box-border">
      <div
        className="w-full h-full transition-colors duration-300 py-4 md:py-8 rounded-l-lg"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--pricing-accent, #6366f1) 3%, var(--background, transparent))",
        }}
      >
        <PricingCards data={data} variant="bordered" color="primary" counting={true} />
      </div>
    </div>
  );
}
```

### Quote builder

- Set `variant="builder"` for an interactive modular quote calculator.
- `color` is `PricingBuilder`'s primary theme prop — it carries its own module data and recalculates the animated total itself.

```tsx
import { PricingBuilder, type PricingBuilderModule } from "@/components/custom/blocks/Pricing";

const modules: PricingBuilderModule[] = [
  { id: "auth", name: "User Authentication", price: 15 },
  { id: "db", name: "Database Storage", price: 25 },
  { id: "analytics", name: "Advanced Analytics", price: 35 },
  { id: "support", name: "24/7 SLA Support", price: 50 },
  { id: "domain", name: "Custom Domain & SSL", price: 10 },
];

export default function QuoteBuilder() {
  return (
    <div className="w-full h-full pl-[15px] pt-[15px] pb-[15px] pr-0 box-border">
      <div
        className="w-full h-full transition-colors duration-300 py-4 md:py-8 rounded-l-lg"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--pricing-accent, #6366f1) 3%, var(--background, transparent))",
        }}
      >
        <PricingBuilder
          variant="builder"
          title="Custom Quote Builder"
          subtitle="Select only the modules you need for your project."
          basePrice={29}
          modules={modules}
          defaultSelected={["auth", "db"]}
          buttonText="Deploy Custom Stack"
          color="primary"
          counting={true}
        />
      </div>
    </div>
  );
}
```

### Comparison table

- Set `variant="table"` for a multi-column feature comparison matrix.
- `data` on `PricingTable` lays plans out as columns and features as grouped rows. A `values` entry may be `true`, `false` or a string.

```tsx
import { PricingTable, type PricingTableData } from "@/components/custom/blocks/Pricing";

const data: PricingTableData = {
  plans: [
    { id: "basic", title: "Basic", price: "$19", buttonText: "Get Started" },
    {
      id: "pro",
      title: "Pro",
      price: "$49",
      buttonText: "Upgrade to Pro",
      featured: true,
    },
    {
      id: "ent",
      title: "Enterprise",
      price: "$99",
      buttonText: "Contact Sales",
    },
  ],
  sections: [
    {
      title: "Core Features",
      features: [
        { name: "Projects", values: ["5", "25", "Unlimited"] },
        { name: "Users", values: ["1", "5", "Unlimited"] },
        {
          name: "Storage",
          helpText: "Total storage across all projects",
          values: ["10GB", "100GB", "1TB"],
        },
      ],
    },
    {
      title: "Advanced",
      features: [
        { name: "Custom Domains", values: [false, true, true] },
        { name: "Analytics API", values: [false, false, true] },
        { name: "Priority Support", values: [false, "Email", "24/7 Phone"] },
      ],
    },
  ],
};

export default function ComparePlans() {
  return (
    <div className="w-full h-full pl-[15px] pt-[15px] pb-[15px] pr-0 box-border">
      <div
        className="w-full h-full transition-colors duration-300 p-0 bg-transparent rounded-l-lg"
        style={{ backgroundColor: "transparent" }}
      >
        <PricingTable variant="table" data={data} color="primary" counting={true} />
      </div>
    </div>
  );
}
```

### Usage slider

- Set `variant="slider"` for a volume-based range slider pricing tier.
- `data` on `PricingSlider` defines the volume tiers — dragging updates the tier, price and included limits together.

```tsx
import { PricingSlider } from "@/components/custom/blocks/Pricing";

export default function UsagePricing() {
  return (
    <div className="w-full h-full pl-[15px] pt-[15px] pb-[15px] pr-0 box-border">
      <div
        className="w-full h-full transition-colors duration-300 py-4 md:py-8 rounded-l-lg"
        style={{
          backgroundColor:
            "color-mix(in srgb, var(--pricing-accent, #6366f1) 3%, var(--background, transparent))",
        }}
      >
        <PricingSlider
          variant="slider"
          title="Usage Based Pricing"
          subtitle="Scale your pricing as your traffic grows."
          basePrice={29}
          pricePerStep={10}
          minViews="10k Views"
          maxViews="1M+ Views"
          buttonText="Start 14-Day Free Trial"
          color="primary"
          counting={true}
        />
      </div>
    </div>
  );
}
```

### Typographic menu

- Set `variant="typographic"` for an editorial horizontal list layout.
- `data` on `PricingTypographic` takes every plan in one array; tag each with `billingCycle` to drive the monthly/yearly switch — a `ToggleGroup` in the block's `color`.

```tsx
import { PricingTypographic } from "@/components/custom/blocks/Pricing";

// One flat array — `billingCycle` splits it into the monthly/yearly toggle.
const packages = [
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

export default function PricingMenu() {
  return (
    <div className="w-full h-full pl-[15px] pt-[15px] pb-[15px] pr-0 box-border">
      <div
        className="w-full h-full transition-colors duration-300 p-0 bg-transparent rounded-l-lg"
        style={{ backgroundColor: "transparent" }}
      >
        <PricingTypographic
          variant="typographic"
          packages={packages}
          color="primary"
          counting={true}
        />
      </div>
    </div>
  );
}
```

### Interactive service checklist

- Set `variant="plans"` for an interactive service toggle checklist and live quote card.
- `PricingPlans` calculates estimated cost based on selected services (Design, Development, Fast Track).

```tsx
import { PricingPlans } from "@/components/custom/blocks/Pricing";

export default function InteractiveChecklistPricing() {
  return (
    <div className="w-full h-full pl-[15px] pt-[15px] pb-[15px] pr-0 box-border">
      <div
        className="w-full h-full transition-colors duration-300 p-0 bg-transparent rounded-l-lg"
        style={{ backgroundColor: "transparent" }}
      >
        <PricingPlans variant="plans" color="primary" counting={true} />
      </div>
    </div>
  );
}
```

## About Shadcn Pricing Section

**What it is.** `Pricing.tsx` exports nine independent layouts: `PricingCards`, `PricingScale`, `PricingDotPattern`, `PricingPlansPro`, `PricingBuilder`, `PricingTable`, `PricingSlider`, `PricingTypographic` and `PricingPlans`. `PricingCards` also has `elegant`, `minimal` and `bordered` looks through its `variant` prop. They share one accent colour engine, so the theme colour reaches badges, gradients, glows and buttons.

**How it is built.** Plain React and CSS with theme tokens and `lucide-react` icons, and no animation library. It installs with the library's Button, Tilted Card and Toggle Group. Links render through `linkComponent`, which defaults to `<a>`, and the accent is set in `pricing-theme.ts`.

**When to use it.** Use `PricingCards` for classic tiers, `PricingTable` when plans differ by many features, `PricingSlider` for usage-based pricing and `PricingBuilder` or `PricingPlans` when buyers assemble a quote from modules or services. Pick `PricingTypographic` for an editorial price menu.

## For AI agents

**When to use**

- A landing-page pricing section with two to four plans (`PricingCards`, `PricingScale`, `PricingDotPattern`, `PricingPlansPro`)
- A feature-by-feature comparison (`PricingTable`) or usage-based pricing (`PricingSlider`)
- A quote builder or a service checklist (`PricingBuilder`, `PricingPlans`)

**When not to use**

- A checkout or payment form: use [Form](https://avaraui.com/docs/reactjs/form)
- A short list of benefits with no prices: use [Platform Grid](https://avaraui.com/docs/reactjs/platform-grid)

**Agent notes**

- Import the named layout you need from `@/components/custom/blocks/Pricing`, for example `{ PricingCards }`. It is one registry item; ask the user which look they want before choosing.
- `PricingCards` takes `data` (`PricingData`, tabs that each hold `plans`) and a `variant`; the other layouts take their own `data` shape, listed in the props tables below.
- Pass `linkComponent={Link}` in Next.js to keep client-side navigation.

**Ask before you pick.** This page has 12 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 12 options as live previews: https://avaraui.com/view/pricing

**When to use it.** A pricing section. Twelve designs of one component: four card styles, three distinctive card layouts, three interactive calculators and builders, and two comparison or editorial formats.

**When to use something else:**

- [CTA Section](https://avaraui.com/docs/reactjs/cta-section): for a closing call to action rather than a price list.

**Gotchas:**

- All twelve are looks of the one `pricing` item: install it once and set the `layout` and `variant` props from the index. Do not install it again per look.
- Each look takes its plans in its own shape (`plans`, `tabs`, a `{ monthly, annually }` pair, modules for the builder). Read the page's Markdown for the data shape of the chosen look.

### The 12 variants

1. **Tiered cards** (`tiered-cards`): The classic three-column subscription layout: one card per plan with a billing-cycle tab strip above.
   - Live: https://avaraui.com/view/pricing/tiered-cards
   - Best for: a standard subscription pricing page
   - Avoid if: you want an interactive calculator or a feature-by-feature comparison
   - Traits: one card per plan, billing-cycle tabs, popular plan scales up with a tilt on hover
   - Install: `npx shadcn@latest add @avara-ui/pricing`
   - Set these props: `{"layout":"cards","variant":"default"}`
   - Docs: https://avaraui.com/docs/nextjs/pricing#tiered-cards
2. **Elegant cards** (`elegant-cards`): Tiered cards with a lighter type scale and a top-border accent that lifts on hover.
   - Live: https://avaraui.com/view/pricing/elegant-cards
   - Best for: refined brands that want a quieter pricing section
   - Avoid if: you want a bold, high-contrast pricing section
   - Traits: light type, top-border accent, static numbers (no price counting)
   - Install: `npx shadcn@latest add @avara-ui/pricing`
   - Set these props: `{"layout":"cards","variant":"elegant"}`
   - Docs: https://avaraui.com/docs/nextjs/pricing#elegant-cards
3. **Minimal cards** (`minimal-cards`): Tiered cards with the borders dropped; the popular plan is marked by a single ring.
   - Live: https://avaraui.com/view/pricing/minimal-cards
   - Best for: clean pages where heavy card chrome would compete with the content
   - Avoid if: you want each plan boxed and clearly separated
   - Traits: no card borders, ring on the popular plan
   - Install: `npx shadcn@latest add @avara-ui/pricing`
   - Set these props: `{"layout":"cards","variant":"minimal"}`
   - Docs: https://avaraui.com/docs/nextjs/pricing#minimal-cards
4. **Bordered cards** (`bordered-cards`): A neo-brutalist take: square corners, thick borders and offset shadows.
   - Live: https://avaraui.com/view/pricing/bordered-cards
   - Best for: bold, playful or developer-leaning brands
   - Avoid if: your brand is soft, formal or luxury
   - Traits: square corners, thick borders, offset shadows
   - Install: `npx shadcn@latest add @avara-ui/pricing`
   - Set these props: `{"layout":"cards","variant":"bordered"}`
   - Docs: https://avaraui.com/docs/nextjs/pricing#bordered-cards
5. **Dot matrix cards** (`dot-matrix-cards`): Minimalist cards with a dot-matrix header pattern, corner angle brackets and a glow on the featured plan.
   - Live: https://avaraui.com/view/pricing/dot-matrix-cards
   - Best for: technical and developer products that want a crafted, minimalist look
   - Avoid if: you want conventional, friendly cards
   - Traits: dot-matrix pattern, corner frame accents, featured glow
   - Install: `npx shadcn@latest add @avara-ui/pricing`
   - Set these props: `{"layout":"dot-pattern","variant":"dot-pattern"}`
   - Docs: https://avaraui.com/docs/nextjs/pricing#dot-matrix-cards
6. **Scale cards** (`scale-cards`): Two-plan launch and scale cards with a monthly or annual toggle and a strategy-call banner below.
   - Live: https://avaraui.com/view/pricing/scale-cards
   - Best for: services or products with two clear plans and a sales call as the next step
   - Avoid if: you have three or more plans
   - Traits: two plans, monthly and annual toggle, bottom call-to-action banner
   - Install: `npx shadcn@latest add @avara-ui/pricing`
   - Set these props: `{"layout":"scale","variant":"scale"}`
   - Docs: https://avaraui.com/docs/nextjs/pricing#scale-cards
7. **Selectable workspace plans** (`selectable-plans`): Selectable plans with a monthly or annual switch, a team-seat stepper and an orbiting border on the chosen plan.
   - Live: https://avaraui.com/view/pricing/selectable-plans
   - Best for: team products priced per seat, where the visitor picks a plan and a team size
   - Avoid if: your pricing is not per seat
   - Traits: selectable plans, monthly and annual switch, seat stepper, mobile accordion view
   - Install: `npx shadcn@latest add @avara-ui/pricing`
   - Set these props: `{"layout":"plans-pro","variant":"plans-pro"}`
   - Docs: https://avaraui.com/docs/nextjs/pricing#selectable-workspace-plans
8. **Quote builder** (`quote-builder`): A modular quote calculator: pick modules and an animated total recalculates.
   - Live: https://avaraui.com/view/pricing/quote-builder
   - Best for: custom-priced services where the visitor assembles the scope
   - Avoid if: you have fixed plans with set prices
   - Traits: modules, animated total, interactive
   - Install: `npx shadcn@latest add @avara-ui/pricing`
   - Set these props: `{"layout":"builder","variant":"builder"}`
   - Docs: https://avaraui.com/docs/nextjs/pricing#quote-builder
9. **Interactive service checklist** (`service-checklist`): A checklist of services the visitor toggles, with a live quote card that estimates the cost.
   - Live: https://avaraui.com/view/pricing/service-checklist
   - Best for: agencies and studios that price by selected services
   - Avoid if: you have fixed subscription plans
   - Traits: service toggles, live quote card, estimated cost
   - Install: `npx shadcn@latest add @avara-ui/pricing`
   - Set these props: `{"layout":"plans","variant":"plans"}`
   - Docs: https://avaraui.com/docs/nextjs/pricing#interactive-service-checklist
10. **Usage slider** (`usage-slider`): A volume range slider: dragging updates the tier, the price and the included limits together.
   - Live: https://avaraui.com/view/pricing/usage-slider
   - Best for: usage-based products priced by volume tiers
   - Avoid if: you charge a flat price per plan
   - Traits: range slider, volume tiers, live price and limits
   - Install: `npx shadcn@latest add @avara-ui/pricing`
   - Set these props: `{"layout":"slider","variant":"slider"}`
   - Docs: https://avaraui.com/docs/nextjs/pricing#usage-slider
11. **Comparison table** (`comparison-table`): A multi-column feature matrix: plans as columns, features as grouped rows with ticks, crosses or text.
   - Live: https://avaraui.com/view/pricing/comparison-table
   - Best for: products with many features where buyers compare plans line by line
   - Avoid if: you have only a few features per plan
   - Traits: plans as columns, grouped feature rows, true, false or text values
   - Install: `npx shadcn@latest add @avara-ui/pricing`
   - Set these props: `{"layout":"table","variant":"table"}`
   - Docs: https://avaraui.com/docs/nextjs/pricing#comparison-table
12. **Typographic menu** (`typographic-menu`): An editorial horizontal list of plans, with a monthly or yearly toggle.
   - Live: https://avaraui.com/view/pricing/typographic-menu
   - Best for: design-led or editorial sites that want pricing set like a menu
   - Avoid if: you want boxed cards that stand out visually
   - Traits: editorial list, billing-cycle toggle, type-led
   - Install: `npx shadcn@latest add @avara-ui/pricing`
   - Set these props: `{"layout":"typographic","variant":"typographic"}`
   - Docs: https://avaraui.com/docs/nextjs/pricing#typographic-menu

## Props Reference: PricingCards

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `data` | `PricingData` | Required | The core data object containing an array of `tabs` (e.g. Monthly vs Annually), which in turn contain an array of `plans`. |
| `variant` | `"default" \| "dot-pattern" \| "scale" \| "elegant" \| "minimal" \| "bordered"` | `"default"` | Applies structural card layouts. `dot-pattern` renders dot-matrix header cards, `scale` renders dual-panel scaling cards, `bordered` uses neo-brutalist edges, and `elegant` uses soft border-top accents. |
| `title` | `string` | `undefined` | Optional section header title text displayed above the pricing cards. |
| `subtitle` | `string` | `undefined` | Optional subheader text displayed underneath the main title. |
| `badgeText` | `string` | `undefined` | Optional top badge tag text rendered above the section title. |
| `color` | `"indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"indigo"` | Applies global color themes to the "Most Popular" badges, checkmark icons, primary buttons, and gradients. Any custom hex string is resolved through CSS variables. |
| `counting` | `boolean` | `true` | Toggles animated number count-up for price values across all plans. When set to `true`, prices count up smoothly on mount or tab change; when `false`, prices display statically without animation. |

## Props Reference: Other Layouts

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `PricingBuilder` | `counting` | `boolean` | `true` | Controls animated count-up for the calculated total price. |
| `PricingBuilder` | `color` | `PricingColor` | `"indigo"` | Accent for the module toggles, animated total and call to action. |
| `PricingTable` | `data` | `PricingTableData` | Required | `plans` become the columns (one may set `featured`) and `sections` group the feature rows. |
| `PricingTable` | `counting` | `boolean` | `true` | Toggles animated count-up for plan prices in column headers. |
| `PricingTable` | `color` | `PricingColor` | `"indigo"` | Accent for the featured column, checkmarks and buttons. |
| `PricingSlider` | `counting` | `boolean` | `true` | Controls animated count-up when dragging the usage volume slider. |
| `PricingSlider` | `color` | `PricingColor` | `"indigo"` | Accent for the range track, thumb and computed price. |
| `PricingTypographic` | `packages` | `PricingTypographicPlan[]` | Required | A flat list of plans split by `billingCycle`. |
| `PricingTypographic` | `counting` | `boolean` | `true` | Toggles animated count-up for active plan prices. |
| `PricingTypographic` | `color` | `PricingColor` | `"indigo"` | Accent for the active row, price and underline treatment. |
| `PricingPlans` | `services` | `PricingServiceOption[]` | List of selectable service items with pricing, icons and feature bullet points. |
| `PricingPlans` | `color` | `PricingColor` | Accent theme color for selected checkboxes, total calculation and CTA button. |
| `PricingScale` | `plans` | `{ monthly: ScalePlanItem[]; annually: ScalePlanItem[] }` | Object containing `monthly` and `annually` arrays of pricing plan cards with titles, prices, icons and features. |
| `PricingScale` | `badgeText / title / subtitle` | `string` | Custom text props for top pill badge, section heading, and description paragraph. |
| `PricingScale` | `footerTitle / footerSubtitle / footerCtaText / footerCtaHref` | `string` | Configuration props for the bottom strategy call CTA banner. |
| `PricingScale` | `color` | `PricingColor` | Applies accent color to popular plan ring/badge, checkmarks, active toggle, and CTA buttons. |
| `PricingPlansPro` | `plans` | `PlansProItem[]` | `defaultPlansProItems` | Array of selectable plan tiers (`Starter`, `Growth`, `Scale`) with `monthlyPrice`, `yearlyPrice`, `subtitle`, and `features`. |
| `PricingPlansPro` | `layoutMode` | `"responsive" \| "horizontal" \| "vertical"` | `"responsive"` | Renders a 3-column horizontal grid on desktop and automatically switches to a vertical expandable radio stack on mobile screens. |
| `PricingPlansPro` | `scalePriceWithUsers` | `boolean` | `true` | Multiplies each plan's displayed price dynamically as the user adjusts the seat counter stepper. |

## Works with other components

- Follow it with an [Accordion](https://avaraui.com/docs/reactjs/accordion) FAQ that answers billing questions.
- Put a [CTA Section](https://avaraui.com/docs/reactjs/cta-section) or [Review Section](https://avaraui.com/docs/reactjs/reviews) beneath it to close on trust.
- Open the page with a [Hero](https://avaraui.com/docs/reactjs/hero) that links down to the plans.

## Which pricing layout do I install?

There is one `pricing` item that contains all nine layouts, so you install it once and import the layout you want. Use the examples above to compare them, then tell your agent which one to use.

## How do I change the accent colour?

The layouts share one colour engine, so the `color` prop (default `"primary"`) reaches badges, gradients, glows and buttons. Without it they use your theme's primary.

## How do I link the plan buttons?

Pass `linkComponent={Link}` with `Link` from `next/link` for client-side navigation; the default is a plain `<a>`. `PricingPlans` also takes `ctaText` and `ctaHref` for its booking button.

## Can I use it without Next.js?

Yes. The block imports nothing from `next/*`, so it works in Vite and any other React setup.

---

Live previews and every example: https://avaraui.com/docs/nextjs/pricing
