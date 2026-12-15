"use client";

import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLabel,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/custom/blocks/NavigationMenu";
import {
  NavigationMenuSplit,
  NavigationMenuSplitList,
  NavigationMenuSplitPane,
  NavigationMenuSplitPanes,
  NavigationMenuSplitTrigger,
} from "@/components/custom/blocks/NavigationMenuSplit";
import {
  BookOpenIcon,
  ChartLineIcon,
  CompassIcon,
  LifeBuoyIcon,
  RocketIcon,
  ShieldCheckIcon,
  SparklesIcon,
  UsersIcon,
  WebhookIcon,
  WorkflowIcon,
} from "@/components/custom/ui/animated-icons";

export default function NavigationMenuDemo({ layout = "panels" }: { layout?: "panels" | "sub-links" }) {
  return (
    <div className="w-full p-4 sm:p-6 md:p-8">
      <div className="mx-auto w-full max-w-2xl">
        {layout === "sub-links" ? (
          <NavigationMenu defaultValue="product">
            <NavigationMenuList>
              <NavigationMenuItem value="product">
                <NavigationMenuTrigger>Product</NavigationMenuTrigger>
                <NavigationMenuContent className="w-[17rem] sm:w-[36rem]">
                  <NavigationMenuSplit defaultValue="analytics">
                    <NavigationMenuSplitList>
                      <NavigationMenuSplitTrigger value="analytics" icon={ChartLineIcon}>Analytics</NavigationMenuSplitTrigger>
                      <NavigationMenuSplitTrigger value="automations" icon={WorkflowIcon}>Automations</NavigationMenuSplitTrigger>
                      <NavigationMenuSplitTrigger value="integrations" icon={WebhookIcon}>Integrations</NavigationMenuSplitTrigger>
                      <NavigationMenuSplitTrigger value="security" icon={ShieldCheckIcon}>Security</NavigationMenuSplitTrigger>
                    </NavigationMenuSplitList>
                    <NavigationMenuSplitPanes>
                      <NavigationMenuSplitPane value="analytics">
                        <NavigationMenuLabel>Analytics</NavigationMenuLabel>
                        <NavigationMenuLink href="#" description="Live metrics for every team.">Dashboards</NavigationMenuLink>
                        <NavigationMenuLink href="#" description="See where people drop off.">Funnels</NavigationMenuLink>
                        <NavigationMenuLink href="#" description="Share a weekly summary.">Reports</NavigationMenuLink>
                      </NavigationMenuSplitPane>
                      <NavigationMenuSplitPane value="automations">
                        <NavigationMenuLabel>Automations</NavigationMenuLabel>
                        <NavigationMenuLink href="#" description="Build flows without code.">Workflows</NavigationMenuLink>
                        <NavigationMenuLink href="#" description="Start on any event.">Triggers</NavigationMenuLink>
                        <NavigationMenuLink href="#" description="Run on a timer.">Schedules</NavigationMenuLink>
                      </NavigationMenuSplitPane>
                      <NavigationMenuSplitPane value="integrations">
                        <NavigationMenuLabel>Integrations</NavigationMenuLabel>
                        <NavigationMenuLink href="#" description="Over 120 connected tools.">Browse all</NavigationMenuLink>
                        <NavigationMenuLink href="#" description="Build on our endpoints.">API</NavigationMenuLink>
                        <NavigationMenuLink href="#" description="Push events to your app.">Webhooks</NavigationMenuLink>
                      </NavigationMenuSplitPane>
                      <NavigationMenuSplitPane value="security">
                        <NavigationMenuLabel>Security</NavigationMenuLabel>
                        <NavigationMenuLink href="#" description="Okta, Google and more.">Single sign-on</NavigationMenuLink>
                        <NavigationMenuLink href="#" description="Every change, recorded.">Audit logs</NavigationMenuLink>
                        <NavigationMenuLink href="#" description="SOC 2 and GDPR.">Compliance</NavigationMenuLink>
                      </NavigationMenuSplitPane>
                    </NavigationMenuSplitPanes>
                  </NavigationMenuSplit>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem value="company">
                <NavigationMenuTrigger>Company</NavigationMenuTrigger>
                <NavigationMenuContent className="w-[17rem] sm:w-[20rem]">
                  <NavigationMenuLink href="#" icon={UsersIcon} description="The people behind the product.">
                    About us
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#" icon={RocketIcon} description="Join a small, fast team.">
                    Careers
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#" icon={LifeBuoyIcon} description="Talk to a real person.">
                    Contact
                  </NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem value="pricing">
                <NavigationMenuLink href="#">Pricing</NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        ) : (
          <NavigationMenu defaultValue="product">
            <NavigationMenuList>
              <NavigationMenuItem value="product">
                <NavigationMenuTrigger>Product</NavigationMenuTrigger>
                <NavigationMenuContent className="w-[17rem] sm:w-[34rem] sm:grid sm:grid-cols-[1fr_1.1fr] sm:gap-1">
                  <NavigationMenuLink
                    href="#"
                    className="hidden flex-col justify-between gap-10 bg-[#F7F7F6] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70 sm:row-span-4 sm:flex"
                  >
                    <span className="grid size-9 place-items-center rounded-xl bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                      <SparklesIcon className="size-4" />
                    </span>
                    <span>
                      <span className="block text-sm font-medium">What&apos;s new</span>
                      <span className="mt-0.5 block text-xs leading-snug text-muted-foreground">
                        Automations 2.0 ships today, with branching and retries built in.
                      </span>
                    </span>
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#" icon={ChartLineIcon} description="Track growth as it happens.">
                    Analytics
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#" icon={WorkflowIcon} description="Build flows without code.">
                    Automations
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#" icon={WebhookIcon} description="Connect the tools you use.">
                    Integrations
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#" icon={ShieldCheckIcon} description="Audit logs and SSO.">
                    Security
                  </NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem value="resources">
                <NavigationMenuTrigger>Resources</NavigationMenuTrigger>
                <NavigationMenuContent className="w-[17rem] sm:w-[20rem]">
                  <NavigationMenuLabel>Learn</NavigationMenuLabel>
                  <NavigationMenuLink href="#" icon={BookOpenIcon} description="Guides and API reference.">
                    Documentation
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#" icon={CompassIcon} description="Start here, step by step.">
                    Tutorials
                  </NavigationMenuLink>
                  <NavigationMenuLabel>Support</NavigationMenuLabel>
                  <NavigationMenuLink href="#" icon={RocketIcon} description="See what shipped this week.">
                    Changelog
                  </NavigationMenuLink>
                  <NavigationMenuLink href="#" icon={LifeBuoyIcon} description="Talk to a real person.">
                    Help center
                  </NavigationMenuLink>
                </NavigationMenuContent>
              </NavigationMenuItem>

              <NavigationMenuItem value="pricing">
                <NavigationMenuLink href="#">Pricing</NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem value="about">
                <NavigationMenuLink href="#">About</NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>
        )}
      </div>
    </div>
  );
}
