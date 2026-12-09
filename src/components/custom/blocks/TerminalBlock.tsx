"use client";

import { prefersReducedMotion, useHoverPill } from "@/lib/animate";
import {
  CheckIcon,
  CopyIcon,
  RotateCcwIcon,
  TerminalIcon,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import React, {
  forwardRef,
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";

// ==========================================
// TYPES
// ==========================================
export type TerminalVariant = "default" | "glass" | "minimal";
export type TerminalColor =
  | "primary"
  | "indigo"
  | "rose"
  | "emerald"
  | "zinc"
  | (string & {});

/** One tab: a package manager, a file, a shell. Each carries its own snippet. */
export interface TerminalTab {
  label: string;
  code: string;
  /** Defaults to the block's `language`. */
  language?: string;
  /** Shown in the header's language chip instead of the language name. */
  filename?: string;
}

export interface TerminalBlockProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "color"> {
  /** The snippet. Ignored when `tabs` is set. */
  code?: string;
  language?: string;
  filename?: string;
  /** Several snippets behind one sliding-pill tab bar. */
  tabs?: TerminalTab[];
  copyable?: boolean;
  /** Type the commands out line by line, then show their output. */
  typing?: boolean;
  variant?: TerminalVariant;
  color?: TerminalColor;
}

// ==========================================
// ACCENT
// ==========================================
const ACCENTS: Record<string, string> = {
  primary: "var(--primary)",
  indigo: "#6366f1",
  rose: "#f43f5e",
  emerald: "#10b981",
  zinc: "#71717a",
};

// ==========================================
// SURFACES: one lookup table per variant
// ==========================================
interface Tone {
  root: string;
  body: string;
  muted: string;
  chip: string;
  button: string;
  track: string;
  pill: string;
  hoverPill: string;
  tabActive: string;
  tabIdle: string;
  /** Keywords and flags. Glass uses white because an accent can vanish into the blur. */
  accent: string;
  /** Syntax and output colours. */
  str: string;
  num: string;
  cmt: string;
  ok: string;
  err: string;
}

const TONES: Record<TerminalVariant, Tone> = {
  default: {
    root: "bg-card text-foreground ring-1 ring-[#F7F7F6] dark:ring-border/60 shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
    body: "bg-[#F7F7F6] dark:bg-background/50",
    muted: "text-muted-foreground",
    chip: "bg-[#F7F7F6] dark:bg-background/50 text-muted-foreground",
    button:
      "bg-[#F7F7F6] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70 text-muted-foreground hover:text-foreground",
    track: "bg-[#F7F7F6] dark:bg-background/50",
    pill: "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)]",
    hoverPill: "bg-foreground/[0.06]",
    tabActive: "text-foreground",
    tabIdle: "text-muted-foreground hover:text-foreground",
    accent: "text-[var(--tm-accent)]",
    str: "text-emerald-600 dark:text-emerald-400",
    num: "text-amber-600 dark:text-amber-400",
    cmt: "text-muted-foreground/70 italic",
    ok: "text-emerald-600 dark:text-emerald-400",
    err: "text-destructive",
  },
  glass: {
    root: "bg-white/15 text-white ring-1 ring-white/15 backdrop-blur-2xl shadow-[0_24px_48px_-24px_rgb(0_0_0/0.28)]",
    body: "bg-black/25",
    muted: "text-white/60",
    chip: "bg-black/20 text-white",
    button: "bg-black/20 hover:bg-black/30 text-white/85 hover:text-white",
    track: "bg-black/20",
    pill: "bg-white/25 shadow-sm",
    hoverPill: "bg-white/10",
    tabActive: "text-white",
    tabIdle: "text-white/60 hover:text-white",
    accent: "text-white/80",
    str: "text-emerald-300",
    num: "text-amber-300",
    cmt: "text-white/45 italic",
    ok: "text-emerald-300",
    err: "text-rose-300",
  },
  minimal: {
    root: "text-foreground",
    body: "bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
    muted: "text-muted-foreground",
    chip: "bg-[#F7F7F6] dark:bg-background/50 text-muted-foreground",
    button:
      "bg-[#F7F7F6] hover:bg-[#EFEFED] dark:bg-background/50 dark:hover:bg-background/70 text-muted-foreground hover:text-foreground",
    track: "bg-[#F7F7F6] dark:bg-background/50",
    pill: "bg-card",
    hoverPill: "bg-foreground/[0.06]",
    tabActive: "text-foreground",
    tabIdle: "text-muted-foreground hover:text-foreground",
    accent: "text-[var(--tm-accent)]",
    str: "text-emerald-600 dark:text-emerald-400",
    num: "text-amber-600 dark:text-amber-400",
    cmt: "text-muted-foreground/70 italic",
    ok: "text-emerald-600 dark:text-emerald-400",
    err: "text-destructive",
  },
};

const SOFT = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const SCROLL =
  "[overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden";

// ==========================================
// PARSING: a snippet is either a shell session or code
// ==========================================
const SHELLS = new Set([
  "bash",
  "sh",
  "shell",
  "zsh",
  "fish",
  "terminal",
  "console",
  "powershell",
  "ps1",
  "cmd",
]);

type LineKind = "command" | "output" | "comment" | "ok" | "err" | "code";
interface Line {
  kind: LineKind;
  text: string;
  /** First line of a command (gets the `$` prompt). */
  prompt: boolean;
}

function parseLines(code: string, language: string): Line[] {
  const raw = code.replace(/\r\n?/g, "\n").replace(/\n+$/, "").split("\n");
  if (!SHELLS.has(language.toLowerCase())) {
    return raw.map((text) => ({ kind: "code", text, prompt: false }));
  }
  // `$ cmd` marks commands and everything else is output. A snippet with no `$`
  // at all is a plain list of commands.
  const hasPrompt = raw.some((l) => l.startsWith("$ "));
  let continued = false;
  return raw.map((l): Line => {
    if (continued || (hasPrompt ? l.startsWith("$ ") : l.trim() !== "" && !l.startsWith("#"))) {
      const text = l.startsWith("$ ") ? l.slice(2) : l;
      const isContinuation = continued;
      continued = /\\\s*$/.test(text);
      return { kind: "command", text, prompt: !isContinuation };
    }
    if (l.startsWith("#")) return { kind: "comment", text: l, prompt: false };
    if (/^\s*[✓✔]/.test(l)) return { kind: "ok", text: l, prompt: false };
    if (/^\s*[✗✘×]|^\s*error\b/i.test(l)) return { kind: "err", text: l, prompt: false };
    return { kind: "output", text: l, prompt: false };
  });
}

/** What the copy button puts on the clipboard: just the commands of a session. */
function copyText(code: string, lines: Line[]) {
  const commands = lines.filter((l) => l.kind === "command");
  const isSession = lines.some((l) => l.kind === "command" || l.kind === "output");
  return isSession && commands.length ? commands.map((l) => l.text).join("\n") : code;
}

// ==========================================
// HIGHLIGHTING: a small tokenizer, not a grammar
// ==========================================
type Role = "str" | "num" | "cmt" | "kw" | "bin" | "flag" | "op" | "plain";
type Token = [string, Role];

const KEYWORDS = new Set(
  (
    "import export from default const let var function return if else for while async await new class extends " +
    "interface type enum true false null undefined this try catch throw switch case break continue of in as " +
    "def lambda None True False self with yield pass raise not and or is elif except finally"
  ).split(" "),
);

function tokenizeShell(text: string): Token[] {
  const out: Token[] = [];
  let seenBin = false;
  for (const part of text.match(/\s+|"(?:[^"\\]|\\.)*"?|'[^']*'?|\S+/g) ?? []) {
    if (/^\s+$/.test(part)) out.push([part, "plain"]);
    else if (/^["']/.test(part)) out.push([part, "str"]);
    else if (/^(&&|\|\||\||>>?|;|\\)$/.test(part)) {
      out.push([part, "op"]);
      seenBin = part !== "\\" && seenBin ? false : seenBin;
    } else if (!seenBin) {
      out.push([part, "bin"]);
      seenBin = true;
    } else if (part.startsWith("-")) out.push([part, "flag"]);
    else out.push([part, "plain"]);
  }
  return out;
}

function tokenizeCode(text: string, language: string): Token[] {
  const hash = /^(py|python|yaml|yml|rb|ruby|toml|env|dotenv)$/i.test(language);
  const re = new RegExp(
    `(${hash ? "#.*" : "\\/\\/.*"})|("(?:[^"\\\\]|\\\\.)*"|'(?:[^'\\\\]|\\\\.)*'|\`(?:[^\`\\\\]|\\\\.)*\`)|(\\b\\d+(?:\\.\\d+)?\\b)|(\\b[A-Za-z_]\\w*\\b)`,
    "g",
  );
  const out: Token[] = [];
  let last = 0;
  for (const m of text.matchAll(re)) {
    if (m.index > last) out.push([text.slice(last, m.index), "plain"]);
    if (m[1]) out.push([m[0], "cmt"]);
    else if (m[2]) out.push([m[0], "str"]);
    else if (m[3]) out.push([m[0], "num"]);
    else out.push([m[0], KEYWORDS.has(m[0]) ? "kw" : "plain"]);
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push([text.slice(last), "plain"]);
  return out;
}

function tokenize(line: Line, language: string): Token[] {
  if (line.kind === "command") return tokenizeShell(line.text);
  if (line.kind === "code") return tokenizeCode(line.text, language);
  return [[line.text, "plain"]];
}

// ==========================================
// MOTION
// ==========================================
/** Blur recipe: enters from blur and 8px down, settles on a power3.out curve. */
function blurIn(el: Element, delay: number, duration = 320) {
  el.animate(
    [
      { opacity: 0, transform: "translateY(8px)", filter: "blur(8px)" },
      { opacity: 1, transform: "none", filter: "blur(0px)" },
    ],
    { duration, delay, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)", fill: "backwards" },
  );
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

const MS_PER_CHAR = 26;
const COMMAND_PAUSE = 260;
const OUTPUT_GAP = 90;

/** When each line starts, and when the whole session has played. */
function timeline(lines: Line[]) {
  let cursor = 0;
  const starts = lines.map((l) => {
    const start = cursor;
    cursor += l.kind === "command" ? l.text.length * MS_PER_CHAR + COMMAND_PAUSE : OUTPUT_GAP;
    return start;
  });
  return { starts, total: cursor };
}

/** The blinking block that follows the last typed character. */
function Caret() {
  const ref = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion() || typeof el.animate !== "function") return;
    const blink = el.animate([{ opacity: 1 }, { opacity: 0 }], {
      duration: 1000,
      iterations: Infinity,
      easing: "steps(2, jump-none)",
    });
    return () => blink.cancel();
  }, []);
  return (
    <span
      ref={ref}
      aria-hidden
      className="inline-block h-[1.1em] w-[0.55ch] translate-y-[0.2em] rounded-[1px] bg-[var(--tm-accent)]"
    />
  );
}

// ==========================================
// COMPONENT
// ==========================================
export const TerminalBlock = forwardRef<HTMLDivElement, TerminalBlockProps>(
  (
    {
      code = "",
      language = "bash",
      filename,
      tabs,
      copyable = true,
      typing = false,
      variant = "default",
      color = "primary",
      className,
      style,
      ...props
    },
    ref,
  ) => {
    const tone = TONES[variant];
    const minimal = variant === "minimal";
    const rootRef = useRef<HTMLDivElement>(null);
    const bodyRef = useRef<HTMLDivElement>(null);
    const trackRef = useRef<HTMLDivElement>(null);
    const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
    const { containerProps, pillRef: hoverPillRef } = useHoverPill<HTMLDivElement>();
    const [active, setActive] = useState(0);
    const [pill, setPill] = useState<{ left: number; width: number } | null>(null);
    const [revealed, setRevealed] = useState(false);
    const [copied, setCopied] = useState(false);
    const [elapsed, setElapsed] = useState(0);
    const [run, setRun] = useState(0);

    const hasTabs = !!tabs && tabs.length > 0;
    const panel: TerminalTab = hasTabs
      ? tabs![Math.min(active, tabs!.length - 1)]
      : { label: filename ?? language, code, language, filename };
    const lang = panel.language ?? language;
    const lines = useMemo(() => parseLines(panel.code, lang), [panel.code, lang]);
    const isSession = lines.some((l) => l.kind === "command");
    const timing = useMemo(() => timeline(lines), [lines]);
    const typingOn = typing && isSession;
    const chipLabel = panel.filename ?? (hasTabs ? lang : filename ?? lang);
    const accent = ACCENTS[color] ?? color;
    const showHeader = !minimal;
    const tabId = (i: number) => `terminal-tab-${i}`;

    // One entrance, the first time the window is on screen.
    useEffect(() => {
      const el = rootRef.current;
      if (!el) return;
      if (prefersReducedMotion() || typeof IntersectionObserver === "undefined") {
        setRevealed(true);
        return;
      }
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setRevealed(true);
            io.disconnect();
          }
        },
        { threshold: 0.2 },
      );
      io.observe(el);
      return () => io.disconnect();
    }, []);

    // Chrome first (tabs, chip, buttons, 32 ms apart), then the lines.
    useIsoLayoutEffect(() => {
      if (!revealed || prefersReducedMotion()) return;
      rootRef.current
        ?.querySelectorAll("[data-arrive]")
        .forEach((el, i) => blurIn(el, i * 32));
    }, [revealed]);

    // Lines blur in on first view and again whenever the tab changes.
    useIsoLayoutEffect(() => {
      if (!revealed || typingOn || prefersReducedMotion()) return;
      bodyRef.current
        ?.querySelectorAll("[data-line]")
        .forEach((el, i) => blurIn(el, 90 + Math.min(i, 24) * 24));
    }, [revealed, active, typingOn, lines]);

    // Typing: one clock drives which line is showing and how much of it is typed.
    useEffect(() => {
      if (!typingOn || !revealed || prefersReducedMotion()) return;
      const t0 = performance.now();
      const id = setInterval(() => {
        const e = performance.now() - t0;
        setElapsed(e);
        if (e >= timing.total) clearInterval(id);
      }, 32);
      return () => clearInterval(id);
    }, [typingOn, revealed, active, run, timing.total]);

    const playing = typingOn && !prefersReducedMotion();
    const now = !playing ? Infinity : revealed ? elapsed : -1;
    const shown = lines.filter((_, i) => now >= timing.starts[i]).length;
    const done = now >= timing.total;

    // Each line eases in as the clock reaches it.
    useIsoLayoutEffect(() => {
      if (!playing || shown === 0) return;
      const el = bodyRef.current?.querySelector(`[data-line="${shown - 1}"]`);
      if (el) blurIn(el, 0, 280);
    }, [playing, shown]);

    // The active tab's box, for the sliding pill.
    useIsoLayoutEffect(() => {
      if (!hasTabs) return;
      const measure = () => {
        const el = tabRefs.current[active];
        if (!el) return;
        const next = { left: el.offsetLeft, width: el.offsetWidth };
        setPill((p) => (p && p.left === next.left && p.width === next.width ? p : next));
      };
      measure();
      const track = trackRef.current;
      if (!track || typeof ResizeObserver === "undefined") return;
      const ro = new ResizeObserver(measure);
      ro.observe(track);
      return () => ro.disconnect();
    }, [active, hasTabs, tabs]);

    const select = (i: number) => {
      setActive(i);
      setElapsed(0);
      setCopied(false);
    };

    const onTabKey = (e: React.KeyboardEvent, i: number) => {
      if (!tabs || (e.key !== "ArrowRight" && e.key !== "ArrowLeft")) return;
      e.preventDefault();
      const next = (i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
      select(next);
      tabRefs.current[next]?.focus();
    };

    const copy = useCallback(async () => {
      try {
        await navigator.clipboard.writeText(copyText(panel.code, lines));
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      } catch {
        /* clipboard blocked: leave the icon as it is */
      }
    }, [panel.code, lines]);

    const copyButton = copyable && (
      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Copied" : "Copy code"}
        data-arrive
        className={cn(
          `inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,color,transform] duration-500 ${SOFT} active:scale-[0.98]`,
          FOCUS,
          tone.button,
          !revealed && "opacity-0",
        )}
      >
        {copied ? (
          <CheckIcon key="done" animateOnMount className={cn("size-4", tone.ok)} />
        ) : (
          <CopyIcon key="idle" className="size-4" />
        )}
      </button>
    );

    const renderTokens = (tokens: Token[], limit?: number, caret?: boolean) => {
      let left = limit ?? Infinity;
      const visible: React.ReactNode[] = [];
      const hidden: React.ReactNode[] = [];
      tokens.forEach(([text, role], i) => {
        const cls = roleClass(role, tone);
        const head = text.slice(0, Math.max(left, 0));
        const tail = text.slice(head.length);
        left -= text.length;
        if (head) visible.push(<span key={i} className={cls}>{head}</span>);
        if (tail) hidden.push(<span key={i} className={cls}>{tail}</span>);
      });
      return (
        <>
          {visible}
          {caret && <Caret />}
          {hidden.length > 0 && <span className="invisible">{hidden}</span>}
        </>
      );
    };

    const gutter = isSession ? "w-[2ch]" : "w-8 pr-4 text-right tabular-nums";

    return (
      <div
        {...props}
        ref={(node) => {
          rootRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) ref.current = node;
        }}
        style={{ ["--tm-accent" as string]: accent, ...style }}
        className={cn(
          "relative w-full min-w-0 text-left",
          !minimal && "rounded-[1.75rem]",
          tone.root,
          className,
        )}
      >
        {showHeader && (
          <div className="flex items-center justify-between gap-2 px-2.5 pt-2.5 pb-2 sm:px-3">
            <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <span
              aria-hidden
              data-arrive
              className={cn("flex shrink-0 items-center gap-1.5 pl-1.5", !revealed && "opacity-0")}
            >
              {["#FF5F57", "#FEBC2E", "#28C840"].map((c) => (
                <span key={c} className="size-2.5 rounded-full sm:size-3" style={{ backgroundColor: c }} />
              ))}
            </span>
            {hasTabs ? (
              <div
                {...containerProps}
                ref={trackRef}
                role="tablist"
                aria-label="Terminal"
                data-arrive
                className={cn(
                  `relative flex min-w-0 max-w-full rounded-full p-1 text-xs font-medium sm:text-sm ${SCROLL}`,
                  tone.track,
                  !revealed && "opacity-0",
                )}
              >
                <span
                  ref={hoverPillRef}
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute top-0 left-0 rounded-full opacity-0",
                    tone.hoverPill,
                  )}
                />
                {pill && (
                  <span
                    aria-hidden
                    style={{ left: pill.left, width: pill.width }}
                    className={cn(
                      `pointer-events-none absolute inset-y-1 rounded-full transition-[left,width] duration-700 ${SOFT} motion-reduce:transition-none`,
                      tone.pill,
                    )}
                  />
                )}
                {tabs!.map((tab, i) => (
                  <button
                    key={tab.label}
                    ref={(el) => {
                      tabRefs.current[i] = el;
                    }}
                    id={tabId(i)}
                    type="button"
                    role="tab"
                    data-pill
                    aria-selected={i === active}
                    aria-controls="terminal-panel"
                    tabIndex={i === active ? 0 : -1}
                    onClick={() => select(i)}
                    onKeyDown={(e) => onTabKey(e, i)}
                    className={cn(
                      `relative z-10 cursor-pointer whitespace-nowrap rounded-full px-3 py-1 font-medium transition-colors duration-500 ${SOFT} sm:px-4 sm:py-1.5`,
                      FOCUS,
                      i === active ? tone.tabActive : tone.tabIdle,
                    )}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            ) : (
              <span
                data-arrive
                className={cn(
                  "inline-flex min-w-0 items-center gap-2 rounded-full py-1.5 pr-3.5 pl-3 text-xs font-medium sm:text-sm",
                  tone.chip,
                  !revealed && "opacity-0",
                )}
              >
                <TerminalIcon className="size-4 shrink-0" />
                <span className="truncate">{chipLabel}</span>
              </span>
            )}
            </div>
            <div className="flex shrink-0 items-center gap-1.5">
              {hasTabs && (
                <span
                  data-arrive
                  className={cn(
                    "hidden rounded-full px-3 py-1.5 text-xs font-medium sm:inline-flex",
                    tone.chip,
                    !revealed && "opacity-0",
                  )}
                >
                  {chipLabel}
                </span>
              )}
              {typingOn && (
                <button
                  type="button"
                  onClick={() => {
                    setElapsed(0);
                    setRun((r) => r + 1);
                  }}
                  aria-label="Replay"
                  data-arrive
                  className={cn(
                    `inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full transition-[background-color,color,transform] duration-500 ${SOFT} active:scale-[0.98]`,
                    FOCUS,
                    tone.button,
                    !revealed && "opacity-0",
                  )}
                >
                  <RotateCcwIcon className="size-4" />
                </button>
              )}
              {copyButton}
            </div>
          </div>
        )}

        <div
          ref={bodyRef}
          id="terminal-panel"
          role={hasTabs ? "tabpanel" : undefined}
          aria-labelledby={hasTabs ? tabId(active) : undefined}
          className={cn(
            "relative rounded-[1.25rem]",
            tone.body,
            showHeader ? "mx-1.5 mb-1.5" : "",
          )}
        >
          {minimal && copyable && <div className="absolute top-2.5 right-2.5 z-10">{copyButton}</div>}
          <div
            className={cn(
              "max-h-[28rem] overflow-y-auto px-3 py-3.5 font-mono text-[11.5px] leading-6 sm:px-4 sm:py-4 sm:text-[13px] sm:leading-[1.7]",
              SCROLL,
            )}
          >
            <div key={active} className="w-max min-w-full">
              {lines.map((line, i) => {
                const isTyping = playing && !done && i === shown - 1 && line.kind === "command";
                const typed = isTyping
                  ? Math.floor((now - timing.starts[i]) / MS_PER_CHAR)
                  : undefined;
                return (
                  <div
                    key={i}
                    data-line={i}
                    className={cn(
                      "flex whitespace-pre",
                      playing && i >= shown && "invisible",
                      !playing && !revealed && "opacity-0",
                    )}
                  >
                    <span
                      aria-hidden
                      className={cn(
                        "shrink-0 select-none",
                        gutter,
                        line.kind === "command" && line.prompt
                          ? "text-[var(--tm-accent)]"
                          : "text-muted-foreground/50",
                        variant === "glass" && "text-white/40",
                        line.kind === "command" && line.prompt && "font-semibold",
                      )}
                    >
                      {line.kind === "command" ? (line.prompt ? "$" : "") : isSession ? "" : i + 1}
                    </span>
                    <span
                      className={cn(
                        line.kind === "ok" && tone.ok,
                        line.kind === "err" && tone.err,
                        line.kind === "comment" && tone.cmt,
                        line.kind === "output" && tone.muted,
                      )}
                    >
                      {line.text === ""
                        ? " "
                        : renderTokens(tokenize(line, lang), typed, isTyping)}
                    </span>
                  </div>
                );
              })}
              {typingOn && isSession && (
                <div className={cn("flex", !done && "invisible")} aria-hidden>
                  <span className={cn("shrink-0 select-none font-semibold text-[var(--tm-accent)]", gutter)}>$</span>
                  {done && <Caret />}
                </div>
              )}
            </div>
          </div>
        </div>
        <span className="sr-only" role="status" aria-live="polite">
          {copied ? "Copied to clipboard" : ""}
        </span>
      </div>
    );
  },
);
TerminalBlock.displayName = "TerminalBlock";

function roleClass(role: Role, tone: Tone) {
  switch (role) {
    case "str":
      return tone.str;
    case "num":
      return tone.num;
    case "cmt":
      return tone.cmt;
    case "kw":
      return tone.accent;
    case "bin":
      return "font-medium";
    case "flag":
      return cn(tone.accent, "opacity-80");
    case "op":
      return tone.muted;
    default:
      return undefined;
  }
}
