"use client";

import { Modal } from "@/components/custom/blocks/ModalBlock";
import { Trash2Icon } from "@/components/custom/ui/animated-icons";
import { useRef, useState } from "react";

type Member = { name: string; role: string; projects: number };

const TEAM: Member[] = [
  { name: "Maya Chen", role: "Owner", projects: 24 },
  { name: "Daniel Ortiz", role: "Editor", projects: 12 },
  { name: "Priya Nair", role: "Viewer", projects: 5 },
];

/** A stable colour per name, so a person keeps their face everywhere. */
const hue = (name: string) => [...name].reduce((sum, ch) => sum * 31 + ch.charCodeAt(0), 7) % 360;
const initials = (name: string) => name.split(" ").map((part) => part[0]).join("");

/** Removing a person from a team: a destructive confirm that grows out of the row's own button. */
export default function RemoveMemberModal() {
  const [team, setTeam] = useState(TEAM);
  const [target, setTarget] = useState<Member | null>(null);
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLElement | null>(null);
  const removed = useRef(false);

  // Stand-in for your own request. The modal holds until it settles, then shows "Deleted".
  const removeMember = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    removed.current = true;
  };

  // The row leaves once the modal has shrunk back into its button.
  const close = () => {
    setOpen(false);
    if (!removed.current) return;
    removed.current = false;
    setTimeout(() => setTeam((list) => list.filter((m) => m.name !== target?.name)), 500);
  };

  const ask = (member: Member, button: HTMLElement) => {
    trigger.current = button;
    setTarget(member);
    setOpen(true);
  };

  return (
    <div className="flex min-h-[520px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-xl rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60">
        <p className="px-3 pb-1 pt-2 text-xs text-muted-foreground">Members · {team.length}</p>
        {team.map((member) => (
          <div
            key={member.name}
            className="flex items-center gap-3 rounded-2xl px-3 py-2.5 transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-muted/50"
          >
            <span
              aria-hidden
              className="grid size-10 shrink-0 place-items-center rounded-full text-xs font-semibold text-white"
              style={{ background: `oklch(0.62 0.15 ${hue(member.name)})` }}
            >
              {initials(member.name)}
            </span>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{member.name}</p>
              <p className="text-xs text-muted-foreground">
                {member.role} · {member.projects} projects
              </p>
            </div>
            {member.role !== "Owner" && (
              <button
                type="button"
                aria-label={`Remove ${member.name}`}
                onClick={(e) => ask(member, e.currentTarget)}
                className="grid size-9 shrink-0 cursor-pointer place-items-center rounded-full bg-[#F7F7F6] text-muted-foreground transition-[background-color,color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-destructive/10 hover:text-destructive focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] dark:bg-background/50"
              >
                <Trash2Icon className="size-4" />
              </button>
            )}
          </div>
        ))}
        {team.length < TEAM.length && (
          <button
            type="button"
            onClick={() => setTeam(TEAM)}
            className="mt-1 h-11 w-full cursor-pointer rounded-full bg-[#F7F7F6] text-sm font-medium text-foreground transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] active:scale-[0.98] dark:bg-background/50 dark:hover:bg-background/70"
          >
            Restore the team
          </button>
        )}
      </div>

      <Modal
        isOpen={open}
        onClose={close}
        triggerRef={trigger}
        variant="confirmation"
        title={`Remove ${target?.name ?? "member"}?`}
        description={`${target?.name.split(" ")[0] ?? "They"} loses access to ${target?.projects ?? 0} projects right away. Their files and comments stay with the team.`}
        cancelText="Keep member"
        confirmText="Remove"
        onConfirm={removeMember}
      />
    </div>
  );
}
