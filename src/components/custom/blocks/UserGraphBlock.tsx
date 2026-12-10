"use client";

import React, { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  BookOpenIcon as BookOpen,
  ChartNoAxesColumnIcon as ChartNoAxesColumn,
  CodeIcon as Code,
  CreditCardIcon as CreditCard,
  DatabaseIcon as Database,
  GlobeIcon as Globe,
  MailIcon as Mail,
  MessageCircleIcon as MessageCircle,
  MessageSquareIcon as MessageSquare,
  MicIcon as Mic,
  PhoneIcon as Phone,
  SendIcon as Send,
  Share2Icon as Share2,
  UserIcon as User,
  WaypointsIcon as Waypoints,
  WebhookIcon as Webhook,
  WorkflowIcon as Workflow,
} from "@/components/custom/ui/animated-icons";
import { GraphFace, GraphLink, GRAPH_KEYFRAMES, TRAY, WELL, WELL_DEEP, accentVars } from "@/components/custom/ui/graph-kit";
import { GitHubIcon } from "./Icons";
import { blurIn, usePrefersReducedMotion } from "@/lib/animate";
import { cn } from "@/lib/utils";

// --- Types ---
export interface OrbitTool {
  id: string;
  name: string;
  icon: React.ElementType;
}

export interface SubApp {
  id: string;
  name: string;
  icon: React.ElementType;
  /** Tint of the chip, for example `bg-teal-50 dark:bg-teal-950/80`. */
  bgColor: string;
  /** Colour of the glyph, for example `text-teal-600 dark:text-teal-400`. */
  textColor: string;
  /** @deprecated Chips are no longer outlined. Ignored. */
  borderColor?: string;
  customText?: string;
}

export interface SubAgent {
  id: string;
  title: string;
  role: string;
  avatarUrl: string;
  status: "online" | "idle" | "offline" | string;
  /** Left position of the card, in percent of the width. */
  percentX: number;
  /** Where its connector lands, in the 1000-wide viewBox. Keep it equal to `percentX * 10`. */
  svgX: number;
  apps: SubApp[];
}

export interface UserGraphProps extends React.HTMLAttributes<HTMLDivElement> {
  color?: string;
  orbitTools?: OrbitTool[];
  subAgents?: SubAgent[];
  orchestrator?: { name: string; role: string; avatarUrl: string };
  defaultSelectedTool?: string;
  defaultSelectedAgentId?: string;
  autoPlay?: boolean;
  autoPlayInterval?: number;
}

// --- Surfaces ---
const RAISED = "shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]";
const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const SOFT_EASE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const COMPACT_BELOW = 640;

// --- Data Configuration ---
const DEFAULT_ORBIT_TOOLS: OrbitTool[] = [
  { id: "slack", name: "Slack", icon: Share2 },
  { id: "whatsapp", name: "WhatsApp", icon: MessageCircle },
  { id: "telegram", name: "Telegram", icon: Send },
  { id: "email", name: "Email", icon: Mail },
  { id: "code", name: "Code", icon: Code },
  { id: "workflow", name: "Workflow", icon: Workflow },
  { id: "mcp", name: "MCP", icon: Webhook },
  { id: "tree", name: "Tree", icon: Waypoints },
  { id: "chat", name: "Chat", icon: MessageSquare },
  { id: "voice", name: "Voice", icon: Mic },
  { id: "phone", name: "Phone", icon: Phone },
];

const DEFAULT_SUB_AGENTS: SubAgent[] = [
  {
    id: "sales",
    title: "Sales Lead",
    role: "Enterprise Conversions",
    avatarUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790158814/photo-1500648767791-00dcc994a43e-1790158812212.jpg",
    status: "online",
    percentX: 10,
    svgX: 100,
    apps: [
      { id: "hubspot", name: "HubSpot", icon: Globe, bgColor: "bg-teal-50 dark:bg-teal-950/80", textColor: "text-teal-600 dark:text-teal-400" },
      { id: "salesforce", name: "Salesforce", icon: Globe, bgColor: "bg-sky-50 dark:bg-sky-950/80", textColor: "text-sky-600 dark:text-sky-400" },
      { id: "stripe", name: "Stripe", icon: CreditCard, bgColor: "bg-amber-50 dark:bg-amber-950/80", textColor: "text-amber-600 dark:text-amber-400", customText: "S" },
    ],
  },
  {
    id: "marketing",
    title: "Marketing Director",
    role: "Global Campaigns",
    avatarUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
    status: "online",
    percentX: 30,
    svgX: 300,
    apps: [
      { id: "web", name: "Website", icon: Globe, bgColor: "bg-muted", textColor: "text-foreground" },
      { id: "analytics", name: "Analytics", icon: ChartNoAxesColumn, bgColor: "bg-blue-50 dark:bg-blue-950/80", textColor: "text-blue-600 dark:text-blue-400" },
      { id: "mailchimp", name: "Mailchimp", icon: Send, bgColor: "bg-purple-50 dark:bg-purple-950/80", textColor: "text-purple-600 dark:text-purple-400" },
    ],
  },
  {
    id: "support",
    title: "Support Lead",
    role: "Priority Escalations",
    avatarUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790159965/photo-1519085360753-af0119f7cbe7-1790159970113.jpg",
    status: "idle",
    percentX: 50,
    svgX: 500,
    apps: [
      { id: "notion", name: "Notion", icon: BookOpen, bgColor: "bg-muted", textColor: "text-foreground" },
      { id: "zendesk", name: "Zendesk", icon: Database, bgColor: "bg-rose-50 dark:bg-rose-950/80", textColor: "text-rose-600 dark:text-rose-400", customText: "Z" },
      { id: "intercom", name: "Intercom", icon: MessageSquare, bgColor: "bg-pink-50 dark:bg-pink-950/80", textColor: "text-pink-600 dark:text-pink-400" },
    ],
  },
  {
    id: "accountant",
    title: "Financial Officer",
    role: "Billing & Audit",
    avatarUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790158814/photo-1573496359142-b8d87734a5a2-1790158812214.jpg",
    status: "online",
    percentX: 70,
    svgX: 700,
    apps: [
      { id: "quickbooks", name: "Books", icon: CreditCard, bgColor: "bg-violet-50 dark:bg-violet-950/80", textColor: "text-violet-600 dark:text-violet-400", customText: "qb" },
      { id: "xero", name: "Xero", icon: Globe, bgColor: "bg-orange-50 dark:bg-orange-950/80", textColor: "text-orange-600 dark:text-orange-400", customText: "xero" },
      { id: "paypal", name: "PayPal", icon: CreditCard, bgColor: "bg-blue-50 dark:bg-blue-950/80", textColor: "text-blue-600 dark:text-blue-400" },
    ],
  },
  {
    id: "analyst",
    title: "Data Engineer",
    role: "BI & Pipeline Systems",
    avatarUrl:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790158814/photo-1522075469751-3a6694fb2f61-1790158812213.jpg",
    status: "online",
    percentX: 90,
    svgX: 900,
    apps: [
      { id: "drive", name: "Drive", icon: Database, bgColor: "bg-amber-50 dark:bg-amber-950/80", textColor: "text-amber-600 dark:text-amber-400" },
      { id: "sheets", name: "Sheets", icon: ChartNoAxesColumn, bgColor: "bg-emerald-50 dark:bg-emerald-950/80", textColor: "text-emerald-600 dark:text-emerald-400" },
      { id: "github", name: "GitHub", icon: GitHubIcon, bgColor: "bg-muted", textColor: "text-foreground" },
    ],
  },
];

const DEFAULT_ORCHESTRATOR = {
  name: "John Doe",
  role: "Senior Product Designer",
  avatarUrl:
    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_300,c_limit/v1790150480/photo-1506794778202-cad84cf45f1d-1790150482275.jpg",
};

// --- Private parts ---

function AppChip({ app, size }: { app: SubApp; size: string }) {
  return (
    <span className="group/app relative flex" data-intro>
      <span
        className={cn(
          "flex items-center justify-center rounded-full transition-transform duration-500 group-hover/app:-translate-y-0.5",
          SOFT_EASE,
          size,
          app.bgColor,
          app.textColor,
        )}
      >
        {app.customText ? (
          <span className="font-mono text-[10px] font-semibold uppercase tracking-tighter">{app.customText}</span>
        ) : (
          <app.icon className="size-3.5" />
        )}
      </span>
      <span
        className={cn(
          "pointer-events-none absolute left-1/2 top-full z-40 mt-1.5 -translate-x-1/2 whitespace-nowrap rounded-full bg-foreground px-2.5 py-1 text-[11px] font-medium text-background",
          "translate-y-1 opacity-0 blur-sm transition-[opacity,transform,filter] duration-500 group-hover/app:translate-y-0 group-hover/app:opacity-100 group-hover/app:blur-0",
          SOFT_EASE,
        )}
      >
        {app.name}
      </span>
    </span>
  );
}

export function UserGraph({
  color = "primary",
  orbitTools = DEFAULT_ORBIT_TOOLS,
  subAgents = DEFAULT_SUB_AGENTS,
  orchestrator = DEFAULT_ORCHESTRATOR,
  defaultSelectedTool = "phone",
  defaultSelectedAgentId,
  autoPlay = true,
  autoPlayInterval = 2500,
  className,
  style,
  ...props
}: UserGraphProps) {
  const [selectedTool, setSelectedTool] = useState<string>(defaultSelectedTool);
  const [selectedAgentId, setSelectedAgentId] = useState<string>(
    defaultSelectedAgentId || subAgents[0]?.id || "sales",
  );
  const [hoveredAgentId, setHoveredAgentId] = useState<string | null>(null);
  const [compact, setCompact] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<{ top: number; height: number } | null>(null);
  const reduced = usePrefersReducedMotion();

  // The layout follows the width of the column it sits in, not the window.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => setCompact(root.clientWidth < COMPACT_BELOW);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(root);
    return () => observer.disconnect();
  }, []);

  // The pill behind the active timeline row slides to it. Rows are measured from layout offsets.
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list || !compact) return;
    const place = () => {
      const row = list.querySelector<HTMLElement>("[aria-pressed='true']");
      setPill(row ? { top: row.offsetTop, height: row.offsetHeight } : null);
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(list);
    return () => ro.disconnect();
  }, [compact, selectedAgentId, subAgents]);

  // First load: the user, the orbit, the orchestrator, then each agent, one after another.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    blurIn(Array.from(root.querySelectorAll<HTMLElement>("[data-intro]")), 32);
  }, [compact]);

  // Walk the highlight around the orbit.
  useEffect(() => {
    if (!autoPlay || reduced || orbitTools.length <= 1) return;
    const timer = setInterval(() => {
      setSelectedTool((prev) => {
        const current = orbitTools.findIndex((t) => t.id === prev);
        let next: number;
        do {
          next = Math.floor(Math.random() * orbitTools.length);
        } while (next === current);
        return orbitTools[next]?.id ?? prev;
      });
    }, autoPlayInterval);
    return () => clearInterval(timer);
  }, [autoPlay, autoPlayInterval, orbitTools, reduced]);

  const radius = compact ? 115 : 140;
  const stage = compact ? 270 : 320;
  const selectedIndex = orbitTools.findIndex((t) => t.id === selectedTool);
  const reach = (index: number) => {
    const angle = ((index / orbitTools.length) * 360 - 90) * (Math.PI / 180);
    return { x: radius * Math.cos(angle), y: radius * Math.sin(angle) };
  };
  const selectedPos = selectedIndex >= 0 ? reach(selectedIndex) : null;
  const avatar = compact ? 48 : 64;

  // The connector runs from the edge of the avatar to the edge of the node.
  let spoke: { x1: number; y1: number; x2: number; y2: number } | null = null;
  if (selectedPos) {
    const length = Math.hypot(selectedPos.x, selectedPos.y) || 1;
    const ux = selectedPos.x / length;
    const uy = selectedPos.y / length;
    const from = avatar / 2 + 4;
    const to = length - 22;
    spoke = { x1: ux * from, y1: uy * from, x2: ux * to, y2: uy * to };
  }

  return (
    <div
      ref={rootRef}
      style={{ ...accentVars(color), ...style }}
      className={cn("w-full", className)}
      {...props}
    >
      <style>{GRAPH_KEYFRAMES}</style>

      <div className={cn("relative w-full overflow-hidden p-4 sm:p-6", TRAY)}>
        <div className="mx-auto flex w-full max-w-5xl flex-col items-center">
          {/* TOP TIER: the user, with the channels in orbit */}
          <div
            className="relative my-2 flex items-center justify-center"
            style={{ width: stage, height: stage }}
          >
            <div className={cn("absolute rounded-full", WELL)} style={{ width: radius * 2 + 44, height: radius * 2 + 44 }} />
            <div className={cn("absolute rounded-full", WELL_DEEP)} style={{ width: radius * 1.25, height: radius * 1.25 }} />

            <svg
              aria-hidden
              className="pointer-events-none absolute inset-0 size-full overflow-visible"
              viewBox={`${-stage / 2} ${-stage / 2} ${stage} ${stage}`}
            >
              <circle
                r={radius}
                fill="none"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeDasharray="0.1 7"
                className="stroke-foreground/25"
              />
              {spoke && (
                <g key={selectedTool}>
                  <line {...spoke} pathLength={100} strokeLinecap="round" strokeWidth={2} stroke="var(--graph-accent)" strokeOpacity={0.3} className="graph-draw" />
                  <line {...spoke} pathLength={100} strokeLinecap="round" strokeWidth={2} stroke="var(--graph-accent)" className="graph-flow" />
                </g>
              )}
            </svg>

            {/* The user: two soft halos, then the face of the graph */}
            <span className="graph-halo pointer-events-none absolute rounded-full" style={{ width: avatar, height: avatar }} />
            <span className="graph-halo pointer-events-none absolute rounded-full" style={{ width: avatar, height: avatar, animationDelay: "1.6s" }} />
            <span
              data-intro
              className={cn(
                "relative z-20 flex items-center justify-center rounded-full bg-[var(--graph-accent)] text-[var(--graph-on-accent)] ring-4 ring-card",
                RAISED,
              )}
              style={{ width: avatar, height: avatar }}
            >
              <User className={compact ? "size-5" : "size-7"} />
            </span>

            {orbitTools.map((tool, index) => {
              const { x, y } = reach(index);
              const isSelected = tool.id === selectedTool;
              const labelAbove = y < -15;
              return (
                <div
                  key={tool.id}
                  style={{ transform: `translate(${x}px, ${y}px)` }}
                  className={cn("absolute flex items-center justify-center", isSelected ? "z-50" : "z-30")}
                >
                  <button
                    type="button"
                    data-intro
                    aria-label={tool.name}
                    aria-pressed={isSelected}
                    onClick={() => setSelectedTool(tool.id)}
                    className={cn(
                      "flex size-8 items-center justify-center rounded-full outline-none transition-[transform,background-color,color,box-shadow] duration-500 sm:size-9",
                      SOFT_EASE,
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      isSelected
                        ? cn(
                            "scale-110 bg-[var(--graph-accent)] text-[var(--graph-on-accent)]",
                            RAISED,
                          )
                        : cn("bg-card text-muted-foreground hover:-translate-y-0.5 hover:text-foreground active:scale-[0.98]", SURFACE),
                    )}
                  >
                    <tool.icon className="size-4" />
                  </button>
                  {isSelected && (
                    <span
                      className={cn(
                        "pointer-events-none absolute left-1/2 -translate-x-1/2",
                        labelAbove ? "bottom-full mb-2.5" : "top-full mt-2.5",
                      )}
                    >
                      <span className="graph-pop block whitespace-nowrap rounded-full bg-foreground px-2.5 py-1 text-[11px] font-medium text-background">
                        {tool.name}
                      </span>
                    </span>
                  )}
                </div>
              );
            })}
          </div>

          {!compact ? (
            /* WIDE: orchestrator, then the agents fanning out beneath it */
            <div className="relative h-[380px] w-full">
              <svg
                aria-hidden
                className="pointer-events-none absolute inset-0 size-full overflow-visible"
                viewBox="0 0 1000 380"
                preserveAspectRatio="none"
              >
                <GraphLink d="M 500 -135 L 500 40" delay={0} />
                {subAgents.map((agent, idx) => (
                  <GraphLink
                    key={agent.id}
                    d={`M 500 152 C 500 190, ${agent.svgX} 168, ${agent.svgX} 206`}
                    lit={hoveredAgentId === agent.id}
                    delay={idx * 0.55}
                  />
                ))}
              </svg>

              <div className="absolute left-1/2 top-[35px] z-20 flex -translate-x-1/2 flex-col items-center">
                <span data-intro className={cn("rounded-full", RAISED)}>
                  <GraphFace name={orchestrator.name} src={orchestrator.avatarUrl} size="size-16" status="online" className="[&>span:first-child]:ring-4" />
                </span>
                <div className="mt-1.5 text-center" data-intro>
                  <h4 className="whitespace-nowrap text-sm font-medium text-foreground">{orchestrator.name}</h4>
                  <p className="whitespace-nowrap text-xs text-muted-foreground">{orchestrator.role}</p>
                </div>
              </div>

              <div className="absolute inset-0 z-10">
                {subAgents.map((agent) => {
                  const isHovered = hoveredAgentId === agent.id;
                  const isDimmed = hoveredAgentId !== null && !isHovered;
                  return (
                    <div
                      key={agent.id}
                      tabIndex={0}
                      style={{ left: `${agent.percentX}%` }}
                      onMouseEnter={() => setHoveredAgentId(agent.id)}
                      onMouseLeave={() => setHoveredAgentId(null)}
                      onFocus={() => setHoveredAgentId(agent.id)}
                      onBlur={() => setHoveredAgentId(null)}
                      className={cn(
                        "absolute top-[206px] flex w-[19%] -translate-x-1/2 cursor-pointer flex-col items-center rounded-[1.25rem] outline-none transition-opacity duration-500 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring",
                        "before:absolute before:-inset-x-1.5 before:-inset-y-2 before:-z-10 before:rounded-[1.5rem] before:bg-[var(--graph-accent)]/[0.07] before:opacity-0 before:transition-opacity before:duration-500",
                        isHovered && "before:opacity-100",
                        SOFT_EASE,
                        isHovered ? "z-30" : "z-10",
                        isDimmed ? "opacity-50" : "opacity-100",
                      )}
                    >
                      <span
                        data-intro
                        className={cn(
                          "rounded-full transition-[transform,box-shadow] duration-500",
                          SOFT_EASE,
                          isHovered ? cn("-translate-y-0.5 scale-105", RAISED) : SURFACE,
                        )}
                      >
                        <GraphFace name={agent.title} src={agent.avatarUrl} size="size-[52px]" status={agent.status} />
                      </span>
                      <div className="mt-2 text-center" data-intro>
                        <p
                          className={cn(
                            "whitespace-nowrap text-xs font-medium transition-colors duration-500",
                            isHovered ? "text-[var(--graph-accent)]" : "text-foreground",
                          )}
                        >
                          {agent.title}
                        </p>
                        <p className="mt-0.5 hidden whitespace-nowrap text-[11px] text-muted-foreground lg:block">{agent.role}</p>
                      </div>
                      <div className={cn("mt-2.5 flex items-center gap-1 rounded-full p-1", WELL)}>
                        {agent.apps.map((app) => (
                          <AppChip key={app.id} app={app} size="size-7" />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            /* COMPACT: the same people as a vertical timeline */
            <div className="mx-auto mt-2 flex w-full max-w-sm flex-col gap-3">
              <div className="relative">
                <div className={cn("flex items-center gap-3 rounded-[1.25rem] p-2.5 pr-3", WELL)} data-intro>
                  <GraphFace name={orchestrator.name} src={orchestrator.avatarUrl} size="size-11" status="online" />
                  <div className="min-w-0 flex-1">
                    <h4 className="truncate text-sm font-medium text-foreground">{orchestrator.name}</h4>
                    <p className="truncate text-xs text-muted-foreground">{orchestrator.role}</p>
                  </div>
                  <span className="shrink-0 whitespace-nowrap rounded-full bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                    Active lead
                  </span>
                </div>
              </div>

              <div ref={listRef} className="relative flex flex-col gap-2">
                <span aria-hidden className="absolute bottom-6 left-[1.625rem] top-0 w-px -translate-x-1/2 bg-foreground/10" />
                {pill && (
                  <span
                    aria-hidden
                    className={cn(
                      "pointer-events-none absolute inset-x-0 top-0 rounded-[1.25rem] bg-[var(--graph-accent)]/[0.08] transition-[transform,height] duration-500 motion-reduce:transition-none",
                      SOFT_EASE,
                    )}
                    style={{ transform: `translateY(${pill.top}px)`, height: pill.height }}
                  />
                )}
                {subAgents.map((agent) => {
                  const isActive = selectedAgentId === agent.id;
                  return (
                    <button
                      key={agent.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setSelectedAgentId(agent.id)}
                      className={cn(
                        "relative flex items-center gap-3 rounded-[1.25rem] p-2.5 pr-3 text-left outline-none transition-[background-color] duration-500",
                        SOFT_EASE,
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                        isActive ? "bg-transparent" : cn(WELL, "hover:bg-[#EFEFED] dark:hover:bg-background/70"),
                      )}
                    >
                      <span data-intro className="relative z-10">
                        <GraphFace name={agent.title} src={agent.avatarUrl} size="size-11" status={agent.status} />
                      </span>
                      <span className="min-w-0 flex-1" data-intro>
                        <span
                          className={cn(
                            "block truncate text-sm font-medium transition-colors duration-500",
                            isActive ? "text-[var(--graph-accent)]" : "text-foreground",
                          )}
                        >
                          {agent.title}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">{agent.role}</span>
                      </span>
                      <span className="flex shrink-0 items-center gap-1">
                        {agent.apps.map((app) => (
                          <span
                            key={app.id}
                            title={app.name}
                            data-intro
                            className={cn("flex size-6 items-center justify-center rounded-full", app.bgColor, app.textColor)}
                          >
                            {app.customText ? (
                              <span className="font-mono text-[9px] font-semibold uppercase tracking-tighter">{app.customText}</span>
                            ) : (
                              <app.icon className="size-3" />
                            )}
                          </span>
                        ))}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default UserGraph;
