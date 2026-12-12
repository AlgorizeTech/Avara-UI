"use client";

import {
  DiscordIcon,
  GitHubIcon,
  GsapIcon,
  MotionIcon,
  NextjsIcon,
  ReactIcon,
  SlackIcon,
  StripeIcon,
  TailwindIcon,
  TypeScriptIcon,
} from "@/components/custom/blocks/Icons";
import { TechStack, TechStackGroup, TechStackTool } from "@/components/custom/blocks/TechStackBlock";

const logo = (slug: string, className?: string) => (
  <img src={"https://cdn.simpleicons.org/" + slug} alt="" loading="lazy" className={className} />
);

function Tray() {
  return (
    <TechStack label="Our stack" description="What we build and ship Acme with.">
      <TechStackGroup title="Frontend">
        <TechStackTool name="React" note="UI library" icon={<ReactIcon />} />
        <TechStackTool name="Next.js" note="App Router" icon={<NextjsIcon fill="currentColor" />} />
        <TechStackTool name="TypeScript" note="Type safety" icon={<TypeScriptIcon />} />
        <TechStackTool name="Tailwind CSS" note="Styling" icon={<TailwindIcon />} />
        <TechStackTool name="Motion" note="Animation" icon={<MotionIcon />} />
        <TechStackTool name="GSAP" note="Scroll effects" icon={<GsapIcon />} />
      </TechStackGroup>
      <TechStackGroup title="Backend">
        <TechStackTool name="Node.js" note="Runtime" icon={logo("nodedotjs")} />
        <TechStackTool name="PostgreSQL" note="Database" icon={logo("postgresql")} />
        <TechStackTool name="Prisma" note="ORM" icon={logo("prisma", "dark:invert")} />
        <TechStackTool name="Redis" note="Cache and queues" icon={logo("redis")} />
        <TechStackTool name="Stripe" note="Payments" icon={<StripeIcon />} />
        <TechStackTool name="Resend" note="Email" icon={logo("resend", "dark:invert")} />
      </TechStackGroup>
      <TechStackGroup title="Infrastructure">
        <TechStackTool name="Vercel" note="Hosting" icon={logo("vercel", "dark:invert")} />
        <TechStackTool name="Cloudflare" note="CDN and DNS" icon={logo("cloudflare")} />
        <TechStackTool name="Docker" note="Containers" icon={logo("docker")} />
        <TechStackTool name="GitHub Actions" note="CI and CD" icon={logo("githubactions")} />
        <TechStackTool name="Sentry" note="Error tracking" icon={logo("sentry")} />
        <TechStackTool name="PostHog" note="Product analytics" icon={logo("posthog")} />
      </TechStackGroup>
    </TechStack>
  );
}

function Plain() {
  return (
    <TechStack variant="plain" label="Integrations" description="Connect Acme to the tools your team already uses.">
      <TechStackGroup title="Developer">
        <TechStackTool name="GitHub" note="Sync pull requests" href="https://github.com" icon={<GitHubIcon />} />
        <TechStackTool name="Linear" note="Link issues" href="https://linear.app" icon={logo("linear")} />
        <TechStackTool name="Sentry" note="Attach errors" href="https://sentry.io" icon={logo("sentry")} />
        <TechStackTool name="Vercel" note="Preview deploys" href="https://vercel.com" icon={logo("vercel", "dark:invert")} />
      </TechStackGroup>
      <TechStackGroup title="Team">
        <TechStackTool name="Slack" note="Channel alerts" href="https://slack.com" icon={<SlackIcon />} />
        <TechStackTool name="Discord" note="Community feed" href="https://discord.com" icon={<DiscordIcon />} />
        <TechStackTool name="Notion" note="Publish docs" href="https://notion.so" icon={logo("notion", "dark:invert")} />
        <TechStackTool name="Figma" note="Design handoff" href="https://figma.com" icon={logo("figma")} />
      </TechStackGroup>
    </TechStack>
  );
}

function Marks() {
  return (
    <TechStack variant="marks" label="Built with" interval={3600}>
      <TechStackGroup>
        <TechStackTool name="React" icon={<ReactIcon />} />
        <TechStackTool name="Next.js" icon={<NextjsIcon fill="currentColor" />} />
        <TechStackTool name="TypeScript" icon={<TypeScriptIcon />} />
        <TechStackTool name="Tailwind CSS" icon={<TailwindIcon />} />
        <TechStackTool name="Motion" icon={<MotionIcon />} />
        <TechStackTool name="GSAP" icon={<GsapIcon />} />
        <TechStackTool name="Stripe" icon={<StripeIcon />} />
      </TechStackGroup>
      <TechStackGroup>
        <TechStackTool name="GitHub" icon={<GitHubIcon />} />
        <TechStackTool name="Slack" icon={<SlackIcon />} />
        <TechStackTool name="Discord" icon={<DiscordIcon />} />
        <TechStackTool name="Vercel" icon={logo("vercel", "dark:invert")} />
      </TechStackGroup>
    </TechStack>
  );
}

function Single() {
  return (
    <TechStack label="Powered by" description="The pieces behind this page.">
      <TechStackGroup>
        <TechStackTool name="Next.js" note="Framework" icon={<NextjsIcon fill="currentColor" />} />
        <TechStackTool name="Tailwind CSS" note="Styling" icon={<TailwindIcon />} />
        <TechStackTool name="Stripe" note="Payments" icon={<StripeIcon />} />
      </TechStackGroup>
    </TechStack>
  );
}

export default function TechStackDemo({ example = "tray" }: { example?: "tray" | "plain" | "marks" | "single" }) {
  const Example = { tray: Tray, plain: Plain, marks: Marks, single: Single }[example];
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-3xl p-4 sm:p-6 md:p-8">
        <Example />
      </div>
    </div>
  );
}
