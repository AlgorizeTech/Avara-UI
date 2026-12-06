---
title: "Shadcn Invoice"
description: "An editable invoice sheet in three designs, with blur-in arrival, a sliding Preview / Edit switch, print and download. Free shadcn/ui Invoice component."
url: https://avaraui.com/docs/nextjs/invoice
---

# Shadcn Invoice

An editable invoice sheet in three designs, with blur-in arrival, a sliding Preview / Edit switch, print and download.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/invoice.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/invoice
```

## Default

A soft tray with the amount due up front, wells for the parties and a bank transfer card with copy.

- Pass one `invoiceData` object with the dates, parties, line items and totals.
- `color` themes the total bar and the logo chip.

```tsx
import Invoice, { type InvoiceData } from "@/components/custom/blocks/Invoice";

const invoiceData: InvoiceData = {
  invoiceNumber: "#4987",
  dateIssued: "13 Mar 2026",
  dateDue: "23 Mar 2026",
  status: "due",
  companyName: "Avara UI",
  tagline: "Crafting next-gen interfaces where code meets design.",
  invoiceTo: {
    name: "Jordan Stevenson",
    company: "Hall-Robbins PLC",
    description: "Design systems and accessible React component architecture for the Hall-Robbins product suite.",
    phone: "+1 (616) 865-4180",
    email: "jordan@hall-robbins.com",
    address: "7777 Mendez Plains, Brooklyn, CA 91905",
  },
  invoiceFrom: {
    name: "Tommy Shelby",
    company: "Operations Director",
  },
  billTo: {
    bankName: "American Bank",
    iban: "ETD95476213874685",
    swift: "BR91905",
  },
  paymentMethod: {
    accountNo: "1234 5678 910",
    accountName: "Avara UI Ltd.",
    branchName: "Brooklyn Main",
  },
  items: [
    {
      item: "Design system architecture",
      description: "Tokenized component library and theme presets",
      unitPrice: "$1,200.00",
      qty: 1,
      total: "$1,200.00",
    },
    {
      item: "Dashboard blocks",
      description: "Responsive layouts, charts and forms",
      unitPrice: "$850.00",
      qty: 2,
      total: "$1,700.00",
    },
    {
      item: "Motion and micro-interactions",
      description: "Blur reveals, sliding pills and scroll timelines",
      unitPrice: "$650.00",
      qty: 1,
      total: "$650.00",
    },
    {
      item: "Accessibility audit",
      description: "WCAG contrast, keyboard paths and dark mode QA",
      unitPrice: "$400.00",
      qty: 1,
      total: "$400.00",
    },
  ],
  subtotal: "$3,950.00",
  discount: "-$200.00",
  tax: "$500.00",
  grandTotal: "$4,250.00",
  salesPerson: "Tommy Shelby",
  note: "Thank you for the opportunity. We would love to work with you again.",
  terms: [
    "Payment is due within 30 days of issue by bank transfer or card.",
    "Delivered source files include a perpetual commercial licence.",
  ],
  signatory: {
    name: "Tommy Shelby",
    title: "Operations Director",
  },
  companyContact: {
    phone: "+1 (123) 456 7891",
    email: "billing@avaraui.com",
    website: "avaraui.com",
    address: "450 South Brand, Brooklyn, CA 91905",
  },
};

export default function InvoicePage() {
  return <Invoice invoiceData={invoiceData} />;
}
```

## Asymmetric split

A dark inset panel holds the client, payment and contact details beside a light document.

- Use `variant="split"` for the dark side panel and a wide document column.

```tsx
import Invoice, { type InvoiceData } from "@/components/custom/blocks/Invoice";

const invoiceData: InvoiceData = {
  invoiceNumber: "#4987",
  dateIssued: "13 Mar 2026",
  dateDue: "23 Mar 2026",
  status: "due",
  companyName: "Avara UI",
  tagline: "Crafting next-gen interfaces where code meets design.",
  invoiceTo: {
    name: "Jordan Stevenson",
    company: "Hall-Robbins PLC",
    description: "Design systems and accessible React component architecture for the Hall-Robbins product suite.",
    phone: "+1 (616) 865-4180",
    email: "jordan@hall-robbins.com",
    address: "7777 Mendez Plains, Brooklyn, CA 91905",
  },
  invoiceFrom: {
    name: "Tommy Shelby",
    company: "Operations Director",
  },
  billTo: {
    bankName: "American Bank",
    iban: "ETD95476213874685",
    swift: "BR91905",
  },
  paymentMethod: {
    accountNo: "1234 5678 910",
    accountName: "Avara UI Ltd.",
    branchName: "Brooklyn Main",
  },
  items: [
    {
      item: "Design system architecture",
      description: "Tokenized component library and theme presets",
      unitPrice: "$1,200.00",
      qty: 1,
      total: "$1,200.00",
    },
    {
      item: "Dashboard blocks",
      description: "Responsive layouts, charts and forms",
      unitPrice: "$850.00",
      qty: 2,
      total: "$1,700.00",
    },
    {
      item: "Motion and micro-interactions",
      description: "Blur reveals, sliding pills and scroll timelines",
      unitPrice: "$650.00",
      qty: 1,
      total: "$650.00",
    },
    {
      item: "Accessibility audit",
      description: "WCAG contrast, keyboard paths and dark mode QA",
      unitPrice: "$400.00",
      qty: 1,
      total: "$400.00",
    },
  ],
  subtotal: "$3,950.00",
  discount: "-$200.00",
  tax: "$500.00",
  grandTotal: "$4,250.00",
  salesPerson: "Tommy Shelby",
  note: "Thank you for the opportunity. We would love to work with you again.",
  terms: [
    "Payment is due within 30 days of issue by bank transfer or card.",
    "Delivered source files include a perpetual commercial licence.",
  ],
  signatory: {
    name: "Tommy Shelby",
    title: "Operations Director",
  },
  companyContact: {
    phone: "+1 (123) 456 7891",
    email: "billing@avaraui.com",
    website: "avaraui.com",
    address: "450 South Brand, Brooklyn, CA 91905",
  },
};

export default function SplitInvoice() {
  return <Invoice variant="split" invoiceData={invoiceData} />;
}
```

## Modern geometric

Soft shape tiles, an oversized title, an accent recipient pill and zebra rows under a rounded header bar.

- Use `variant="geometric"` for the shape tiles, the large title and the accent header bar.

```tsx
import Invoice, { type InvoiceData } from "@/components/custom/blocks/Invoice";

const invoiceData: InvoiceData = {
  invoiceNumber: "#4987",
  dateIssued: "13 Mar 2026",
  dateDue: "23 Mar 2026",
  status: "due",
  companyName: "Avara UI",
  tagline: "Crafting next-gen interfaces where code meets design.",
  invoiceTo: {
    name: "Jordan Stevenson",
    company: "Hall-Robbins PLC",
    description: "Design systems and accessible React component architecture for the Hall-Robbins product suite.",
    phone: "+1 (616) 865-4180",
    email: "jordan@hall-robbins.com",
    address: "7777 Mendez Plains, Brooklyn, CA 91905",
  },
  invoiceFrom: {
    name: "Tommy Shelby",
    company: "Operations Director",
  },
  billTo: {
    bankName: "American Bank",
    iban: "ETD95476213874685",
    swift: "BR91905",
  },
  paymentMethod: {
    accountNo: "1234 5678 910",
    accountName: "Avara UI Ltd.",
    branchName: "Brooklyn Main",
  },
  items: [
    {
      item: "Design system architecture",
      description: "Tokenized component library and theme presets",
      unitPrice: "$1,200.00",
      qty: 1,
      total: "$1,200.00",
    },
    {
      item: "Dashboard blocks",
      description: "Responsive layouts, charts and forms",
      unitPrice: "$850.00",
      qty: 2,
      total: "$1,700.00",
    },
    {
      item: "Motion and micro-interactions",
      description: "Blur reveals, sliding pills and scroll timelines",
      unitPrice: "$650.00",
      qty: 1,
      total: "$650.00",
    },
    {
      item: "Accessibility audit",
      description: "WCAG contrast, keyboard paths and dark mode QA",
      unitPrice: "$400.00",
      qty: 1,
      total: "$400.00",
    },
  ],
  subtotal: "$3,950.00",
  discount: "-$200.00",
  tax: "$500.00",
  grandTotal: "$4,250.00",
  salesPerson: "Tommy Shelby",
  note: "Thank you for the opportunity. We would love to work with you again.",
  terms: [
    "Payment is due within 30 days of issue by bank transfer or card.",
    "Delivered source files include a perpetual commercial licence.",
  ],
  signatory: {
    name: "Tommy Shelby",
    title: "Operations Director",
  },
  companyContact: {
    phone: "+1 (123) 456 7891",
    email: "billing@avaraui.com",
    website: "avaraui.com",
    address: "450 South Brand, Brooklyn, CA 91905",
  },
};

export default function GeometricInvoice() {
  return <Invoice variant="geometric" invoiceData={invoiceData} />;
}
```

## About Shadcn Invoice

**What it is.** **Shadcn Invoice** (`Invoice`) is a self-contained invoice sheet with three layouts (`default`, `split` and `geometric`). It shows the figures you give it and does no billing maths. Print opens the browser's print dialog for the sheet alone, so the page around it never prints, and Download saves the sheet as a standalone HTML file.

**How it is built.** It is one default export that copies `invoiceData` into local state on mount. Every field is plain text in Preview and a soft input in Edit, bound by a dotted path. It animates with the dependency-free helpers in `@/lib/animate` (blur-in arrival, a sliding Preview / Edit pill and a hover pill) and the `ui-animated-icons` set, so there is no animation package to install. Colours come from theme tokens and `prefers-reduced-motion` shows the end state at once.

**When to use it.** Use it for billing portals, freelance tools and client statements where the totals are already known. The sheet fills its container, so give it a column of about 56 rem (`max-w-4xl`) on a desktop page.

## For AI agents

**When to use**

- SaaS billing portals, freelance invoicing tools
- Agency client statements and B2B finance dashboards

**When not to**

- Raw tabular data with no billing totals: use [Table](https://avaraui.com/docs/reactjs/table)
- A payment or ticket QR code: use [QR Code Generator](https://avaraui.com/docs/reactjs/qr-code-generator)

**Agent notes**

- `Invoice` is the default export of `@/components/custom/blocks/Invoice`; `InvoiceData` is a named type export. It takes `invoiceData`, `variant` (`"default" | "split" | "geometric"`) and `color`. Ask the user which of the three looks they want.
- `subtotal`, `tax`, `discount` and `grandTotal` are strings you supply. Editing a line item does not recalculate them.
- `invoiceData` only seeds state on first render. `onChange` receives the full `InvoiceData` after every edit, so you can save it.
- Optional fields that are empty are hidden in Preview and appear as empty inputs in Edit, so fill in `invoiceFrom`, `billTo` (default layout) or `paymentMethod` (split layout) to show those blocks.
- `color` is `"primary"`, `"indigo"`, `"rose"`, `"emerald"`, `"zinc"` or a hex string such as `"#0ea5e9"`.

**Ask before you pick.** This page has 3 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 3 options as live previews: https://avaraui.com/view/invoice

**When to use it.** An editable invoice sheet in three designs: a clean default tray, an asymmetric split with a dark side panel and a modern geometric one. You hand it an `invoiceData` object and it owns the rest, including editing line items, printing and downloading the sheet.

**Gotchas:**

- All three are looks of the one `invoice` item: install it once and set `variant` from the index.
- The dates, parties, line items, totals and notes all come from the one `invoiceData` object, and totals are not recalculated.

### The 3 variants

1. **Default** (`default`): A soft white tray with the amount due up front, grey wells for the parties and a bank transfer card with a copy button.
   - Live: https://avaraui.com/view/invoice/default
   - Best for: a billing area or client portal that should feel calm and modern
   - Avoid if: you want a bold, graphic or heavily branded sheet
   - Traits: amount due first, soft wells, copy IBAN
   - Install: `npx shadcn@latest add @avara-ui/invoice`
   - Set these props: `{"variant":"default"}`
   - Docs: https://avaraui.com/docs/nextjs/invoice#default
2. **Asymmetric split** (`split`): A dark inset side panel holds the client, payment and contact details beside a wide light document.
   - Live: https://avaraui.com/view/invoice/split
   - Best for: an agency or studio that wants a confident, editorial invoice
   - Avoid if: you need a single plain column for narrow containers
   - Traits: dark side panel, payment method block, wide document column
   - Install: `npx shadcn@latest add @avara-ui/invoice`
   - Set these props: `{"variant":"split"}`
   - Docs: https://avaraui.com/docs/nextjs/invoice#asymmetric-split
3. **Modern geometric** (`geometric`): Soft shape tiles, an oversized title, an accent recipient pill and zebra rows under a rounded accent header.
   - Live: https://avaraui.com/view/invoice/geometric
   - Best for: a creative or brand-led business that wants personality in its invoices
   - Avoid if: your brand is strictly formal
   - Traits: shape tiles, large title, accent header bar
   - Install: `npx shadcn@latest add @avara-ui/invoice`
   - Set these props: `{"variant":"geometric"}`
   - Docs: https://avaraui.com/docs/nextjs/invoice#modern-geometric

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `invoiceData` | `InvoiceData` | Required | Dates, parties, line items, totals, notes, terms and contact details. |
| `onChange` | `(data: InvoiceData) => void` | None | Called with the whole invoice after each edit. Use it to save changes. |
| `variant` | `"default" \| "split" \| "geometric"` | `"default"` | The layout of the sheet. |
| `color` | `"primary" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| (string & {})` | `"primary"` | A preset name or a hex string. Colours the total bar, logo chip and accents. Unknown names fall back to "primary". |

## Works with other components

- [Table](https://avaraui.com/docs/reactjs/table) lists past invoices, with each row opening an `Invoice` for that record.
- [QR Code Generator](https://avaraui.com/docs/reactjs/qr-code-generator) makes a payment QR code to place beside the sheet.
- [Dialog](https://avaraui.com/docs/reactjs/dialog) can host an `Invoice` as a preview before the customer downloads or prints it.

## How do I switch the Invoice layout with the variant prop?

Pass `variant` as `"default"`, `"split"` or `"geometric"`; it defaults to `"default"`. The `invoiceData` type stays the same, but each layout reads different fields. For example, `split` shows `paymentMethod` and `tagline`, while `default` shows `billTo` with a copy button for the IBAN.

## Can I use my own brand colour on the Invoice?

Yes. The `color` prop accepts `"primary"`, `"indigo"`, `"rose"`, `"emerald"` or `"zinc"`, or any hex string starting with `#`. A hex value sets CSS variables on the root and picks readable text for it. Any other string falls back to `"primary"`.

## Does the Invoice calculate subtotal, tax and grand total?

No. `subtotal`, `tax`, `discount` and `grandTotal` are strings that `Invoice` displays as given, and editing a line item does not update them. Calculate the totals before you pass `invoiceData`, or edit those fields by hand in Edit mode.

## How do I print an Invoice or save it as a PDF?

Use the printer button in the toolbar. It copies the sheet and the page's styles into a hidden frame and prints that frame, so the docs page or app around the invoice never reaches the paper. In the print dialog choose Save as PDF. The toolbar, Copy button and edit controls are left out, and the sheet always prints in light mode.

## What does the Download button save?

It saves the sheet as `Invoice_<invoiceNumber>.html`: one self-contained file with the page's styles inlined, in light mode and without the controls. Open it in any browser, or print it to PDF from there. Styles served from another origin can't be read by the browser, so load your stylesheet from the same origin.

## How do I save edits made in the Invoice to my backend?

Pass `onChange`. It is called with the full `InvoiceData` after every edit and never on first render. `invoiceData` only seeds state, so keep your own copy of what `onChange` returns.

## Does the Invoice component work in Vite as well as Next.js?

Yes. `Invoice.tsx` has no `next/*` imports, so it runs in Vite and any other React app. It needs the `cn` helper from `@/lib/utils`, and `invoice-theme.ts`, `@/lib/animate` and the animated icons install alongside it. The file is marked `"use client"`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/invoice
