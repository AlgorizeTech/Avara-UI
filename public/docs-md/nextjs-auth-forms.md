---
title: "Shadcn Login & Signup Form"
description: "Shadcn Login & Signup Form. Eleven login and register forms for React: a passwordless or stepped flow, a minimal form, glass over a photo."
url: https://avaraui.com/docs/nextjs/auth-forms
---

# Shadcn Login & Signup Form

Eleven login and register forms for React: a passwordless or stepped flow, a minimal form, glass over a photo, or a split layout with drifting ribbons. Each is its own install.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/register-form-liquid-glass.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/register-form-liquid-glass
```

## Register — liquid-glass

- `bgImage` Cloudinary or CDN image URL for the animated displacement backdrop.

```tsx
"use client";

import { RegisterFormLiquidGlass, type RegisterFormValues } from "@/components/custom/blocks/RegisterFormLiquidGlassBlock";

export default function LiquidGlassRegisterPage() {
  // SVG displacement turbulence, specular edge highlights and high-contrast frosted styling.
  const handleSubmit = async (values: RegisterFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    console.log(values);
  };

  const handleSocialSignUp = (provider: "github" | "google" | "apple") => {
    console.log("Sign up with:", provider);
  };

  return (
    <div className="w-full max-w-full flex items-center justify-center min-h-[600px] transition-colors duration-300 relative overflow-hidden rounded-2xl p-0">
      <div className="relative z-10 w-full max-w-full min-w-0 h-full flex justify-center overflow-hidden">
        <RegisterFormLiquidGlass
          title="Create an account"
          subtitle="Start your 14-day free trial. No credit card required."
          bgImage="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1600,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg"
          loginHref="#"
          termsHref="#"
          privacyHref="#"
          onSubmit={handleSubmit}
          onSocialSignUp={handleSocialSignUp}
        />
      </div>
    </div>
  );
}
```

## About Shadcn Login & Signup Form

**What it is.** Eleven authentication blocks for React: five sign-in forms for returning users and six sign-up forms for new ones. Each is its own install, so you only take the design you want. `LoginFormPasswordless` and `RegisterFormStepped` are short multi-step flows (passkey, emailed code, password fallback; account, question, verification), while the minimal, glass, liquid-glass, scenic and ribbon-drift designs are single-screen.

**How it is built.** Fields and buttons are the library's [Input](https://avaraui.com/docs/nextjs/input) and [Button](https://avaraui.com/docs/nextjs/button), so the forms match. The flows animate with CSS keyframes shipped inside the component (blur-in steps, a shaking code field, an animated card height), with no GSAP or Motion dependency, and skip all of it under `prefers-reduced-motion`. Colours come from your shadcn tokens, or from the `color` prop. Validation is client-side presentation only: your server must enforce it again.

**When to use it.** Use the passwordless login for a modern SaaS sign-in where you already send email codes or support passkeys, and the stepped register for a sign-up that must stay short on a phone. Choose ribbon-drift when the page doubles as a product showcase, and glass, liquid-glass or scenic when you have a strong photo. Login and register are separate on purpose: install only the one a route needs.

## For AI agents

**When to use**

- A sign-in page, a sign-up page, or both, in a React or Next.js app
- Passkey, emailed one-time code or social sign-in: `login-form-passwordless`
- A short multi-step account creation with email verification: `register-form-stepped`

**When not to**

- A form with arbitrary fields (profile, checkout, contact): use [Form](https://avaraui.com/docs/nextjs/form)
- A standalone code entry that is not part of a sign-in: use [OTP Input](https://avaraui.com/docs/nextjs/otp-input)

**Agent notes**

- Install one item per design: `login-form-ribbon-drift`, `login-form-minimal`, `login-form-passwordless`, `login-form-glass`, `login-form-liquid-glass`, or `register-form-ribbon-drift`, `register-form-minimal`, `register-form-stepped`, `register-form-scenic`, `register-form-glass`, `register-form-liquid-glass`. Ask the user which look they want; there is no `variant` prop. Install login or register, not both, unless asked.
- Passwordless login: wire `onRequestCode(email)`, `onVerifyCode(email, code)`, `onPasskey()` and `onSubmit({ email, password, remember })` to the auth provider, and redirect in `onSuccess`. Throw an `Error` to show its message under the field. Without handlers the card simulates the round trip with the demo code `123456`.
- Stepped register: `onSubmit` runs when step 2 is confirmed (create the account and send the code), `onVerifyCode` when the code is complete. `useCases` replaces the answers on step 2 and arrives as `values.useCase`.
- Glass, liquid-glass and scenic need a backdrop `bgImage`; ribbon-drift takes an `image` and hides its side panel below the lg breakpoint, and shows its Google button only when `onGoogle` is set.

**Ask before you pick.** This page has 11 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 11 options as live previews: https://avaraui.com/view/auth-forms

**When to use it.** Sign-in and sign-up screens. Two forms (login and register), each as a modern step-by-step flow, a minimal form, a glass look over a photo, or a split layout with drifting ribbons. The user usually knows which form they need; the choice is the design.

**Gotchas:**

- Every design is its own registry item (`login-form-<design>` or `register-form-<design>`); there is no `variant` prop. Install only the design the user picked, and only the form (login or register) they asked for.
- If the user already said which form they need (login or register), offer only that form's designs.
- `passwordless` and `stepped` are flows: wire `onRequestCode` / `onVerifyCode` (login) or `onSubmit` / `onVerifyCode` (register) to the user's auth provider. Without them the card simulates the round trip with the demo code 123456.
- `glass`, `liquid-glass` and the register `scenic` look need a backdrop image (`bgImage`); without one they render on a plain background.
- `ribbon-drift` takes an `image` for the side panel; it is hidden below the lg breakpoint.

### The 11 variants

1. **Login, passwordless flow** (`login-passwordless`): A passkey button, Google and GitHub, or an emailed one-time code, with a password fallback, all in one animated card.
   - Live: https://avaraui.com/view/auth-forms/login-passwordless
   - Best for: a modern SaaS sign-in; apps that already use passkeys or email codes
   - Avoid if: you want a plain email and password form with a photo or marketing panel
   - Traits: passkey, social buttons, 6-digit code with autofill, password fallback, success state
   - Install: `npx shadcn@latest add @avara-ui/login-form-passwordless`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#login-passwordless
2. **Login, minimal** (`login-minimal`): Strips the card away and leaves the fields on your own background.
   - Live: https://avaraui.com/view/auth-forms/login-minimal
   - Best for: a sign-in embedded in your own page or dialog
   - Avoid if: you want the form contained in a card
   - Traits: no card, sits on your background
   - Install: `npx shadcn@latest add @avara-ui/login-form-minimal`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#login-minimal
3. **Login, glass** (`login-glass`): A translucent form meant to sit over a photo or gradient.
   - Live: https://avaraui.com/view/auth-forms/login-glass
   - Best for: pages with a strong photo or gradient behind the form
   - Avoid if: you have no backdrop image or gradient
   - Traits: translucent, needs a backdrop image
   - Install: `npx shadcn@latest add @avara-ui/login-form-glass`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#login-glass
4. **Login, liquid glass** (`login-liquid-glass`): The form wrapped in layered liquid glass with animated displacement waves and specular edge highlights.
   - Live: https://avaraui.com/view/auth-forms/login-liquid-glass
   - Best for: a showpiece sign-in over a photo, where the effect is part of the brand
   - Avoid if: you have no backdrop image; you want a quiet, conventional sign-in
   - Traits: liquid glass effect, animated SVG displacement, needs a backdrop image
   - Install: `npx shadcn@latest add @avara-ui/login-form-liquid-glass`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#login-liquid-glass
5. **Login, ribbon drift** (`login-ribbon-drift`): A split layout with endlessly drifting marquee ribbons, an ambient gradient glow and a floating promo card.
   - Live: https://avaraui.com/view/auth-forms/login-ribbon-drift
   - Best for: a product sign-in that doubles as a showcase
   - Avoid if: you want a quiet sign-in page; you have no illustration or image for the promo card
   - Traits: drifting ribbons, gradient glow, promo card, split layout
   - Install: `npx shadcn@latest add @avara-ui/login-form-ribbon-drift`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#login-ribbon-drift
6. **Register, stepped flow** (`register-stepped`): Three short steps: account with a live password-strength meter, a use-case question, then email-code verification.
   - Live: https://avaraui.com/view/auth-forms/register-stepped
   - Best for: a modern SaaS sign-up; phones, where one short screen per step beats a long form
   - Avoid if: you want every field visible on one screen; you have no email verification step
   - Traits: progress bar, password strength, use-case tiles, 6-digit code, success state
   - Install: `npx shadcn@latest add @avara-ui/register-form-stepped`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#register-stepped
7. **Register, minimal** (`register-minimal`): Strips the card away and leaves the fields on your own background.
   - Live: https://avaraui.com/view/auth-forms/register-minimal
   - Best for: a sign-up embedded in your own page or dialog
   - Avoid if: you want the form contained in a card
   - Traits: no card, sits on your background
   - Install: `npx shadcn@latest add @avara-ui/register-form-minimal`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#register-minimal
8. **Register, scenic welcome** (`register-scenic`): A floating onboarding card with an interactive welcome step before registration, over a full-bleed scenic backdrop.
   - Live: https://avaraui.com/view/auth-forms/register-scenic
   - Best for: consumer apps that want a gentle welcome before the form
   - Avoid if: you want the whole sign-up on one screen; you have no backdrop image
   - Traits: welcome, options and email steps, frosted card in light mode, charcoal in dark, needs a backdrop image
   - Install: `npx shadcn@latest add @avara-ui/register-form-scenic`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#register-scenic
9. **Register, glass** (`register-glass`): A translucent sign-up form meant to sit over a photo or gradient.
   - Live: https://avaraui.com/view/auth-forms/register-glass
   - Best for: pages with a strong photo or gradient behind the form
   - Avoid if: you have no backdrop image or gradient
   - Traits: translucent, needs a backdrop image
   - Install: `npx shadcn@latest add @avara-ui/register-form-glass`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#register-glass
10. **Register, liquid glass** (`register-liquid-glass`): The sign-up form wrapped in layered liquid glass with animated displacement waves and specular edge highlights.
   - Live: https://avaraui.com/view/auth-forms/register-liquid-glass
   - Best for: a showpiece sign-up over a photo, where the effect is part of the brand
   - Avoid if: you have no backdrop image; you want a quiet, conventional sign-up
   - Traits: liquid glass effect, animated SVG displacement, needs a backdrop image
   - Install: `npx shadcn@latest add @avara-ui/register-form-liquid-glass`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#register-liquid-glass
11. **Register, ribbon drift** (`register-ribbon-drift`): The sign-up form over an animated silk drift background with two marquee ribbons and a promo card.
   - Live: https://avaraui.com/view/auth-forms/register-ribbon-drift
   - Best for: a product sign-up that doubles as a showcase
   - Avoid if: you want a quiet sign-up page; you have no illustration or image for the promo card
   - Traits: drifting ribbons, promo card, custom headline and subtitle
   - Install: `npx shadcn@latest add @avara-ui/register-form-ribbon-drift`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#register-ribbon-drift

## Props Reference

### Login forms

Rows name the designs they apply to; a row with no design applies to all five.

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `"primary" \| "lavender" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"primary"` | Colour theme for the primary button, focus rings and checkbox. Accepts a hex code such as `"#8b5cf6"`. |
| `title` / `subtitle` | `string` | "Welcome back" / "Enter your details to access your account." | Headline and description. Minimal, glass and liquid-glass. |
| `signupHref` / `forgotPasswordHref` | `string` | `"#"` | Where "Sign up" and "Forgot password?" point. |
| `onSubmit` | `(values: { email, password, remember }) => void \| Promise<void>` | `undefined` | Called with the validated credentials. Without it the form simulates a round trip. |
| `onSocialSignIn` | `(provider: "github" \| "google") => void` | `undefined` | Called when a social button is pressed. |
| `bgImage` | `string` | A sample photo | Backdrop photo. Glass and liquid-glass. |
| `rounded` | `string \| number` | Theme radius | Card corner radius. Liquid-glass and ribbon-drift. |
| `heading` / `lead` | `string` | Sample copy | Headline and description. Ribbon-drift. |
| `image` | `string` | A sample image | Hero image in the side panel, hidden below the lg breakpoint. Ribbon-drift. |
| `ribbonsTop` / `ribbonsBottom` | `string[]` | Sample ribbons | Items in the top and bottom marquee ribbons. Ribbon-drift. |
| `promo` | `{ title, body, href, avatars }` | Sample card | The promo card at the bottom of the panel. Ribbon-drift. |
| `forgotHref` / `registerHref` | `string` | `"#"` | Where the forgot-password and register links point. Ribbon-drift. |
| `onGoogle` | `() => void` | `undefined` | Shows the Google button and handles its click. Ribbon-drift. |
| `brandName` / `title` / `subtitle` | `string` | "Acme" | Brand name and copy. Passwordless. |
| `onRequestCode` | `(email) => void \| Promise<void>` | `undefined` | Passwordless: send the one-time code. Throw to show the message under the email field. Without it the card simulates sending. |
| `onVerifyCode` | `(email, code) => void \| Promise<void>` | `undefined` | Passwordless: check the code. Throw when it is wrong; the cells shake and clear. Without it the demo code is `123456`. |
| `onPasskey` / `passkey` | `() => void \| Promise<void>` / `boolean` | `undefined` / `true` | Passwordless: the passkey button handler, and `passkey={false}` to hide the button. |
| `onSuccess` | `() => void` | `undefined` | Passwordless: runs once after a passkey, code or password signs the user in. Redirect here. |

### Register forms

| Prop | Type | Default | Description |
|---|---|---|---|
| `color` | `"primary" \| "lavender" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"primary"` | Colour theme for the primary button, focus rings and checkbox. Accepts a hex code such as `"#8b5cf6"`. |
| `title` / `subtitle` | `string` | "Create an account" / "Start your 14-day free trial. No credit card required." | Headline and description. Minimal, glass and liquid-glass; scenic uses them on its welcome step. |
| `loginHref` / `termsHref` / `privacyHref` | `string` | `"#"` | Where "Sign in" and the policy links point. |
| `minPasswordLength` | `number` | `8` | Client-side minimum only. Your server still enforces the real policy. |
| `onSubmit` | `(values: { firstName, lastName, email, password, confirmPassword, agreeToTerms }) => void \| Promise<void>` | `undefined` | Called with the validated fields. Without it the form simulates a round trip. |
| `onSocialSignUp` | `(provider: "github" \| "google" \| "apple") => void` | `undefined` | Called when a social button is pressed. |
| `bgImage` | `string` | A sample photo | Backdrop photo. Glass, liquid-glass and scenic. |
| `rounded` | `string \| number` | Theme radius | Card corner radius. Liquid-glass and ribbon-drift. |
| `heading` / `lead` | `string` | Sample copy | Headline and description. Ribbon-drift. |
| `image` | `string` | A sample image | Hero image in the side panel, hidden below the lg breakpoint. Ribbon-drift. |
| `ribbonsTop` / `ribbonsBottom` | `string[]` | Sample ribbons | Items in the top and bottom marquee ribbons. Ribbon-drift. |
| `promo` | `{ title, body, href, avatars }` | Sample card | The promo card at the bottom of the panel. Ribbon-drift. |
| `onGoogle` | `() => void` | `undefined` | Shows the Google button and handles its click. Ribbon-drift. |
| `brandName` / `brandIcon` | `string` / `ReactNode` | "Docs UI" | Brand shown in the scenic card header. Stepped takes `brandName` too (default "Acme"). |
| `getStartedLabel` / `alreadyAccountLabel` | `string` | "Get Started" / "I already have an account" | Scenic: labels of the welcome-step buttons. |
| `initialStep` | `"welcome" \| "options" \| "email" \| "otp" \| "onboarding-intro" \| "goals" \| "finances" \| "confidence" \| "emergency-fund" \| "first-goal" \| "summary"` | `"welcome"` | Scenic: the step the card starts on. |
| `onVerifyCode` | `(email, code) => void \| Promise<void>` | `undefined` | Stepped: check the emailed code. Throw when it is wrong. Without it the demo code is `123456`. |
| `onResendCode` | `(email) => void \| Promise<void>` | `undefined` | Stepped: send the code again. |
| `onSuccess` | `(values) => void` | `undefined` | Stepped: runs once the email is verified, so you can redirect. |
| `aboutQuestion` / `useCases` | `string` / `{ id, label, hint, icon }[]` | Built-in question | Stepped: the question and answers on step 2. The chosen `id` arrives as `values.useCase`. |

## Works with other components

- Use [Input](https://avaraui.com/docs/nextjs/input) and [Button](https://avaraui.com/docs/nextjs/button) to build a matching forgot-password or onboarding screen.
- Pair with [OTP Input](https://avaraui.com/docs/nextjs/otp-input) when verification happens on its own screen instead of inside the flow.
- Use [Form](https://avaraui.com/docs/nextjs/form) for any form that is not authentication.

## Which login and register design should I install?

Pick by the job: `login-form-passwordless` and `register-form-stepped` for a modern product, the minimal ones to sit inside your own page or dialog, ribbon-drift for a showcase layout, and glass, liquid-glass or scenic over a photo. Each design is its own item, so you only install the one you use.

## How do I connect the passwordless login to my auth provider?

Pass `onRequestCode`, `onVerifyCode`, `onPasskey` and `onSubmit`. Each can be async, and throwing an `Error` shows its message under the field. Any provider with email codes works the same way.

## Does the code field support SMS and email autofill?

Yes. It is one real input with `autoComplete="one-time-code"` and numeric input mode, drawn as separate cells, so paste and OS autofill fill it and it submits when the last digit lands. The resend link unlocks after 30 seconds.

## Why does the register form ask a question on step 2?

The stepped register splits the sign-up so each screen stays short on a phone. Step 2 asks how the person will use the product (`aboutQuestion`, `useCases`), and the chosen id is passed to `onSubmit` as `values.useCase`. Replace the answers with your own onboarding choices.

## Can I use it without Next.js?

Yes. None of the forms import from `next/*`; pass your own router calls in `onSuccess`, and your own links through `signupHref`, `loginHref` and the policy links.

---

Live previews and every example: https://avaraui.com/docs/nextjs/auth-forms
