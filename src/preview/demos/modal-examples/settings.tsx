"use client";

import { Modal } from "@/components/custom/blocks/ModalBlock";
import { SettingsIcon } from "@/components/custom/ui/animated-icons";
import { useRef, useState } from "react";

const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const FIELD =
  "h-11 w-full rounded-full bg-[#F7F7F6] px-4 text-sm text-foreground outline-none transition-shadow duration-500 placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring/30 dark:bg-background/50";

/** A round switch: a track and one card-coloured knob that glides across. */
function Switch({ label, defaultChecked = false }: { label: string; defaultChecked?: boolean }) {
  const [on, setOn] = useState(defaultChecked);
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label={label}
      onClick={() => setOn((value) => !value)}
      className={`relative h-6 w-11 shrink-0 cursor-pointer rounded-full transition-colors duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring ${SETTLE} ${
        on ? "bg-primary" : "bg-foreground/15"
      }`}
    >
      <span
        className={`absolute left-0.5 top-0.5 size-5 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.18)] transition-transform duration-500 ${SETTLE} ${
          on ? "translate-x-5" : ""
        }`}
      />
    </button>
  );
}

function Row({ label, note, children }: { label: string; note: string; children: React.ReactNode }) {
  return (
    <div className={`flex items-center justify-between gap-4 rounded-2xl px-2 py-2 transition-colors duration-500 hover:bg-muted/50 ${SETTLE}`}>
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{label}</p>
        <p className="text-xs text-muted-foreground">{note}</p>
      </div>
      {children}
    </div>
  );
}

/** A wide settings sheet: two columns, a pinned header and a footer with a delete on the left. */
export default function ProjectSettingsModal() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);
  const [name, setName] = useState("Q3 launch");
  const trigger = useRef<HTMLButtonElement>(null);
  const removed = useRef(false);

  // Stand-in for your own request. The modal holds until it settles, then shows "Deleted".
  const deleteProject = async () => {
    await new Promise((resolve) => setTimeout(resolve, 1200));
    removed.current = true;
  };

  const close = () => {
    setOpen(false);
    if (removed.current) setDeleted(true);
  };

  return (
    <div className="flex min-h-[600px] w-full items-center justify-center p-4 sm:p-6 md:p-8">
      <div className="flex w-full max-w-xl flex-col gap-4 rounded-[1.75rem] bg-card p-3 pl-6 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0 py-2">
          <p className={`text-sm font-semibold text-foreground ${deleted ? "line-through opacity-55" : ""}`}>{name}</p>
          <p className="text-xs text-muted-foreground">{deleted ? "Project deleted" : "14 files · updated 2 hours ago"}</p>
        </div>
        <button
          ref={trigger}
          type="button"
          disabled={deleted}
          onClick={() => setOpen(true)}
          className={`inline-flex h-11 shrink-0 cursor-pointer items-center gap-2 rounded-full bg-[#F7F7F6] px-6 text-sm font-medium text-foreground transition-[background-color,transform] duration-500 hover:bg-[#EFEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring active:scale-[0.98] disabled:pointer-events-none disabled:opacity-55 dark:bg-background/50 dark:hover:bg-background/70 ${SETTLE}`}
        >
          <SettingsIcon className="size-4" /> Project settings
        </button>
      </div>

      <Modal
        isOpen={open}
        onClose={close}
        triggerRef={trigger}
        variant="fullscreen"
        title="Project settings"
        description="Changes apply to everyone on the project."
        deleteText="Delete project"
        cancelText="Discard changes"
        confirmText="Save changes"
        onConfirm={() => setOpen(false)}
        onDelete={deleteProject}
      >
        <div className="grid gap-8 py-2 md:grid-cols-2">
          <div className="grid content-start gap-3">
            <p className="px-2 text-xs text-muted-foreground">General</p>
            <label className="grid gap-1.5">
              <span className="px-2 text-sm font-medium text-foreground">Project name</span>
              <input value={name} onChange={(e) => setName(e.target.value)} className={FIELD} />
            </label>
            <label className="grid gap-1.5">
              <span className="px-2 text-sm font-medium text-foreground">Address</span>
              <span className="flex h-11 items-center rounded-full bg-[#F7F7F6] pl-4 text-sm text-muted-foreground focus-within:ring-2 focus-within:ring-ring/30 dark:bg-background/50">
                orbit.co/
                <input defaultValue="q3-launch" className="h-full min-w-0 flex-1 bg-transparent pr-4 text-foreground outline-none" />
              </span>
            </label>
            <label className="grid gap-1.5">
              <span className="px-2 text-sm font-medium text-foreground">Description</span>
              <textarea
                rows={3}
                defaultValue="Everything for the September launch: copy, assets and the rollout checklist."
                className="w-full resize-none rounded-[1.25rem] bg-[#F7F7F6] px-4 py-3 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring/30 dark:bg-background/50"
              />
            </label>
          </div>

          <div className="grid content-start gap-1">
            <p className="px-2 pb-2 text-xs text-muted-foreground">Access and security</p>
            <Row label="Require two-step sign-in" note="Everyone confirms with an app code.">
              <Switch label="Require two-step sign-in" defaultChecked />
            </Row>
            <Row label="Share by link" note="Anyone with the link can view.">
              <Switch label="Share by link" />
            </Row>
            <Row label="Keep an audit log" note="Record every edit for 90 days.">
              <Switch label="Keep an audit log" defaultChecked />
            </Row>
            <Row label="Email me about changes" note="A daily digest, never per edit.">
              <Switch label="Email me about changes" defaultChecked />
            </Row>
          </div>
        </div>
      </Modal>
    </div>
  );
}
