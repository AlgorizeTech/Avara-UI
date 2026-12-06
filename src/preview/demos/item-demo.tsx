"use client";

import { useState } from "react";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemGroupLabel,
  ItemMedia,
  ItemMeta,
  ItemTitle,
} from "@/components/custom/blocks/ItemBlock";
import {
  BellIcon,
  CheckIcon,
  ChevronRightIcon,
  CreditCardIcon,
  DatabaseIcon,
  GitBranchIcon,
  LockIcon,
  MailIcon,
  MessageSquareIcon,
  SproutIcon,
  UsersIcon,
  WebhookIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";

const people = [
  { name: "Ana Watson", role: "Design lead", seen: "Now", status: "online", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg" },
  { name: "Tom Hardy", role: "Engineering", seen: "12m", status: "away", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg" },
  { name: "Mara Jade", role: "Operations", seen: "1h", status: "online", src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg" },
  { name: "Leo Silva", role: "Finance", seen: "Yesterday", status: undefined, src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg" },
] as const;

function TeamList() {
  return (
    <ItemGroup>
      <ItemGroupLabel>Team · 4</ItemGroupLabel>
      {people.map((person) => (
        <Item key={person.name} onClick={() => {}}>
          <ItemMedia variant="avatar" src={person.src} name={person.name} status={person.status} />
          <ItemContent>
            <ItemTitle>{person.name}</ItemTitle>
            <ItemDescription>{person.role}</ItemDescription>
          </ItemContent>
          <ItemMeta>{person.seen}</ItemMeta>
          <ItemActions>
            <button
              type="button"
              aria-label={`Message ${person.name}`}
              className="grid size-8 place-items-center rounded-full bg-[#F7F7F6] text-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-background/50 dark:hover:bg-background/70"
            >
              <MessageSquareIcon className="size-4" />
            </button>
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  );
}

const rows = [
  { icon: BellIcon, title: "Notifications", description: "Push, email and weekly digests", meta: "On" },
  { icon: LockIcon, title: "Security", description: "Passkeys and two-step sign-in", meta: "Strong" },
  { icon: CreditCardIcon, title: "Billing", description: "Plan, invoices and payment method", meta: "Pro" },
  { icon: UsersIcon, title: "Members", description: "Roles, invites and access", meta: "12" },
];

function SettingsList() {
  return (
    <ItemGroup>
      {rows.map(({ icon: Icon, title, description, meta }) => (
        <Item key={title} onClick={() => {}}>
          <ItemMedia>
            <Icon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{title}</ItemTitle>
            <ItemDescription>{description}</ItemDescription>
          </ItemContent>
          <ItemMeta className="flex items-center gap-1">
            {meta}
            <ChevronRightIcon className="size-4" />
          </ItemMeta>
        </Item>
      ))}
    </ItemGroup>
  );
}

const apps = [
  { icon: GitBranchIcon, title: "Git sync", description: "Open a pull request for every change you publish." },
  { icon: WebhookIcon, title: "Webhooks", description: "Send events to any endpoint the moment they happen." },
  { icon: DatabaseIcon, title: "Warehouse", description: "Stream usage into your own tables, hourly." },
  { icon: MailIcon, title: "Email digest", description: "A calm summary of the week in your inbox." },
];

function IntegrationCards() {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {apps.map(({ icon: Icon, title, description }) => (
        <Item key={title} variant="card" orientation="vertical">
          <ItemMedia>
            <Icon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{title}</ItemTitle>
            <ItemDescription>{description}</ItemDescription>
          </ItemContent>
          <ItemActions>
            <button
              type="button"
              className="h-9 flex-1 rounded-full bg-[#F7F7F6] px-4 text-sm font-medium text-foreground transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-background/50 dark:hover:bg-background/70"
            >
              Connect
            </button>
          </ItemActions>
        </Item>
      ))}
    </div>
  );
}

const plans = [
  { id: "free", icon: SproutIcon, title: "Starter", description: "For side projects and trying things out.", price: "$0" },
  { id: "pro", icon: ZapIcon, title: "Pro", description: "Unlimited projects and priority support.", price: "$12" },
  { id: "team", icon: UsersIcon, title: "Team", description: "Shared workspaces, roles and audit logs.", price: "$29" },
];

function PlanPicker() {
  const [plan, setPlan] = useState("pro");

  return (
    <ItemGroup surface="none" className="gap-2">
      {plans.map(({ id, icon: Icon, title, description, price }) => (
        <Item key={id} variant="well" selected={plan === id} onClick={() => setPlan(id)}>
          <ItemMedia className="bg-card group-data-[selected]/item:bg-[#F7F7F6] dark:group-data-[selected]/item:bg-background/50">
            <Icon />
          </ItemMedia>
          <ItemContent>
            <ItemTitle>{title}</ItemTitle>
            <ItemDescription>{description}</ItemDescription>
          </ItemContent>
          <ItemMeta className="flex items-center gap-2 text-sm font-medium text-foreground">
            {price}
            <span className="grid size-4 place-items-center text-primary">
              {plan === id && <CheckIcon animateOnMount className="size-4" />}
            </span>
          </ItemMeta>
        </Item>
      ))}
    </ItemGroup>
  );
}

const EXAMPLES = {
  team: { Example: TeamList, width: "max-w-xl" },
  settings: { Example: SettingsList, width: "max-w-xl" },
  integrations: { Example: IntegrationCards, width: "max-w-2xl" },
  plans: { Example: PlanPicker, width: "max-w-xl" },
};

export default function ItemDemo({ example = "team" }: { example?: keyof typeof EXAMPLES }) {
  const { Example, width } = EXAMPLES[example] ?? EXAMPLES.team;
  return (
    <div className="w-full">
      <div className={`mx-auto w-full ${width} p-4 sm:p-6 md:p-8`}>
        <Example />
      </div>
    </div>
  );
}
