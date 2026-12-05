"use client";

import React, {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { prefersReducedMotion, useHoverPill } from "@/lib/animate";
import {
  ChevronDownIcon,
  CheckIcon,
  CodeIcon,
  CopyIcon,
  FileTextIcon,
  TerminalIcon,
} from "@/components/custom/ui/animated-icons";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

/** How a line is drawn: a diff addition, a diff removal, or a quiet focus tint. */
export type LineMark = "add" | "remove" | "focus";

export interface CodeTab {
  code: string;
  /** Drives highlighting and the icon. Defaults to the block's `language`. */
  language?: string;
  /** Shown on the tab and in the header chip. */
  fileName?: string;
  /** Tab text when it should differ from `fileName` (for example `pnpm`). */
  label?: string;
  /** Line marks for this file, keyed by 1-based line number. */
  marks?: Record<number, LineMark>;
}

export interface CodeBlockProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "children"> {
  /** Raw source for a single file. Ignored when `tabs` is non-empty. */
  code?: string;
  language?: string;
  fileName?: string;
  /** Several files behind one sliding-pill switcher. */
  tabs?: CodeTab[];
  /** Line marks for the single-file form, keyed by 1-based line number. */
  marks?: Record<number, LineMark>;
  /** Defaults to on, and off for shell snippets (which get a `$` prompt instead). */
  showLineNumbers?: boolean;
  /** Longer files fold behind a "show more" button. `0` always shows everything. */
  maxLines?: number;
}

/* -------------------------------------------------------------------------- */
/*  Tokenizer                                                                 */
/*  A small ordered-rule scanner. It yields plain strings that React escapes, */
/*  so nothing is injected as HTML and no stylesheet or library is needed.    */
/* -------------------------------------------------------------------------- */

type Tok =
  | "comment"
  | "string"
  | "keyword"
  | "number"
  | "fn"
  | "type"
  | "prop"
  | "tag"
  | "attr"
  | "var"
  | "punct"
  | "plain";

type Rule = [Tok, RegExp];

const rule = (tok: Tok, re: RegExp): Rule => [tok, new RegExp(re.source, "ym")];

const JS_KEYWORDS =
  "const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|import|export|from|as|default|async|await|try|catch|finally|throw|typeof|instanceof|in|of|void|delete|interface|type|enum|implements|public|private|protected|readonly|static|this|super|null|undefined|true|false|yield|satisfies|keyof|declare|namespace|abstract";

const WORD: Rule = rule("plain", /\s+|[\w$]+/);

const JS_RULES: Rule[] = [
  rule("comment", /\/\/[^\n]*|\/\*[\s\S]*?(?:\*\/|$)/),
  rule("string", /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\[\s\S]|[^`\\])*`/),
  // `<div`, `</Card`, `<>`, but not `a < b` or the generic in `useState<T>`.
  rule("tag", /(?<![\w$)\]])<\/?(?:[A-Za-z][\w.-]*|(?=>))/),
  rule("number", /\b0x[\da-f]+\b|\b\d[\d_]*(?:\.\d+)?(?:e[+-]?\d+)?\b/i),
  rule("prop", /(?<=^[ \t]*|[{,][ \t]*)[A-Za-z_$][\w$]*(?=\??[ \t]*:(?!:))/),
  rule("attr", /(?<=\s)[A-Za-z_][\w:-]*(?==["{])/),
  rule("keyword", new RegExp(`\\b(?:${JS_KEYWORDS})\\b`)),
  rule("fn", /[A-Za-z_$][\w$]*(?=\s*\()/),
  rule("type", /\b[A-Z][\w$]*\b/),
  rule("punct", /=>|\.\.\.|[{}()[\].,;:=+\-*/%<>!&|?^~]+/),
  WORD,
];

const JSON_RULES: Rule[] = [
  rule("prop", /"(?:\\.|[^"\\\n])*"(?=\s*:)/),
  rule("string", /"(?:\\.|[^"\\\n])*"/),
  rule("number", /-?\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b/i),
  rule("keyword", /\b(?:true|false|null)\b/),
  rule("punct", /[{}[\],:]/),
  WORD,
];

const CSS_RULES: Rule[] = [
  rule("comment", /\/\*[\s\S]*?(?:\*\/|$)/),
  rule("string", /"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/),
  rule("keyword", /@[\w-]+|!important/),
  rule("var", /--[\w-]+/),
  rule("number", /#[\da-f]{3,8}\b|-?(?:\d*\.)?\d+(?:px|rem|em|%|vh|vw|svh|ms|s|deg|fr|ch)?/i),
  // A property is a name followed by `:` and a value that ends in `;` or `}`,
  // which keeps selectors such as `a:hover {` out.
  rule("prop", /[\w-]+(?=\s*:[^;{}]*[;}])/),
  rule("fn", /[\w-]+(?=\()/),
  rule("type", /[.#][\w-]+|::?[\w-]+/),
  rule("punct", /[{}()[\];:,>+~*]+/),
  WORD,
];

const HTML_RULES: Rule[] = [
  rule("comment", /<!--[\s\S]*?(?:-->|$)/),
  rule("keyword", /<!DOCTYPE/i),
  rule("tag", /<\/?[A-Za-z][\w:.-]*|\/?>/),
  rule("string", /(?<==)(?:"[^"]*"|'[^']*')/),
  rule("attr", /(?<=\s)[\w:@.-]+(?==)/),
  rule("punct", /=/),
  WORD,
];

const BASH_RULES: Rule[] = [
  rule("comment", /(?<!\S)#[^\n]*/),
  rule("string", /"(?:\\[\s\S]|[^"\\])*"|'[^']*'/),
  rule("var", /\$(?:\{[^}\n]*\}|[A-Za-z_]\w*|[@#?$!*0-9])/),
  rule("attr", /(?<=\s)--?[A-Za-z][\w-]*/),
  rule("keyword", /\b(?:if|then|else|fi|for|do|done|while|case|esac|function|export|in)\b/),
  // The first word of a line, or of a command after `&&`, `||`, `|` or `;`.
  rule("fn", /(?<=^[ \t]*(?:\$[ \t]+)?|(?:&&|\|\||\||;)[ \t]*)[\w./@~-]+/),
  rule("number", /\b\d+(?:\.\d+)*\b/),
  rule("punct", /&&|\|\||[|;&<>()=\\{}[\]]+/),
  WORD,
];

const PY_RULES: Rule[] = [
  rule("comment", /#[^\n]*/),
  rule("string", /"""[\s\S]*?(?:"""|$)|'''[\s\S]*?(?:'''|$)|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'/),
  rule("keyword", /@\w+|\b(?:def|class|return|if|elif|else|for|while|in|not|and|or|is|import|from|as|with|try|except|finally|raise|lambda|yield|pass|break|continue|async|await|None|True|False|self)\b/),
  rule("number", /\b\d[\d_]*(?:\.\d+)?\b/),
  rule("fn", /[A-Za-z_]\w*(?=\s*\()/),
  rule("type", /\b[A-Z]\w*\b/),
  rule("punct", /[{}()[\].,:=+\-*/%<>!&|^~]+/),
  WORD,
];

type Lang = "js" | "json" | "css" | "html" | "bash" | "py" | "plain";

const LANG_OF: Record<string, Lang> = {
  js: "js", jsx: "js", javascript: "js", mjs: "js", cjs: "js",
  ts: "js", tsx: "js", typescript: "js",
  json: "json", jsonc: "json",
  css: "css", scss: "css",
  html: "html", xml: "html", svg: "html", vue: "html",
  bash: "bash", sh: "bash", shell: "bash", zsh: "bash", terminal: "bash", console: "bash",
  python: "py", py: "py",
  text: "plain", txt: "plain", plain: "plain", plaintext: "plain", md: "plain", markdown: "plain",
};

const RULES: Record<Exclude<Lang, "plain">, Rule[]> = {
  js: JS_RULES,
  json: JSON_RULES,
  css: CSS_RULES,
  html: HTML_RULES,
  bash: BASH_RULES,
  py: PY_RULES,
};

/** Unknown languages fall back to the JavaScript rules. */
const langOf = (language: string): Lang => LANG_OF[language.toLowerCase()] ?? "js";

type Token = [Tok, string];

/** Splits `code` into lines of tokens. Multi-line tokens are cut at each newline. */
function tokenize(code: string, lang: Lang): Token[][] {
  const lines: Token[][] = [[]];
  const push = (tok: Tok, text: string) => {
    text.split("\n").forEach((part, i) => {
      if (i > 0) lines.push([]);
      if (part) lines[lines.length - 1].push([tok, part]);
    });
  };

  if (lang === "plain") {
    push("plain", code);
    return lines;
  }

  const rules = RULES[lang];
  let i = 0;
  scan: while (i < code.length) {
    for (const [tok, re] of rules) {
      re.lastIndex = i;
      const m = re.exec(code);
      if (m && m[0].length > 0) {
        push(tok, m[0]);
        i += m[0].length;
        continue scan;
      }
    }
    push("plain", code[i]);
    i += 1;
  }
  return lines;
}

/** Whole class names, so Tailwind sees every one. */
const TOKEN_CLASS: Record<Tok, string> = {
  comment: "text-muted-foreground/70",
  string: "text-emerald-700 dark:text-emerald-400",
  keyword: "text-violet-600 dark:text-violet-400",
  number: "text-orange-700 dark:text-orange-300",
  fn: "text-sky-700 dark:text-sky-400",
  type: "text-teal-700 dark:text-teal-300",
  prop: "text-foreground/80",
  tag: "text-rose-600 dark:text-rose-400",
  attr: "text-amber-700 dark:text-amber-300",
  var: "text-cyan-700 dark:text-cyan-400",
  punct: "text-muted-foreground",
  plain: "text-foreground",
};

const MARK_ROW: Record<LineMark, string> = {
  add: "bg-emerald-500/10",
  remove: "bg-rose-500/10",
  focus: "bg-foreground/[0.06]",
};

const MARK_GLYPH: Record<LineMark, string> = {
  add: "text-emerald-600 dark:text-emerald-400",
  remove: "text-rose-600 dark:text-rose-400",
  focus: "",
};

/* -------------------------------------------------------------------------- */
/*  Small helpers                                                             */
/* -------------------------------------------------------------------------- */

const LABELS: Record<string, string> = {
  tsx: "TSX", ts: "TypeScript", typescript: "TypeScript", jsx: "JSX", js: "JavaScript",
  javascript: "JavaScript", json: "JSON", css: "CSS", scss: "SCSS", html: "HTML", xml: "XML",
  svg: "SVG", bash: "Shell", sh: "Shell", shell: "Shell", zsh: "Shell", terminal: "Shell",
  console: "Shell", py: "Python", python: "Python", md: "Markdown", markdown: "Markdown",
  text: "Text", txt: "Text", plain: "Text", plaintext: "Text",
};

const languageLabel = (language: string) =>
  LABELS[language.toLowerCase()] ?? language.toUpperCase();

function LanguageIcon({ language, className }: { language: string; className?: string }) {
  const lang = langOf(language);
  if (lang === "bash") return <TerminalIcon className={className} />;
  if (lang === "json" || lang === "plain") return <FileTextIcon className={className} />;
  return <CodeIcon className={className} />;
}

const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

async function writeClipboard(text: string) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // Non-secure pages and denied permissions: fall back to a hidden textarea.
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.cssText = "position:fixed;opacity:0;pointer-events:none";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    area.remove();
    return ok;
  }
}

/* Motion (DESIGN.md "Blur recipe"; entrances run 1.7x faster than the base). */
const SOFT = "cubic-bezier(0.22, 1, 0.36, 1)";
const BLUR_FROM = { opacity: 0, y: 14, filter: "blur(10px)" };
const BLUR_TO = { opacity: 1, y: 0, filter: "blur(0px)", clearProps: "transform,opacity,filter" };
/** Lines past this many do not take part in an entrance; they are off-screen anyway. */
const MAX_ANIMATED_LINES = 40;

/* -------------------------------------------------------------------------- */
/*  Component                                                                 */
/* -------------------------------------------------------------------------- */

export function CodeBlock({
  code = "",
  language = "tsx",
  fileName,
  tabs,
  marks,
  showLineNumbers,
  maxLines = 16,
  className,
  ...props
}: CodeBlockProps) {
  const uid = useId();
  const files = useMemo(() => {
    const list: CodeTab[] = tabs?.length ? tabs : [{ code, language, fileName, marks }];
    return list.map((f) => {
      const lang = f.language ?? language;
      return {
        code: f.code.replace(/\n$/, ""),
        language: lang,
        label: f.label ?? f.fileName ?? languageLabel(lang),
        marks: f.marks,
      };
    });
  }, [tabs, code, language, fileName, marks]);

  const [activeIndex, setActiveIndex] = useState(0);
  const active = Math.min(activeIndex, files.length - 1);
  const file = files[active];
  const isTabbed = files.length > 1;

  const lang = langOf(file.language);
  const isShell = lang === "bash";
  const numbers = showLineNumbers ?? !isShell;
  const lines = useMemo(() => tokenize(file.code, lang), [file.code, lang]);

  // Folding hides at least four lines; hiding one or two would only add a button.
  const [expanded, setExpanded] = useState(false);
  const limit = maxLines > 0 && lines.length > maxLines + 3 ? maxLines : lines.length;
  const folded = limit < lines.length && !expanded;
  const visible = folded ? limit : lines.length;
  const hidden = lines.length - limit;
  const hasMarks = !!file.marks && Object.keys(file.marks).length > 0;
  const rawLines = useMemo(() => file.code.split("\n"), [file.code]);

  /* ---- sliding pill under the active tab ---- */
  const trackRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const [pill, setPill] = useState<{ x: number; w: number } | null>(null);
  const { containerProps, pillRef: hoverPillRef } = useHoverPill<HTMLDivElement>();

  useIsoLayoutEffect(() => {
    const track = trackRef.current;
    if (!isTabbed || !track) return;
    const measure = () => {
      const el = tabRefs.current[String(active)];
      if (el) setPill({ x: el.offsetLeft, w: el.offsetWidth });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    return () => observer.disconnect();
  }, [active, isTabbed, files.length]);

  const onTabKeyDown = (e: React.KeyboardEvent) => {
    const last = files.length - 1;
    const next =
      e.key === "ArrowRight" ? (active === last ? 0 : active + 1)
      : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1)
      : e.key === "Home" ? 0
      : e.key === "End" ? last
      : null;
    if (next === null) return;
    e.preventDefault();
    setActiveIndex(next);
    tabRefs.current[String(next)]?.focus();
  };

  /* ---- copy ---- */
  const [copied, setCopied] = useState(false);
  const timer = useRef<number>(0);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const copy = useCallback(async () => {
    if (!(await writeClipboard(file.code))) return;
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  }, [file.code]);

  /* ---- motion ---- */
  const rootRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const seen = useRef<{ active: number; visible: number; height: number } | null>(null);

  // Tab swaps and fold toggles: the well eases to its new height while the new
  // lines blur in, top to bottom. Declared before the intro so the first run
  // only records what is on screen.
  useIsoLayoutEffect(() => {
    const wrap = wrapRef.current;
    const inner = innerRef.current;
    if (!wrap || !inner) return;
    const height = inner.offsetHeight;
    const before = seen.current;
    seen.current = { active, visible, height };
    if (!before || prefersReducedMotion()) return;

    const from = before.active !== active ? 0 : before.visible;
    const nodes = Array.from(inner.querySelectorAll<HTMLElement>("[data-line]"))
      .slice(from, from + MAX_ANIMATED_LINES);
    // A half-finished height tween leaves its inline height; start from that.
    const startHeight = wrap.style.height ? wrap.offsetHeight : before.height;

    const ctx = gsap.context(() => {
      if (Math.abs(startHeight - height) > 1) {
        gsap.fromTo(
          wrap,
          { height: startHeight },
          { height, duration: 0.45, ease: "power3.out", clearProps: "height" },
        );
      }
      if (nodes.length) {
        gsap.fromTo(nodes, BLUR_FROM, {
          ...BLUR_TO,
          duration: 0.3,
          ease: "power3.out",
          stagger: Math.min(0.024, 0.5 / nodes.length),
        });
      }
    }, wrap);
    return () => ctx.revert();
  }, [active, visible]);

  // First load: header cells left to right, then the lines top to bottom.
  useIsoLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || prefersReducedMotion()) return;
    const cells = root.querySelectorAll<HTMLElement>("[data-cell]");
    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-line]"))
      .slice(0, MAX_ANIMATED_LINES);
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(cells, BLUR_FROM, { ...BLUR_TO, duration: 0.32, stagger: 0.032 });
      if (nodes.length) {
        tl.fromTo(
          nodes,
          BLUR_FROM,
          { ...BLUR_TO, duration: 0.3, stagger: Math.min(0.024, 0.5 / nodes.length) },
          0.12,
        );
      }
    }, root);
    return () => ctx.revert();
    // Once on mount: later tab changes are handled above.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const wellButton = cn(
    "grid size-9 shrink-0 place-items-center rounded-full bg-[#F7F7F6] text-muted-foreground",
    "transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
    "hover:bg-[#EFEFED] hover:text-foreground active:scale-[0.98]",
    "dark:bg-background/50 dark:hover:bg-background/70",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
  );

  return (
    <div
      ref={rootRef}
      className={cn(
        "w-full rounded-[1.75rem] bg-card p-2 text-foreground",
        "ring-1 ring-[#F7F7F6] dark:ring-border/60",
        "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]",
        className,
      )}
      {...props}
    >
      {/* Header: file chip or tabs on the left, language and copy on the right. */}
      <div className="flex items-center justify-between gap-3 pb-2">
        <div className="flex min-w-0 flex-1 items-center justify-start gap-3">
        {/* macOS window dots: close, minimise, zoom. Decorative. */}
        <div data-cell aria-hidden className="flex shrink-0 items-center gap-1.5 pl-2.5">
          <span className="size-3 shrink-0 rounded-full bg-[#FF5F57]" />
          <span className="size-3 shrink-0 rounded-full bg-[#FEBC2E]" />
          <span className="size-3 shrink-0 rounded-full bg-[#28C840]" />
        </div>
        <div data-cell className="min-w-0">
          {isTabbed ? (
            <div
              ref={trackRef}
              role="tablist"
              aria-label="Files"
              onKeyDown={onTabKeyDown}
              {...containerProps}
              className="relative flex w-fit max-w-full gap-0 rounded-full bg-[#F7F7F6] p-1 dark:bg-background/50 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <span
                ref={hoverPillRef}
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
              />
              {pill && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute top-1 h-[calc(100%-0.5rem)] rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[left,width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
                  style={{ left: pill.x, width: pill.w }}
                />
              )}
              {files.map((f, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={i}
                    ref={(node) => {
                      tabRefs.current[String(i)] = node;
                    }}
                    id={`${uid}-tab-${i}`}
                    type="button"
                    role="tab"
                    data-pill
                    aria-selected={isActive}
                    aria-controls={`${uid}-panel`}
                    tabIndex={isActive ? 0 : -1}
                    onClick={() => setActiveIndex(i)}
                    className={cn(
                      "relative z-10 flex shrink-0 items-center gap-2 rounded-full bg-transparent px-3.5 py-1.5 text-sm font-medium",
                      "transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                      isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    <LanguageIcon language={f.language} className="size-4" />
                    <span>{f.label}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="inline-flex h-9 max-w-full items-center gap-2 rounded-full bg-[#F7F7F6] px-3.5 text-sm font-medium dark:bg-background/50">
              <LanguageIcon language={file.language} className="size-4 shrink-0 text-muted-foreground" />
              <span className="truncate">{file.label}</span>
            </div>
          )}
        </div>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <span data-cell className="px-1 text-xs text-muted-foreground">
            {languageLabel(file.language)}
          </span>
          <button
            data-cell
            type="button"
            onClick={copy}
            aria-label={copied ? "Copied" : "Copy code"}
            className={cn(wellButton, "relative")}
          >
            <span
              className={cn(
                "grid place-items-center transition-[opacity,filter,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                copied && "scale-75 opacity-0 blur-[4px]",
              )}
            >
              <CopyIcon className="size-4" />
            </span>
            {copied && (
              <span className="absolute inset-0 grid place-items-center text-foreground">
                <CheckIcon className="size-4" animateOnMount />
              </span>
            )}
            <span role="status" aria-live="polite" className="sr-only">
              {copied ? "Copied to clipboard" : ""}
            </span>
          </button>
        </div>
      </div>

      {/* Code well. The wrapper's height is tweened; the inner block is natural size. */}
      <div
        id={`${uid}-panel`}
        role={isTabbed ? "tabpanel" : "region"}
        aria-labelledby={isTabbed ? `${uid}-tab-${active}` : undefined}
        aria-label={isTabbed ? undefined : `${file.label} code`}
        className="rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50"
      >
        <div ref={wrapRef} className="overflow-hidden rounded-[1.25rem]">
          <div ref={innerRef}>
            <pre
              tabIndex={0}
              className={cn(
                "m-0 bg-transparent py-4 font-mono text-[13px] leading-6 text-foreground [overflow-x:auto] [scrollbar-width:thin]",
                "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-ring",
                folded && "[mask-image:linear-gradient(to_bottom,#000_calc(100%-4rem),transparent)]",
              )}
            >
              <code className="block w-max min-w-full font-mono">
                {lines.slice(0, visible).map((tokens, i) => {
                  const mark = file.marks?.[i + 1];
                  const prompt =
                    isShell &&
                    !numbers &&
                    /^[^\s#$]/.test(rawLines[i] ?? "") &&
                    !(rawLines[i - 1] ?? "").trimEnd().endsWith("\\");
                  return (
                    <div
                      key={i}
                      data-line
                      className={cn("flex min-h-6 px-4", mark && MARK_ROW[mark])}
                    >
                      {hasMarks && (
                        <span
                          aria-hidden
                          className={cn(
                            "w-4 shrink-0 select-none",
                            mark && MARK_GLYPH[mark],
                          )}
                        >
                          {mark === "add" ? "+" : mark === "remove" ? "−" : ""}
                        </span>
                      )}
                      {numbers && (
                        <span
                          aria-hidden
                          className="w-8 shrink-0 select-none pr-4 text-right tabular-nums text-muted-foreground/50"
                        >
                          {i + 1}
                        </span>
                      )}
                      {prompt && (
                        <span aria-hidden className="select-none pr-2 text-muted-foreground/60">
                          $
                        </span>
                      )}
                      <span className="whitespace-pre">
                        {tokens.map(([tok, text], t) => (
                          <span key={t} className={TOKEN_CLASS[tok]}>
                            {text}
                          </span>
                        ))}
                      </span>
                    </div>
                  );
                })}
              </code>
            </pre>

            {limit < lines.length && (
              <div className="-mt-1 flex justify-center pb-3">
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setExpanded((v) => !v)}
                  className={cn(
                    "inline-flex h-8 items-center gap-1.5 rounded-full bg-card px-3.5 text-xs font-medium text-muted-foreground",
                    "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]",
                    "transition-[color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                    "hover:text-foreground active:scale-[0.98]",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  )}
                >
                  <span>{expanded ? "Show less" : `Show ${hidden} more lines`}</span>
                  <ChevronDownIcon
                    animated={false}
                    className={cn("size-3.5 transition-transform duration-700 motion-reduce:transition-none", expanded && "rotate-180")}
                    style={{ transitionTimingFunction: SOFT }}
                  />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
