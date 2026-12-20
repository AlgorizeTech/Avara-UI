"use client";

import {
  HoverPeekChat,
  HoverPeekPopup,
} from "@/components/custom/blocks/HoverPeekPopupBlock";

const LOGO = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop stop-color='#f472b6'/><stop offset='1' stop-color='#8b5cf6'/></linearGradient></defs><rect width='40' height='40' rx='12' fill='url(#g)'/><path d='M20 9l2.6 8.4L31 20l-8.4 2.6L20 31l-2.6-8.4L9 20l8.4-2.6z' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/></svg>",
)}`;

const ANSWERS = {
  install: "Run the add command from the page you are on. It copies the source into your project.",
  pricing: "Every component is free to install. Pro sections are one flat license.",
};

export default function HoverPeekChatExample() {
  return (
    <HoverPeekPopup
      badge="(Ask anything)"
      statement="Stuck on a detail? **Chat with the assistant** and get an answer in seconds, day or night."
      popups={[
        {
          id: "chat",
          word: "Chat with the assistant",
          content: (
            <HoverPeekChat
              logo={LOGO}
              suggestions={["How do I install it?", "What does it cost?"]}
              getReply={async (text) => {
                await new Promise((r) => setTimeout(r, 900));
                if (/install/i.test(text)) return ANSWERS.install;
                if (/cost|price|pricing/i.test(text)) return ANSWERS.pricing;
                return "Good question. A teammate will follow up by email.";
              }}
            />
          ),
        },
      ]}
      className="min-h-[600px]"
    />
  );
}
