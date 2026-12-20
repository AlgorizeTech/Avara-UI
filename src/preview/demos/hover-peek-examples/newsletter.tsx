"use client";

import {
  HoverPeekNewsletter,
  HoverPeekPopup,
} from "@/components/custom/blocks/HoverPeekNewsletterBlock";

const LOGO = `data:image/svg+xml,${encodeURIComponent(
  "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 40 40'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop stop-color='#a78bfa'/><stop offset='1' stop-color='#6366f1'/></linearGradient></defs><rect width='40' height='40' rx='12' fill='url(#g)'/><path d='M12 28 20 11l8 17m-12-5h8' fill='none' stroke='white' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'/></svg>",
)}`;

export default function HoverPeekNewsletterExample() {
  return (
    <HoverPeekPopup
      badge="(Stay in the loop)"
      statement="Good design travels slowly. **Join the newsletter** and we will send one calm letter a month, with new work, small experiments and nothing you need to skim."
      popups={[
        {
          id: "newsletter",
          word: "Join the newsletter",
          content: <HoverPeekNewsletter logo={LOGO} />,
        },
      ]}
      className="min-h-[560px]"
    />
  );
}
