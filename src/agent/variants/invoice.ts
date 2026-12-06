import type { PageVariants } from "./types";

/**
 * Invoice: 3 designs of one registry item (`invoice`), chosen with the
 * `variant` prop. Claims come from src/app/docs/[framework]/invoice/page.mdx.
 */
export const invoice: PageVariants = {
  slug: "invoice",
  intro: "An editable invoice sheet in three designs: a clean default tray, an asymmetric split with a dark side panel and a modern geometric one. You hand it an `invoiceData` object and it owns the rest, including editing line items, printing and downloading the sheet.",
  gotchas: [
    "All three are looks of the one `invoice` item: install it once and set `variant` from the index.",
    "The dates, parties, line items, totals and notes all come from the one `invoiceData` object, and totals are not recalculated.",
  ],
  variants: [
    {
      id: "default",
      label: "Default",
      summary: "A soft white tray with the amount due up front, grey wells for the parties and a bank transfer card with a copy button.",
      bestFor: ["a billing area or client portal that should feel calm and modern"],
      avoidIf: ["you want a bold, graphic or heavily branded sheet"],
      traits: ["amount due first", "soft wells", "copy IBAN"],
      item: "invoice",
      demo: "invoice",
      example: "Default",
      props: { variant: "default" },
      setProps: { variant: "default" },
    },
    {
      id: "split",
      label: "Asymmetric split",
      summary: "A dark inset side panel holds the client, payment and contact details beside a wide light document.",
      bestFor: ["an agency or studio that wants a confident, editorial invoice"],
      avoidIf: ["you need a single plain column for narrow containers"],
      traits: ["dark side panel", "payment method block", "wide document column"],
      item: "invoice",
      demo: "invoice",
      example: "Asymmetric split",
      props: { variant: "split" },
      setProps: { variant: "split" },
    },
    {
      id: "geometric",
      label: "Modern geometric",
      summary: "Soft shape tiles, an oversized title, an accent recipient pill and zebra rows under a rounded accent header.",
      bestFor: ["a creative or brand-led business that wants personality in its invoices"],
      avoidIf: ["your brand is strictly formal"],
      traits: ["shape tiles", "large title", "accent header bar"],
      item: "invoice",
      demo: "invoice",
      example: "Modern geometric",
      props: { variant: "geometric" },
      setProps: { variant: "geometric" },
    },
  ],
};
