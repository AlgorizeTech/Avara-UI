"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  Bone,
  BookOpen,
  Calendar,
  Check,
  LayoutGrid,
  MoreVertical,
  Plus,
  Trash2,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export interface AgendaEventItem {
  id: string;
  day: number;
  title: string;
  time: string;
  person: string;
  kind: "medical" | "avatar";
  avatar?: string;
  done?: boolean;
}

export interface DailyAgendaCardProps {
  greeting?: string;
  avatar?: string;
  themeColor?: string;
  className?: string;
}

type DockTab = "home" | "categories" | "notes" | "calendar";

const WEEK_DAYS = [
  { label: "S", day: 9 },
  { label: "M", day: 10 },
  { label: "T", day: 11 },
  { label: "W", day: 12 },
  { label: "T", day: 13 },
  { label: "F", day: 14 },
  { label: "S", day: 15 },
];

const INITIAL_EVENTS: AgendaEventItem[] = [
  {
    id: "exam-1",
    day: 10,
    title: "Injured Examinations",
    time: "11:00 AM",
    person: "Lily Brown",
    kind: "medical",
  },
  {
    id: "meet-1",
    day: 10,
    title: "Weekly meet",
    time: "6:30 PM",
    person: "Taylor Reed",
    kind: "avatar",
    avatar:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790145139/pexels-photo-1587009-1790145143488.jpg",
  },
  {
    id: "design-12",
    day: 12,
    title: "Physio Follow-up",
    time: "10:30 AM",
    person: "Dr. Hannah Lee",
    kind: "medical",
  },
  {
    id: "sync-13",
    day: 13,
    title: "Product Sprint Review",
    time: "3:00 PM",
    person: "Mara Jade",
    kind: "avatar",
    avatar:
      "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790145139/pexels-photo-1587009-1790145143488.jpg",
  },
];

const INITIAL_NOTES = [
  { id: "n1", text: "Bring X-ray scan for 11:00 AM checkup", pinned: true },
  { id: "n2", text: "Share Q4 roadmap deck with Taylor Reed", pinned: false },
];

export function DailyAgendaCard({
  greeting = "Good morning",
  avatar = "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790145139/pexels-photo-1036623-1790145143487.jpg",
  themeColor,
  className,
}: DailyAgendaCardProps) {
  const [selectedDay, setSelectedDay] = useState(10);
  const [events, setEvents] = useState<AgendaEventItem[]>(INITIAL_EVENTS);
  const [activeTab, setActiveTab] = useState<DockTab>("home");
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [addOpen, setAddOpen] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newTime, setNewTime] = useState("2:00 PM");
  const [newPerson, setNewPerson] = useState("Alex Morgan");
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [avatarColor, setAvatarColor] = useState(false);

  const bodyRef = useRef<HTMLDivElement | null>(null);
  const dayPillRef = useRef<HTMLSpanElement | null>(null);
  const prevDayRectRef = useRef<DOMRect | null>(null);
  const navPillRef = useRef<HTMLSpanElement | null>(null);
  const prevNavRectRef = useRef<DOMRect | null>(null);
  const dayEventsRef = useRef<HTMLDivElement | null>(null);
  const tabPanelRef = useRef<HTMLDivElement | null>(null);
  const mountedAnimRef = useRef(false);
  const [bodyHeight, setBodyHeight] = useState<number | undefined>(undefined);
  const accent = themeColor ?? "#ff7448";

  useLayoutEffect(() => {
    const el = dayPillRef.current;
    if (!el) return;
    const curr = el.getBoundingClientRect();
    const prev = prevDayRectRef.current;
    prevDayRectRef.current = curr;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prev || prefersReduced) return;

    const dx = prev.left - curr.left;
    const dy = prev.top - curr.top;
    if (Math.abs(dx) < 0.5 && Math.abs(dy) < 0.5) return;

    gsap.fromTo(
      el,
      { x: dx, y: dy },
      { x: 0, y: 0, duration: 0.38, ease: "back.out(1.4)", clearProps: "transform" },
    );
  }, [selectedDay]);

  useLayoutEffect(() => {
    const el = navPillRef.current;
    if (!el) return;
    const curr = el.getBoundingClientRect();
    const prev = prevNavRectRef.current;
    prevNavRectRef.current = curr;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!prev || prefersReduced) return;

    const dx = prev.left - curr.left;
    const sx = curr.width > 0 ? prev.width / curr.width : 1;
    if (Math.abs(dx) < 0.5 && Math.abs(sx - 1) < 0.01) return;

    gsap.fromTo(
      el,
      { x: dx, scaleX: sx, transformOrigin: "left center" },
      {
        x: 0,
        scaleX: 1,
        duration: 0.38,
        ease: "back.out(1.4)",
        clearProps: "transform",
      },
    );
  }, [activeTab]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!mountedAnimRef.current) {
      mountedAnimRef.current = true;
      return;
    }
    if (prefersReduced) return;

    if (activeTab === "home" && dayEventsRef.current) {
      const cards = dayEventsRef.current.querySelectorAll("[data-agenda-card]");
      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.4,
            stagger: 0.06,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "transform,opacity",
          },
        );
      } else {
        gsap.fromTo(
          dayEventsRef.current,
          { opacity: 0, y: 12 },
          {
            opacity: 1,
            y: 0,
            duration: 0.35,
            ease: "power3.out",
            overwrite: "auto",
            clearProps: "transform,opacity",
          },
        );
      }
    } else if (activeTab !== "home" && tabPanelRef.current) {
      gsap.fromTo(
        tabPanelRef.current,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.38,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "transform,opacity",
        },
      );
    }
  }, [activeTab, selectedDay]);

  useEffect(() => {
    const el = bodyRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;

    const update = () => {
      setBodyHeight(el.getBoundingClientRect().height);
    };
    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [activeTab, selectedDay, events.length, openMenuId, addOpen, notes.length]);

  const dayEvents = events.filter((e) => e.day === selectedDay);

  const handleToggleDone = (id: string) => {
    setEvents((prev) =>
      prev.map((ev) => (ev.id === id ? { ...ev, done: !ev.done } : ev)),
    );
    setOpenMenuId(null);
  };

  const handleDeleteEvent = (id: string) => {
    setEvents((prev) => prev.filter((ev) => ev.id !== id));
    setOpenMenuId(null);
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newTitle.trim();
    if (!trimmed) return;
    setEvents((prev) => [
      ...prev,
      {
        id: `ev-${Date.now()}`,
        day: selectedDay,
        title: trimmed,
        time: newTime.trim() || "4:00 PM",
        person: newPerson.trim() || "Team",
        kind: "avatar",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790145139/pexels-photo-1587009-1790145143488.jpg",
      },
    ]);
    setNewTitle("");
    setAddOpen(false);
    setActiveTab("home");
  };

  const handleToggleNote = (id: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === id ? { ...n, pinned: !n.pinned } : n)),
    );
  };

  return (
    <section
      aria-label="Daily agenda card"
      className={cn(
        "flex w-full items-center justify-center rounded-[28px] bg-[#ececed] px-4 py-10 sm:px-10 sm:py-14 dark:bg-[#111216]",
        className,
      )}
    >
      <div className="w-full max-w-[390px] rounded-[42px] bg-white p-6 shadow-[0_28px_60px_-15px_rgba(15,23,42,0.12)] dark:bg-[#18181b] dark:shadow-[0_28px_60px_-15px_rgba(0,0,0,0.5)]">
        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-[12.5px] font-medium text-neutral-500 dark:text-neutral-400">
              December {selectedDay}, 2025
            </p>
            <h3 className="mt-0.5 text-[21px] font-semibold tracking-tight text-neutral-950 dark:text-white">
              {greeting}
            </h3>
          </div>

          <button
            type="button"
            onClick={() => setAvatarColor((prev) => !prev)}
            aria-label="Toggle profile avatar filter"
            className="size-11 shrink-0 cursor-pointer overflow-hidden rounded-full bg-neutral-200 ring-2 ring-neutral-100 transition hover:scale-105 active:scale-95 dark:bg-neutral-800 dark:ring-white/10"
          >
            <img
              src={avatar}
              alt={greeting}
              className={cn(
                "size-full object-cover transition duration-300",
                !avatarColor && "grayscale",
              )}
            />
          </button>
        </div>

        {/* Smooth height-animated body */}
        <div
          className="mt-5 overflow-hidden transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          style={bodyHeight !== undefined ? { height: bodyHeight } : undefined}
        >
          <div ref={bodyRef} className="space-y-3">
            {activeTab === "home" && (
              <>
                {/* Weekly Calendar Strip */}
                <div className="rounded-[24px] bg-[#f7f7f8] px-3 py-3.5 dark:bg-[#222226]">
                  <div className="grid grid-cols-7 gap-1 text-center">
                    {WEEK_DAYS.map((item) => {
                      const isSelected = item.day === selectedDay;
                      const hasEvents = events.some((e) => e.day === item.day);
                      return (
                        <button
                          key={item.day}
                          type="button"
                          onClick={() => {
                            setSelectedDay(item.day);
                            setOpenMenuId(null);
                          }}
                          className="flex cursor-pointer flex-col items-center gap-1.5 py-0.5 transition active:scale-95"
                        >
                          <span className="text-[11.5px] font-medium text-neutral-700 dark:text-neutral-300">
                            {item.label}
                          </span>
                          <span className="relative flex size-8 items-center justify-center text-[13px] font-medium tabular-nums">
                            {isSelected && (
                              <span
                                ref={dayPillRef}
                                className="absolute inset-0 rounded-full shadow-sm"
                                style={{ backgroundColor: accent }}
                              />
                            )}
                            <span
                              className={cn(
                                "relative z-10 transition-colors duration-200",
                                isSelected
                                  ? "text-white"
                                  : "text-neutral-600 dark:text-neutral-300",
                              )}
                            >
                              {item.day}
                            </span>
                          </span>
                          <span
                            className={cn(
                              "size-1 rounded-full transition-opacity duration-300",
                              hasEvents ? "opacity-100" : "opacity-0",
                            )}
                            style={{ backgroundColor: accent }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Day Events */}
                <div ref={dayEventsRef} className="space-y-3">
                {dayEvents.length === 0 ? (
                  <div className="rounded-[24px] bg-[#f7f7f8] px-4 py-6 text-center dark:bg-[#222226]">
                    <p className="text-[13px] font-medium text-neutral-600 dark:text-neutral-300">
                      No events scheduled
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-neutral-400">
                      Tap + to add an appointment
                    </p>
                  </div>
                ) : (
                  dayEvents.map((event) => {
                    const menuOpen = openMenuId === event.id;
                    return (
                      <div
                        key={event.id}
                        data-agenda-card
                        className="rounded-[24px] bg-[#f7f7f8] px-4 py-3.5 transition-colors duration-300 dark:bg-[#222226]"
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex min-w-0 items-center gap-3.5">
                            {event.kind === "medical" ? (
                              <div className="flex size-11 shrink-0 items-center justify-center rounded-full bg-white text-neutral-900 shadow-xs dark:bg-[#2c2c31] dark:text-white">
                                <Bone className="size-4.5 stroke-[2.2]" />
                              </div>
                            ) : (
                              <div className="size-11 shrink-0 overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-700">
                                <img
                                  src={
                                    event.avatar ??
                                    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790145139/pexels-photo-1587009-1790145143488.jpg"
                                  }
                                  alt={event.person}
                                  className="size-full object-cover grayscale"
                                />
                              </div>
                            )}

                            <div className="min-w-0">
                              <h4
                                className={cn(
                                  "truncate text-[14px] font-semibold text-neutral-900 dark:text-white",
                                  event.done && "line-through opacity-55",
                                )}
                              >
                                {event.title}
                              </h4>
                              <p className="mt-0.5 truncate text-[12px] text-neutral-500 dark:text-neutral-400">
                                {event.time} • {event.person}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              setOpenMenuId(menuOpen ? null : event.id)
                            }
                            aria-label={`Options for ${event.title}`}
                            className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full text-neutral-500 transition hover:bg-neutral-200/70 dark:text-neutral-400 dark:hover:bg-white/[0.08]"
                          >
                            <MoreVertical className="size-4" />
                          </button>
                        </div>

                        {menuOpen && (
                          <div className="mt-2.5 flex items-center justify-end gap-2 border-t border-neutral-200/70 pt-2.5 dark:border-white/[0.08]">
                            <button
                              type="button"
                              onClick={() => handleToggleDone(event.id)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-neutral-800 shadow-xs transition hover:bg-neutral-100 dark:bg-[#2c2c31] dark:text-neutral-200"
                            >
                              <Check
                                className="size-3"
                                style={{ color: accent }}
                              />
                              <span>{event.done ? "Undo" : "Complete"}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteEvent(event.id)}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-white px-3 py-1 text-[11px] font-medium text-rose-600 shadow-xs transition hover:bg-rose-50 dark:bg-[#2c2c31] dark:text-rose-400"
                            >
                              <Trash2 className="size-3" />
                              <span>Remove</span>
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })
                )}
                </div>
              </>
            )}

            {activeTab === "categories" && (
              <div
                ref={tabPanelRef}
                className="rounded-[24px] bg-[#f7f7f8] p-4 dark:bg-[#222226]"
              >
                <p className="text-[12.5px] font-semibold text-neutral-900 dark:text-white">
                  Schedule Categories
                </p>
                <div className="mt-3 grid grid-cols-2 gap-2.5">
                  <div className="rounded-2xl bg-white p-3 dark:bg-[#2c2c31]">
                    <span
                      className="inline-block size-2 rounded-full"
                      style={{ backgroundColor: accent }}
                    />
                    <p className="mt-1.5 text-[13px] font-semibold text-neutral-900 dark:text-white">
                      Medical
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      {events.filter((e) => e.kind === "medical").length} items
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white p-3 dark:bg-[#2c2c31]">
                    <span className="inline-block size-2 rounded-full bg-neutral-900 dark:bg-white" />
                    <p className="mt-1.5 text-[13px] font-semibold text-neutral-900 dark:text-white">
                      Meetings
                    </p>
                    <p className="text-[11px] text-neutral-500">
                      {events.filter((e) => e.kind === "avatar").length} items
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === "notes" && (
              <div
                ref={tabPanelRef}
                className="rounded-[24px] bg-[#f7f7f8] p-4 dark:bg-[#222226]"
              >
                <p className="text-[12.5px] font-semibold text-neutral-900 dark:text-white">
                  Quick Notes
                </p>
                <div className="mt-2.5 space-y-2">
                  {notes.map((note) => (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => handleToggleNote(note.id)}
                      className="flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl bg-white px-3 py-2.5 text-left transition hover:bg-neutral-50 dark:bg-[#2c2c31]"
                    >
                      <span
                        className={cn(
                          "text-[12px] text-neutral-800 dark:text-neutral-200",
                          !note.pinned && "opacity-65",
                        )}
                      >
                        {note.text}
                      </span>
                      <span
                        className={cn(
                          "size-2 shrink-0 rounded-full",
                          !note.pinned && "bg-neutral-300 dark:bg-white/20",
                        )}
                        style={
                          note.pinned ? { backgroundColor: accent } : undefined
                        }
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "calendar" && (
              <div
                ref={tabPanelRef}
                className="rounded-[24px] bg-[#f7f7f8] p-4 dark:bg-[#222226]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[12.5px] font-semibold text-neutral-900 dark:text-white">
                    Upcoming This Week
                  </p>
                  <span
                    className="rounded-full px-2 py-0.5 text-[10.5px] font-semibold text-white"
                    style={{ backgroundColor: accent }}
                  >
                    {events.length} total
                  </span>
                </div>
                <div className="mt-2.5 space-y-1.5">
                  {events.map((ev) => (
                    <button
                      key={ev.id}
                      type="button"
                      onClick={() => {
                        setSelectedDay(ev.day);
                        setActiveTab("home");
                      }}
                      className="flex w-full cursor-pointer items-center justify-between rounded-xl bg-white px-3 py-2 text-left text-[12px] transition hover:bg-neutral-50 dark:bg-[#2c2c31]"
                    >
                      <span className="font-medium text-neutral-900 dark:text-white">
                        Dec {ev.day} · {ev.title}
                      </span>
                      <span className="text-neutral-500">{ev.time}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Inline Quick-Add Form */}
            {addOpen && (
              <form
                onSubmit={handleAddEvent}
                className="rounded-[24px] bg-[#f7f7f8] p-4 dark:bg-[#222226]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[12.5px] font-semibold text-neutral-900 dark:text-white">
                    New Event · Dec {selectedDay}
                  </p>
                  <button
                    type="button"
                    onClick={() => setAddOpen(false)}
                    className="cursor-pointer text-neutral-400 hover:text-neutral-700"
                  >
                    <X className="size-3.5" />
                  </button>
                </div>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Event title (e.g. Design Sync)"
                  className="mt-2.5 w-full rounded-xl bg-white px-3 py-2 text-[12.5px] text-neutral-900 outline-none placeholder:text-neutral-400 dark:bg-[#2c2c31] dark:text-white"
                />
                <div className="mt-2 flex gap-2">
                  <input
                    type="text"
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    placeholder="Time"
                    className="w-1/2 rounded-xl bg-white px-3 py-1.5 text-[12px] text-neutral-900 outline-none dark:bg-[#2c2c31] dark:text-white"
                  />
                  <input
                    type="text"
                    value={newPerson}
                    onChange={(e) => setNewPerson(e.target.value)}
                    placeholder="With"
                    className="w-1/2 rounded-xl bg-white px-3 py-1.5 text-[12px] text-neutral-900 outline-none dark:bg-[#2c2c31] dark:text-white"
                  />
                </div>
                <button
                  type="submit"
                  className="mt-2.5 h-9 w-full cursor-pointer rounded-full text-[12px] font-semibold text-white transition active:scale-[0.98]"
                  style={{ backgroundColor: accent }}
                >
                  Add to Dec {selectedDay}
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Bottom Dock Pill + Add FAB */}
        <div className="mt-5 flex items-center justify-between gap-3">
          <nav
            aria-label="Agenda navigation"
            className="flex flex-1 items-center justify-between rounded-full bg-[#f7f7f8] p-1.5 dark:bg-[#222226]"
          >
            <button
              type="button"
              onClick={() => setActiveTab("home")}
              className={cn(
                "relative flex cursor-pointer items-center gap-2 rounded-full px-3.5 py-2 text-[12.5px] font-medium transition-colors duration-200 active:scale-95",
                activeTab === "home"
                  ? "text-neutral-950 dark:text-white"
                  : "text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200",
              )}
            >
              {activeTab === "home" && (
                <span
                  ref={navPillRef}
                  className="absolute inset-0 rounded-full bg-white shadow-xs dark:bg-[#2e2e34]"
                />
              )}
              <span
                className={cn(
                  "relative z-10 flex size-4 items-center justify-center rounded-[4px] border-[1.75px]",
                  activeTab === "home"
                    ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-neutral-950"
                    : "border-current",
                )}
              >
                <span className="h-[2px] w-2 rounded-full bg-current" />
              </span>
              {activeTab === "home" && (
                <span className="relative z-10">Home</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("categories")}
              aria-label="Categories"
              className={cn(
                "relative flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-[12.5px] font-medium transition-colors duration-200 active:scale-95",
                activeTab === "categories"
                  ? "text-neutral-950 dark:text-white"
                  : "text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200",
              )}
            >
              {activeTab === "categories" && (
                <span
                  ref={navPillRef}
                  className="absolute inset-0 rounded-full bg-white shadow-xs dark:bg-[#2e2e34]"
                />
              )}
              <LayoutGrid className="relative z-10 size-[18px]" />
              {activeTab === "categories" && (
                <span className="relative z-10">Grid</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("notes")}
              aria-label="Notes"
              className={cn(
                "relative flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-[12.5px] font-medium transition-colors duration-200 active:scale-95",
                activeTab === "notes"
                  ? "text-neutral-950 dark:text-white"
                  : "text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200",
              )}
            >
              {activeTab === "notes" && (
                <span
                  ref={navPillRef}
                  className="absolute inset-0 rounded-full bg-white shadow-xs dark:bg-[#2e2e34]"
                />
              )}
              <BookOpen className="relative z-10 size-[18px]" />
              {activeTab === "notes" && (
                <span className="relative z-10">Notes</span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("calendar")}
              aria-label="Calendar"
              className={cn(
                "relative flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-2 text-[12.5px] font-medium transition-colors duration-200 active:scale-95",
                activeTab === "calendar"
                  ? "text-neutral-950 dark:text-white"
                  : "text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200",
              )}
            >
              {activeTab === "calendar" && (
                <span
                  ref={navPillRef}
                  className="absolute inset-0 rounded-full bg-white shadow-xs dark:bg-[#2e2e34]"
                />
              )}
              <Calendar className="relative z-10 size-[18px]" />
              {activeTab === "calendar" && (
                <span className="relative z-10">All</span>
              )}
            </button>
          </nav>

          <button
            type="button"
            onClick={() => setAddOpen((prev) => !prev)}
            aria-expanded={addOpen}
            aria-label="Add new event"
            className="flex size-14 shrink-0 cursor-pointer items-center justify-center rounded-full bg-neutral-950 text-white shadow-[0_10px_24px_rgba(0,0,0,0.22)] transition hover:scale-105 active:scale-95 dark:bg-white dark:text-neutral-950"
          >
            {addOpen ? (
              <X className="size-5 stroke-[2]" />
            ) : (
              <Plus className="size-6 stroke-[1.8]" />
            )}
          </button>
        </div>
      </div>
    </section>
  );
}
