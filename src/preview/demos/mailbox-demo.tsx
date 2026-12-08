"use client";

import { Mailbox, type MailboxMessage } from "@/components/custom/blocks/MailboxBlock";

const MESSAGES: MailboxMessage[] = [
  {
    id: 1,
    sender: "Kira Lindqvist",
    email: "kira@northwind.co",
    subject: "Q3 roadmap review moved to Thursday",
    time: "09:41",
    fullDate: "Today, 09:41",
    unread: true,
    starred: true,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
    labels: [{ name: "Work", tone: "indigo" }],
    summary: "Kira moved the roadmap review to Thursday at 14:00 and needs your pricing slide by Wednesday evening.",
    body: "Hi,\n\nThe review is now Thursday at 14:00, because two of the leads are travelling on Wednesday.\n\nCould you send the pricing slide by Wednesday evening? I will fold it into the deck and share one link with everyone.\n\nThanks,\nKira",
  },
  {
    id: 2,
    sender: "Marina Costa",
    email: "marina@studio-ten.com",
    subject: "Brand assets for the launch",
    time: "08:15",
    fullDate: "Today, 08:15",
    unread: true,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
    labels: [{ name: "Design", tone: "rose" }],
    attachments: [{ name: "brand-kit.zip", size: "18 MB" }],
    body: "Morning!\n\nThe final logo files and the colour palette are attached. The dark version of the mark is in the kit too.\n\nTell me if anything looks off before we send it to print.\n\nMarina",
  },
  {
    id: 3,
    sender: "David Okafor",
    email: "billing@okafor-legal.com",
    subject: "Invoice #2048 is ready",
    time: "Yesterday",
    fullDate: "Yesterday, 17:20",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
    labels: [{ name: "Billing", tone: "emerald" }],
    attachments: [{ name: "Invoice-2048.pdf", size: "214 KB" }],
    summary: "Invoice #2048 for the contract review is due in 14 days. The PDF is attached.",
    body: "Hello,\n\nInvoice #2048 for the contract review is attached. Payment is due within 14 days.\n\nLet me know if you need it addressed to a different entity.\n\nBest,\nDavid",
  },
  {
    id: 4,
    sender: "Razvan Pop",
    email: "razvan@example.com",
    subject: "Lunch on Friday?",
    time: "Yesterday",
    fullDate: "Yesterday, 12:05",
    starred: true,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
    labels: [{ name: "Personal", tone: "amber" }],
    body: "Hey,\n\nThere is a new ramen place near the office. Want to try it on Friday around 12:30?\n\nRazvan",
  },
  {
    id: 5,
    sender: "Ana Silva",
    email: "ana@northwind.co",
    subject: "Feedback on the onboarding flow",
    time: "Mon",
    fullDate: "Monday, 15:48",
    unread: true,
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
    labels: [{ name: "Work", tone: "indigo" }],
    body: "Hi,\n\nI tested the new onboarding with five people. Four finished in under two minutes, and the fifth got stuck on the plan picker.\n\nThe notes are in the doc. Happy to walk you through them.\n\nAna",
  },
  {
    id: 6,
    sender: "Daniel Reyes",
    email: "digest@weekly.dev",
    subject: "Your weekly digest",
    time: "Mon",
    fullDate: "Monday, 07:00",
    avatar: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158814/photo-1539571696357-5a69c17a67c6-1790158812214.jpg",
    labels: [{ name: "Updates", tone: "sky" }],
    body: "Here is what shipped this week: faster builds, a calmer settings page and three small fixes to the editor.\n\nSee you next Monday.",
  },
  {
    id: 7,
    sender: "Afshin Karimi",
    email: "afshin@example.com",
    subject: "Intro: you and the Northwind team",
    time: "Sun",
    fullDate: "Sunday, 19:30",
    body: "Hi,\n\nI would love to introduce you to the team at Northwind. They are looking for someone with your background.\n\nShall I connect you?\n\nAfshin",
  },
  {
    id: 8,
    sender: "Me",
    email: "me@example.com",
    to: "kira@northwind.co",
    subject: "Re: Q3 roadmap",
    time: "Fri",
    fullDate: "Friday, 11:12",
    folder: "sent",
    body: "Thanks Kira, the draft looks good. I will add the pricing notes tomorrow.",
  },
  {
    id: 9,
    sender: "Studio Coffee",
    email: "hello@studiocoffee.com",
    subject: "Your receipt from Studio Coffee",
    time: "Fri",
    fullDate: "Friday, 08:02",
    folder: "archive",
    labels: [{ name: "Billing", tone: "emerald" }],
    body: "Thanks for stopping by. Your receipt for 2 flat whites is below.",
  },
  {
    id: 10,
    sender: "Flash Deals",
    email: "promo@flashdeals.example",
    subject: "50% off everything, today only",
    time: "Thu",
    fullDate: "Thursday, 06:00",
    folder: "trash",
    body: "Do not miss out. Everything is half price until midnight.",
  },
];

export default function MailboxDemo({ layout = "split" }: { layout?: "split" | "stacked" }) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
        {layout === "stacked" ? (
          <Mailbox initialMessages={MESSAGES} layout="stacked" />
        ) : (
          <Mailbox initialMessages={MESSAGES} defaultSelectedId={3} />
        )}
      </div>
    </div>
  );
}
