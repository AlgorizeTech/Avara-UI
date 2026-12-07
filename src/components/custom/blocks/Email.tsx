"use client";

import { useMemo } from "react";
import { Mailbox, type MailboxFolder, type MailboxMessage, type MailboxTone } from "./MailboxBlock";

/**
 * @deprecated Replaced by `Mailbox` (MailboxBlock). This wrapper maps the old
 * `Email` data onto it and ignores `variant` and `color`. It will be removed
 * in a later release.
 */
export type EmailVariant = "default" | "minimal" | "glass" | "liquid-glass";
/** @deprecated `Mailbox` follows your theme tokens and has no `color` prop. */
export type EmailColor = string;

export type EmailLabel = { color: string; name: string; pill: string };
export type Attachment = { name: string; type: string; size?: string };

export type Email = {
  id: string | number;
  sender: string;
  email: string;
  subject: string;
  time: string;
  fullDate: string;
  isStarred: boolean;
  isRead: boolean;
  folder?: string;
  avatar?: string;
  initials?: string;
  color?: string;
  labels?: EmailLabel[];
  body: string;
  attachments?: Attachment[];
};

const FOLDERS: MailboxFolder[] = ["inbox", "sent", "archive", "trash"];
const TONES: MailboxTone[] = ["rose", "indigo", "amber", "emerald", "sky", "slate"];

const toMessage = (e: Email): MailboxMessage => ({
  id: e.id,
  sender: e.sender,
  email: e.email,
  subject: e.subject,
  body: e.body,
  time: e.time,
  fullDate: e.fullDate,
  avatar: e.avatar,
  unread: !e.isRead,
  starred: e.isStarred,
  folder: FOLDERS.find((f) => f === e.folder) ?? "inbox",
  labels: e.labels?.map((l) => ({
    name: l.name,
    tone: TONES.find((t) => l.color.includes(`-${t}-`)) ?? "slate",
  })),
  attachments: e.attachments?.map(({ name, size }) => ({ name, size })),
});

/** @deprecated Use `Mailbox` from `./MailboxBlock`. */
export default function EmailApp({
  initialEmails,
}: {
  initialEmails: Email[];
  variant?: EmailVariant;
  color?: EmailColor;
}) {
  const messages = useMemo(() => (initialEmails || []).map(toMessage), [initialEmails]);
  return <Mailbox initialMessages={messages} />;
}
