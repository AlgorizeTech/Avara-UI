---
title: "Action Button"
description: "Animated action buttons: slide to confirm, hold to delete, star, add to cart, waitlist and payment. Free shadcn/ui component with GSAP and Motion builds."
url: https://avaraui.com/docs/nextjs/action-buttons
---

# Action Button

Animated action buttons: slide to confirm, hold to delete, star, add to cart, waitlist and payment.

<ExampleShowcase minHeight={260}
headingLevel={2}
name="action-buttons"
colorControl
columns={1}
installation={<>Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/interactive-button.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/interactive-button
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/interactive-button-motion.json
```Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/hold-to-confirm.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/hold-to-confirm
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/hold-to-confirm-motion.json
```</>}
examples={[
{
title: "Download & Delete",
description: "A download button with a live progress sweep, beside a press-and-hold delete with a hinged trash lid and linear fill.",
propNotes: [
{ lead: "Interactive Download", prop: "InteractiveButton", value: "action(progress)", effect: "sweeps horizontal progress fill with live percentage or indeterminate creep." },
{ lead: "Hold to Confirm", prop: "HoldToConfirm", value: "holdDuration", effect: "lifts trash lid `-34deg` and fills background over hold duration; shows `Keep holding` on early tap." },
],
props: { group: "download-delete" },
usage: usageDownload,
code: extractMotionCode("src/components/custom/blocks/InteractiveButtonBlock.tsx"),
},
]}
/>

<ExampleShowcase minHeight={260}
headingLevel={2}
name="action-buttons"
colorControl
columns={1}
installation={<>Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/split-button.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/split-button
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/split-button-motion.json
```Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/add-to-cart-button.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/add-to-cart-button
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/add-to-cart-button-motion.json
```</>}
examples={[
{
title: "Deploy & Cart",
description: "A split deploy button with an animated mode menu, and an add-to-cart button that drops a parcel into the basket and becomes a quantity stepper.",
propNotes: [
{ lead: "Split Button", prop: "SplitButton", value: "options, onAction", effect: "primary action button paired with an animated dropdown menu for switching modes." },
{ lead: "Add to Cart", prop: "AddToCart", value: "price, max", effect: "drops a parcel into the dipping basket and morphs into a rolling quantity stepper." },
],
props: { group: "deploy-cart" },
usage: usageDeploy,
code: extractMotionCode("src/components/custom/blocks/SplitButtonBlock.tsx"),
},
]}
/>

<ExampleShowcase minHeight={260}
headingLevel={2}
name="action-buttons"
colorControl
columns={1}
installation={<>Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/async-button.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/async-button
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/async-button-motion.json
```Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/payment-button.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/payment-button
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/payment-button-motion.json
```</>}
examples={[
{
title: "Save Changes & Pay",
description: "An async save button with a delayed spinner and checkmark, and a checkout button that moves through processing to paid.",
propNotes: [
{ lead: "Async Button", prop: "AsyncButton", value: "action()", effect: "delays spinner by `loadingDelay` (200ms) and morphs to checkmark on resolve." },
{ lead: "Payment Button", prop: "PaymentButton", value: "amount, action", effect: "transitions through idle → processing → paid (or shakes on failed)." },
],
props: { group: "save-pay" },
usage: usageSave,
code: extractMotionCode("src/components/custom/blocks/AsyncButtonBlock.tsx"),
},
]}
/>

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/liquid-fill-button.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/liquid-fill-button
```

## Liquid Fill

Success and delete buttons that show a spinner, then pour liquid into the button with a jar-like bounce and a drawn check. Installed on its own as the Liquid Fill Button.

- Liquid Fill Button `LiquidFillButton=tone="success" | "destructive", action` holds a spinner until `action` settles, then pours green or deep red liquid and shows `doneText`.

```tsx
import { LiquidFillButton } from "@/components/custom/blocks/LiquidFillButton";

export default function Demo() {
  return (
    <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6">
      <LiquidFillButton
        action={() => new Promise((r) => setTimeout(r, 1400))}
        loadingText="Saving…"
        doneText="Saved"
        resetAfter={1800}
      >
        Save changes
      </LiquidFillButton>

      <LiquidFillButton
        tone="destructive"
        action={() => new Promise((r) => setTimeout(r, 1400))}
        loadingText="Deleting…"
        doneText="Project deleted"
        resetAfter={1800}
      >
        Delete project
      </LiquidFillButton>
    </div>
  );
}
```

## About Action Buttons

**What it is.** Ten stateful buttons for the moments a plain button can't carry: confirming a risky action, saving, paying, joining a waitlist, adding to a cart. Each is its own install, so you take only the one you use. Each runs the promise you pass as `action` and moves through idle, pending, done and failed states on its own.

**How it is built.** CSS handles the fixed-value motion and GSAP handles the pointer, drag and physics effects. A Motion build of each ships on Motion instead. Colours come from your theme tokens, and the animation reads `prefers-reduced-motion`.

**When to use it.** Reach for these when an action takes time, can fail or can't be undone. For a button that only navigates, a plain shadcn button is enough.

## For AI agents

**When to use**

- Hold-to-delete, slide-to-deploy and other confirm-before-you-act flows
- Buttons that run an async call and need pending, success and error states
- Commerce actions: add to cart with a quantity stepper, pay, join a waitlist

**When not to use**

- A plain submit or link: use the glowing-border [Button](https://avaraui.com/docs/reactjs/button)
- A confirmation that needs a full explanation: use [Dialog](https://avaraui.com/docs/reactjs/dialog)

**Agent notes**

- Ask which button the user wants, then install only that item: `async-button`, `waitlist-button`, `hold-to-confirm`, `star-button`, `follow-button`, `split-button`, `add-to-cart-button`, `payment-button`, `interactive-button` or `slide-to-confirm`. The old `action-buttons` item still works but installs all ten.
- Import from the item's file, for example `import { SlideToConfirm } from "@/components/custom/blocks/SlideToConfirmBlock"`; there is no default export. The files are `AsyncButtonBlock`, `WaitlistButtonBlock`, `HoldToConfirmBlock`, `StarButtonBlock`, `FollowButtonBlock`, `SplitButtonBlock`, `AddToCartButtonBlock` (exports `AddToCart`), `PaymentButtonBlock`, `InteractiveButtonBlock` and `SlideToConfirmBlock`.
- `action` must return a promise. On the confirm, hold, waitlist and payment buttons a rejected promise shows the failed state, so don't swallow errors inside it.
- `SlideToConfirm`, `HoldToConfirm` and `PaymentButton` stay on their done state until you set `resetAfter` (milliseconds). `AsyncButton` and `InteractiveButton` use `successDuration` instead.
- Install the GSAP build (for example `slide-to-confirm`) or its Motion build (`slide-to-confirm-motion`), not both.

**Ask before you pick.** This page has 11 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 11 options as live previews: https://avaraui.com/view/action-buttons

**When to use it.** Stateful buttons for the moments a plain button cannot carry: confirming a risky action, saving, paying, joining a waitlist, following, adding to a cart.

**When to use something else:**

- [Button](https://avaraui.com/docs/reactjs/button): for a plain submit or link with no pending and done states.

**Gotchas:**

- Each button is its own item: install only the one the user picks. The old `action-buttons` item still works but installs all ten.
- `action` must return a promise. A rejected promise shows the failed state on the confirm, hold, waitlist and payment buttons, so do not swallow errors inside it.
- `slide-to-confirm`, `hold-to-confirm` and `payment-button` stay on their done state until `resetAfter` (ms) is set.

### The 11 variants

1. **Slide to confirm** (`slide-to-confirm`): A draggable track: drag the thumb past 90% to run a risky action, with pending, done and error labels.
   - Live: https://avaraui.com/view/action-buttons/slide-to-confirm
   - Best for: a deploy, publish or send that must not trigger by accident
   - Avoid if: the action is harmless and one tap is enough
   - Traits: drag gesture, keyboard accessible, pending, done and error labels
   - Install: `npx shadcn@latest add @avara-ui/slide-to-confirm`
   - Docs: https://avaraui.com/docs/nextjs/action-buttons#slide-to-deploy
2. **Hold to confirm** (`hold-to-confirm`): A press-and-hold button with a hinged trash lid and a linear fill; releasing early asks to keep holding.
   - Live: https://avaraui.com/view/action-buttons/hold-to-confirm
   - Best for: a delete or reset that should take a deliberate, sustained press
   - Avoid if: the confirmation needs a written explanation, which a dialog shows better
   - Traits: press and hold, fill progress, destructive
   - Install: `npx shadcn@latest add @avara-ui/hold-to-confirm`
   - Docs: https://avaraui.com/docs/nextjs/action-buttons#hold-to-confirm
3. **Async button** (`async-button`): A button that runs an async call: a spinner after a short delay, then a checkmark, then back to idle.
   - Live: https://avaraui.com/view/action-buttons/async-button
   - Best for: save, submit and refresh buttons
   - Avoid if: you need progress shown, or the confirm-before-you-act feel
   - Traits: spinner delay, checkmark, any async action
   - Install: `npx shadcn@latest add @avara-ui/async-button`
   - Docs: https://avaraui.com/docs/nextjs/action-buttons#save-changes-pay
4. **Payment button** (`payment-button`): A checkout button that moves idle, processing, paid, and shakes into a failed state if the payment is rejected.
   - Live: https://avaraui.com/view/action-buttons/payment-button
   - Best for: a pay or purchase action that shows the amount
   - Avoid if: the action is not a payment, since the copy is about paying
   - Traits: amount shown, processing and paid states, failed shake
   - Install: `npx shadcn@latest add @avara-ui/payment-button`
   - Docs: https://avaraui.com/docs/nextjs/action-buttons#payment-button
5. **Interactive button** (`interactive-button`): A download-style button with a live percentage sweep, or an indeterminate creep when no progress is reported.
   - Live: https://avaraui.com/view/action-buttons/interactive-button
   - Best for: a download, export or upload that can report progress
   - Avoid if: the action has no duration worth showing
   - Traits: progress fill, live percentage, success state
   - Install: `npx shadcn@latest add @avara-ui/interactive-button`
   - Docs: https://avaraui.com/docs/nextjs/action-buttons#download-delete
6. **Waitlist button** (`waitlist-button`): A button that grows into an inline email form and rolls the returned queue position in an odometer.
   - Live: https://avaraui.com/view/action-buttons/waitlist-button
   - Best for: joining a waitlist or newsletter without opening a modal
   - Avoid if: you need more than one field
   - Traits: inline email form, queue position odometer, validation
   - Install: `npx shadcn@latest add @avara-ui/waitlist-button`
   - Docs: https://avaraui.com/docs/nextjs/action-buttons#join-waitlist
7. **Star button** (`star-button`): A split counter button with a spring star or upvote icon and an odometer count, or a live GitHub star count.
   - Live: https://avaraui.com/view/action-buttons/star-button
   - Best for: stars, likes and upvotes, including a repo star count
   - Avoid if: you need a plain on and off toggle with no count
   - Traits: counter, star or upvote icon, GitHub repo count
   - Install: `npx shadcn@latest add @avara-ui/star-button`
   - Docs: https://avaraui.com/docs/nextjs/action-buttons#star-upvote
8. **Follow button** (`follow-button`): A follow button whose icon morphs between follow and following, with an Unfollow label on hover.
   - Live: https://avaraui.com/view/action-buttons/follow-button
   - Best for: profile cards and people lists
   - Avoid if: the toggle is not about following a person or page
   - Traits: icon morph, hover unfollow, controlled or uncontrolled
   - Install: `npx shadcn@latest add @avara-ui/follow-button`
   - Docs: https://avaraui.com/docs/nextjs/action-buttons#follow-button
9. **Split button** (`split-button`): A primary action joined to an animated menu of modes, such as deploy targets.
   - Live: https://avaraui.com/view/action-buttons/split-button
   - Best for: one action with a few modes, like deploy to preview or production
   - Avoid if: there is only one mode
   - Traits: primary action plus menu, option descriptions and icons, promise-aware
   - Install: `npx shadcn@latest add @avara-ui/split-button`
   - Docs: https://avaraui.com/docs/nextjs/action-buttons#deploy-cart
10. **Add to cart button** (`add-to-cart-button`): An add-to-cart button that drops a parcel into a basket, then becomes a rolling quantity stepper.
   - Live: https://avaraui.com/view/action-buttons/add-to-cart-button
   - Best for: product cards and listings
   - Avoid if: you only need a link to the product page
   - Traits: basket animation, quantity stepper, price on the button
   - Install: `npx shadcn@latest add @avara-ui/add-to-cart-button`
   - Docs: https://avaraui.com/docs/nextjs/action-buttons#add-to-cart
11. **Liquid fill button** (`liquid-fill-button`): Success and delete buttons that hold a spinner, then pour liquid into the button with a drawn check.
   - Live: https://avaraui.com/view/action-buttons/liquid-fill-button
   - Best for: a save or delete that should end with a satisfying confirmation
   - Avoid if: you want the plain spinner and checkmark (use the async button)
   - Traits: liquid pour, success and destructive tones, own item
   - Install: `npx shadcn@latest add @avara-ui/liquid-fill-button`
   - Docs: https://avaraui.com/docs/nextjs/action-buttons#liquid-fill

## Props Reference

Every component is a named export of `ActionButtons`.

### SlideToConfirm

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `action` | `() => Promise<void>` | `undefined` | Runs when the thumb passes the threshold. A rejected promise shows the error label. |
| `label` | `string` | `\"Slide to deploy\"` | Track text while idle. |
| `pendingLabel` | `string` | `\"Deploying\"` | Text while the action runs. |
| `doneLabel` | `string` | `\"Deployed\"` | Text after the action resolves. |
| `errorLabel` | `string` | `\"Couldn't deploy\"` | Text after the action rejects. |
| `threshold` | `number` | `0.9` | Fraction of the track the thumb must cross to confirm. |
| `resetAfter` | `number` | `undefined` | Milliseconds before returning to idle after completion. Leave unset to stay done. |
| `disabled` | `boolean` | `undefined` | Disables dragging and keyboard input. |
| `className` | `string` | `undefined` | Classes for the track. |

### StarButton

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `\"star\" \| \"upvote\"` | `\"star\"` | Icon and default label. |
| `label` | `string` | `\"Star\" or \"Upvote\"` | Button text. Defaults from `icon`. |
| `count` | `number` | `0` | Starting count shown in the odometer. |
| `repo` | `string` | `undefined` | GitHub `owner/name`. Fetches the live star count and renders the button as a link to the repo. |
| `href` | `string` | `undefined` | Renders the button as a link opening in a new tab. Overrides the `repo` link. |
| `pressed` | `boolean` | `undefined` | Controlled pressed state. |
| `defaultPressed` | `boolean` | `false` | Initial pressed state when uncontrolled. |
| `onPressedChange` | `(pressed: boolean) => void` | `undefined` | Called when the pressed state toggles. |
| `className` | `string` | `undefined` | Classes for the root. |

### InteractiveButton

Other `<button>` attributes are passed to the button.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `action` | `(progress: (value: number) => void) => Promise<void>` | `undefined` | Runs on click. Call `progress` with 0–1 for a live percentage; never call it for an indeterminate sweep. |
| `children` | `ReactNode` | `\"Download\"` | Idle label. |
| `loadingLabel` | `string` | `\"Downloading\"` | Text while the action runs. |
| `successLabel` | `string` | `\"Downloaded\"` | Text after the action resolves. |
| `successDuration` | `number` | `1600` | Milliseconds the success state stays before resetting. |

### HoldToConfirm

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `action` | `() => Promise<void>` | `undefined` | Runs once the hold completes. |
| `label` | `string` | `\"Hold to delete\"` | Idle text. |
| `hintLabel` | `string` | `\"Keep holding\"` | Shown when the button is released early. |
| `pendingLabel` | `string` | `\"Deleting\"` | Text while the action runs. |
| `doneLabel` | `string` | `\"Deleted\"` | Text after the action resolves. |
| `errorLabel` | `string` | `\"Couldn't delete\"` | Text after the action rejects. |
| `holdDuration` | `number` | `1200` | Milliseconds the button must be held. |
| `resetAfter` | `number` | `undefined` | Milliseconds before returning to idle after completion. Leave unset to stay done. |
| `disabled` | `boolean` | `undefined` | Disables the button. |
| `className` | `string` | `undefined` | Classes for the button. |

### WaitlistButton

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `action` | `(email: string) => Promise<void \| { position?: number }>` | `undefined` | Submits the email. Return a `position` to roll it in the odometer. |
| `label` | `string` | `\"Join the waitlist\"` | Idle button text. |
| `submitLabel` | `string` | `\"Join\"` | Submit button text inside the form. |
| `placeholder` | `string` | `\"you@company.com\"` | Email input placeholder. |
| `successLabel` | `string` | `\"You're on the list\"` | Text after a successful submit. |
| `successMessage` | `(email: string) => string` | Built-in message | Secondary success text. |
| `invalidMessage` | `string` | `\"Enter a valid email address.\"` | Shown for an invalid email. |
| `errorMessage` | `string` | `\"Couldn't save that. Try again.\"` | Shown when `action` rejects. |
| `className` | `string` | `undefined` | Classes for the root. |

### SplitButton

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `SplitOption[]` | Deploy, preview, redeploy | Menu items: `{ value, label, description?, icon? }`. |
| `value` | `string` | `undefined` | Controlled selected option. |
| `defaultValue` | `string` | First option | Initial option when uncontrolled. |
| `onValueChange` | `(value: string) => void` | `undefined` | Called when a menu item is picked. |
| `onAction` | `(value: string) => void \| Promise<void>` | `undefined` | Runs the selected option. A promise shows the running and done icons. |
| `menuLabel` | `string` | `\"More deploy options\"` | Accessible label for the menu trigger. |
| `disabled` | `boolean` | `undefined` | Disables both halves. |
| `className` | `string` | `undefined` | Classes for the root. |

### AddToCart

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `price` | `string` | `\"$48.00\"` | Price shown beside the label. |
| `label` | `string` | `\"Add to cart\"` | Button text. |
| `quantity` | `number` | `undefined` | Controlled quantity. |
| `defaultQuantity` | `number` | `0` | Initial quantity when uncontrolled. |
| `onQuantityChange` | `(quantity: number) => void \| Promise<void>` | `undefined` | Called when the quantity changes. |
| `max` | `number` | `undefined` | Upper limit for the stepper. |
| `className` | `string` | `undefined` | Classes for the root. |

### AsyncButton

Other `<button>` attributes are passed to the button.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `action` | `() => Promise<void>` | `undefined` | Runs on click. |
| `loadingDelay` | `number` | `200` | Milliseconds before the spinner appears, so fast actions skip it. |
| `successDuration` | `number` | `1500` | Milliseconds the checkmark stays before resetting. |

### PaymentButton

Other `<button>` attributes except `children` are passed to the button.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `amount` | `string` | `\"$49.00\"` | Amount shown after the label. |
| `label` | `string` | `\"Pay\"` | Idle text. |
| `action` | `() => Promise<void>` | `undefined` | Runs the payment. A rejected promise shakes into the failed state. |
| `processingLabel` | `string` | `\"Processing\"` | Text while the action runs. |
| `paidLabel` | `string` | `\"Paid\"` | Text after the action resolves. |
| `failedLabel` | `string` | `\"Payment failed\"` | Text after the action rejects. |
| `failedDuration` | `number` | `1800` | Milliseconds the failed state stays. |
| `resetAfter` | `number` | `undefined` | Milliseconds before returning to idle after paying. Leave unset to stay paid. |

### FollowButton

Included in the install but not shown above.

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | `undefined` | Who is being followed, for the accessible label. |
| `following` | `boolean` | `undefined` | Controlled following state. |
| `defaultFollowing` | `boolean` | `false` | Initial state when uncontrolled. |
| `onFollowingChange` | `(following: boolean) => void \| Promise<void>` | `undefined` | Called when the state toggles. |
| `followLabel` | `string` | `\"Follow\"` | Text while not following. |
| `followingLabel` | `string` | `\"Following\"` | Text while following. |
| `unfollowLabel` | `string` | `\"Unfollow\"` | Hover text while following. |
| `className` | `string` | `undefined` | Classes for the button. |

## Works with other components

- Put [Dialog](https://avaraui.com/docs/reactjs/dialog) around a `HoldToConfirm` or `SlideToConfirm` when the confirmation needs a sentence of context.
- Fire a [Sonner toast](https://avaraui.com/docs/reactjs/sonner) when an `action` resolves, such as "Deployed" or "Added to cart".
- Use `AsyncButton` as the submit button of a [form](https://avaraui.com/docs/reactjs/form): its `action` is the async submit, with a spinner after 200 ms and a checkmark on success.
- Use the Liquid Fill Button variant above for a save or delete that pours liquid into the button.
- Add a [Tooltip](https://avaraui.com/docs/reactjs/tooltip) to explain a gesture the first time a reader meets it, such as hold to delete.

## How do I ask for confirmation before a destructive action?

Use `HoldToConfirm` for delete-style actions or `SlideToConfirm` for deploys. Neither runs `action` until the gesture finishes: the hold lasts `holdDuration` (1200 ms by default) and the slide has to pass `threshold` (90% of the track). Releasing a hold early shows "Keep holding", and a rejected action shows the error label.

## Do the buttons handle loading, success and error states?

Yes. Pass an async `action` and the button shows its own pending, done and failed states. `AsyncButton` delays the spinner by 200 ms so a fast call never flashes one, `PaymentButton` shakes into a failed state when the promise rejects, and `resetAfter` returns a finished button to idle.

## Should I use the GSAP or the Motion build?

Either one. Both have the same props, the same file and the same install path, so pick the library your project already ships. GSAP is the default (for example `slide-to-confirm`) and `slide-to-confirm-motion` is its Motion twin. Install one, not both.

## Are the buttons accessible?

They read `prefers-reduced-motion` and report their state to assistive technology with live-region text, and a pending button is marked busy. `SlideToConfirm` also accepts keyboard input, so the gesture is not pointer-only.

## Can I use them without Next.js?

Yes. They import nothing from `next/*`, so they run in Vite and any other React app. `StarButton` renders a plain link when you pass `repo` or `href`.

---

Live previews and every example: https://avaraui.com/docs/nextjs/action-buttons
