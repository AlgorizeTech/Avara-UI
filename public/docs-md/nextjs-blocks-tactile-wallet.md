---
title: "Shadcn Tactile Wallet"
description: "Shadcn Tactile Wallet. A soft neumorphic-frosted balance wallet block with a recessed balance well, floating quick-send contact avatars."
url: https://avaraui.com/docs/nextjs/blocks/tactile-wallet
---

# Shadcn Tactile Wallet

A soft neumorphic-frosted balance wallet block with a recessed balance well, floating quick-send contact avatars, recent transaction card, and glossy action dock.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/tactile-wallet.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/tactile-wallet
```

## Tactile Wallet: soft balance card

Click contact avatars to select a recipient, toggle View all to expand recent transactions, or tap Receive / Send to update the balance live.

- `balance=52002.5` initial USD balance formatted with tabular numerals.
- `themeColor` overrides the glossy Send pill button fill.

```tsx
"use client";

import React from "react";
import { TactileWallet } from "@/components/custom/blocks/TactileWalletBlock";

export default function TactileWalletExample() {
  return <TactileWallet />;
}
```

## About Shadcn Tactile Wallet

**What it is.** **Shadcn Tactile Wallet** (`TactileWallet`) is a soft, squircle-framed balance card featuring layered off-white wells, five pastel contact avatars bridging the balance and transaction panels, and tactile circular/pill action buttons.

**How it is built.** Pure React + Tailwind CSS with self-contained SVG contact illustrations and interactive state for selecting contacts, toggling account info, expanding transactions, and simulating Receive (`+$250`) and Send (`-$60`) actions.

**When to use it.** Use it for fintech landing previews, consumer wallet dashboards, or interactive payment UI showcases.

## For AI agents

**When to use**

- A soft tactile balance card with quick-send contact avatars and a recent transaction row
- A fintech hero widget or payment showcase block

**When not to use**

- Multi-account enterprise treasury tables or full ledger pages
- Multi-currency exchange rate charts

**Agent notes**

- Import `TactileWallet`, `DEFAULT_WALLET_CONTACTS`, and `DEFAULT_WALLET_TRANSACTIONS` from `@/components/custom/blocks/TactileWalletBlock`.
- Works zero-config with `<TactileWallet />` and adapts cleanly to light and dark modes.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `ownerName` | `string` | `"Ana"` | Account holder name displayed at top-left. |
| `balance` | `number` | `52002.5` | Initial balance formatted in USD. |
| `contacts` | `WalletContact[]` | `DEFAULT_WALLET_CONTACTS` | Five quick-send contact avatars. |
| `transactions` | `WalletTransaction[]` | `DEFAULT_WALLET_TRANSACTIONS` | Transaction history items. |
| `themeColor` | `string` | `undefined` | Optional fill override for the Send button. |
| `className` | `string` | `undefined` | Additional classes for the outer section container. |

---

Live previews and every example: https://avaraui.com/docs/nextjs/blocks/tactile-wallet
