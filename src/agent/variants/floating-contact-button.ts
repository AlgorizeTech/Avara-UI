import type { PageVariants } from "./types";

/**
 * Floating contact button: 2 designs of one registry item
 * (`floating-contact-button`), chosen with the `variant` prop. Claims come from
 * src/app/docs/[framework]/floating-contact-button/page.mdx.
 */
export const floatingContactButton: PageVariants = {
  slug: "floating-contact-button",
  intro: "A corner launcher for support and sales. It opens either a chat panel or a menu of ways to get in touch.",
  gotchas: [
    "Both are looks of the one `floating-contact-button` item: install it once and set `variant` from the index.",
    "Replies are simulated; forward `onSendMessage` to your own backend.",
  ],
  variants: [
    {
      id: "chat",
      label: "Chat",
      summary: "A launcher that opens a conversation with quick replies, a typing indicator and a composer.",
      bestFor: ["live chat on a marketing or docs site"],
      avoidIf: ["you only have email, phone or booking links"],
      traits: ["quick replies", "typing indicator", "composer"],
      item: "floating-contact-button",
      demo: "floating-contact-button",
      example: "Chat",
      props: {"variant": "chat", "defaultOpen": true},
      setProps: {"variant": "chat"},
    },
    {
      id: "menu",
      label: "Contact menu",
      summary: "A list of ways to reach you, each a row with an icon, a note and a link.",
      bestFor: ["a site with email, phone and a booking link instead of live chat"],
      avoidIf: ["you want a live conversation"],
      traits: ["channel rows", "icons", "links"],
      item: "floating-contact-button",
      demo: "floating-contact-button",
      example: "Contact menu",
      props: {"variant": "menu", "defaultOpen": true},
      setProps: {"variant": "menu"},
    },
  ],
};
