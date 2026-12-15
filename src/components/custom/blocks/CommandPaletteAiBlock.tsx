"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { prefersReducedMotion } from "@/lib/animate";
import { cn } from "@/lib/utils";
import {
  ChartNoAxesColumnIcon,
  CircleHelpIcon,
  CreditCardIcon,
  FileTextIcon,
  HomeIcon,
  LifeBuoyIcon,
  SearchIcon,
  SettingsIcon,
  SparklesIcon,
} from "@/components/custom/ui/animated-icons";
import {
  WELL,
  SCROLL,
  at,
  matches,
  moveActive,
  KeyCap,
  ResultList,
  SearchField,
  BackButton,
  Chip,
  Hints,
  hintCap,
  MOVE_KEYS,
  ENTER_KEY,
  Shell,
  type CommandPaletteItemType,
  type ShellProps,
  type PaletteGroup,
} from "@/components/custom/ui/command-palette-parts";

type AiSegment = { type: "text"; content: string } | { type: "cite"; num: number };

interface AiSource {
  id: string;
  title: string;
  path: string;
  index: number;
}

interface AiEntry {
  id: string;
  question: string;
  keywords: string[];
  durationLabel: string;
  segments: AiSegment[];
  sources: AiSource[];
}

const text = (content: string): AiSegment => ({ type: "text", content });

const cite = (num: number): AiSegment => ({ type: "cite", num });

const AI_KNOWLEDGE_BASE: AiEntry[] = [
  {
    id: "ai-export-csv",
    question: "How do I export a report to CSV?",
    keywords: ["export", "report", "csv", "download", "schedule", "rows"],
    durationLabel: "Answered from 3 pages in 1.8s",
    segments: [
      text("Open the report, choose Export at the top right and pick CSV. "),
      cite(1),
      text(" The file downloads at once for up to 50,000 rows; larger reports are emailed to you as a link. "),
      cite(1),
      text(" "),
      cite(3),
      text(" To get the same file every week, turn on a scheduled export from the same menu. "),
      cite(2),
    ],
    sources: [
      { id: "src-export", title: "Export a report", path: "Help › Reports", index: 1 },
      { id: "src-scheduled", title: "Scheduled exports", path: "Help › Reports", index: 2 },
      { id: "src-limits", title: "Plan limits", path: "Help › Billing", index: 3 },
    ],
  },
  {
    id: "ai-invite-teammates",
    question: "How do I invite teammates?",
    keywords: ["invite", "teammate", "team", "member", "role", "user", "add"],
    durationLabel: "Answered from 3 pages in 1.5s",
    segments: [
      text("Go to Settings › Team and click Invite member at the top right. "),
      cite(1),
      text(" Enter one or more email addresses, choose a workspace role (Admin, Editor, or Viewer), and send. "),
      cite(1),
      text(" "),
      cite(2),
      text(" Pending invitations stay valid for 7 days and can be resent anytime from the Members list. "),
      cite(3),
    ],
    sources: [
      { id: "src-team", title: "Invite workspace members", path: "Help › Team", index: 1 },
      { id: "src-roles", title: "Roles & permissions", path: "Help › Security", index: 2 },
      { id: "src-pending", title: "Manage pending invites", path: "Help › Team", index: 3 },
    ],
  },
  {
    id: "ai-api-key",
    question: "Where do I find my API key?",
    keywords: ["api", "key", "token", "secret", "developer", "auth"],
    durationLabel: "Answered from 3 pages in 1.4s",
    segments: [
      text("Open Settings › Developer › API keys to view or generate keys. "),
      cite(1),
      text(" Secret keys are displayed only once when created, so copy and store them safely in your environment variables. "),
      cite(1),
      text(" "),
      cite(2),
      text(" You can rotate or revoke any key immediately with zero downtime for active webhooks. "),
      cite(3),
    ],
    sources: [
      { id: "src-apikeys", title: "Managing API keys", path: "Help › Developer", index: 1 },
      { id: "src-env", title: "Authentication best practices", path: "Help › Security", index: 2 },
      { id: "src-rotate", title: "Rotating secret keys", path: "Help › Developer", index: 3 },
    ],
  },
];

const AI_NO_MATCH: AiSegment[] = [
  text("I couldn't find this in the help center, so I won't guess. Someone on the support team can answer it."),
];

const AI_GOTO: CommandPaletteItemType[] = [
  { id: "ai-goto-home", label: "Home", icon: HomeIcon, shortcuts: ["G", "H"], keywords: ["dashboard", "overview", "main"] },
  { id: "ai-goto-reports", label: "Reports", icon: ChartNoAxesColumnIcon, shortcuts: ["G", "R"], keywords: ["analytics", "csv", "charts"] },
  { id: "ai-goto-billing", label: "Billing", icon: CreditCardIcon, shortcuts: ["G", "B"], keywords: ["plan", "invoices", "limits", "payment"] },
  { id: "ai-goto-settings", label: "Settings", icon: SettingsIcon, shortcuts: ["G", "S"], keywords: ["preferences", "team", "api", "account"] },
];

const SUPPORT_ITEM: CommandPaletteItemType = {
  id: "ai-contact-support",
  label: "Contact support",
  icon: LifeBuoyIcon,
};

function matchKnowledge(question: string): AiEntry | null {
  const normalized = question.trim().toLowerCase();
  if (!normalized) return null;
  return (
    AI_KNOWLEDGE_BASE.find((e) => e.question.toLowerCase() === normalized) ??
    AI_KNOWLEDGE_BASE.find((e) => e.keywords.some((k) => normalized.includes(k))) ??
    null
  );
}

const segmentLength = (segments: AiSegment[]) =>
  segments.reduce((sum, s) => sum + (s.type === "text" ? s.content.length : 1), 0);

export interface CommandPaletteAiProps extends ShellProps {
  /** Search field placeholder. */
  placeholder?: string;
  /** Called when a page or source is chosen. */
  onSelect?: (item: CommandPaletteItemType) => void;
}

export function CommandPaletteAi({
  placeholder = "Search or ask a question",
  onSelect,
  ...shell
}: CommandPaletteAiProps) {
  const listId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const timers = useRef<{ load?: number; stream?: number; leave?: number }>({});
  const [view, setView] = useState<"search" | "ai">("search");
  const [leaving, setLeaving] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [asked, setAsked] = useState("");
  const [entry, setEntry] = useState<AiEntry | null>(null);
  const [phase, setPhase] = useState<"loading" | "streaming" | "done">("loading");
  const [visible, setVisible] = useState(0);

  const clearTimers = () => {
    window.clearTimeout(timers.current.load);
    window.clearInterval(timers.current.stream);
    window.clearTimeout(timers.current.leave);
  };
  useEffect(() => clearTimers, []);

  /** Swap the body: the old content leaves in a short blur, the new one blurs in. */
  const swap = (change: () => void) => {
    window.clearTimeout(timers.current.leave);
    setLeaving(true);
    timers.current.leave = window.setTimeout(
      () => {
        change();
        setLeaving(false);
        inputRef.current?.focus();
      },
      prefersReducedMotion() ? 0 : 140,
    );
  };

  const ask = (raw: string) => {
    const question = raw.trim();
    if (!question) return;
    clearTimers();
    const found = matchKnowledge(question);
    const total = segmentLength(found ? found.segments : AI_NO_MATCH);
    const instant = prefersReducedMotion();

    swap(() => {
      setView("ai");
      setQuery("");
      setActive(0);
      setAsked(question);
      setEntry(found);
      setPhase(instant ? "done" : "loading");
      setVisible(instant ? total : 0);
      if (instant) return;
      // A skeleton for about a second, then the answer types itself in.
      timers.current.load = window.setTimeout(() => {
        setPhase("streaming");
        let count = 0;
        timers.current.stream = window.setInterval(() => {
          count += 2;
          if (count >= total) {
            window.clearInterval(timers.current.stream);
            setVisible(total);
            setPhase("done");
          } else {
            setVisible(count);
          }
        }, 18);
      }, 1050);
    });
  };

  const back = () => {
    clearTimers();
    swap(() => {
      setView("search");
      setQuery("");
      setActive(0);
    });
  };

  const q = query.trim().toLowerCase();
  const suggested = AI_KNOWLEDGE_BASE.filter((e) => matches(q, e.question, e.keywords));
  const goto = AI_GOTO.filter((i) => matches(q, i.label, i.keywords));

  let groups: PaletteGroup[];
  if (view === "search") {
    groups = [
      {
        heading: "Suggested questions",
        rows: suggested.map((e) => ({
          id: e.id,
          label: e.question,
          leading: <CircleHelpIcon className="size-4" />,
          onSelect: () => ask(e.question),
        })),
      },
      {
        heading: "Go to",
        rows: goto.map((item) => {
          const Icon = item.icon ?? SearchIcon;
          return {
            id: item.id,
            label: item.label,
            keys: item.shortcuts,
            leading: <Icon className="size-4" />,
            onSelect: () => onSelect?.(item),
          };
        }),
      },
      {
        heading: "Ask AI",
        rows:
          !suggested.length && !goto.length && query.trim()
            ? [
                {
                  id: "ai-ask-custom",
                  label: `Ask AI: “${query.trim()}”`,
                  keys: ["↵"],
                  leading: <SparklesIcon className="size-4" />,
                  onSelect: () => ask(query),
                },
              ]
            : [],
      },
    ].filter((group) => group.rows.length > 0);
  } else if (phase === "loading") {
    groups = [];
  } else if (entry) {
    groups = [
      {
        heading: "Sources",
        rows: entry.sources.map((src) => ({
          id: src.id,
          label: src.title,
          hint: src.path,
          keys: [String(src.index)],
          leading: <FileTextIcon className="size-4" />,
          onSelect: () => onSelect?.({ id: src.id, label: src.title, icon: FileTextIcon }),
        })),
      },
    ];
  } else {
    groups = [
      {
        rows: [
          {
            id: SUPPORT_ITEM.id,
            label: SUPPORT_ITEM.label,
            hint: "Usually within a few hours",
            leading: <LifeBuoyIcon className="size-4" />,
            onSelect: () => onSelect?.(SUPPORT_ITEM),
          },
        ],
      },
    ];
  }

  const flat = groups.flatMap((group) => group.rows);
  const current = Math.min(active, Math.max(0, flat.length - 1));
  const answerReady = view === "search" || phase === "done";

  const segments = entry ? entry.segments : AI_NO_MATCH;
  const streamed: ReactNode[] = [];
  let remaining = visible;
  segments.forEach((segment, i) => {
    if (remaining <= 0) return;
    if (segment.type === "text") {
      const slice = segment.content.slice(0, remaining);
      remaining -= slice.length;
      streamed.push(<span key={i}>{slice}</span>);
    } else {
      remaining -= 1;
      streamed.push(
        <span
          key={i}
          className="mx-0.5 inline-grid h-[18px] min-w-[18px] select-none place-items-center rounded-md bg-card px-1 align-baseline text-[11px] font-medium text-muted-foreground shadow-[0_1px_2px_rgba(0,0,0,0.08)]"
        >
          {segment.num}
        </span>,
      );
    }
  });

  return (
    <Shell
      {...shell}
      variant="ai"
      onKeyDown={(e) => {
        if (leaving) return;
        if (view === "search") {
          if (moveActive(e, flat.length, setActive)) return;
          if (e.key === "Tab") {
            e.preventDefault();
            ask(query.trim() || AI_KNOWLEDGE_BASE[0].question);
          } else if (e.key === "Enter") {
            e.preventDefault();
            if (flat[current]) flat[current].onSelect();
            else ask(query);
          } else if (e.key === "Escape" && query) {
            e.preventDefault();
            setQuery("");
          }
          return;
        }
        if (moveActive(e, flat.length, setActive)) return;
        if (e.key === "Enter") {
          e.preventDefault();
          if (query.trim()) ask(query);
          else if (phase === "done") flat[current]?.onSelect();
        } else if ((e.key === "Backspace" && !query) || e.key === "Escape") {
          e.preventDefault();
          back();
        }
      }}
    >
      <SearchField
        inputRef={inputRef}
        value={query}
        onValueChange={(value) => {
          setQuery(value);
          setActive(0);
        }}
        placeholder={view === "ai" ? "Ask a follow-up" : placeholder}
        listId={listId}
        activeId={answerReady && flat.length ? `${listId}-${current}` : undefined}
        lead={
          view === "ai" ? (
            <BackButton label="Back to search" onClick={back} />
          ) : (
            <SearchIcon className="size-4" />
          )
        }
        chips={
          view === "ai" ? (
            <span className="cp-chip inline-flex">
              <Chip strong>
                <SparklesIcon animated={false} className="size-3.5" />
                Ask AI
              </Chip>
            </span>
          ) : null
        }
      />

      <div className={cn("h-[26rem]", view === "ai" && SCROLL, leaving && "cp-leave")}>
        {view === "search" ? (
          <ResultList
            groups={groups}
            activeIndex={flat.length ? current : -1}
            onActiveChange={setActive}
            listId={listId}
            empty={<p>Nothing to show</p>}
            className={cn("h-full", SCROLL)}
          />
        ) : (
          <div className="px-1 pb-1">
            <div style={at(0)} className="cp-rise px-3 pt-2.5">
              <h3 className="text-[15px] font-medium leading-snug text-foreground">
                {asked}
              </h3>
              <p className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                <SparklesIcon
                  animated={false}
                  className={cn(
                    "size-3.5",
                    phase !== "done" && "animate-pulse motion-reduce:animate-none",
                  )}
                />
                {phase === "done"
                  ? entry
                    ? entry.durationLabel
                    : "Searched the help center: no match"
                  : "Searching the help center"}
              </p>
            </div>
            <div
              style={at(2)}
              aria-live="polite"
              className={cn(
                "cp-rise mt-3 rounded-[1.25rem] p-4 text-sm leading-relaxed text-foreground",
                WELL,
              )}
            >
              {phase === "loading" ? (
                <div className="space-y-2.5 py-1" aria-label="Searching">
                  {["96%", "89%", "54%"].map((width) => (
                    <div
                      key={width}
                      style={{ width }}
                      className="h-3 animate-pulse rounded-full bg-foreground/[0.07] motion-reduce:animate-none"
                    />
                  ))}
                </div>
              ) : (
                <p>
                  {streamed}
                  {phase === "streaming" ? (
                    <span className="ml-0.5 inline-block h-3.5 w-1.5 animate-pulse rounded-xs bg-muted-foreground align-middle motion-reduce:animate-none" />
                  ) : null}
                </p>
              )}
            </div>
            {phase !== "loading" ? (
              <div className="mt-2">
                <ResultList
                  groups={groups}
                  activeIndex={phase === "done" ? current : -1}
                  onActiveChange={setActive}
                  listId={listId}
                />
              </div>
            ) : null}
          </div>
        )}
      </div>

      <Hints
        items={
          view === "search"
            ? [
                { keys: MOVE_KEYS, label: "Move" },
                { keys: ENTER_KEY, label: "Open" },
                {
                  keys: <KeyCap className={hintCap}>Tab</KeyCap>,
                  label: "Ask AI",
                  onClick: () => ask(query.trim() || AI_KNOWLEDGE_BASE[0].question),
                },
              ]
            : [
                { keys: MOVE_KEYS, label: "Sources" },
                { keys: ENTER_KEY, label: "Open" },
                {
                  keys: <KeyCap className={hintCap}>Esc</KeyCap>,
                  label: "Back",
                  onClick: back,
                },
              ]
        }
      />
    </Shell>
  );
}

export default CommandPaletteAi;
