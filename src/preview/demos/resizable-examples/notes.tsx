"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/custom/blocks/ResizableBlock";
import { PencilIcon, SearchIcon, StarIcon, Trash2Icon } from "@/components/custom/ui/animated-icons";
import { useActivePill, useHoverPill } from "@/lib/animate";

const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";

interface Task {
  text: string;
  done: boolean;
}
interface Note {
  id: string;
  title: string;
  date: string;
  tag: string;
  pinned: boolean;
  body: string;
  tasks: Task[];
}

const INITIAL: Note[] = [
  {
    id: "roadmap", title: "Roadmap review", date: "Today", tag: "Planning", pinned: true,
    body: "Focus the quarter on onboarding and team invites. Billing cleanup can wait until the next cycle, and the mobile app stays in beta.",
    tasks: [
      { text: "Share the draft with design", done: true },
      { text: "Book two more customer interviews", done: true },
      { text: "Decide on the Pro price", done: false },
    ],
  },
  {
    id: "interviews", title: "Customer interviews", date: "Yesterday", tag: "Research", pinned: false,
    body: "Three calls this week. Teams stall before they invite anyone, and the empty state does not explain what to do first.",
    tasks: [
      { text: "Tag the transcripts", done: true },
      { text: "Write up the invite drop-off", done: false },
    ],
  },
  {
    id: "pricing", title: "Pricing ideas", date: "Mon", tag: "Planning", pinned: false,
    body: "Keep three plans. Move the team plan to per-seat pricing and give new workspaces a 14 day trial of Pro.",
    tasks: [{ text: "Model seat pricing in the sheet", done: false }],
  },
  {
    id: "copy", title: "Onboarding copy", date: "Last week", tag: "Writing", pinned: false,
    body: "Shorter welcome message, one clear first step and a link to the sample workspace instead of a tour.",
    tasks: [
      { text: "Rewrite the welcome email", done: true },
      { text: "Review with support", done: false },
    ],
  },
];

export default function Notes() {
  const [notes, setNotes] = useState(INITIAL);
  const [selectedId, setSelectedId] = useState<string | null>("roadmap");
  const [query, setQuery] = useState("");
  const [draft, setDraft] = useState("");
  const pill = useHoverPill<HTMLUListElement>();
  const activePill = useActivePill();

  const visible = useMemo(
    () =>
      notes
        .filter((n) => `${n.title} ${n.body} ${n.tag}`.toLowerCase().includes(query.toLowerCase()))
        .sort((a, b) => Number(b.pinned) - Number(a.pinned)),
    [notes, query],
  );
  const note = notes.find((n) => n.id === selectedId) ?? null;
  const done = note ? note.tasks.filter((t) => t.done).length : 0;

  useEffect(() => pill.hide(), [query, notes.length]); // eslint-disable-line react-hooks/exhaustive-deps

  // The document blurs in whenever another note opens.
  const docRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    docRef.current?.animate(
      [
        { opacity: 0, filter: "blur(10px)", transform: "translateY(14px)" },
        { opacity: 1, filter: "blur(0px)", transform: "none" },
      ],
      { duration: 420, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
    );
  }, [selectedId]);

  const patch = (id: string, p: Partial<Note>) =>
    setNotes((all) => all.map((n) => (n.id === id ? { ...n, ...p } : n)));

  const create = () => {
    const id = `note-${Date.now()}`;
    setNotes((all) => [{ id, title: "Untitled note", date: "Now", tag: "Draft", pinned: false, body: "", tasks: [] }, ...all]);
    setQuery("");
    setSelectedId(id);
  };

  const remove = (id: string) => {
    const next = visible.find((n) => n.id !== id);
    setNotes((all) => all.filter((n) => n.id !== id));
    setSelectedId(next?.id ?? null);
  };

  const addTask = () => {
    if (!note || !draft.trim()) return;
    patch(note.id, { tasks: [...note.tasks, { text: draft.trim(), done: false }] });
    setDraft("");
  };

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        <div className="h-[440px] sm:h-[460px]">
          <ResizablePanelGroup direction="horizontal" variant="seamless">
            <ResizablePanel defaultSize={36} minSize={26} maxSize={50}>
              <div className={`flex h-full flex-col rounded-[1.25rem] ${WELL} p-2 sm:p-3`}>
                <div className="mb-2 flex items-center gap-2">
                  <label className={`flex h-9 min-w-0 flex-1 items-center gap-2 rounded-full bg-card ${SURFACE} px-3 text-muted-foreground transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30`}>
                    <SearchIcon className="size-4 shrink-0" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search notes"
                      className="min-w-0 flex-1 bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground sm:text-sm"
                    />
                  </label>
                  <button
                    type="button"
                    aria-label="New note"
                    title="New note"
                    onClick={create}
                    className="grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <PencilIcon className="size-4" />
                  </button>
                </div>
                {visible.length === 0 ? (
                  <p className="px-3 py-10 text-center text-xs text-muted-foreground">No notes found.</p>
                ) : (
                  <ul {...pill.containerProps} className="relative min-h-0 flex-1 space-y-0.5 overflow-auto">
                    <span ref={pill.pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0" />
                    <span ref={activePill} aria-hidden className={`pointer-events-none absolute left-0 top-0 rounded-2xl bg-card opacity-0 ${SURFACE}`} />
                    {visible.map((n) => (
                      <li key={n.id} data-pill data-active={n.id === selectedId} className="relative z-10">
                        <button
                          type="button"
                          onClick={() => setSelectedId(n.id)}
                          className={`block w-full rounded-2xl px-3 py-2 text-left transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
                        >
                          <span className="flex items-center justify-between gap-2">
                            <span className="truncate text-xs font-medium text-foreground sm:text-sm">{n.title}</span>
                            <span className="flex shrink-0 items-center gap-1.5 text-[11px] text-muted-foreground">
                              {n.pinned && <StarIcon className="size-3 fill-current text-amber-500" animated={false} />}
                              {n.date}
                            </span>
                          </span>
                          <span className="mt-0.5 block truncate text-[11px] text-muted-foreground sm:text-xs">
                            {n.body || "No content yet"}
                          </span>
                          <span className={`mt-1.5 inline-block rounded-full ${WELL} px-2 py-0.5 text-[10px] text-muted-foreground`}>{n.tag}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={64} minSize={40}>
              <div ref={docRef} className="flex h-full flex-col">
                {note ? (
                  <>
                    <div className="flex items-center justify-between gap-2 px-3 pt-3 sm:px-5 sm:pt-4">
                      <span className={`rounded-full ${WELL} px-2.5 py-1 text-[11px] text-muted-foreground`}>
                        {note.tag} · edited {note.date.toLowerCase()}
                      </span>
                      <div className="flex items-center">
                        <button
                          type="button"
                          aria-label={note.pinned ? "Unpin" : "Pin"}
                          title={note.pinned ? "Unpin" : "Pin"}
                          onClick={() => patch(note.id, { pinned: !note.pinned })}
                          className="grid size-8 place-items-center rounded-full text-muted-foreground transition-[color,background-color] duration-500 hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          <StarIcon className={`size-4 ${note.pinned ? "fill-current text-amber-500" : ""}`} />
                        </button>
                        <button
                          type="button"
                          aria-label="Delete note"
                          title="Delete note"
                          onClick={() => remove(note.id)}
                          className="grid size-8 place-items-center rounded-full text-muted-foreground transition-[color,background-color] duration-500 hover:bg-foreground/[0.06] hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          <Trash2Icon className="size-4" />
                        </button>
                      </div>
                    </div>
                    <div className="flex min-h-0 flex-1 flex-col gap-2 px-3 pt-2 sm:px-5">
                      <input
                        value={note.title}
                        onChange={(e) => patch(note.id, { title: e.target.value })}
                        aria-label="Note title"
                        className="bg-transparent text-base font-medium text-foreground outline-none sm:text-lg"
                      />
                      <textarea
                        value={note.body}
                        onChange={(e) => patch(note.id, { body: e.target.value })}
                        aria-label="Note body"
                        placeholder="Start writing"
                        className="min-h-[3.5rem] flex-1 resize-none bg-transparent text-xs leading-relaxed text-muted-foreground outline-none placeholder:text-muted-foreground/70 sm:text-sm"
                      />
                      <div className="pb-1">
                        <p className="mb-1.5 text-[11px] text-muted-foreground sm:text-xs">
                          Checklist · {done} of {note.tasks.length}
                        </p>
                        <ul className="max-h-28 space-y-0.5 overflow-auto">
                          {note.tasks.map((t, i) => (
                            <li key={i}>
                              <button
                                type="button"
                                onClick={() =>
                                  patch(note.id, { tasks: note.tasks.map((x, j) => (j === i ? { ...x, done: !x.done } : x)) })
                                }
                                className="flex w-full items-center gap-2.5 rounded-xl px-1 py-1 text-left text-xs text-foreground transition-colors duration-300 hover:bg-foreground/[0.04] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
                              >
                                <span
                                  className={`grid size-4 shrink-0 place-items-center rounded-full transition-colors duration-500 ${
                                    t.done ? "bg-primary text-primary-foreground" : `${WELL} ring-1 ring-foreground/10`
                                  }`}
                                >
                                  {t.done && (
                                    <svg viewBox="0 0 12 12" className="size-2.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                      <path d="M2.5 6.5 5 9l4.5-5.5" />
                                    </svg>
                                  )}
                                </span>
                                <span className={t.done ? "text-muted-foreground line-through" : ""}>{t.text}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                    <div className="p-2 sm:p-3">
                      <input
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && addTask()}
                        placeholder="Add a task and press Enter"
                        className={`w-full rounded-full ${WELL} px-4 py-2 text-xs text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/30 sm:text-sm`}
                      />
                    </div>
                  </>
                ) : (
                  <div className="m-auto text-center">
                    <p className="text-xs text-muted-foreground">Select a note or create a new one</p>
                  </div>
                )}
              </div>
            </ResizablePanel>
          </ResizablePanelGroup>
        </div>
      </div>
    </div>
  );
}
