"use client";

import { Modal } from "@/components/custom/blocks/ModalBlock";
import { UserPlusIcon } from "@/components/custom/ui/animated-icons";
import { useHoverPill } from "@/lib/animate";
import { useRef, useState } from "react";

const ROLES = [
  { id: "Viewer", note: "Can read and comment" },
  { id: "Editor", note: "Can change projects" },
  { id: "Admin", note: "Manages people and billing" },
] as const;

const FIELD =
  "w-full bg-[#F7F7F6] px-4 text-sm text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/30 dark:bg-background/50";

/** Inviting a teammate: an email, a role and an optional note. */
export default function InviteModal() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<(typeof ROLES)[number]["id"]>("Editor");
  const index = ROLES.findIndex((r) => r.id === role);
  const { containerProps, pillRef } = useHoverPill<HTMLDivElement>();
  const [error, setError] = useState("");
  const [sent, setSent] = useState<string | null>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  const send = () => {
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Enter a work email, like maya@orbit.co.");
      return;
    }
    setSent(email);
    setEmail("");
    setError("");
    setOpen(false);
  };

  const onRoleKey = (e: React.KeyboardEvent) => {
    const step = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    setRole(ROLES[(index + step + ROLES.length) % ROLES.length].id);
  };

  return (
    <div className="flex min-h-[560px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="flex w-full max-w-xl flex-col items-center gap-4 text-center">
        <button
          ref={trigger}
          type="button"
          onClick={() => setOpen(true)}
          className="inline-flex h-11 cursor-pointer items-center gap-2 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98]"
        >
          <UserPlusIcon className="size-4" /> Invite teammate
        </button>
        <p className="h-4 text-xs text-muted-foreground" aria-live="polite">
          {sent ? `Invite sent to ${sent}.` : "Orbit has 9 members."}
        </p>
      </div>

      <Modal
        isOpen={open}
        onClose={() => {
          setOpen(false);
          setError("");
        }}
        triggerRef={trigger}
        variant="form"
        title="Invite a teammate"
        description="They get an email with a link to join Orbit."
        cancelText="Cancel"
        confirmText="Send invite"
        onConfirm={send}
      >
        <label className="grid gap-1.5">
          <span className="px-2 text-xs text-muted-foreground">Work email</span>
          <input
            data-autofocus
            type="email"
            autoComplete="off"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && send()}
            placeholder="maya@orbit.co"
            aria-invalid={Boolean(error)}
            className={`${FIELD} h-11 rounded-full`}
          />
          {error && (
            <span role="alert" className="px-2 text-xs text-destructive">
              {error}
            </span>
          )}
        </label>

        <div className="grid gap-1.5">
          <span className="px-2 text-xs text-muted-foreground">Role</span>
          <div
            role="radiogroup"
            aria-label="Role"
            onKeyDown={onRoleKey}
            {...containerProps}
            className="relative grid w-full grid-cols-3 rounded-full bg-[#F7F7F6] p-1 dark:bg-background/50"
          >
            <span
              ref={pillRef}
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 rounded-full bg-foreground/[0.06] opacity-0"
            />
            <span
              aria-hidden
              style={{ transform: `translateX(${index * 100}%)` }}
              className="pointer-events-none absolute inset-y-1 left-1 w-[calc((100%-0.5rem)/3)] rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.06),0_6px_14px_-6px_rgba(0,0,0,0.16)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"
            />
            {ROLES.map((r) => {
              const active = r.id === role;
              return (
                <button
                  key={r.id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  tabIndex={active ? 0 : -1}
                  data-pill
                  onClick={() => setRole(r.id)}
                  className={`relative z-10 h-9 cursor-pointer rounded-full text-sm font-medium transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                    active ? "text-foreground" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {r.id}
                </button>
              );
            })}
          </div>
          <p className="px-2 text-xs text-muted-foreground">{ROLES[index].note}</p>
        </div>

        <label className="grid gap-1.5">
          <span className="px-2 text-xs text-muted-foreground">Note (optional)</span>
          <textarea rows={3} placeholder="Welcome aboard! Start with the Q3 launch board." className={`${FIELD} resize-none rounded-[1.25rem] py-3`} />
        </label>
      </Modal>
    </div>
  );
}
