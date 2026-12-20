"use client";

import { SupportDesk, type DeskTicket } from "@/components/custom/blocks/SupportDeskBlock";

// #region saas-helpdesk
const TICKETS: DeskTicket[] = [
  {
    id: "#4821",
    subject: "Webhook deliveries failing since this morning",
    customer: {
      name: "Kira Lindqvist",
      email: "kira@northwind.co",
      avatar:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
      company: "Northwind",
      plan: "Scale plan",
      mrr: "$1,240 / mo",
      location: "Stockholm, Sweden",
      since: "Mar 2023",
    },
    channel: "email",
    status: "open",
    priority: "urgent",
    tags: ["Webhooks", "Production"],
    updated: "6m",
    dueIn: -18,
    slaTarget: 120,
    unread: true,
    aiSummary:
      "Kira's production webhooks have returned 502 since 08:10. About 400 events are queued and she needs them replayed once the endpoint is fixed.",
    aiReply:
      "Hi Kira, thanks for flagging this, and sorry for the disruption. We found a bad deploy on our delivery workers and rolled it back at 09:02. I am replaying all queued events now, in order, and I will confirm here as soon as the last one lands.",
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Kira Lindqvist",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
        time: "08:41",
        body: "Hi team,\n\nSince about 08:10 every webhook to our production endpoint comes back as a 502 in your delivery log. Our endpoint is healthy, I checked it from three regions.\n\nWe are losing order confirmations, so this is blocking us.",
      },
      {
        id: 2,
        from: "customer",
        author: "Kira Lindqvist",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
        time: "09:03",
        body: "Update: roughly 400 events are stuck in the retry queue now. Can someone confirm they will be replayed?",
      },
      {
        id: 3,
        from: "note",
        author: "Daniel Okoye",
        time: "09:05",
        body: "Delivery workers regressed in release 4.18. Platform is rolling back, ETA 10 minutes. Do not promise a replay window yet.",
      },
    ],
  },
  {
    id: "#4819",
    subject: "Refund for the double charge on our annual plan",
    customer: {
      name: "David Okafor",
      email: "billing@okafor-legal.com",
      avatar:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
      company: "Okafor Legal",
      plan: "Team plan",
      mrr: "$360 / mo",
      location: "Lagos, Nigeria",
      since: "Jan 2022",
    },
    channel: "email",
    status: "open",
    priority: "high",
    assignee: "Daniel Okoye",
    tags: ["Billing", "Refund"],
    updated: "34m",
    dueIn: 38,
    slaTarget: 240,
    aiSummary: "David was charged twice for the annual renewal (invoice 2048). He wants one charge of $4,320 refunded to the same card.",
    aiReply:
      "Hi David, you are right: the renewal was charged twice on 12 May. I have refunded the duplicate $4,320 to your card. Banks usually show it within 3 to 5 working days, and I will stay on this until it does.",
    messages: [
      {
        id: 1,
        from: "customer",
        author: "David Okafor",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150480/photo-1507003211169-0a1dd7228f2d-1790150482276.jpg",
        time: "Yesterday",
        body: "Good afternoon. Our card was charged $4,320 twice for the annual renewal. Both charges reference invoice 2048. Please refund one of them.",
      },
      {
        id: 2,
        from: "agent",
        author: "Daniel Okoye",
        time: "Yesterday",
        body: "Hi David, thanks for the detail. I am checking both charges with our payments team and will come back to you today.",
      },
    ],
  },
  {
    id: "#4822",
    subject: "Can we add SSO for a team of 40?",
    customer: {
      name: "Sofia Alvarez",
      email: "sofia@brightwave.io",
      avatar:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
      company: "Brightwave",
      plan: "Pro plan",
      mrr: "$190 / mo",
      location: "Madrid, Spain",
      since: "Aug 2024",
    },
    channel: "chat",
    status: "open",
    priority: "normal",
    tags: ["Sales", "SSO"],
    updated: "12m",
    dueIn: 210,
    slaTarget: 240,
    unread: true,
    aiSummary: "Sofia's team of 40 needs SAML single sign-on with Okta. She is on Pro and asks what it costs and how long set-up takes.",
    aiReply:
      "Hi Sofia, yes. SAML SSO with Okta is part of the Scale plan, and set-up takes about 30 minutes with our guide. I can switch your workspace to Scale today and prorate the difference. Want me to send the quote?",
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Sofia Alvarez",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
        time: "10:12",
        body: "Hi! We are growing to about 40 people and our IT lead wants everyone on SSO through Okta. Is that possible on our plan, and what does it cost?",
      },
    ],
  },
  {
    id: "#4818",
    subject: "Invoice PDF for March will not download",
    customer: {
      name: "Marina Costa",
      email: "marina@studio-ten.com",
      avatar:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
      company: "Studio Ten",
      plan: "Pro plan",
      mrr: "$190 / mo",
      location: "Lisbon, Portugal",
      since: "Nov 2023",
    },
    channel: "email",
    status: "open",
    priority: "normal",
    assignee: "Maya Chen",
    tags: ["Billing"],
    updated: "1h",
    dueIn: 95,
    slaTarget: 240,
    aiSummary: "Marina's March invoice PDF returns a blank page in Safari. Other months work.",
    aiReply:
      "Hi Marina, sorry about that. I have attached the March invoice here as a PDF, and I am fixing the download so Safari opens it too. Let me know if anything looks off.",
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Marina Costa",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790150483/photo-1534528741775-53994a69daeb-1790150482280.jpg",
        time: "08:15",
        body: "Morning! The download button for the March invoice opens a blank tab for me. April and May are fine. I need it for our accountant today.",
      },
    ],
  },
  {
    id: "#4815",
    subject: "Dashboard is slow in Safari",
    customer: {
      name: "Tom Becker",
      email: "tom@loopwork.dev",
      avatar:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158814/photo-1539571696357-5a69c17a67c6-1790158812214.jpg",
      company: "Loopwork",
      plan: "Free plan",
      location: "Berlin, Germany",
      since: "Feb 2025",
    },
    channel: "social",
    status: "open",
    priority: "low",
    tags: ["Performance"],
    updated: "3h",
    dueIn: 600,
    slaTarget: 1440,
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Tom Becker",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158814/photo-1539571696357-5a69c17a67c6-1790158812214.jpg",
        time: "07:30",
        body: "Is it just me or is the reports page really slow on Safari 17? Chrome is fine.",
      },
    ],
  },
  {
    id: "#4810",
    subject: "CSV export is missing the custom fields",
    customer: {
      name: "Lena Fischer",
      email: "lena@fischer-co.de",
      company: "Fischer & Co",
      plan: "Team plan",
      mrr: "$360 / mo",
      location: "Munich, Germany",
      since: "Jun 2023",
    },
    channel: "email",
    status: "pending",
    priority: "normal",
    assignee: "Maya Chen",
    tags: ["Export"],
    updated: "5h",
    dueIn: 180,
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Lena Fischer",
        time: "Yesterday",
        body: "The CSV export leaves out the three custom fields we added last week. Is that a bug?",
      },
      {
        id: 2,
        from: "agent",
        author: "Maya Chen",
        time: "Yesterday",
        body: "Hi Lena, custom fields are only exported when they are ticked under Export > Columns. Could you check that and tell me if they appear?",
      },
    ],
  },
  {
    id: "#4806",
    subject: "Quote for moving to the annual plan",
    customer: {
      name: "Hugo Martins",
      email: "hugo@vela.studio",
      company: "Vela Studio",
      plan: "Pro plan",
      mrr: "$190 / mo",
      location: "Porto, Portugal",
      since: "Sep 2024",
    },
    channel: "chat",
    status: "pending",
    priority: "low",
    assignee: "Priya Nair",
    tags: ["Sales"],
    updated: "1d",
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Hugo Martins",
        time: "Mon",
        body: "Could you send a quote for the annual Pro plan? We would pay by invoice.",
      },
      {
        id: 2,
        from: "agent",
        author: "Priya Nair",
        time: "Mon",
        body: "Of course. The annual Pro plan is $1,900, which is two months free. Should I issue the invoice to Vela Studio?",
      },
    ],
  },
  {
    id: "#4799",
    subject: "Reset two-factor authentication",
    customer: {
      name: "Aisha Rahman",
      email: "aisha@kindred.health",
      company: "Kindred Health",
      plan: "Scale plan",
      mrr: "$1,240 / mo",
      location: "London, UK",
      since: "Apr 2022",
    },
    channel: "phone",
    status: "solved",
    priority: "high",
    assignee: "Daniel Okoye",
    tags: ["Account"],
    updated: "2d",
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Aisha Rahman",
        time: "Tue",
        body: "I got a new phone and cannot approve the sign-in prompt. Can you reset my two-factor?",
      },
      {
        id: 2,
        from: "agent",
        author: "Daniel Okoye",
        time: "Tue",
        body: "Done. I verified your identity with the account owner and reset it. Sign in again and you can set up the new phone.",
      },
    ],
  },
  {
    id: "#4777",
    subject: "Invite limit on the Scale plan",
    customer: {
      name: "Kira Lindqvist",
      email: "kira@northwind.co",
      avatar:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
      company: "Northwind",
      plan: "Scale plan",
      mrr: "$1,240 / mo",
      location: "Stockholm, Sweden",
      since: "Mar 2023",
    },
    channel: "email",
    status: "solved",
    priority: "normal",
    assignee: "Maya Chen",
    tags: ["Account"],
    updated: "6d",
    messages: [
      {
        id: 1,
        from: "customer",
        author: "Kira Lindqvist",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790158813/photo-1494790108377-be9c29b29330-1790158812212.jpg",
        time: "Last week",
        body: "We hit the 25 seat limit while inviting contractors. Can it be raised?",
      },
      {
        id: 2,
        from: "agent",
        author: "Maya Chen",
        time: "Last week",
        body: "Raised to 60 seats on your workspace. You can invite them now.",
      },
    ],
  },
];

function SupportDeskExample() {
  return (
    <SupportDesk
      initialTickets={TICKETS}
      user={{
        name: "Maya Chen",
        avatar:
          "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
      }}
      agents={[
        {
          name: "Maya Chen",
          avatar:
            "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_240,h_240,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg",
        },
        { name: "Daniel Okoye" },
        { name: "Priya Nair" },
      ]}
      macros={[
        { label: "Looking into it", text: "Hi {{name}}, thanks for getting in touch. I am looking into this now and will update you here within the hour." },
        { label: "Need more details", text: "Hi {{name}}, could you share a screenshot and the time it happened? That helps us trace it quickly." },
        { label: "Refund issued", text: "Hi {{name}}, I have issued the refund to your original payment method. It can take 3 to 5 working days to show up." },
        { label: "Close the loop", text: "Hi {{name}}, I am marking this as solved. If anything else comes up, reply to this message and it will reopen." },
      ]}
      onSend={(ticketId, message) => console.log("Sent on", ticketId, message.body)}
    />
  );
}
// #endregion saas-helpdesk

export default function SupportDeskDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl">
        <SupportDeskExample />
      </div>
    </div>
  );
}
