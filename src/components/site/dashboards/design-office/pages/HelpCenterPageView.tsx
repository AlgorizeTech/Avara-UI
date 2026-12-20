"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  BookOpen,
  Check,
  ChevronDown,
  Code2,
  CreditCard,
  FileText,
  HelpCircle,
  MessageSquare,
  Send,
} from "lucide-react";
import { cn } from "@/lib/utils";
import data from "../data.json";

const TOPIC_ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  book: BookOpen,
  file: FileText,
  card: CreditCard,
  code: Code2,
};

export function HelpCenterPageView({
  searchQuery = "",
}: {
  searchQuery?: string;
}) {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const { title, subtitle, topics, faqs } = data.helpCenterPage;

  const [openFaqId, setOpenFaqId] = useState<string | null>(faqs[0]?.id ?? null);
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const filteredFaqs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return faqs;
    const matched = faqs.filter(
      (f) =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q),
    );
    return matched.length > 0 ? matched : faqs;
  }, [faqs, searchQuery]);

  const handleSubmitTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) return;
    const ticketId = `TCK-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedId(ticketId);
    setSubject("");
    setMessage("");
    window.setTimeout(() => setSubmittedId(null), 2600);
  };

  return (
    <div className="space-y-3.5">
      {/* Header */}
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <h1 className="text-[17px] font-semibold tracking-[-0.02em] text-[color:var(--do-text)]">
          {title}
        </h1>
        <p className="mt-0.5 text-[11px] @sm:text-[11.5px] text-[color:var(--do-text-subtle)]">
          {subtitle}
        </p>
      </motion.div>

      {/* Topic Cards */}
      <section className="grid grid-cols-1 gap-3 @sm:grid-cols-2 @4xl:grid-cols-4">
        {topics.map((topic, idx) => {
          const Icon = TOPIC_ICON_MAP[topic.icon] ?? BookOpen;
          return (
            <motion.article
              key={topic.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: prefersReducedMotion ? 0 : idx * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="rounded-[14px] border border-[color:var(--do-border)] bg-[var(--do-surface)] p-1"
            >
              <div className="flex items-center justify-between px-2.5 py-1.5 text-[10px] font-medium text-[color:var(--do-text-muted)]">
                <span className="flex items-center gap-1.5 uppercase tracking-[0.04em]">
                  <Icon className="size-3" />
                  <span>{topic.title}</span>
                </span>
                <span className="text-[color:var(--do-text-faint)] tabular-nums">
                  {topic.articles} docs
                </span>
              </div>
              <div className="rounded-[10px] border border-[color:var(--do-border)] bg-[var(--do-card)] p-3">
                <p className="text-[11px] leading-relaxed text-[color:var(--do-text-muted)]">
                  {topic.description}
                </p>
              </div>
            </motion.article>
          );
        })}
      </section>

      {/* Lower Row: FAQ Accordion + Support Ticket */}
      <div className="grid grid-cols-1 gap-3.5 @3xl:grid-cols-12">
        {/* FAQ Accordion */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-7"
        >
          <p className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
            <HelpCircle className="size-3.5 text-[color:var(--do-text-subtle)]" />
            <span>FREQUENTLY ASKED QUESTIONS</span>
          </p>

          <div className="mt-3 divide-y divide-[color:var(--do-border-subtle)]">
            {filteredFaqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-2.5 first:pt-1 last:pb-0">
                  <button
                    type="button"
                    onClick={() =>
                      setOpenFaqId((prev) => (prev === faq.id ? null : faq.id))
                    }
                    className="flex w-full items-center justify-between gap-2 text-left text-[12px] font-medium text-[color:var(--do-text)] hover:text-[color:var(--do-text-secondary)] cursor-pointer"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={cn(
                        "size-3.5 shrink-0 text-[color:var(--do-text-subtle)] transition-transform duration-200",
                        isOpen && "rotate-180",
                      )}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.p
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden pt-1.5 text-[11px] leading-relaxed text-[color:var(--do-text-subtle)]"
                      >
                        {faq.answer}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </motion.section>

        {/* Contact Support Form */}
        <motion.section
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.48, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-xl border border-[color:var(--do-border)] bg-[var(--do-card)] p-4 shadow-[0_1px_2px_rgba(16,24,40,0.03)] @3xl:col-span-5"
        >
          <p className="flex items-center gap-1.5 text-[10.5px] font-medium tracking-[0.04em] text-[color:var(--do-text-muted)] uppercase">
            <MessageSquare className="size-3.5 text-[color:var(--do-text-subtle)]" />
            <span>PRIORITY SUPPORT</span>
          </p>

          <form onSubmit={handleSubmitTicket} className="mt-3 space-y-2.5">
            <div>
              <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                Subject
              </label>
              <input
                type="text"
                required
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Need help with custom webhooks"
                className="mt-1 h-8 w-full rounded-lg border border-[color:var(--do-border-strong)] px-2.5 text-[11.5px] outline-none focus:border-[color:var(--do-primary)]"
              />
            </div>

            <div>
              <label className="text-[10.5px] font-medium text-[color:var(--do-text-muted)]">
                Details
              </label>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Describe your question or issue..."
                className="mt-1 w-full resize-none rounded-lg border border-[color:var(--do-border-strong)] p-2.5 text-[11.5px] outline-none focus:border-[color:var(--do-primary)]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex h-8 w-full items-center justify-center gap-1.5 rounded-lg bg-[var(--do-primary)] text-[11px] font-medium text-[color:var(--do-primary-fg)] hover:bg-[var(--do-primary-hover)] cursor-pointer"
            >
              {submittedId ? (
                <>
                  <Check className="size-3.5 text-[#4ade80]" />
                  <span>Ticket {submittedId} Submitted</span>
                </>
              ) : (
                <>
                  <Send className="size-3.5" />
                  <span>Submit Ticket</span>
                </>
              )}
            </button>
          </form>
        </motion.section>
      </div>
    </div>
  );
}
