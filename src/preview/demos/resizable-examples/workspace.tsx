"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
  type ResizablePanelGroupHandle,
} from "@/components/custom/blocks/ResizableBlock";
import {
  ChevronRightIcon,
  FolderIcon,
  GitBranchIcon,
  PanelLeftCloseIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import { BrandMark, type BrandMarkName } from "@/components/custom/ui/brand-marks";
import { useActivePill, useHoverPill } from "@/lib/animate";

const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface File { id: string; name: string; mark: BrandMarkName; path: string; code: string }
interface Dir { id: string; name: string; children: (Dir | File)[] }
const isDir = (n: Dir | File): n is Dir => "children" in n;

const PAGE: File = {
  id: "page", name: "page.tsx", mark: "react", path: "src/app/page.tsx",
  code: `import { Hero } from "@/components/hero";
import { PricingCard } from "@/components/pricing-card";

// The landing page: a hero and two plans.
export default function Page() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <Hero title="Ship faster" />
      <PricingCard plan="Pro" price={24} />
    </main>
  );
}`,
};
const TREE: (Dir | File)[] = [
  {
    id: "src", name: "src", children: [
      {
        id: "app", name: "app", children: [
          PAGE,
          { id: "layout", name: "layout.tsx", mark: "nextjs", path: "src/app/layout.tsx",
            code: `import "./globals.css";

export const metadata = { title: "Nexus Studio" };

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}` },
          { id: "css", name: "globals.css", mark: "tailwind", path: "src/app/globals.css",
            code: `@import "tailwindcss";

:root {
  --radius: 1.25rem;
  --primary: oklch(0.21 0 0);
}

body {
  font-family: var(--font-sans);
}` },
        ],
      },
      {
        id: "components", name: "components", children: [
          { id: "hero", name: "hero.tsx", mark: "react", path: "src/components/hero.tsx",
            code: `export function Hero({ title }: { title: string }) {
  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl font-semibold">{title}</h1>
      <p className="mt-3 text-muted-foreground">
        Build calm, soft interfaces.
      </p>
    </section>
  );
}` },
          { id: "pricing", name: "pricing-card.tsx", mark: "typescript", path: "src/components/pricing-card.tsx",
            code: `type Props = { plan: string; price: number };

export function PricingCard({ plan, price }: Props) {
  return (
    <div className="rounded-3xl bg-card p-6 shadow-sm">
      <p className="font-medium">{plan}</p>
      <p className="text-2xl">\${price} per month</p>
    </div>
  );
}` },
        ],
      },
    ],
  },
  { id: "pkg", name: "package.json", mark: "json", path: "package.json",
    code: `{
  "name": "nexus-studio",
  "private": true,
  "scripts": {
    "dev": "next dev",
    "build": "next build"
  },
  "dependencies": {
    "next": "^15.0.0",
    "react": "^19.0.0"
  }
}` },
];

const flat = (nodes: (Dir | File)[]): File[] => nodes.flatMap((n) => (isDir(n) ? flat(n.children) : [n]));
const FILES = flat(TREE);

// A tiny highlighter: keywords take the primary colour, strings go green, comments fade.
const TOKEN = /(\/\/.*|"[^"]*"|\b(?:import|from|export|default|function|return|const|type)\b|<\/?[A-Za-z]+)/g;
function Highlight({ line }: { line: string }) {
  return (
    <>
      {line.split(TOKEN).map((part, i) => {
        if (!part) return null;
        if (part.startsWith("//")) return <span key={i} className="italic text-muted-foreground/70">{part}</span>;
        if (part.startsWith('"')) return <span key={i} className="text-emerald-600 dark:text-emerald-400">{part}</span>;
        if (/^(import|from|export|default|function|return|const|type)$/.test(part)) return <span key={i} className="text-primary">{part}</span>;
        if (part.startsWith("<")) return <span key={i} className="font-medium text-foreground">{part}</span>;
        return part;
      })}
    </>
  );
}

function Tree({ nodes, depth, open, active, onToggle, onOpen }: {
  nodes: (Dir | File)[]; depth: number; open: Set<string>; active: string;
  onToggle: (id: string) => void; onOpen: (id: string) => void;
}) {
  return (
    <>
      {nodes.map((n) => {
        const expanded = isDir(n) && open.has(n.id);
        return (
          <li key={n.id} className="contents">
            <button
              type="button"
              data-pill
              data-active={!isDir(n) && n.id === active}
              onClick={() => (isDir(n) ? onToggle(n.id) : onOpen(n.id))}
              style={{ paddingLeft: 8 + depth * 12 }}
              className={`relative z-10 flex w-full items-center gap-1.5 rounded-xl py-1.5 pr-2 text-left text-xs transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm ${
                !isDir(n) && n.id === active ? "font-medium text-foreground" : "text-muted-foreground"
              }`}
            >
              {isDir(n) ? (
                <>
                  <ChevronRightIcon className={`size-3.5 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${expanded ? "rotate-90" : ""}`} animated={false} />
                  <FolderIcon className="size-4 shrink-0" />
                </>
              ) : (
                <BrandMark name={n.mark} className="ml-3.5 size-4 shrink-0" />
              )}
              <span className="truncate">{n.name}</span>
            </button>
            {isDir(n) && expanded && (
              <ul className="contents">
                <Tree nodes={n.children} depth={depth + 1} open={open} active={active} onToggle={onToggle} onOpen={onOpen} />
              </ul>
            )}
          </li>
        );
      })}
    </>
  );
}

function Explorer({ open, active, onToggle, onOpen }: { open: Set<string>; active: string; onToggle: (id: string) => void; onOpen: (id: string) => void }) {
  const { containerProps, pillRef, hide } = useHoverPill<HTMLUListElement>();
  const activePill = useActivePill();
  // Expanding a folder moves rows under the pointer, so the pill steps aside.
  useEffect(() => hide(), [open, hide]);
  return (
    <div className="p-2 sm:p-3">
      <p className="mb-2 px-2 text-[11px] text-muted-foreground sm:text-xs">Explorer</p>
      <ul {...containerProps} className="relative">
        <span ref={pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-xl bg-foreground/[0.06] opacity-0" />
        <span ref={activePill} aria-hidden className={`pointer-events-none absolute left-0 top-0 rounded-xl bg-card opacity-0 ${SURFACE}`} />
        <Tree nodes={TREE} depth={0} open={open} active={active} onToggle={onToggle} onOpen={onOpen} />
      </ul>
    </div>
  );
}

function EditorTabs({ tabs, active, onSelect, onClose }: { tabs: File[]; active: string; onSelect: (id: string) => void; onClose: (id: string) => void }) {
  const refs = useRef<Record<string, HTMLDivElement | null>>({});
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const measure = () => {
    const el = refs.current[active];
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth });
  };
  useIsoLayoutEffect(measure, [active, tabs.length]); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }); // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div role="tablist" className="relative flex gap-0.5 rounded-full bg-[#F7F7F6] p-1 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden dark:bg-background/50">
      <span
        aria-hidden
        style={{ left: pill.left, width: pill.width }}
        className="pointer-events-none absolute bottom-1 top-1 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-[left,width] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
      />
      {tabs.map((t) => (
        <div
          key={t.id}
          ref={(el) => { refs.current[t.id] = el; }}
          role="tab"
          aria-selected={t.id === active}
          tabIndex={t.id === active ? 0 : -1}
          onClick={() => onSelect(t.id)}
          onKeyDown={(e) => e.key === "Enter" && onSelect(t.id)}
          className={`relative z-10 flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full py-1.5 pl-3 pr-1.5 text-xs transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm ${
            t.id === active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          <BrandMark name={t.mark} className="size-4 shrink-0" />
          <span className="whitespace-nowrap font-medium">{t.name}</span>
          <button
            type="button"
            aria-label={`Close ${t.name}`}
            onClick={(e) => (e.stopPropagation(), onClose(t.id))}
            className="grid size-5 place-items-center rounded-full text-muted-foreground transition-colors duration-300 hover:bg-foreground/[0.08] hover:text-foreground"
          >
            <XIcon className="size-3" />
          </button>
        </div>
      ))}
    </div>
  );
}

function Editor({ file, line, onLine }: { file: File | undefined; line: number; onLine: (n: number) => void }) {
  const ref = useRef<HTMLDivElement>(null);
  // Switching files blurs the code in, like focus pulling onto it.
  useEffect(() => {
    ref.current?.animate(
      [{ opacity: 0, filter: "blur(8px)", transform: "translateY(8px)" }, { opacity: 1, filter: "blur(0px)", transform: "none" }],
      { duration: 380, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
    );
  }, [file?.id]);
  if (!file) return <p className="m-auto py-16 text-center text-xs text-muted-foreground">Open a file from the explorer</p>;
  return (
    <div ref={ref}>
      <p className="mb-2 px-1 text-[11px] text-muted-foreground sm:text-xs">{file.path.split("/").join("  ›  ")}</p>
      <pre className="font-mono text-[11px] leading-6 sm:text-xs">
        {file.code.split("\n").map((l, i) => (
          <div
            key={i}
            onClick={() => onLine(i + 1)}
            className={`flex cursor-text rounded-lg transition-colors duration-300 ${line === i + 1 ? "bg-foreground/[0.05]" : "hover:bg-foreground/[0.03]"}`}
          >
            <span className="w-8 shrink-0 select-none pr-3 text-right text-muted-foreground/60">{i + 1}</span>
            <span className="whitespace-pre text-foreground/90"><Highlight line={l} /></span>
          </div>
        ))}
      </pre>
    </div>
  );
}

const COMMANDS: Record<string, string[]> = {
  help: ["help, ls, git status, npm run dev, clear"],
  ls: ["package.json  src/"],
  "git status": ["On branch main", "nothing to commit, working tree clean"],
  "npm run dev": ["Next.js 15 ready on http://localhost:3000", "Compiled / in 84 ms"],
};

function Terminal() {
  const [lines, setLines] = useState<{ cmd?: string; out: string[] }[]>([{ out: ["Type help to see what works."] }]);
  const [value, setValue] = useState("");
  const scroller = useRef<HTMLDivElement>(null);
  useEffect(() => { scroller.current?.scrollTo({ top: scroller.current.scrollHeight }); }, [lines]);

  const run = () => {
    const cmd = value.trim();
    setValue("");
    if (!cmd) return;
    if (cmd === "clear") return setLines([]);
    setLines((l) => [...l, { cmd, out: COMMANDS[cmd] ?? [`command not found: ${cmd}`] }]);
  };

  return (
    <div className="flex h-full flex-col font-mono text-[11px] sm:text-xs" onClick={(e) => (e.currentTarget.querySelector("input") as HTMLInputElement | null)?.focus()}>
      <div className="flex items-center justify-between px-3 pb-1 pt-2.5 font-sans text-[11px] text-muted-foreground sm:px-4 sm:text-xs">
        <span>Terminal</span>
        <span>zsh</span>
      </div>
      <div ref={scroller} className="min-h-0 flex-1 overflow-auto px-3 pb-2 leading-relaxed sm:px-4">
        {lines.map((l, i) => (
          <div key={i}>
            {l.cmd && <p className="text-foreground"><span className="text-primary">~/nexus </span>{l.cmd}</p>}
            {l.out.map((o) => <p key={o} className="text-muted-foreground">{o}</p>)}
          </div>
        ))}
        <label className="flex text-foreground">
          <span className="shrink-0 text-primary">~/nexus&nbsp;</span>
          <input
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && run()}
            aria-label="Terminal input"
            spellCheck={false}
            className="min-w-0 flex-1 bg-transparent outline-none"
          />
        </label>
      </div>
    </div>
  );
}

export default function Workspace() {
  const layout = useRef<ResizablePanelGroupHandle>(null);
  const [open, setOpen] = useState(() => new Set(["src", "app"]));
  const [tabs, setTabs] = useState<string[]>(["page", "hero"]);
  const [active, setActive] = useState("page");
  const [line, setLine] = useState(1);

  const file = FILES.find((f) => f.id === active);
  const openTabs = tabs.map((id) => FILES.find((f) => f.id === id)!);

  const openFile = (id: string) => {
    setTabs((t) => (t.includes(id) ? t : [...t, id]));
    setActive(id);
    setLine(1);
  };
  const closeTab = (id: string) => {
    const next = tabs.filter((t) => t !== id);
    setTabs(next);
    if (id === active) setActive(next[Math.max(0, tabs.indexOf(id) - 1)] ?? "");
  };
  const toggleDir = (id: string) => setOpen((s) => { const n = new Set(s); n.has(id) ? n.delete(id) : n.add(id); return n; });

  // setLayout glides every panel to the new sizes, so the sidebar eases shut and open.
  const toggleSidebar = () => {
    const shown = (layout.current?.getLayout()[0] ?? 0) > 1;
    layout.current?.setLayout(shown ? [0, 100] : [26, 74]);
  };

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        <div className="mb-3 flex items-center justify-between">
          <p className="text-sm font-medium text-foreground">nexus-studio</p>
          <button
            type="button"
            onClick={toggleSidebar}
            className={`inline-flex h-9 items-center gap-2 rounded-full bg-card px-3.5 text-xs font-medium text-foreground ${SURFACE} transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
          >
            <PanelLeftCloseIcon className="size-4" />
            Sidebar
          </button>
        </div>
        <div className="h-[460px] sm:h-[500px]">
          <ResizablePanelGroup ref={layout} direction="horizontal">
            <ResizablePanel defaultSize={26} minSize={18} maxSize={40} collapsible>
              <Explorer open={open} active={active} onToggle={toggleDir} onOpen={openFile} />
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={74}>
              <ResizablePanelGroup direction="vertical">
                <ResizablePanel defaultSize={68} minSize={30}>
                  <div className="flex h-full flex-col gap-2 p-2 sm:p-3">
                    <EditorTabs tabs={openTabs} active={active} onSelect={(id) => (setActive(id), setLine(1))} onClose={closeTab} />
                    <div className="min-h-0 flex-1 overflow-auto"><Editor file={file} line={line} onLine={setLine} /></div>
                  </div>
                </ResizablePanel>
                <ResizableHandle />
                <ResizablePanel defaultSize={32} minSize={16} collapsible>
                  <Terminal />
                </ResizablePanel>
              </ResizablePanelGroup>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
        <div className="mt-3 flex items-center justify-between px-3 text-[11px] text-muted-foreground sm:text-xs">
          <span className="inline-flex items-center gap-1.5"><GitBranchIcon className="size-3.5" />main</span>
          <span>{file ? `Ln ${line}, Col 1  ·  ${file.name.endsWith("json") ? "JSON" : file.name.endsWith("css") ? "CSS" : "TypeScript"}` : "No file open"}</span>
        </div>
      </div>
    </div>
  );
}
