"use client";

import {
  HoverPeekContact,
  HoverPeekPopup,
} from "@/components/custom/blocks/HoverPeekContactBlock";

const LOGO = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop stop-color='#2dd4bf'/><stop offset='1' stop-color='#3b82f6'/></linearGradient></defs><rect width='40' height='40' rx='12' fill='url(#g)'/><path d='M11 13h18v11H21l-5 5v-5h-5z' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/></svg>",
)}`;

const SVGL = (name: string) => `https://svgl.app/library/${name}.svg`;

const CHANNELS = [
  { id: "mail", label: "Email", logo: SVGL("gmail"), href: "mailto:hello@example.com" },
  { id: "slack", label: "Slack", logo: SVGL("slack"), href: "#" },
  { id: "telegram", label: "Telegram", logo: SVGL("telegram"), href: "#" },
];

export default function HoverPeekContactExample() {
  return (
    <HoverPeekPopup
      badge="(Work with us)"
      statement="Have a project in mind? **Send us a note** and a real person will answer, usually within a day."
      popups={[
        {
          id: "contact",
          word: "Send us a note",
          content: <HoverPeekContact logo={LOGO} channels={CHANNELS} />,
        },
      ]}
      className="min-h-[620px]"
    />
  );
}
