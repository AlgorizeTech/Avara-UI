---
title: "Shadcn Wallet"
description: "Shadcn Wallet. Four wallet components: a pocket that fans three cards on hover, an Apple Wallet style card stack."
url: https://avaraui.com/docs/nextjs/wallet
---

# Shadcn Wallet

Four wallet components on one page: the original pocket `Wallet`, an Apple Wallet style `WalletStack`, a multi-currency `WalletBalance` and a savings wallet `WalletPots`. Each is its own install.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/wallet-pots.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/wallet-pots
```

## Wallet Pots: savings goals

Tap a pot to open it in a dialog, pick an amount and move money in or out. Each action pours a liquid button and ends on a success screen, and the last move can be undone.

- `amounts` sets the choices in the amount switch (default 10, 25, 50 and 100).

```tsx
import { WalletPots } from "@/components/custom/blocks/WalletPotsBlock";

export default function WalletPotsExample() {
  return <WalletPots />;
}
```

## About Shadcn Wallet

**What it is.** Four ways to show money in a wallet, each a separate component with its own props and data. `Wallet` is a pocket that fans three cards on hover and flips them in 3D (`cards: WalletCardItem[]`). `WalletStack` draws `cards: WalletStackCard[]` at real bank card size, overlapped like Apple Wallet, with a working Top up and Freeze and an activity list that scrolls after five rows. `WalletBalance` shows one balance per currency (`defaultAccounts: WalletAccount[]`) with a sliding switch, and Add, Send and Transfer dialogs that move the money and log it. `WalletPots` is a savings wallet: open a pot, move money in or out, fill, edit or close it, and undo.

**How it is built.** All four use theme tokens, the Tray surface and the animated icon set, and honour `prefers-reduced-motion`. `Wallet` moves its cards on a CSS spring; the other three use CSS transforms plus the shared pills and blur helpers from `@/lib/animate`, and none needs an animation library. `WalletBalance` and `WalletPots` open their forms in the [Dialog](https://avaraui.com/docs/reactjs/dialog) block, and all three share small parts (`WalletFace`, `WalletSwitch`, `WalletField` and the surface classes) from `ui-wallet-parts`.

**When to use it.** Use `Wallet` for a playful fintech showcase, `WalletStack` for a list of payment cards, `WalletBalance` for accounts in several currencies and `WalletPots` for savings goals or budgets. They install separately, so a project only receives the one it uses. For swipeable card decks, use [Card Stack](https://avaraui.com/docs/reactjs/card-stack).

## For AI agents

**When to use**

- Fintech cardholder showcases with hover/tap card fanning, 3D card flip, and masked balance toggle (`wallet`)
- A list of payment cards that opens one at a time with top-up and freeze actions (`wallet-stack`)
- Account balances per currency with quick money actions and recent activity (`wallet-balance`)
- Savings goals or budget pots where the user moves money in and out (`wallet-pots`)

**When not to use**

- Generic swipeable card decks — use [Card Stack](https://avaraui.com/docs/reactjs/card-stack)
- Checkout submit buttons — use [Action Button](https://avaraui.com/docs/reactjs/action-buttons) (`PaymentButton`)

**Agent notes**

- Ask the user which wallet look they want, then install only that item: `wallet`, `wallet-stack`, `wallet-balance` or `wallet-pots`. The last three also install `ui-wallet-parts`.
- `wallet`: named exports `Wallet`, `type WalletCardItem` from `@/components/custom/blocks/WalletBlock`. Pass `allowReveal` and `overallBalance` for the privacy eye toggle; pass custom `cards` to override card names, balances, and gradients
- `wallet-stack`: `WalletStack`, `type WalletStackCard` from `@/components/custom/blocks/WalletStackBlock`. Each card needs `id`, `name`, `balance` (a number), `last4`, `holder`, `expiry` and a `gradient` such as `from-zinc-700 to-black`; set `tone="dark"` on bright gradients. Cards use the real ID-1 ratio and scale with the container width
- `wallet-balance`: `WalletBalance`, `type WalletAccount` from `@/components/custom/blocks/WalletBalanceBlock`. Balances and transaction amounts are numbers in major units (transactions are signed). State is internal and starts from `defaultAccounts`; listen with `onTransaction`. It installs the `dialog` and `liquid-fill-button` items for its Add, Send and Transfer forms. With one account the switch is hidden and Transfer is disabled
- `wallet-pots`: `WalletPots`, `type WalletPot` from `@/components/custom/blocks/WalletPotsBlock`. State is internal and starts from `defaultPots` (`id`, `name`, `saved`, `goal`) and `defaultBalance`; listen with `onChange`. It installs the `dialog` and `liquid-fill-button` items for New pot, Edit and Close pot

## Props Reference

### Wallet

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cards` | `WalletCardItem[]` | `DEFAULT_WALLET_CARDS` | Array of cards with balances, names, chip states, and gradients. |
| `overallBalance` | `string` | `"$89,000.00"` | The total balance shown on the front face of the wallet. |
| `overallLabel` | `string` | `"Overall Balance"` | Subtitle text displayed underneath the overall balance. |
| `revealText` | `string` | `"Reveal balance"` | Label for the button when balance is concealed/masked. |
| `concealText` | `string` | `"Conceal balance"` | Label for the button when balance is revealed/visible. |
| `maskedBalance` | `string` | `"✱✱✱✱✱✱✱✱"` | Placeholder string rendered when balance is hidden. |
| `allowReveal` | `boolean` | `true` | Whether to show the Reveal/Conceal balance toggle button. |
| `defaultRevealed` | `boolean` | `false` | Initial visibility state of the balance (masked or unmasked). |
| `autoRevealOnHover` | `boolean` | `false` | Automatically unmask the balance when hovering over the wallet. |
| `walletColor` | `string` | `"var(--primary)"` | Base color or CSS variable. The sleeve and pocket wear a soft tint of it, with text in a deep shade of the same hue. |
| `hint` | `string` | `"Hover to view cards"` | Prompt shown above the closed wallet on pointer devices. Pass `""` to hide. |
| `touchHint` | `string` | `"Tap to view cards"` | The same prompt on touch screens, where the wallet opens on tap. |
| `openHint` | `string` | `"Click a card to view details"` | Prompt shown while the cards are out, on pointer devices. Pass `""` to hide. |
| `touchOpenHint` | `string` | `"Tap a card to view details"` | The open prompt on touch screens. |
| `className` | `string` | `undefined` | Optional wrapper container CSS classes. |

### WalletCardItem Object

| Property | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | Required | Card title or currency name (e.g., "Pounds", "Euros"). |
| `balance` | `string` | Required | Formatted balance amount (e.g., "€46,000.00"). |
| `currency` | `string` | `undefined` | Currency code (e.g., "GBP", "EUR", "USD"). |
| `tag` | `string` | `undefined` | Small pill tag in top right (e.g., "SAVINGS", "PRIMARY"). |
| `cardNumber` | `string` | `"•••• 4829"` | Masked card number displayed in the card footer. |
| `expiry` | `string` | `"12/29"` | Expiration date string (e.g., "08/29", "09/30"). |
| `issuer` | `string` | `"PINSTACK"` | Card issuer or network brand name. |
| `cvv` | `string` | `"832"` | CVV security code shown on the back-face signature strip. |
| `hasChip` | `boolean` | `false` | Renders the metallic golden EMV chip on the card face. |
| `gradientLight` | `string` | `undefined` | Tailwind gradient classes for Light Mode card background. |
| `gradientDark` | `string` | `undefined` | Tailwind gradient classes for Dark Mode card background. |
| `textColorLight` | `string` | `undefined` | Text color class for Light Mode (e.g., "text-amber-950"). |
| `textColorDark` | `string` | `undefined` | Text color class for Dark Mode (e.g., "text-white"). |
| `subtextColorLight` | `string` | `undefined` | Secondary text color class for Light Mode. |
| `subtextColorDark` | `string` | `undefined` | Secondary text color class for Dark Mode. |
| `backSignatureLabel` | `string` | `"AUTHORIZED SIGNATURE"` | Label inside the back-face white signature strip. |
| `backSubtitle` | `string` | `"GLOBAL SECURE ASSET CARD"` | Header text printed on the card back footer. |
| `backNotice` | `string` | `"NOT VALID UNLESS SIGNED..."` | Legal disclaimer text printed on the card back footer. |

### WalletStack

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cards` | `WalletStackCard[]` | `DEFAULT_STACK_CARDS` | The cards in stack order, last in front while closed. Each has `id`, `name`, `balance` (number), `last4`, `holder`, `expiry`, `gradient`, and optional `currency`, `tag`, `tone` and `activity`. |
| `defaultActiveId` | `string \| null` | `null` | The card that starts open. `null` starts closed. |
| `issuer` | `string` | `"PINSTACK"` | The wordmark printed top left on every card. |
| `topUpAmount` | `number` | `50` | How much one tap on Top up adds to the open card, in major units. |
| `onActiveChange` | `(id: string \| null) => void` | `undefined` | Called when a card opens or closes. |
| `onAction` | `(action: "top-up" \| "freeze", card) => void` | `undefined` | Called after Top up or Freeze. |
| `hint` | `string` | `"Tap a card to open it"` | Prompt under the closed stack. Pass `""` to hide. |
| `className` | `string` | `undefined` | Classes for the wrapper. |

### WalletBalance

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultAccounts` | `WalletAccount[]` | `DEFAULT_WALLET_ACCOUNTS` | The accounts to start with: `id`, `currency`, `balance` (number), optional `label` and `transactions` (signed `amount`). Balances change as money moves. |
| `defaultAccountId` | `string` | `first account` | The account that starts selected. |
| `defaultHidden` | `boolean` | `false` | Start with every amount masked. |
| `contacts` | `WalletContact[]` | `DEFAULT_WALLET_CONTACTS` | The people Send offers, as `id` and `name`. |
| `rates` | `Record<string, number>` | `DEFAULT_WALLET_RATES` | Units of each currency per 1 of one base, for example `USD: 1, EUR: 0.92`. Transfer converts with it. |
| `source` | `string` | `"your linked bank account"` | Where Add money takes the funds from, shown in the dialog. |
| `onTransaction` | `(event: WalletBalanceEvent) => void` | `undefined` | Called after an add, send or transfer, with a `type` and the accounts and amounts involved. |
| `onAccountChange` | `(account) => void` | `undefined` | Called when another currency is picked. |
| `className` | `string` | `undefined` | Classes for the card. |

### WalletPots

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultPots` | `WalletPot[]` | `DEFAULT_WALLET_POTS` | The pots to start with: `id`, `name`, `saved` and `goal`. |
| `defaultBalance` | `number` | `2480` | The money not yet in a pot. |
| `currency` | `string` | `"USD"` | ISO currency code used to format every amount. |
| `amounts` | `number[]` | `[10, 25, 50, 100]` | The amounts offered in the switch. |
| `onChange` | `(event: WalletPotsEvent) => void` | `undefined` | Called after a move, a new pot, an edit or a closed pot, with a `type`. An undo reports the reverse move. |
| `className` | `string` | `undefined` | Classes for the card. |

## Works with other components

- Pair `Wallet` with [Counter](https://avaraui.com/docs/reactjs/counter) balance metrics or [Action Button](https://avaraui.com/docs/reactjs/action-buttons) (`PaymentButton`) checkout triggers.
- Use [Card Stack](https://avaraui.com/docs/reactjs/card-stack) for a swipeable deck of generic cards instead of payment cards.
- Use [Progress](https://avaraui.com/docs/reactjs/progress) when you only need a goal bar without moving money.
- Use [Dialog](https://avaraui.com/docs/reactjs/dialog) to build your own confirm or form popups the way `WalletBalance` and `WalletPots` do.
- Use [Tabs](https://avaraui.com/docs/reactjs/tabs) for a panel under the currency switch when `WalletBalance` needs more than activity.

## How do I build a fintech card wallet UI in React?

Render `Wallet` and pass a `cards` array of `WalletCardItem` objects, each with a `name` and `balance`. The wallet shows three staggered cards in a pocket, lets users pull one out and flip it in 3D, and shows `overallBalance` on its face.

## Does Wallet work on touch devices without hover?

Yes. Tapping `Wallet` on touchscreens opens the staggered card fan, and tapping an individual card pulls it out and flips it in 3D. Prompts use `touchHint` and `touchOpenHint` on touch screens, and `hint` and `openHint` on pointer devices.

## How do I mask or reveal the balance?

`allowReveal` shows a Reveal and Conceal button and is `true` by default. Set `defaultRevealed` to start unmasked, or `autoRevealOnHover` to unmask while hovering. `maskedBalance` is the placeholder text, and `revealText` and `concealText` rename the button.

## How do I style each card and the wallet colour?

Each `WalletCardItem` takes `gradientLight` and `gradientDark` Tailwind gradient classes for the two themes, plus `hasChip`, `tag`, `currency`, `cardNumber`, `expiry`, `issuer` and `cvv`. `walletColor` tints the sleeve and pocket, and defaults to `var(--primary)`.

## When should I use Wallet instead of SecureEnvelope?

Use `Wallet` for several payment cards held in one pocket, with balances. Use [Secure Envelope](https://avaraui.com/docs/reactjs/secure-envelope) when you want one pass, ticket or voucher that slides out of a sleeve and flips. Pair `Wallet` with [Counter](https://avaraui.com/docs/reactjs/counter) for animated balances.

## Which wallet do I install?

Install `wallet` for the pocket with three fanned cards, `wallet-stack` for an Apple Wallet style stack, `wallet-balance` for balances per currency, and `wallet-pots` for savings goals. Each is its own registry item with its own props and data, and the last three add `ui-wallet-parts`.

## How do I close or change the open card in WalletStack?

Press Escape while focus is inside the stack, press Enter on the open card, or click another card's strip. Pass `defaultActiveId` to start with a card open and `onActiveChange` to follow it.

## Are the WalletStack cards the size of real cards?

Yes. Each card keeps the ISO ID-1 ratio of a bank card (85.6 by 53.98 mm) and the corner radius, chip, contactless mark, grouped number, holder and expiry sit where they do on a real card. They scale with the container width, up to 420 px.

## What does Top up do in WalletStack?

It adds `topUpAmount` (50 by default) to the open card, blurs the new balance in and puts a Top up row at the top of the activity. It is disabled while the card is frozen. Persist it yourself in `onAction`.

## What happens when a card has more than five activity rows?

The list shows five rows and scrolls inside the card, so the preview never grows taller. Top up scrolls it back to the new row. `WalletBalance` transactions and each `WalletPots` activity list behave the same way.

## How do the WalletBalance Add, Send and Transfer dialogs work?

Each opens a [Dialog](https://avaraui.com/docs/reactjs/dialog) that grows out of its button. Add takes an amount (quick chips up to 25,000), Send needs a recipient from `contacts` and an amount no higher than the balance, and Transfer converts into another of your accounts using `rates`. Errors show under the field with `role="alert"`, and a successful submit updates the balance and adds the transaction at the top of the list. `onTransaction` reports each one.

## How does the WalletBalance currency switch work?

It is a `radiogroup`: click an option or use the arrow keys, and one pill glides to it in 700 ms. The balance and the transactions blur to the new account. With a single account the switch is not rendered, and the eye button masks every amount.

## What can I do with a pot in WalletPots?

Click a pot to open its dialog. Pick an amount (arrow keys work) and press Add or Take out, press Fill goal to top it up to its target, Edit to rename it or change the goal, or Close pot to return its money to the available balance. New pot creates one, optionally funded from the balance. Undo reverses the last move, and `onChange` reports every change.

---

Live previews and every example: https://avaraui.com/docs/nextjs/wallet
