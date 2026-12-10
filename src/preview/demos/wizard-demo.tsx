"use client";

import {
  Wizard,
  WizardContainer,
  WizardDescription,
  WizardInput,
  WizardNavigation,
  WizardOption,
  WizardOptionGroup,
  WizardProgress,
  WizardStep,
  WizardSuccess,
  WizardTextarea,
  WizardTitle,
} from "@/components/custom/blocks/WizardBlock";
import {
  CheckCircle2Icon,
  CodeIcon,
  GitBranchIcon,
  LayersIcon,
  MessageSquareIcon,
  PaletteIcon,
  RocketIcon,
  SparklesIcon,
  ThumbsDownIcon,
  ThumbsUpIcon,
  UserIcon,
  UsersIcon,
  ZapIcon,
} from "@/components/custom/ui/animated-icons";
import { toBlockColor } from "@/lib/accent";
import { useState } from "react";

const TEAMS = [
  { value: "product", title: "Product", description: "Roadmaps, specs and launches", icon: <RocketIcon /> },
  { value: "engineering", title: "Engineering", description: "Sprints, bugs and releases", icon: <CodeIcon /> },
  { value: "design", title: "Design", description: "Reviews, assets and handoff", icon: <PaletteIcon /> },
  { value: "marketing", title: "Marketing", description: "Campaigns and content", icon: <SparklesIcon /> },
];

const AUDIENCES = [
  { value: "team", title: "My team", description: "Shared with people I work with", icon: <UsersIcon /> },
  { value: "me", title: "Just me", description: "A personal space to start", icon: <UserIcon /> },
];

const TOOLS = [
  { value: "github", title: "GitHub", description: "Link pull requests", icon: <GitBranchIcon /> },
  { value: "slack", title: "Slack", description: "Post updates to a channel", icon: <MessageSquareIcon /> },
  { value: "figma", title: "Figma", description: "Embed design files", icon: <LayersIcon /> },
  { value: "zapier", title: "Zapier", description: "Automate the rest", icon: <ZapIcon /> },
];

const labelOf = (list: typeof TEAMS, value: string) => list.find((o) => o.value === value)?.title ?? "None";

function Onboarding({ color, initialStep, showProgress }: { color: string; initialStep: number; showProgress: boolean }) {
  const [name, setName] = useState("");
  const [audience, setAudience] = useState("");
  const [team, setTeam] = useState("");
  const [tools, setTools] = useState<string[]>([]);
  // Remounting the Wizard is what resets it to the first step.
  const [runKey, setRunKey] = useState(0);

  const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  const restart = () => {
    setName("");
    setAudience("");
    setTeam("");
    setTools([]);
    setRunKey((n) => n + 1);
  };

  return (
    <Wizard key={runKey} color={color} initialStep={initialStep} className="mx-auto max-w-4xl">
      {showProgress && <WizardProgress />}

      <WizardContainer>
        <WizardStep index={0} label="Workspace">
          <WizardTitle>Set up your workspace</WizardTitle>
          <WizardDescription>This is where your team's projects will live. You can change it later.</WizardDescription>
          <WizardInput
            label="Workspace name"
            placeholder="Acme Inc."
            value={name}
            onChange={(e) => setName(e.target.value)}
            hint={slug ? "Your link: avaraui.com/" + slug : "Use your company or team name."}
            autoComplete="organization"
          />
          <p className="-mb-2 text-xs font-medium text-foreground sm:text-[13px]">Who is this workspace for?</p>
          <WizardOptionGroup value={audience} onValueChange={setAudience} aria-label="Who the workspace is for">
            {AUDIENCES.map((option) => (
              <WizardOption key={option.value} {...option} />
            ))}
          </WizardOptionGroup>
          <WizardNavigation disabled={name.trim().length < 2 || !audience} />
        </WizardStep>

        <WizardStep index={1} label="Team">
          <WizardTitle>What will your team use it for?</WizardTitle>
          <WizardDescription>We'll set up the right templates and views to start.</WizardDescription>
          <WizardOptionGroup value={team} onValueChange={setTeam} aria-label="Team type">
            {TEAMS.map((option) => (
              <WizardOption key={option.value} {...option} />
            ))}
          </WizardOptionGroup>
          <WizardNavigation disabled={!team} />
        </WizardStep>

        <WizardStep index={2} label="Tools">
          <WizardTitle>Connect your tools</WizardTitle>
          <WizardDescription>Pick any that you use today. You can add more from Settings.</WizardDescription>
          <WizardOptionGroup multiple value={tools} onValueChange={setTools} aria-label="Integrations">
            {TOOLS.map((option) => (
              <WizardOption key={option.value} {...option} />
            ))}
          </WizardOptionGroup>
          <WizardNavigation skip nextLabel={tools.length ? "Continue with " + tools.length : "Continue"} />
        </WizardStep>

        <WizardStep
          index={3}
          label="Review"
          // Simulates the request that creates the workspace; the button shows a spinner while it runs.
          onNext={() => new Promise<void>((resolve) => setTimeout(resolve, 900))}
        >
          <WizardTitle>Ready to launch?</WizardTitle>
          <WizardDescription>Check the details below, then create your workspace.</WizardDescription>
          <dl className="rounded-[1.25rem] bg-[#F7F7F6] px-4 py-1.5 text-sm dark:bg-background/50">
            {[
              ["Workspace", name || "Untitled"],
              ["For", labelOf(AUDIENCES, audience)],
              ["Team", labelOf(TEAMS, team)],
              ["Integrations", tools.length ? tools.map((t) => labelOf(TOOLS, t)).join(", ") : "None yet"],
            ].map(([term, detail]) => (
              <div key={term} className="flex items-center justify-between gap-4 py-2.5">
                <dt className="text-muted-foreground">{term}</dt>
                <dd className="min-w-0 truncate text-right font-medium text-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
          <WizardNavigation nextLabel="Create workspace" />
        </WizardStep>

        <WizardStep index={4} label="Done">
          <WizardSuccess
            title={(name || "Your workspace") + " is live"}
            description="We've set everything up. Invite your teammates to get started."
          >
            <button
              type="button"
              onClick={restart}
              className="inline-flex h-11 items-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity duration-500 hover:opacity-90"
            >
              <UsersIcon className="size-4" />
              Invite teammates
            </button>
          </WizardSuccess>
        </WizardStep>
      </WizardContainer>
    </Wizard>
  );
}

const RATINGS = [
  { value: "great", title: "Loving it", description: "It does what I need", icon: <ThumbsUpIcon /> },
  { value: "rough", title: "Needs work", description: "Something gets in the way", icon: <ThumbsDownIcon /> },
];

const AREAS = [
  { value: "speed", title: "Speed", description: "Pages and saves feel slow" },
  { value: "design", title: "Design", description: "Layout or readability" },
  { value: "features", title: "Missing features", description: "Something I can't do yet" },
  { value: "bugs", title: "Bugs", description: "Things that break" },
];

function Feedback({ color, initialStep }: { color: string; initialStep: number }) {
  const [rating, setRating] = useState("");
  const [areas, setAreas] = useState<string[]>([]);
  const [message, setMessage] = useState("");
  const [runKey, setRunKey] = useState(0);

  return (
    <Wizard key={runKey} color={color} initialStep={initialStep} className="mx-auto max-w-4xl">
      <WizardContainer>
        <WizardStep index={0}>
          <WizardTitle>How is Avara UI working for you?</WizardTitle>
          <WizardDescription>It takes under a minute and goes straight to the team.</WizardDescription>
          <WizardOptionGroup value={rating} onValueChange={setRating} aria-label="Overall rating">
            {RATINGS.map((option) => (
              <WizardOption key={option.value} {...option} />
            ))}
          </WizardOptionGroup>
          <WizardNavigation disabled={!rating} />
        </WizardStep>

        <WizardStep index={1}>
          <WizardTitle>What should we improve first?</WizardTitle>
          <WizardDescription>Choose as many as you like.</WizardDescription>
          <WizardOptionGroup multiple value={areas} onValueChange={setAreas} aria-label="Areas to improve">
            {AREAS.map((option) => (
              <WizardOption key={option.value} {...option} />
            ))}
          </WizardOptionGroup>
          <WizardNavigation skip />
        </WizardStep>

        <WizardStep index={2} onNext={() => new Promise<void>((resolve) => setTimeout(resolve, 700))}>
          <WizardTitle>Anything else we should know?</WizardTitle>
          <WizardDescription>Optional, but the details help us a lot.</WizardDescription>
          <WizardTextarea
            label="Your message"
            placeholder="Tell us what happened or what you'd love to see…"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          <WizardNavigation nextLabel="Send feedback" />
        </WizardStep>

        <WizardStep index={3}>
          <WizardSuccess title="Thanks for the feedback" description="Every note is read by someone on the team.">
            <button
              type="button"
              onClick={() => {
                setRating("");
                setAreas([]);
                setMessage("");
                setRunKey((n) => n + 1);
              }}
              className="inline-flex h-11 items-center rounded-full bg-[#F7F7F6] px-5 text-sm font-medium text-foreground transition-colors duration-500 hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70"
            >
              Send another
            </button>
          </WizardSuccess>
        </WizardStep>
      </WizardContainer>
    </Wizard>
  );
}

function Focus({ color }: { color: string }) {
  const [runKey, setRunKey] = useState(0);

  return (
    <Wizard key={runKey} variant="focus" color={color}>
      <WizardContainer>
        <WizardStep index={0} label="Name">
          <WizardTitle>1. What's your first name?</WizardTitle>
          <WizardInput placeholder="Type your answer here..." autoComplete="given-name" aria-label="First name" />
          <WizardNavigation />
        </WizardStep>

        <WizardStep index={1} label="Role">
          <WizardTitle>2. What is your role?</WizardTitle>
          <WizardDescription>We will customize your dashboard based on this.</WizardDescription>
          <WizardInput placeholder="e.g. Frontend Developer" aria-label="Role" />
          <WizardNavigation />
        </WizardStep>

        <WizardStep index={2} label="Done">
          <div className="flex flex-col items-center text-center">
            <div className="mb-8 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20">
              <CheckCircle2Icon className="h-10 w-10" animateOnMount />
            </div>
            <WizardTitle>You're all set!</WizardTitle>
            <WizardDescription>Your workspace has been successfully configured.</WizardDescription>
            <button
              type="button"
              onClick={() => setRunKey((n) => n + 1)}
              className="mt-8 rounded-full bg-primary px-8 py-3.5 font-semibold text-primary-foreground transition-transform hover:scale-105"
            >
              Finish & Restart
            </button>
          </div>
        </WizardStep>
      </WizardContainer>
    </Wizard>
  );
}

export default function WizardDemo({
  color: pickedColor = "primary",
  flow = "onboarding",
  initialStep = 0,
  showProgress = true,
}: {
  color?: string;
  /** Which example flow to show. */
  flow?: "onboarding" | "focus" | "feedback";
  /** Step the wizard opens on. */
  initialStep?: number;
  /** Set false to leave <WizardProgress /> out of the tree. */
  showProgress?: boolean;
}) {
  const color = toBlockColor(pickedColor);

  return (
    <div className="w-full">
      <div
        className={
          flow === "focus"
            ? "mx-auto w-full max-w-7xl p-4 sm:p-6 md:p-8"
            : "mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8"
        }
      >
        {flow === "feedback" ? (
          <Feedback color={color} initialStep={initialStep} />
        ) : flow === "focus" ? (
          <Focus color={color} />
        ) : (
          <Onboarding color={color} initialStep={initialStep} showProgress={showProgress} />
        )}
      </div>
    </div>
  );
}
