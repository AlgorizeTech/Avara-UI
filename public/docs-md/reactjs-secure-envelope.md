---
title: "Shadcn Secure Envelope"
description: "Shadcn Secure Envelope. An envelope card component: a pass slides out on hover and lifts onto the cover on click, with a thumb notch."
url: https://avaraui.com/docs/nextjs/secure-envelope
---

# Shadcn Secure Envelope

An interactive envelope sleeve and 3D-flipping pass (`SecureEnvelope`) with `confidential-folder`, `smart-card`, and `train-ticket` designs in `step-flip` or `auto-flip` modes.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/secure-envelope.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/secure-envelope
```

## Voucher

A reward voucher in a tinted sleeve. One click slides the card out and flips it to its terms; the next click puts it back.

- `interactionMode="auto-flip"` runs the slide-out and the 180° flip on the first click, so the voucher is always read in one go.

```tsx
import { SecureEnvelope } from "@/components/custom/blocks/SecureEnvelopeBlock";

export default function VoucherExample() {
  return (
    <SecureEnvelope
      interactionMode="auto-flip"
      data={{
        sleeveTitle: "Designed to endure",
        sleeveSubtitle: "Crafted for those who value timeless clarity.",
        frontTitle: "Exclusive Access",
        frontSubtitle: "Limited edition membership and premium reward voucher.",
        highlightQuote: "Unlock 50% off on all annual pro plans.",
      }}
    />
  );
}
```

## Confidential folder

A manila dossier folder stamped CONFIDENTIAL, with a hot pink card that slides out of it.

- `cardDesign="confidential-folder"` is the manila folder with its tab and red stamp. `color` repaints the card, not the folder.

```tsx
import { SecureEnvelope } from "@/components/custom/blocks/SecureEnvelopeBlock";

export default function ConfidentialFolderExample() {
  return (
    <SecureEnvelope
      cardDesign="confidential-folder"
      data={{
        idNumber: "ID · 0042",
        tagline: "STAY\nHUNGRY",
        subTagline: "STAY FOOLISH · CLASSIFIED",
        stampBadge: "CONFIDENTIAL",
        dossierNumber: "DOSSIER // SEC-0042",
      }}
    />
  );
}
```

## Smart card

A biometric identity card in a key-vault sleeve, with a chip, NFC glyph and clearance badge. The back carries the signature strip and key.

- `cardDesign="smart-card"` is the dark smart card. Three clicks: open, flip to the signature side, close.

```tsx
import { SecureEnvelope } from "@/components/custom/blocks/SecureEnvelopeBlock";

export default function SmartCardExample() {
  return (
    <SecureEnvelope
      cardDesign="smart-card"
      data={{
        holderName: "Dr. Kaelen Vance",
        roleTitle: "CHIEF ARCHITECT",
        authLevel: "LEVEL 09 // OMNI",
      }}
    />
  );
}
```

## Train ticket

A rail ticket with passenger, route and seat wells and a tear-off barcode stub. The back is the operator's face.

- `cardDesign="train-ticket"` is the ticket layout, with the route split into origin and destination.

```tsx
import { SecureEnvelope } from "@/components/custom/blocks/SecureEnvelopeBlock";

export default function TrainTicketExample() {
  return (
    <SecureEnvelope
      cardDesign="train-ticket"
      data={{
        passengerName: "Barbara M. Sandoval",
        routeText: "ZÜRICH HB - PARIS-EST",
        seatNumber: "18A",
        trainNumber: "6",
      }}
    />
  );
}
```

## Boarding pass

A boarding pass with large origin and destination codes, flight details and a stub. The back lists lounge, tier and baggage.

- `cardDesign="boarding-pass"` reads `flightRoute` and splits it into the two big airport codes.

```tsx
import { SecureEnvelope } from "@/components/custom/blocks/SecureEnvelopeBlock";

export default function BoardingPassExample() {
  return (
    <SecureEnvelope
      cardDesign="boarding-pass"
      data={{
        passengerName: "Alexander V. Wright",
        flightRoute: "JFK ➔ LHR",
        flightNumber: "SA-892",
        gate: "G-14",
        seatNumber: "02K",
      }}
    />
  );
}
```

## About Shadcn Secure Envelope

**What it is.** `SecureEnvelope` is a tinted sleeve with a double-sided card inside. Hover pulls the card out of the thumb scoop, a click slides it free and lands it on top, and it flips in 3D to its back. Five designs: voucher, confidential folder, smart card, train ticket and boarding pass.

**How it is built.** One state machine drives the card with CSS transforms, so it needs no animation library. Sleeve and card are sized in `em` from the sleeve width, so the whole piece scales down together. Colours come from the theme tokens and the `color` prop, icons are the animated Lucide set, and `prefers-reduced-motion` skips the movement.

**When to use it.** Use it to reveal one pass: a ticket, a VIP pass, a dossier or a voucher. It is a single hero object, about 320 px wide, not a list of cards.

## For AI agents

**When to use**

- One interactive pass that slides out of a sleeve and flips: a ticket, smart card, dossier or voucher

**When not to use**

- A stack of payment cards: use [Wallet](https://avaraui.com/docs/reactjs/wallet)
- Files or photos in a folder: use [Folder](https://avaraui.com/docs/reactjs/folder)

**Agent notes**

- Import `SecureEnvelope` and `type SecureEnvelopeData` from `@/components/custom/blocks/SecureEnvelopeBlock`
- Set `cardDesign` to `"classified"` (default), `"confidential-folder"`, `"smart-card"`, `"train-ticket"` or `"boarding-pass"`, and pass the matching fields in `data`. Ask the user which design they want

**Ask before you pick.** This page has 5 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 5 options as live previews: https://avaraui.com/view/secure-envelope

**When to use it.** An interactive sleeve with a double-sided card that slides out, lands on the sleeve and flips in 3D. Five designs: a classic voucher, a confidential dossier folder, a biometric smartcard, a rail ticket and a boarding pass.

**When to use something else:**

- [Wallet](https://avaraui.com/docs/reactjs/wallet): you need a stack of several payment cards, not one flipping pass.
- [Folder](https://avaraui.com/docs/reactjs/folder): you are showing files or photos in a folder, not a single pass.

**Gotchas:**

- All five are the one `secure-envelope` item: install it once and set `cardDesign` from the index.
- `interactionMode` is how it moves, not a design: `step-flip` (the default) takes three clicks (slide out, flip, return) and `auto-flip` slides and flips on the first click.
- Each design reads its own fields from `data` (for example `holderName` for the smartcard, `passengerName` for the ticket), so pass the fields for the design you picked.

### The 5 variants

1. **Confidential folder** (`confidential-folder`): A manila dossier folder with a CONFIDENTIAL stamp and a hot pink card that slides out of it.
   - Live: https://avaraui.com/view/secure-envelope/confidential-folder
   - Best for: a security dossier or classified-file reveal; a bold, playful hero moment
   - Avoid if: you want a serious payment or ticket look
   - Traits: manila folder, stamp badge, step-flip, slide-out card
   - Install: `npx shadcn@latest add @avara-ui/secure-envelope`
   - Set these props: `{"cardDesign":"confidential-folder"}`
   - Docs: https://avaraui.com/docs/nextjs/secure-envelope#confidential-folder
2. **Biometric smartcard** (`smart-card`): An identity smartcard in an encrypted key-vault sleeve, with a chip, NFC glyph and clearance badge.
   - Live: https://avaraui.com/view/secure-envelope/smart-card
   - Best for: a VIP access pass or digital ID; a security or fintech product page
   - Avoid if: you want a lighthearted look
   - Traits: smartcard, chip and NFC glyph, clearance badge, step-flip
   - Install: `npx shadcn@latest add @avara-ui/secure-envelope`
   - Set these props: `{"cardDesign":"smart-card"}`
   - Docs: https://avaraui.com/docs/nextjs/secure-envelope#smart-card
3. **Classic voucher** (`classic-voucher`): A reward voucher in a sleeve: the first click slides it out and flips it, the second returns it.
   - Live: https://avaraui.com/view/secure-envelope/classic-voucher
   - Best for: a reward or discount voucher; a membership offer
   - Avoid if: you need passenger or seat details
   - Traits: voucher, auto-flip, default design
   - Install: `npx shadcn@latest add @avara-ui/secure-envelope`
   - Docs: https://avaraui.com/docs/nextjs/secure-envelope#voucher
4. **Rail ticket** (`train-ticket`): A high-speed rail ticket with passenger details, a vertical barcode and a tear-off stub.
   - Live: https://avaraui.com/view/secure-envelope/train-ticket
   - Best for: travel, event or transport ticketing; a booking confirmation
   - Avoid if: there is no route, seat or passenger to show
   - Traits: ticket, barcode, tear-off stub, step-flip
   - Install: `npx shadcn@latest add @avara-ui/secure-envelope`
   - Set these props: `{"cardDesign":"train-ticket"}`
   - Docs: https://avaraui.com/docs/nextjs/secure-envelope#train-ticket
5. **Boarding pass** (`boarding-pass`): A boarding pass with large origin and destination codes, flight details and a barcode stub.
   - Live: https://avaraui.com/view/secure-envelope/boarding-pass
   - Best for: airline or travel booking confirmations; a VIP lounge or priority-boarding pass
   - Avoid if: there is no route, flight or passenger to show
   - Traits: boarding pass, airport codes, barcode stub, step-flip
   - Install: `npx shadcn@latest add @avara-ui/secure-envelope`
   - Set these props: `{"cardDesign":"boarding-pass"}`
   - Docs: https://avaraui.com/docs/nextjs/secure-envelope#boarding-pass

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cardDesign` | `"classified" \| "confidential-folder" \| "smart-card" \| "train-ticket" \| "boarding-pass"` | `"classified"` | Which sleeve and card to draw. `"classified"` is the voucher. |
| `interactionMode` | `"step-flip" \| "auto-flip"` | `"step-flip"` | `step-flip` takes three clicks (open, flip, close). `auto-flip` opens and flips on the first click. |
| `data` | `SecureEnvelopeData \| SecureEnvelopeData[]` | `undefined` | The text on the sleeve and card. Fields you leave out use sample copy. An array uses its first item. The same fields also work as flat props. |
| `color` | `string` | `undefined` (theme primary) | Accent for the sleeve, headers and filled card backs. A preset name (`"emerald"`, `"indigo"`, `"rose"`, `"lavender"`, `"zinc"`) or any CSS colour. `folderColor` is an alias. |
| `initialPeek` | `number` | `38` | Pixels the card shows past the sleeve edge at rest. Capped at 14% of the sleeve width. |
| `hoverPeek` | `number` | `88` | Pixels it slides out on hover. Capped at 30% of the sleeve width. |
| `cardVariant` | `"adaptive" \| "ivory"` | `"adaptive"` | `adaptive` follows light and dark mode. `ivory` keeps warm cardstock in both. |
| `centerIcon` | `ReactNode` | `undefined` | Replaces the emblem on the sleeve. |
| `defaultOpen` | `boolean` | `false` | Starts with the card already out on the sleeve. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Called when the card starts to open or to go back in. |
| `sleeveClassName`, `cardClassName` | `string` | `undefined` | Extra classes for the sleeve box and the card. |

### Data fields by design

| Design | Fields |
| --- | --- |
| All | `sleeveTitle`, `sleeveSubtitle` |
| `classified` | `frontBadge`, `frontSerial`, `frontTitle`, `frontSubtitle`, `frontStamp`, `stampSuffix`, `barcodeText`, `clearanceLevel`, `cardCategory`, `cardDate`, `cardTitle`, `statement`, `highlightQuote`, `authorText`, `metrics` |
| `confidential-folder` | `idNumber`, `tagline`, `subTagline`, `stampBadge`, `dossierNumber`, `cardTitle`, `cardSubtitle`, `statement`, `barcodeText`, `metrics` |
| `smart-card` | `holderName`, `roleTitle`, `department`, `authLevel`, `accessId`, `expiryDate`, `chipSerial`, `securityKey`, `hashSignature` |
| `train-ticket` | `ticketTitle`, `passengerName`, `routeText`, `date`, `departureTime`, `seatNumber`, `trainNumber`, `trainCompany`, `slogan`, `barcodeNumber`, `websiteUrl` |
| `boarding-pass` | `ticketTitle`, `passengerName`, `flightRoute` (or `origin` and `destination`), `flightNumber`, `gate`, `boardingTime`, `seatNumber`, `cabinClass`, `airlineCompany`, `slogan`, `eticketNumber`, `websiteUrl` |

## Works with other components

- Use [Wallet](https://avaraui.com/docs/reactjs/wallet) instead when you need a pocket of several payment cards.
- Pair it with [Card](https://avaraui.com/docs/reactjs/card) for the static version of the same ticket in a list or an email.

## How do I choose the card design in SecureEnvelope?

Set `cardDesign` to `"confidential-folder"`, `"smart-card"`, `"train-ticket"` or `"boarding-pass"`. Leaving it out gives the voucher (`"classified"`). Each design reads its own fields from `data`, so pass the fields in the table above for the design you picked.

## What is the difference between step-flip and auto-flip?

`step-flip` (the default) takes three clicks: slide out, flip to the back, then return inside. `auto-flip` slides out and flips on the first click and returns inside on the second.

## How do I recolour the sleeve and card?

Pass `color` with a preset name or any CSS colour. It tints the sleeve, fills the ticket headers and the filled card backs, and the on-colour text switches between light and dark for contrast. The folder stays manila and only its card takes the colour.

## How do I change how far the card peeks out?

Set `initialPeek` for the resting distance and `hoverPeek` for the hover distance, both in pixels. They are capped at 14% and 30% of the sleeve width, so a small sleeve never shows the whole card.

## Can SecureEnvelope be used with a keyboard or on touch screens?

Yes. The sleeve is a `role="button"` that Tab can focus. `Enter` and `Space` open, flip and close, and `Escape` closes it. A tap does the same as a click, and the hover peek is ignored for touch input.

---

Live previews and every example: https://avaraui.com/docs/nextjs/secure-envelope
