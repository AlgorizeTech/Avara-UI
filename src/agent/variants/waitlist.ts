import type { PageVariants } from "./types";

/**
 * Waitlist: 3 layouts of one registry item (`waitlist`), chosen with the
 * `variant` prop, plus two full-scene items (`waitlist-pass`, `waitlist-eclipse`). Claims come from
 * src/app/docs/[framework]/waitlist/page.mdx.
 */
export const waitlist: PageVariants = {
  slug: "waitlist",
  intro: "A pre-launch sign-up section: a countdown panel, a compact card, a pill with early spots claimed, a referral ladder or a full-bleed coming-soon scene.",
  whenNot: [
    {
      use: "Newsletter",
      slug: "newsletter",
      reason: "for an ongoing subscription rather than a place in line before launch",
    },
  ],
  gotchas: [
    "Launch, Card and Queue are layouts of the one `waitlist` item: install it once and set `variant` from the index. Referral pass and Eclipse are their own items.",
  ],
  variants: [
    {
      id: "launch",
      group: "Sign-up forms",
      label: "Launch",
      summary: "Your mark, a live countdown to the opening date, and the form beside its button on a wide panel.",
      bestFor: ["a product with a fixed launch date"],
      avoidIf: ["you have no launch date to count down to"],
      traits: ["countdown to a date", "place in line after joining", "invite-link copy button", "wide panel"],
      item: "waitlist",
      demo: "waitlist",
      example: "Launch",
      props: { variant: "launch" },
      setProps: { variant: "launch" },
    },
    {
      id: "card",
      group: "Sign-up forms",
      label: "Card",
      summary: "A compact card with the field over the button, for a sidebar, a footer or a modal.",
      bestFor: ["small spaces: a sidebar, a footer or a modal"],
      avoidIf: ["you want the sign-up to be a full section on the page"],
      traits: ["compact", "full-width button", "validates an empty field"],
      item: "waitlist",
      demo: "waitlist",
      example: "Card",
      props: { variant: "card" },
      setProps: { variant: "card" },
    },
    {
      id: "queue",
      group: "Sign-up forms",
      label: "Queue",
      summary: "A pill form on a soft ground, faces already in line under it, and a bar of early spots claimed that fills in.",
      bestFor: ["limited early access, where scarcity and a visible crowd help"],
      avoidIf: ["there is no limit on spots"],
      traits: ["spots claimed bar", "faces in line", "light and dark mode"],
      item: "waitlist",
      demo: "waitlist",
      example: "Queue",
      props: { variant: "queue", rounded: true },
      setProps: { variant: "queue" },
    },
    {
      id: "referral-pass",
      group: "Full scenes",
      label: "Referral pass",
      summary: "Join for your place in line and an invite link, with a referral ladder that unlocks rewards as friends join.",
      bestFor: ["a launch that grows by referral and rewards invites"],
      avoidIf: ["you have no rewards to offer for referrals"],
      traits: ["place in line", "invite link and share buttons", "referral reward tiers"],
      item: "waitlist-pass",
      demo: "waitlist-pass",
      example: "Waitlist Pass: referral ladder",
    },
    {
      id: "eclipse",
      group: "Full scenes",
      label: "Eclipse",
      summary: "A full-bleed dark coming-soon scene with a frosted glass panel that turns into a thank-you with your place in line.",
      bestFor: ["a teaser page that is the whole site until launch"],
      avoidIf: ["the sign-up sits inside a larger page"],
      traits: ["full-bleed dark scene", "frosted glass panel", "social links", "thank-you state"],
      item: "waitlist-eclipse",
      demo: "waitlist-eclipse",
      example: "Waitlist Eclipse: coming-soon scene",
    },
  ],
};
