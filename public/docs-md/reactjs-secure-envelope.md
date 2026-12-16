---
title: "Shadcn Secure Envelope"
description: "Shadcn Secure Envelope. An envelope card component: a pass slides out on hover and lifts onto the cover on click, with a thumb notch."
url: https://avaraui.com/docs/nextjs/secure-envelope
---

# Shadcn Secure Envelope

An envelope sleeve with a pass that slides out and flips in 3D. Use one of five ready-made designs, or compose your own from the exported parts.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/envelope.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/envelope
```

### Event invitation built from the envelope parts

Build your own: the same sleeve, card and faces as the ready-made designs, assembled from the exported parts with your own content.

- `EnvelopeBack tone="fill"` paints the face with the envelope's fill colour. `paper` follows the theme, `dark` is the smart-card black.

```tsx
import {
  Envelope,
  EnvelopeBack,
  EnvelopeBadge,
  EnvelopeBand,
  EnvelopeBarcode,
  EnvelopeCard,
  EnvelopeEmblem,
  EnvelopeFront,
  EnvelopeLabel,
  EnvelopeLiveDot,
  EnvelopePerforation,
  EnvelopeSleeve,
  EnvelopeStatList,
  EnvelopeTitle,
} from "@/components/custom/blocks/EnvelopeBlock";
import { CalendarDaysIcon, MailCheckIcon } from "@/components/custom/ui/animated-icons";

export default function InviteExample() {
  return (
    <Envelope label="Product launch night">
      <EnvelopeSleeve tab="Invite">
        <EnvelopeBadge>You are invited</EnvelopeBadge>
        <EnvelopeEmblem>
          <MailCheckIcon className="size-[6em] text-[var(--se-ink)] opacity-50" />
        </EnvelopeEmblem>
        <EnvelopeTitle subtitle="Thursday, 7 pm · Rooftop terrace">Product launch night</EnvelopeTitle>
      </EnvelopeSleeve>
      <EnvelopeCard>
        <EnvelopeFront>
          <EnvelopeBand icon={<CalendarDaysIcon className="size-[1.6em]" />} aside="Admit 2">
            Event invitation
          </EnvelopeBand>
          <div className="flex min-h-0 flex-1 flex-col">
            <EnvelopeLabel>Guest of honour</EnvelopeLabel>
            <h3 className="mt-[0.2em] truncate text-[1.25em] font-semibold tracking-tight">
              Maya Okafor
            </h3>
            <EnvelopeStatList
              className="mt-[0.8em] bg-[#F7F7F6] dark:bg-background/50"
              items={[
                { label: "Date", value: "12 March" },
                { label: "Doors", value: "6:30 pm" },
                { label: "Dress", value: "Smart casual" },
              ]}
            />
            <EnvelopePerforation />
            <EnvelopeBarcode code="INV-2026-0312" className="mt-auto text-foreground" />
          </div>
        </EnvelopeFront>
        <EnvelopeBack tone="fill">
          <div className="flex h-full flex-col gap-[1em]">
            <EnvelopeLabel className="opacity-75">Please bring this card</EnvelopeLabel>
            <h3 className="text-balance text-[1.6em] font-semibold leading-tight tracking-tight">
              Show it at the door and skip the queue.
            </h3>
            <div className="mt-auto flex items-center gap-[0.7em] text-[0.72em] font-medium uppercase tracking-[0.12em] text-white/80">
              <EnvelopeLiveDot />
              Guest list confirmed
            </div>
          </div>
        </EnvelopeBack>
      </EnvelopeCard>
    </Envelope>
  );
}
```

## About Shadcn Secure Envelope

**What it is.** `Envelope` is a tinted sleeve with a double-sided card inside. Hover pulls the card out of the thumb scoop, a click slides it free and lands it on top, and it flips in 3D to its back. Five ready-made designs ship with it: `VoucherEnvelope`, `FolderEnvelope`, `SmartCardEnvelope`, `TrainTicketEnvelope` and `BoardingPassEnvelope`.

**How it is built.** `Envelope` owns the state machine, keyboard handling, caption and accent variables, and shares them with its parts through context (`useEnvelope()`). Each design is only those parts in a different order, so you can copy one and change it. CSS transforms drive the motion, so it needs no animation library. Everything is sized in `em` from the sleeve width, colours come from theme tokens and `color`, and `prefers-reduced-motion` skips the movement.

**When to use it.** Use it to reveal one pass: a ticket, a VIP pass, a dossier, a voucher or an invitation. It is a single hero object, about 320 px wide, not a list of cards.

## For AI agents

**When to use**

- One interactive pass that slides out of a sleeve and flips: a ticket, smart card, dossier, voucher or invitation

**When not to use**

- A stack of payment cards: use [Wallet](https://avaraui.com/docs/reactjs/wallet)
- Files or photos in a folder: use [Folder](https://avaraui.com/docs/reactjs/folder)

**Agent notes**

- Ask the user which design they want, then install only that item and pass its own fields as flat props: `voucher-envelope` (`VoucherEnvelope`), `folder-envelope` (`FolderEnvelope`), `smart-card-envelope` (`SmartCardEnvelope`), `train-ticket-envelope` (`TrainTicketEnvelope`) or `boarding-pass-envelope` (`BoardingPassEnvelope`). Each is a named export of `@/components/custom/blocks/<Design>EnvelopeBlock`. Every design installs `envelope` too
- For a new look, install `envelope` and compose `Envelope`, `EnvelopeSleeve` and `EnvelopeCard` with the content parts, imported from `@/components/custom/blocks/EnvelopeBlock`
- The old `secure-envelope` item and `SecureEnvelope` with `cardDesign` and `data` still work, but they install all five designs. Do not use them in new code

**Ask before you pick.** This page has 6 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 6 options as live previews: https://avaraui.com/view/secure-envelope

**When to use it.** An interactive sleeve with a double-sided card that slides out, lands on the sleeve and flips in 3D. Five ready-made designs: a classic voucher, a confidential dossier folder, a biometric smartcard, a rail ticket and a boarding pass.

**When to use something else:**

- [Wallet](https://avaraui.com/docs/reactjs/wallet): you need a stack of several payment cards, not one flipping pass.
- [Folder](https://avaraui.com/docs/reactjs/folder): you are showing files or photos in a folder, not a single pass.

**Gotchas:**

- Each design is its own item (`voucher-envelope`, `folder-envelope`, `smart-card-envelope`, `train-ticket-envelope`, `boarding-pass-envelope`): install only the one the user picks, and render its component. Every design also installs `envelope`. For a new look, install `envelope` alone and compose `Envelope` with its parts. The old `secure-envelope` item still works but installs all of them.
- `interactionMode` is how it moves, not a design: `step-flip` (the default) takes three clicks (slide out, flip, return) and `auto-flip` slides and flips on the first click.
- Each design takes its own flat props (for example `holderName` for the smartcard, `passengerName` for the ticket), so pass the fields for the design you picked. The old `SecureEnvelope` with `cardDesign` and `data` is deprecated.

### The 6 variants

1. **Confidential folder** (`confidential-folder`): A manila dossier folder with a CONFIDENTIAL stamp and a hot pink card that slides out of it.
   - Live: https://avaraui.com/view/secure-envelope/confidential-folder
   - Best for: a security dossier or classified-file reveal; a bold, playful hero moment
   - Avoid if: you want a serious payment or ticket look
   - Traits: manila folder, stamp badge, step-flip, slide-out card
   - Install: `npx shadcn@latest add @avara-ui/folder-envelope`
   - Docs: https://avaraui.com/docs/nextjs/secure-envelope#confidential-dossier-folder-with-a-stamped-slide-out-memo-card
2. **Biometric smartcard** (`smart-card`): An identity smartcard in an encrypted key-vault sleeve, with a chip, NFC glyph and clearance badge.
   - Live: https://avaraui.com/view/secure-envelope/smart-card
   - Best for: a VIP access pass or digital ID; a security or fintech product page
   - Avoid if: you want a lighthearted look
   - Traits: smartcard, chip and NFC glyph, clearance badge, step-flip
   - Install: `npx shadcn@latest add @avara-ui/smart-card-envelope`
   - Docs: https://avaraui.com/docs/nextjs/secure-envelope#biometric-smart-id-card-in-a-key-vault-sleeve
3. **Classic voucher** (`classic-voucher`): A reward voucher in a sleeve: the first click slides it out and flips it, the second returns it.
   - Live: https://avaraui.com/view/secure-envelope/classic-voucher
   - Best for: a reward or discount voucher; a membership offer
   - Avoid if: you need passenger or seat details
   - Traits: voucher, auto-flip, default design
   - Install: `npx shadcn@latest add @avara-ui/voucher-envelope`
   - Docs: https://avaraui.com/docs/nextjs/secure-envelope#reward-voucher-that-slides-out-and-flips-to-its-terms
4. **Rail ticket** (`train-ticket`): A high-speed rail ticket with passenger details, a vertical barcode and a tear-off stub.
   - Live: https://avaraui.com/view/secure-envelope/train-ticket
   - Best for: travel, event or transport ticketing; a booking confirmation
   - Avoid if: there is no route, seat or passenger to show
   - Traits: ticket, barcode, tear-off stub, step-flip
   - Install: `npx shadcn@latest add @avara-ui/train-ticket-envelope`
   - Docs: https://avaraui.com/docs/nextjs/secure-envelope#rail-ticket-with-route-seat-details-and-a-barcode-stub
5. **Boarding pass** (`boarding-pass`): A boarding pass with large origin and destination codes, flight details and a barcode stub.
   - Live: https://avaraui.com/view/secure-envelope/boarding-pass
   - Best for: airline or travel booking confirmations; a VIP lounge or priority-boarding pass
   - Avoid if: there is no route, flight or passenger to show
   - Traits: boarding pass, airport codes, barcode stub, step-flip
   - Install: `npx shadcn@latest add @avara-ui/boarding-pass-envelope`
   - Docs: https://avaraui.com/docs/nextjs/secure-envelope#airline-boarding-pass-with-route-codes-and-flight-details
6. **Build your own** (`custom`): An envelope assembled from the exported parts with your own content, such as an event invitation.
   - Live: https://avaraui.com/view/secure-envelope/custom
   - Best for: a pass or invitation none of the five designs fits
   - Avoid if: one of the five ready-made designs already matches
   - Traits: compose parts, own content, no preset fields
   - Install: `npx shadcn@latest add @avara-ui/envelope`
   - Docs: https://avaraui.com/docs/nextjs/secure-envelope#event-invitation-built-from-the-envelope-parts

## Props Reference

### Envelope

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | `undefined` (theme primary) | Accent for the sleeve, bands and filled card faces. A preset name (`"emerald"`, `"indigo"`, `"rose"`, `"lavender"`, `"zinc"`) or any CSS colour. |
| `fill` | `string` | `color` | Colour of faces with `tone="fill"`, when it should differ from the accent. |
| `sleeveTint` | `{ flap: number; plate: number }` | `{ flap: 8, plate: 16 }` | How many percent of the accent tint the front flap and the back plate. |
| `interactionMode` | `"step-flip" \| "auto-flip"` | `"step-flip"` | `step-flip` takes three clicks (open, flip, close). `auto-flip` opens and flips on the first click. |
| `initialPeek` | `number` | `38` | Pixels the card shows past the sleeve edge at rest. Capped at 14% of the sleeve width. |
| `hoverPeek` | `number` | `88` | Pixels it slides out on hover. Capped at 30% of the sleeve width. |
| `cardVariant` | `"adaptive" \| "ivory"` | `"adaptive"` | `adaptive` follows light and dark mode. `ivory` keeps warm cardstock in both. |
| `label` | `string` | `"Envelope"` | Accessible name. The caption (`Tap to open`) is added after it. |
| `defaultOpen` | `boolean` | `false` | Starts with the card already out on the sleeve. |
| `onOpenChange` | `(open: boolean) => void` | `undefined` | Called when the card starts to open or to go back in. |
| `className`, `sleeveClassName` | `string` | `undefined` | Extra classes for the outer button and for the sleeve box. |

### Parts

| Part | Props | What it is |
| --- | --- | --- |
| `EnvelopeSleeve` | `tab?` | The plate and the flap with the thumb scoop. `tab` adds a folder tab above it. |
| `EnvelopeBadge` | `children` | A pill at the top left of the sleeve. Nothing renders without children. |
| `EnvelopeEmblem` | `children` | Centred on the sleeve: a seal, a stamp or an icon. |
| `EnvelopeTitle` | `children`, `subtitle?` | Title and subtitle at the bottom left. The badge, emblem and title can come in any order. |
| `EnvelopeCard` | `className?` | The moving container. It reads the stage from `Envelope`. |
| `EnvelopeFront`, `EnvelopeBack` | `tone?`, `className?` | The two faces. `tone` is `"paper"` (default), `"fill"` or `"dark"`. |
| `EnvelopeBand` | `icon?`, `aside?`, `children` | The accent header across a ticket face. Put it first in the face. |
| `EnvelopeBarcode` | `code?`, `className?` | Bars in the current text colour with an optional code line. |
| `EnvelopeStat`, `EnvelopeStatList` | `label`, `value` / `items` | One label over a value, or rows of them in one well. |
| `EnvelopeStamp` | `note?`, `children` | A tilted rubber stamp. |
| `EnvelopePerforation`, `EnvelopeLabel`, `EnvelopeLiveDot` | none, `className?` | A notched tear line, a small uppercase caption and a pulsing status dot. |

`useEnvelope()` returns `stage`, `open`, `hovered`, `interactionMode` and `toggle()` for parts you write yourself.

### Ready-made designs

Each design takes the `Envelope` props above, plus `metrics?` (rows on the card back), `centerIcon?` (replaces the sleeve emblem) and `cardClassName?`. Every field is a flat string prop with sample copy as its default.

| Component | Fields |
| --- | --- |
| `VoucherEnvelope` | `sleeveTitle`, `sleeveSubtitle`, `frontBadge`, `frontSerial`, `frontTitle`, `frontSubtitle`, `frontStamp`, `stampSuffix`, `barcodeText`, `clearanceLevel`, `cardCategory`, `cardDate`, `cardTitle`, `statement`, `highlightQuote`, `authorText` |
| `FolderEnvelope` | `sleeveTitle`, `sleeveSubtitle`, `idNumber`, `tagline`, `subTagline`, `stampBadge`, `dossierNumber`, `cardTitle`, `cardSubtitle`, `statement`, `barcodeText` |
| `SmartCardEnvelope` | `sleeveTitle`, `sleeveSubtitle`, `holderName`, `roleTitle`, `department`, `authLevel`, `accessId`, `expiryDate`, `chipSerial`, `securityKey`, `hashSignature` |
| `TrainTicketEnvelope` | `sleeveTitle`, `sleeveSubtitle`, `ticketTitle`, `passengerName`, `routeText`, `date`, `departureTime`, `seatNumber`, `trainNumber`, `trainCompany`, `slogan`, `barcodeNumber`, `websiteUrl` |
| `BoardingPassEnvelope` | `sleeveTitle`, `sleeveSubtitle`, `ticketTitle`, `passengerName`, `flightRoute` (or `origin` and `destination`), `flightNumber`, `gate`, `boardingTime`, `seatNumber`, `cabinClass`, `airlineCompany`, `slogan`, `eticketNumber`, `barcodeNumber`, `websiteUrl` |

### Deprecated: SecureEnvelope

`SecureEnvelope` with `cardDesign` and a `data` object still works. It maps them, and the older field names (`cardBadge`, `pillar1Title`, `metric1Label` and so on), onto the designs above. It will be removed in a later release.

## Works with other components

- Use [Wallet](https://avaraui.com/docs/reactjs/wallet) instead when you need a pocket of several payment cards.
- Pair it with [Card](https://avaraui.com/docs/reactjs/card) for the static version of the same ticket in a list or an email.

## How do I choose a design, or make my own?

Render the component named for the design, such as `TrainTicketEnvelope`, and pass its fields as props. For a new look, compose `Envelope` with an `EnvelopeSleeve` and an `EnvelopeCard` holding an `EnvelopeFront` and an `EnvelopeBack`, as in the invitation example. Copy a design from the source if you want to start from one.

## What is the difference between step-flip and auto-flip?

`step-flip` (the default) takes three clicks: slide out, flip to the back, then return inside. `auto-flip` slides out and flips on the first click and returns inside on the second.

## How do I recolour the sleeve and card?

Pass `color` to `Envelope` or to a design, with a preset name or any CSS colour. It tints the sleeve, fills the ticket bands and the faces with `tone="fill"`. Use `fill` when the filled faces should differ from the accent, and `sleeveTint` to change how strongly the sleeve takes the colour.

## How do I change how far the card peeks out?

Set `initialPeek` for the resting distance and `hoverPeek` for the hover distance, both in pixels. They are capped at 14% and 30% of the sleeve width, so a small sleeve never shows the whole card.

## Can SecureEnvelope be used with a keyboard or on touch screens?

Yes. `Envelope` is a `role="button"` that Tab can focus. `Enter` and `Space` open, flip and close, and `Escape` closes it. A tap does the same as a click, and the hover peek is ignored for touch input.

## Will my existing SecureEnvelope code keep working?

Yes for now. `SecureEnvelope` and its `cardDesign` and `data` props are a thin wrapper over the new designs and keep the old field names. Move to the design components, because the wrapper is removed in a later release.

---

Live previews and every example: https://avaraui.com/docs/nextjs/secure-envelope
