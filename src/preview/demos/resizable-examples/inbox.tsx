"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from "@/components/custom/blocks/ResizableBlock";
import {
  ArchiveIcon,
  FileTextIcon,
  InboxIcon,
  PaperclipIcon,
  PencilIcon,
  SearchIcon,
  SendIcon,
  StarIcon,
  Trash2Icon,
} from "@/components/custom/ui/animated-icons";
import { useActivePill, useHoverPill } from "@/lib/animate";

const IMG = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill";
const SURFACE = "shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]";
const WELL = "bg-[#F7F7F6] dark:bg-background/50";

type Folder = "inbox" | "starred" | "sent" | "drafts" | "archive";
interface Mail {
  id: string;
  folder: Exclude<Folder, "starred">;
  name: string;
  photo?: string;
  subject: string;
  time: string;
  unread: boolean;
  starred: boolean;
  label?: string;
  attachment?: string;
  thread: { me?: boolean; text: string }[];
}

const INITIAL: Mail[] = [
  {
    id: "ana", folder: "inbox", name: "Ana Ribeiro", photo: `${IMG}/v1790145139/pexels-photo-1036623-1790145143487.jpg`,
    subject: "Q3 launch checklist", time: "9:41", unread: true, starred: true, label: "Work", attachment: "launch-plan.pdf",
    thread: [
      { text: "Hi team, the launch checklist is almost done. Pricing page copy is approved and the changelog draft is ready for review." },
      { text: "Can someone confirm the rollout window with support? I would like to announce on Thursday morning." },
    ],
  },
  {
    id: "tom", folder: "inbox", name: "Tom Mercer", photo: `${IMG}/v1790145142/pexels-photo-2043590-1790145143488.jpg`,
    subject: "Invoice 2041 paid", time: "8:15", unread: true, starred: false, label: "Billing", attachment: "receipt-2041.pdf",
    thread: [{ text: "Thanks for the quick turnaround. Invoice 2041 was paid this morning and the receipt is attached. We will send the next batch of assets on Monday." }],
  },
  {
    id: "mara", folder: "inbox", name: "Mara Kowalski", photo: `${IMG}/v1790145139/pexels-photo-1587009-1790145143488.jpg`,
    subject: "New brand illustrations", time: "Mon", unread: false, starred: false, label: "Design",
    thread: [{ text: "The new illustration set is in the shared folder. I kept the palette soft so it sits well on the card surfaces. Let me know which ones you want as a pack." }],
  },
  {
    id: "leo", folder: "inbox", name: "Leo Santos", photo: `${IMG}/v1790145139/pexels-photo-3775534-1790145143488.jpg`,
    subject: "Standup moved to 10:30", time: "Mon", unread: false, starred: false,
    thread: [{ text: "Heads up, tomorrow's standup moves to 10:30 because of the design review." }],
  },
  {
    id: "ivy", folder: "inbox", name: "Ivy Chen", photo: `${IMG}/v1790082180/pexels-photo-1520760-1790082180553.jpg`,
    subject: "Interview notes from Friday", time: "Sun", unread: false, starred: true, label: "Work",
    thread: [{ text: "Notes from the three customer calls are in the doc. The common thread is that teams stall before they invite anyone." }],
  },
  {
    id: "sent1", folder: "sent", name: "To: Ana Ribeiro", photo: `${IMG}/v1790145139/pexels-photo-1036623-1790145143487.jpg`,
    subject: "Re: Pricing page copy", time: "Fri", unread: false, starred: false,
    thread: [{ me: true, text: "Looks great. I approved the copy and moved the Pro plan to the first column." }],
  },
  {
    id: "draft1", folder: "drafts", name: "Draft", subject: "Roadmap update", time: "Thu", unread: false, starred: false,
    thread: [{ me: true, text: "Quick update on the roadmap. We are focusing the quarter on onboarding and" }],
  },
];

const FOLDERS: { id: Folder; label: string; icon: React.ElementType }[] = [
  { id: "inbox", label: "Inbox", icon: InboxIcon },
  { id: "starred", label: "Starred", icon: StarIcon },
  { id: "sent", label: "Sent", icon: SendIcon },
  { id: "drafts", label: "Drafts", icon: FileTextIcon },
  { id: "archive", label: "Archive", icon: ArchiveIcon },
];

const inFolder = (m: Mail, f: Folder) => (f === "starred" ? m.starred && m.folder !== "archive" : m.folder === f);

function Avatar({ mail, className = "size-8" }: { mail: Mail; className?: string }) {
  return mail.photo ? (
    <img src={mail.photo} alt="" className={`${className} shrink-0 rounded-full object-cover`} />
  ) : (
    <span className={`${className} grid shrink-0 place-items-center rounded-full ${WELL} text-[11px] font-medium text-muted-foreground`}>
      {mail.name[0]}
    </span>
  );
}

function IconButton({ label, onClick, children }: { label: string; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={`grid size-8 place-items-center rounded-full text-muted-foreground transition-[color,background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-foreground/[0.06] hover:text-foreground active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
    >
      {children}
    </button>
  );
}

export default function Inbox() {
  const [mails, setMails] = useState(INITIAL);
  const [folder, setFolder] = useState<Folder>("inbox");
  const [selectedId, setSelectedId] = useState<string | null>("ana");
  const [query, setQuery] = useState("");
  const [composing, setComposing] = useState(false);
  const [reply, setReply] = useState("");
  const folderPill = useHoverPill<HTMLUListElement>();
  const listPill = useHoverPill<HTMLDivElement>();
  const folderActive = useActivePill();
  const listActive = useActivePill();

  const unreadCount = mails.filter((m) => m.folder === "inbox" && m.unread).length;
  const visible = useMemo(
    () =>
      mails.filter(
        (m) =>
          inFolder(m, folder) &&
          `${m.name} ${m.subject} ${m.thread.map((t) => t.text).join(" ")}`.toLowerCase().includes(query.toLowerCase()),
      ),
    [mails, folder, query],
  );
  const selected = mails.find((m) => m.id === selectedId && inFolder(m, folder)) ?? null;

  // The list reshuffles under the pointer, so the hover pill steps aside.
  useEffect(() => listPill.hide(), [folder, query, mails.length]); // eslint-disable-line react-hooks/exhaustive-deps

  const update = (id: string, patch: Partial<Mail>) =>
    setMails((all) => all.map((m) => (m.id === id ? { ...m, ...patch } : m)));

  const open = (m: Mail) => {
    setComposing(false);
    setSelectedId(m.id);
    if (m.unread) update(m.id, { unread: false });
  };

  const leave = (id: string, patch?: Partial<Mail>) => {
    const next = visible.find((m) => m.id !== id);
    setMails((all) => (patch ? all.map((m) => (m.id === id ? { ...m, ...patch } : m)) : all.filter((m) => m.id !== id)));
    setSelectedId(next?.id ?? null);
  };

  const sendReply = () => {
    if (!selected || !reply.trim()) return;
    update(selected.id, { thread: [...selected.thread, { me: true, text: reply.trim() }] });
    setReply("");
  };

  // The reading pane blurs in whenever the message changes.
  const readerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    readerRef.current?.animate(
      [
        { opacity: 0, filter: "blur(10px)", transform: "translateY(14px)" },
        { opacity: 1, filter: "blur(0px)", transform: "none" },
      ],
      { duration: 420, easing: "cubic-bezier(0.215, 0.61, 0.355, 1)" },
    );
  }, [selectedId, composing]);

  const list = (rows: Mail[]) =>
    rows.length === 0 ? (
      <p className="px-3 py-10 text-center text-xs text-muted-foreground">Nothing here.</p>
    ) : (
      <div {...listPill.containerProps} className="relative space-y-0.5">
        <span ref={listPill.pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0" />
        <span ref={listActive} aria-hidden className={`pointer-events-none absolute left-0 top-0 rounded-2xl bg-card opacity-0 ${SURFACE}`} />
        {rows.map((m) => (
          <div
            key={m.id}
            data-pill
            data-active={m.id === selectedId}
            role="button"
            tabIndex={0}
            onClick={() => open(m)}
            onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open(m))}
            className={`relative z-10 flex cursor-pointer items-start gap-2.5 rounded-2xl px-2 py-2 transition-[background-color,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}
          >
            <Avatar mail={m} />
            <span className="min-w-0 flex-1">
              <span className="flex items-center justify-between gap-2">
                <span className={`truncate text-xs text-foreground sm:text-sm ${m.unread ? "font-medium" : ""}`}>{m.name}</span>
                <span className="shrink-0 text-[11px] text-muted-foreground">{m.time}</span>
              </span>
              <span className={`block truncate text-[11px] sm:text-xs ${m.unread ? "text-foreground" : "text-foreground/70"}`}>{m.subject}</span>
            </span>
            <span className="flex shrink-0 flex-col items-center gap-1.5 pt-0.5">
              {m.unread ? <span className="size-1.5 rounded-full bg-primary" /> : <span className="size-1.5" />}
              <button
                type="button"
                aria-label={m.starred ? "Unstar" : "Star"}
                onClick={(e) => (e.stopPropagation(), update(m.id, { starred: !m.starred }))}
                className={`transition-colors duration-500 ${m.starred ? "text-amber-500" : "text-muted-foreground/60 hover:text-foreground"}`}
              >
                <StarIcon className={`size-3.5 ${m.starred ? "fill-current" : ""}`} />
              </button>
            </span>
          </div>
        ))}
      </div>
    );

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-5xl p-4 sm:p-6 md:p-8">
        <div className="h-[500px] sm:h-[540px]">
          <ResizablePanelGroup direction="horizontal">
            <ResizablePanel defaultSize={19} minSize={14} maxSize={30} collapsible>
              <div className="flex h-full flex-col p-2 sm:p-3">
                <button
                  type="button"
                  onClick={() => (setComposing(true), setSelectedId(null))}
                  className="mb-3 flex h-9 items-center justify-center gap-2 rounded-full bg-primary px-3 text-xs font-medium text-primary-foreground transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  <PencilIcon className="size-3.5" />
                  <span className="truncate">Compose</span>
                </button>
                <ul {...folderPill.containerProps} className="relative space-y-0.5">
                  <span ref={folderPill.pillRef} aria-hidden className="pointer-events-none absolute left-0 top-0 rounded-xl bg-foreground/[0.06] opacity-0" />
                  <span ref={folderActive} aria-hidden className={`pointer-events-none absolute left-0 top-0 rounded-xl bg-card opacity-0 ${SURFACE}`} />
                  {FOLDERS.map((f) => {
                    const Icon = f.icon;
                    const active = f.id === folder && !composing;
                    return (
                      <li key={f.id} data-pill data-active={active} className="relative z-10">
                        <button
                          type="button"
                          onClick={() => (setFolder(f.id), setComposing(false), setSelectedId(mails.find((m) => inFolder(m, f.id))?.id ?? null))}
                          className={`flex w-full items-center gap-2 rounded-xl px-2 py-1.5 text-left text-xs transition-colors duration-300 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm ${
                            active ? "font-medium text-foreground" : "text-muted-foreground"
                          }`}
                        >
                          <Icon className="size-4 shrink-0" />
                          <span className="flex-1 truncate">{f.label}</span>
                          {f.id === "inbox" && unreadCount > 0 && <span className="text-[11px] text-muted-foreground">{unreadCount}</span>}
                        </button>
                      </li>
                    );
                  })}
                </ul>
                <div className="mt-auto px-2 pt-4">
                  <div className="mb-1.5 h-1 overflow-hidden rounded-full bg-foreground/10">
                    <div className="h-full w-[22%] rounded-full bg-primary/70" />
                  </div>
                  <p className="text-[11px] text-muted-foreground">22% of your plan used</p>
                </div>
              </div>
            </ResizablePanel>
            <ResizableHandle />
            <ResizablePanel defaultSize={40} minSize={28}>
              <div className="flex h-full flex-col p-2 sm:p-3">
                <label className={`mb-2 flex h-9 items-center gap-2 rounded-full bg-card ${SURFACE} px-3 text-muted-foreground transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30`}>
                  <SearchIcon className="size-4 shrink-0" />
                  <input
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search mail"
                    className="min-w-0 flex-1 bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground sm:text-sm"
                  />
                </label>
                <div className="min-h-0 flex-1 overflow-auto">
                  {list(visible)}
                </div>
              </div>
            </ResizablePanel>
            <ResizableHandle withHandle />
            <ResizablePanel defaultSize={41} minSize={30}>
              <div ref={readerRef} className="flex h-full flex-col">
                {composing ? (
                  <Compose
                    onCancel={() => setComposing(false)}
                    onSend={(subject, text) => {
                      const id = `new-${Date.now()}`;
                      setMails((all) => [{ id, folder: "sent", name: "To: Team", subject: subject || "(no subject)", time: "Now", unread: false, starred: false, thread: [{ me: true, text }] }, ...all]);
                      setFolder("sent");
                      setComposing(false);
                      setSelectedId(id);
                    }}
                  />
                ) : selected ? (
                  <>
                    <div className="flex items-center justify-between gap-2 px-3 pt-3 sm:px-4">
                      <div className="flex min-w-0 items-center gap-2.5">
                        <Avatar mail={selected} className="size-9" />
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-foreground">{selected.name}</p>
                          <p className="text-[11px] text-muted-foreground sm:text-xs">{selected.time}</p>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center">
                        <IconButton label={selected.starred ? "Unstar" : "Star"} onClick={() => update(selected.id, { starred: !selected.starred })}>
                          <StarIcon className={`size-4 ${selected.starred ? "fill-current text-amber-500" : ""}`} />
                        </IconButton>
                        <IconButton label="Archive" onClick={() => leave(selected.id, { folder: "archive" })}>
                          <ArchiveIcon className="size-4" />
                        </IconButton>
                        <IconButton label="Delete" onClick={() => leave(selected.id)}>
                          <Trash2Icon className="size-4" />
                        </IconButton>
                      </div>
                    </div>
                    <div className="min-h-0 flex-1 overflow-auto px-3 pt-3 sm:px-4">
                      <div className="mb-3 flex flex-wrap items-center gap-2">
                        <h3 className="text-sm font-medium text-foreground sm:text-base">{selected.subject}</h3>
                        {selected.label && <span className={`rounded-full ${WELL} px-2 py-0.5 text-[11px] text-muted-foreground`}>{selected.label}</span>}
                      </div>
                      <div className="space-y-2.5">
                        {selected.thread.map((t, i) => (
                          <p
                            key={i}
                            className={
                              t.me
                                ? `ml-6 rounded-2xl ${WELL} px-3 py-2 text-xs leading-relaxed text-foreground sm:text-sm`
                                : "text-xs leading-relaxed text-muted-foreground sm:text-sm"
                            }
                          >
                            {t.text}
                          </p>
                        ))}
                      </div>
                      {selected.attachment && (
                        <div className={`mt-3 inline-flex items-center gap-2 rounded-full ${WELL} py-1.5 pl-2.5 pr-3 text-[11px] text-foreground sm:text-xs`}>
                          <PaperclipIcon className="size-3.5 text-muted-foreground" />
                          {selected.attachment}
                        </div>
                      )}
                    </div>
                    <div className="p-2 sm:p-3">
                      <div className={`flex items-center gap-2 rounded-full bg-card ${SURFACE} py-1 pl-4 pr-1 transition-shadow duration-500 focus-within:ring-2 focus-within:ring-ring/30`}>
                        <input
                          value={reply}
                          onChange={(e) => setReply(e.target.value)}
                          onKeyDown={(e) => e.key === "Enter" && sendReply()}
                          placeholder={`Reply to ${selected.name.replace("To: ", "").split(" ")[0]}`}
                          className="min-w-0 flex-1 bg-transparent text-xs text-foreground outline-none placeholder:text-muted-foreground sm:text-sm"
                        />
                        <button
                          type="button"
                          aria-label="Send reply"
                          onClick={sendReply}
                          disabled={!reply.trim()}
                          className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-[opacity,transform] duration-500 active:scale-[0.98] disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                        >
                          <SendIcon className="size-4" />
                        </button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="m-auto text-center">
                    <InboxIcon className="mx-auto mb-2 size-6 text-muted-foreground/60" animated={false} />
                    <p className="text-xs text-muted-foreground">Select a message to read it</p>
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

function Compose({ onSend, onCancel }: { onSend: (subject: string, text: string) => void; onCancel: () => void }) {
  const [subject, setSubject] = useState("Quick sync on the Q3 launch");
  const [text, setText] = useState(["Hi team,", "Can we do a quick sync tomorrow to go over the launch checklist? I will share the notes beforehand.", "Thanks!"].join("\n\n"));
  return (
    <div className="flex h-full flex-col gap-2 p-3 sm:p-4">
      <p className="text-sm font-medium text-foreground">New message</p>
      <div className={`rounded-full bg-card ${SURFACE} px-4 py-2 text-xs text-muted-foreground sm:text-sm`}>To: team@nexus.app</div>
      <input
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder="Subject"
        className={`rounded-full bg-card ${SURFACE} px-4 py-2 text-xs text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/30 sm:text-sm`}
      />
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write your message"
        className={`min-h-0 flex-1 resize-none rounded-2xl bg-card ${SURFACE} px-4 py-3 text-xs text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus:ring-2 focus:ring-ring/30 sm:text-sm`}
      />
      <div className="flex gap-2">
        <button type="button" disabled={!text.trim()} onClick={() => onSend(subject, text.trim())} className="h-9 rounded-full bg-primary px-4 text-xs font-medium text-primary-foreground transition-[opacity,transform] duration-200 active:scale-[0.98] disabled:opacity-55 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring">
          Send
        </button>
        <button type="button" onClick={onCancel} className={`h-9 rounded-full bg-card px-4 text-xs font-medium text-foreground ${SURFACE} transition-transform duration-200 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring`}>
          Discard
        </button>
      </div>
    </div>
  );
}
