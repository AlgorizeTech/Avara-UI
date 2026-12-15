"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { prefersReducedMotion } from "@/lib/animate";
import { cn } from "@/lib/utils";
import {
  CheckIcon,
  ChevronDownIcon,
  Link2Icon,
  PaperclipIcon,
  RotateCcwIcon,
  RotateCwIcon,
  SmilePlusIcon,
  XIcon,
} from "./animated-icons";

const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const TRAY = "shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]";
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const ALLOWED_TAGS = new Set(["B", "STRONG", "I", "EM", "U", "S", "STRIKE", "DEL", "UL", "OL", "LI", "BLOCKQUOTE", "A", "BR", "DIV", "P", "SPAN", "FONT"]);
const SAFE_STYLE = /^(color|font-size|text-align|font-weight|font-style|text-decoration(-line)?)$/;
const SAFE_VALUE = /^[#\w\s(),.%-]+$/;

/** Keeps the formatting the toolbar makes and drops everything else, so sent HTML is safe to render. */
export function cleanHtml(html: string) {
  if (typeof DOMParser === "undefined") return "";
  const doc = new DOMParser().parseFromString(`<body>${html}</body>`, "text/html");
  const walk = (node: Element) => {
    Array.from(node.children).forEach((child) => {
      if (!ALLOWED_TAGS.has(child.tagName)) {
        child.replaceWith(...Array.from(child.childNodes));
        return;
      }
      walk(child);
      const href = child.getAttribute("href") ?? "";
      const color = child.getAttribute("color");
      const size = child.getAttribute("size");
      const style = (child.getAttribute("style") ?? "")
        .split(";")
        .map((rule) => rule.split(":").map((s) => s.trim()))
        .filter(([k, v]) => k && v && SAFE_STYLE.test(k) && SAFE_VALUE.test(v))
        .map(([k, v]) => `${k}:${v}`)
        .join(";");
      Array.from(child.attributes).forEach((a) => child.removeAttribute(a.name));
      if (child.tagName === "A" && /^(https?:|mailto:)/i.test(href)) {
        child.setAttribute("href", href);
        child.setAttribute("target", "_blank");
        child.setAttribute("rel", "noopener noreferrer");
      }
      if (child.tagName === "FONT") {
        if (color && SAFE_VALUE.test(color)) child.setAttribute("color", color);
        if (size && /^[1-7]$/.test(size)) child.setAttribute("size", size);
      }
      if (style) child.setAttribute("style", style);
    });
  };
  walk(doc.body);
  return doc.body.innerHTML.trim();
}

export function sizeLabel(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}

const EMOJIS = ["🙂", "😄", "👍", "🙏", "🎉", "🔥", "❤️", "✅"];
const TEXT_SIZES = [
  { label: "Small", value: "2", css: "text-xs" },
  { label: "Normal", value: "3", css: "text-sm" },
  { label: "Large", value: "5", css: "text-lg" },
  { label: "Huge", value: "6", css: "text-2xl" },
];

/** The text-size menu: a pill that opens a small card of sizes, each shown at its own size. */
function SizeMenu({ value, onPick, up }: { value: string; onPick: (v: string) => void; up: boolean }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const current = TEXT_SIZES.find((t) => t.value === value) ?? TEXT_SIZES[1];

  useEffect(() => {
    if (!open) return;
    const away = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);

  return (
    <div
      ref={box}
      className="relative"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          e.stopPropagation();
          setOpen(false);
        }
      }}
    >
      <button
        type="button"
        aria-label="Text size"
        aria-haspopup="listbox"
        aria-expanded={open}
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => setOpen((o) => !o)}
        className={cn(
          "inline-flex h-8 cursor-pointer items-center gap-1 rounded-full px-2.5 text-xs text-muted-foreground transition-[background-color,color] duration-500 hover:bg-card/70 hover:text-foreground",
          SETTLE,
          FOCUS,
          open && "bg-card text-foreground",
        )}
      >
        {current.label}
        <ChevronDownIcon className={cn("size-3 transition-transform duration-500", SETTLE, open && "rotate-180")} animated={false} />
      </button>
      {open && (
        <div
          role="listbox"
          aria-label="Text size"
          ref={(el) => {
            if (el && !prefersReducedMotion())
              el.animate(
                [
                  { opacity: 0, filter: "blur(6px)", transform: `translateY(${up ? 6 : -6}px) scale(0.97)` },
                  { opacity: 1, filter: "blur(0px)", transform: "none" },
                ],
                { duration: 450, easing: EASE },
              );
          }}
          className={cn(
            "absolute left-0 z-30 w-40 rounded-[1.25rem] bg-card p-1.5 ring-1 ring-[#F7F7F6] dark:ring-border/60",
            TRAY,
            up ? "bottom-full mb-2" : "top-full mt-2",
          )}
        >
          {TEXT_SIZES.map((t) => (
            <button
              key={t.value}
              type="button"
              role="option"
              aria-selected={t.value === value}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => {
                onPick(t.value);
                setOpen(false);
              }}
              className={cn(
                "flex w-full cursor-pointer items-center justify-between gap-3 rounded-full px-3 py-1.5 text-left text-foreground transition-colors duration-500 hover:bg-[#F7F7F6] dark:hover:bg-background/50",
                SETTLE,
                FOCUS,
                t.css,
                t.value === value && "bg-[#F7F7F6] dark:bg-background/50",
              )}
            >
              {t.label}
              {t.value === value && <CheckIcon className="size-3.5 text-primary" animated={false} />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const Glyph = ({ d, ...rest }: { d: string } & React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden {...rest}>
    <path d={d} />
  </svg>
);

type Tool = { cmd: string; label: string; node: ReactNode; arg?: string; state?: boolean };

/**
 * A Gmail-style message box: a toolbar over an editable area (bold, italic, underline,
 * strike, size, colour, alignment, lists, quote, link, emoji, clear) and attachments.
 * It is uncontrolled: it reports its HTML through `onHtml` and keeps no draft of its own.
 */
export function RichComposer({
  defaultHtml,
  onHtml,
  files,
  onFiles,
  editorRef,
  compact = false,
  autoFocus = false,
  placeholder = "Write something kind and brief.",
}: {
  defaultHtml: string;
  onHtml: (html: string) => void;
  files: File[];
  onFiles: (next: File[]) => void;
  editorRef: React.MutableRefObject<HTMLDivElement | null>;
  /** A shorter writing area, for an inline reply. */
  compact?: boolean;
  autoFocus?: boolean;
  placeholder?: string;
}) {
  const [fmt, setFmt] = useState<Record<string, boolean>>({});
  const [panel, setPanel] = useState<"link" | "emoji" | null>(null);
  const [href, setHref] = useState("https://");
  const [size, setSize] = useState("3");
  const [align, setAlign] = useState<"left" | "center" | "right">("left");
  const saved = useRef<Range | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const inEditor = () => {
    const sel = window.getSelection();
    return !!(sel && sel.rangeCount && editorRef.current?.contains(sel.anchorNode));
  };

  // Mirror the caret's formatting onto the toolbar.
  useEffect(() => {
    const read = () => {
      if (!inEditor()) return;
      const next: Record<string, boolean> = {};
      ["bold", "italic", "underline", "strikeThrough", "insertUnorderedList", "insertOrderedList"].forEach((c) => {
        next[c] = document.queryCommandState(c);
      });
      setFmt((prev) => (Object.keys(next).every((k) => prev[k] === next[k]) ? prev : next));
    };
    document.addEventListener("selectionchange", read);
    return () => document.removeEventListener("selectionchange", read);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const sync = () => {
    const el = editorRef.current;
    if (!el) return;
    if (!el.textContent?.trim() && !el.querySelector("li,blockquote")) el.innerHTML = "";
    onHtml(el.innerHTML);
  };

  const run = (cmd: string, arg?: string) => {
    editorRef.current?.focus();
    document.execCommand("styleWithCSS", false, "false");
    document.execCommand(cmd, false, arg);
    sync();
  };

  const remember = () => {
    const sel = window.getSelection();
    saved.current = sel && sel.rangeCount && inEditor() ? sel.getRangeAt(0).cloneRange() : null;
  };
  const restore = () => {
    editorRef.current?.focus();
    const sel = window.getSelection();
    if (saved.current && sel) {
      sel.removeAllRanges();
      sel.addRange(saved.current);
    }
  };

  const open = (next: "link" | "emoji") => {
    if (panel === next) return setPanel(null);
    remember();
    setPanel(next);
  };

  const addFiles = (list: FileList | null) => {
    if (!list?.length) return;
    onFiles([...files, ...Array.from(list)]);
    if (fileRef.current) fileRef.current.value = "";
  };

  const cycleAlign = () => {
    const next = align === "left" ? "center" : align === "center" ? "right" : "left";
    setAlign(next);
    run(next === "left" ? "justifyLeft" : next === "center" ? "justifyCenter" : "justifyRight");
  };

  const tools: (Tool | "sep")[] = [
    { cmd: "undo", label: "Undo", node: <RotateCcwIcon className="size-4" animated={false} /> },
    { cmd: "redo", label: "Redo", node: <RotateCwIcon className="size-4" animated={false} /> },
    "sep",
    { cmd: "bold", label: "Bold (Ctrl B)", node: <span className="text-[13px] font-bold">B</span> },
    { cmd: "italic", label: "Italic (Ctrl I)", node: <span className="text-[13px] italic">I</span> },
    { cmd: "underline", label: "Underline (Ctrl U)", node: <span className="text-[13px] underline underline-offset-2">U</span> },
    { cmd: "strikeThrough", label: "Strikethrough", node: <span className="text-[13px] line-through">S</span> },
    "sep",
    { cmd: "insertUnorderedList", label: "Bulleted list", node: <Glyph className="size-4" d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" /> },
    { cmd: "insertOrderedList", label: "Numbered list", node: <Glyph className="size-4" d="M10 6h10M10 12h10M10 18h10M4 5l1-1v4M4 14h2l-2 3h2M4 20h2v2H4" /> },
    { cmd: "formatBlock", arg: "blockquote", label: "Quote", node: <Glyph className="size-4" d="M5 6h6v6H8c0 2 1 3 3 3M14 6h6v6h-3c0 2 1 3 3 3" /> },
  ];

  const btn = (active?: boolean) =>
    cn(
      "grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-[background-color,color,transform] duration-500 hover:text-foreground active:scale-[0.96]",
      SETTLE,
      FOCUS,
      active ? "bg-card text-primary shadow-[0_1px_2px_rgba(0,0,0,0.06)]" : "hover:bg-card/70",
    );
  // Keep the caret where it was: a toolbar press must not steal focus from the editor.
  const keep = (e: React.MouseEvent) => e.preventDefault();

  return (
    <div data-row="" className={cn("flex flex-col rounded-[1.25rem] transition-shadow duration-500 focus-within:ring-2 focus-within:ring-primary/25", WELL, SETTLE)}>
      <div role="toolbar" aria-label="Formatting" className="flex flex-wrap items-center gap-0.5 px-2 pt-2">
        {tools.map((t, i) =>
          t === "sep" ? (
            <span key={i} aria-hidden className="mx-1 h-4 w-px bg-foreground/10" />
          ) : (
            <button
              key={t.cmd + (t.arg ?? "")}
              type="button"
              aria-label={t.label}
              title={t.label}
              aria-pressed={fmt[t.cmd] ?? false}
              onMouseDown={keep}
              onClick={() => run(t.cmd, t.arg)}
              className={btn(fmt[t.cmd])}
            >
              {t.node}
            </button>
          ),
        )}
        <SizeMenu
          value={size}
          up={compact}
          onPick={(v) => {
            setSize(v);
            run("fontSize", v);
          }}
        />
        <button type="button" aria-label={`Align ${align}`} title={`Align ${align}`} onMouseDown={keep} onClick={cycleAlign} className={btn()}>
          <Glyph
            className="size-4"
            d={align === "left" ? "M4 6h16M4 12h10M4 18h14" : align === "center" ? "M4 6h16M7 12h10M5 18h14" : "M4 6h16M10 12h10M6 18h14"}
          />
        </button>
        <button type="button" aria-label="Insert link" title="Insert link" aria-expanded={panel === "link"} onMouseDown={keep} onClick={() => open("link")} className={btn(panel === "link")}>
          <Link2Icon className="size-4" animated={false} />
        </button>
        <button type="button" aria-label="Insert emoji" title="Insert emoji" aria-expanded={panel === "emoji"} onMouseDown={keep} onClick={() => open("emoji")} className={btn(panel === "emoji")}>
          <SmilePlusIcon className="size-4" animated={false} />
        </button>
        <button type="button" aria-label="Clear formatting" title="Clear formatting" onMouseDown={keep} onClick={() => run("removeFormat")} className={btn()}>
          <Glyph className="size-4" d="M4 7V4h16v3M9 20h6M12 4v9M5 5l14 14" />
        </button>
        <span aria-hidden className="mx-1 h-4 w-px bg-foreground/10" />
        <button type="button" aria-label="Attach files" title="Attach files" onClick={() => fileRef.current?.click()} className={btn()}>
          <PaperclipIcon className="size-4" animated={false} />
        </button>
        <input ref={fileRef} type="file" multiple hidden onChange={(e) => addFiles(e.target.files)} />
      </div>

      {panel && (
        <div className="flex flex-wrap items-center gap-1.5 px-3 pt-2">
          {panel === "emoji" &&
            EMOJIS.map((e) => (
              <button
                key={e}
                type="button"
                aria-label={`Insert ${e}`}
                onMouseDown={keep}
                onClick={() => {
                  restore();
                  run("insertText", e);
                  setPanel(null);
                }}
                className={cn("grid size-8 cursor-pointer place-items-center rounded-full text-base transition-[background-color,transform] duration-500 hover:bg-card/70 active:scale-95", SETTLE, FOCUS)}
              >
                {e}
              </button>
            ))}
          {panel === "link" && (
            <form
              className="flex w-full items-center gap-2"
              onSubmit={(e) => {
                e.preventDefault();
                e.stopPropagation();
                restore();
                if (/^(https?:|mailto:)/i.test(href.trim())) run("createLink", href.trim());
                setPanel(null);
              }}
            >
              <input
                autoFocus
                type="url"
                aria-label="Link address"
                value={href}
                onChange={(e) => setHref(e.target.value)}
                className="h-8 min-w-0 flex-1 rounded-full bg-card px-3 text-xs outline-none ring-1 ring-[#F7F7F6] focus:ring-2 focus:ring-primary/30 dark:ring-border/60"
              />
              <button type="submit" className={cn("h-8 shrink-0 cursor-pointer rounded-full bg-primary px-3 text-xs font-medium text-primary-foreground transition-opacity duration-500 hover:opacity-90", FOCUS)}>
                Add link
              </button>
            </form>
          )}
        </div>
      )}

      <div
        ref={(el) => {
          editorRef.current = el;
          if (el && !el.dataset.ready) {
            el.dataset.ready = "1";
            el.innerHTML = defaultHtml;
            if (autoFocus) requestAnimationFrame(() => el.focus({ preventScroll: true }));
          }
        }}
        contentEditable
        suppressContentEditableWarning
        role="textbox"
        aria-multiline="true"
        aria-label="Message"
        data-placeholder={placeholder}
        onInput={sync}
        onBlur={sync}
        onPaste={(e) => {
          e.preventDefault();
          document.execCommand("insertText", false, e.clipboardData.getData("text/plain"));
        }}
        onDragOver={(e) => e.dataTransfer.types.includes("Files") && e.preventDefault()}
        onDrop={(e) => {
          if (!e.dataTransfer.files.length) return;
          e.preventDefault();
          addFiles(e.dataTransfer.files);
        }}
        className={cn("overflow-y-auto px-4 py-3 text-sm leading-6 outline-none [scrollbar-width:none] empty:before:text-muted-foreground/70 empty:before:content-[attr(data-placeholder)] [&::-webkit-scrollbar]:hidden [&_a]:text-primary [&_a]:underline [&_blockquote]:rounded-xl [&_blockquote]:bg-card/70 [&_blockquote]:px-3 [&_blockquote]:py-1.5 [&_blockquote]:text-muted-foreground [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5", compact ? "max-h-40 min-h-16" : "max-h-56 min-h-36")}
      />

      {files.length > 0 && (
        <ul className="flex flex-wrap gap-2 px-3 pb-3">
          {files.map((f, i) => (
            <li key={`${f.name}-${i}`} className="inline-flex h-8 max-w-full items-center gap-2 rounded-full bg-card pl-3 pr-1 text-xs text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
              <PaperclipIcon className="size-3.5 shrink-0 text-muted-foreground" animated={false} />
              <span className="max-w-[9rem] truncate">{f.name}</span>
              <span className="shrink-0 text-muted-foreground">{sizeLabel(f.size)}</span>
              <button
                type="button"
                aria-label={`Remove ${f.name}`}
                onClick={() => onFiles(files.filter((_, j) => j !== i))}
                className={cn("grid size-6 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors duration-500 hover:bg-foreground/5 hover:text-foreground", FOCUS)}
              >
                <XIcon className="size-3" animated={false} />
              </button>
            </li>
          ))}
        </ul>
      )}
      {files.length === 0 && <div className="h-2" />}
    </div>
  );
}
