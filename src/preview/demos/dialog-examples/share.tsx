"use client";

import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/custom/blocks/DialogBlock";
import { CheckIcon, Link2Icon, SendIcon, UsersIcon } from "@/components/custom/ui/animated-icons";
import { blurIn, useHoverPill } from "@/lib/animate";
import { useEffect, useRef, useState } from "react";

type Person = { name: string; email: string; role: string; pending?: boolean };

const PEOPLE: Person[] = [
  { name: "Maya Chen", email: "maya@orbit.co", role: "Owner" },
  { name: "Daniel Ortiz", email: "daniel@orbit.co", role: "Editor" },
  { name: "Priya Nair", email: "priya@orbit.co", role: "Viewer" },
];

/** A stable colour per name, so a person keeps their face everywhere. */
const hue = (name: string) => [...name].reduce((sum, ch) => sum * 31 + ch.charCodeAt(0), 7) % 360;

const initials = (name: string) =>
  name
    .split(/[\s@.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");

function Face({ person }: { person: Person }) {
  return (
    <span
      data-arrive=""
      aria-hidden
      style={person.pending ? undefined : { background: `oklch(0.62 0.15 ${hue(person.name)})` }}
      className={
        person.pending
          ? "grid size-9 shrink-0 place-items-center rounded-full border border-dashed border-muted-foreground/50 text-xs font-medium text-muted-foreground"
          : "grid size-9 shrink-0 place-items-center rounded-full text-xs font-medium text-white"
      }
    >
      {initials(person.name)}
    </span>
  );
}

export default function ShareDialog() {
  const [people, setPeople] = useState(PEOPLE);
  const [email, setEmail] = useState("");
  const [copied, setCopied] = useState(false);
  const { containerProps, pillRef } = useHoverPill<HTMLUListElement>();
  const list = useRef<HTMLUListElement>(null);
  const added = useRef(false);

  // A new invite blurs in like everything else that arrives.
  useEffect(() => {
    if (!added.current) return;
    added.current = false;
    const row = list.current?.querySelector<HTMLElement>("[data-new]");
    if (row) blurIn(Array.from(row.querySelectorAll<HTMLElement>("[data-arrive]")), 55);
  }, [people]);

  const invite = (e: React.FormEvent) => {
    e.preventDefault();
    const address = email.trim();
    if (!address || people.some((p) => p.email === address)) return;
    added.current = true;
    setPeople((current) => [...current, { name: address.split("@")[0], email: address, role: "Invited", pending: true }]);
    setEmail("");
  };

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText("https://orbit.co/p/redesign");
    } catch {}
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="flex min-h-[620px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <Dialog>
        <DialogTrigger>
          <UsersIcon className="size-4" /> Share
        </DialogTrigger>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>Share Orbit redesign</DialogTitle>
            <DialogDescription>Invite people by email, or copy the link for your team.</DialogDescription>
          </DialogHeader>

          <DialogBody>
            <form
              onSubmit={invite}
              className="flex items-center gap-1 rounded-full bg-[#F7F7F6] p-1 focus-within:ring-2 focus-within:ring-ring dark:bg-background/50"
            >
              <input
                data-autofocus
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Add people by email"
                aria-label="Email address"
                className="h-9 min-w-0 flex-1 bg-transparent pl-4 text-sm text-foreground outline-none placeholder:text-muted-foreground"
              />
              <button
                type="submit"
                aria-label="Send invite"
                className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-primary text-primary-foreground transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
              >
                <SendIcon className="size-4" />
              </button>
            </form>

            <p className="px-2 pb-1.5 pt-4 text-xs text-muted-foreground">People with access · {people.length}</p>
            <ul
              {...containerProps}
              ref={list}
              className="relative max-h-56 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <span
                ref={pillRef}
                aria-hidden
                className="pointer-events-none absolute left-0 top-0 rounded-2xl bg-foreground/[0.06] opacity-0"
              />
              {people.map((person) => (
                <li
                  key={person.email}
                  data-row=""
                  data-pill=""
                  data-new={person.pending ? "" : undefined}
                  className="relative z-10 flex items-center gap-3 rounded-2xl px-2 py-1.5"
                >
                  <Face person={person} />
                  <span data-arrive="" className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-foreground">{person.name}</span>
                    <span className="block truncate text-xs text-muted-foreground">{person.email}</span>
                  </span>
                  <span data-arrive="" className="shrink-0 text-xs text-muted-foreground">
                    {person.role}
                  </span>
                </li>
              ))}
            </ul>
          </DialogBody>

          <DialogFooter className="sm:justify-between">
            <DialogClose
              onClick={(e) => {
                e.preventDefault(); // keep the dialog open so the confirmation is seen
                copyLink();
              }}
            >
              {copied ? <CheckIcon className="size-4" /> : <Link2Icon className="size-4" />}
              {copied ? "Link copied" : "Copy link"}
            </DialogClose>
            <DialogClose variant="primary">Done</DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
