---
title: "Shadcn Login & Signup Form"
description: "Shadcn Login & Signup Form. Login and register forms for React, in a passwordless step-by-step flow, a minimal form, glass over a photo."
url: https://avaraui.com/docs/nextjs/auth-forms
---

# Shadcn Login & Signup Form

Login and register forms for React, in a passwordless step-by-step flow, a minimal form, glass over a photo, or a split layout with drifting ribbons.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/register-form.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/register-form
```

### Register — ribbon-drift

A split sign-up with drifting marquee ribbons and a promo card beside the form.

- Set `variant="ribbon-drift"` and pass an image for the panel. It is hidden below the lg breakpoint.

```tsx
"use client";

import RegisterForm, { type RegisterFormValues } from "@/components/custom/blocks/RegisterForm";

export default function RibbonDriftRegisterPage() {
  // "ribbon-drift" features dual floating infinite marquee ribbons, an animated drift backdrop, and candidate showcase promo card.
  const handleSubmit = async (values: RegisterFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    console.log(values);
  };

  const handleGoogleSignUp = () => {
    console.log("Sign up with Google");
  };

  return (
    <div className="w-full max-w-full flex items-center justify-center min-h-[600px] transition-colors duration-300 relative overflow-hidden rounded-2xl p-0">
      <div className="relative z-10 w-full max-w-full min-w-0 h-full flex justify-center overflow-hidden">
        <RegisterForm
          variant="ribbon-drift"
          heading="Create your account"
          lead="Set up a role, add your screening questions, and let AI interview every qualified applicant."
          image="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1793701432/register-hero-1793701431524.png"
          loginHref="#"
          termsHref="#"
          privacyHref="#"
          onSubmit={handleSubmit}
          onGoogle={handleGoogleSignUp}
        />
      </div>
    </div>
  );
}
```

### Register — minimal

- Set `variant="minimal"` to strip the card away and leave the fields on your own background.

```tsx
"use client";

import RegisterForm, { type RegisterFormValues } from "@/components/custom/blocks/RegisterForm";

export default function MinimalRegisterPage() {
  // "minimal" strips the card, leaving just the fields on your own background.
  const handleSubmit = async (values: RegisterFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 600));
    console.log(values);
  };

  const handleSocialSignUp = (provider: "github" | "google" | "apple") => {
    console.log("Sign up with:", provider);
  };

  return (
    <div className="w-full max-w-full flex items-center justify-center min-h-[600px] transition-colors duration-300 relative overflow-hidden rounded-2xl bg-muted/40 py-12">
      <div className="relative z-10 w-full max-w-full min-w-0 h-full flex justify-center overflow-hidden">
        <RegisterForm
          variant="minimal"
          title="Create an account"
          subtitle="Start your 14-day free trial. No credit card required."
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

### Register — stepped

Account, a use-case question, then email verification. Try the code 123456.

- Set `variant="stepped"` for the three-step flow. onSubmit runs when step 2 is confirmed, onVerifyCode when the code is complete.
- `useCases` replaces the answers on step 2; the chosen id arrives as values.useCase.

```tsx
"use client";

import { useRouter } from "next/navigation";
import RegisterForm from "@/components/custom/blocks/RegisterForm";
// Your Better Auth client with the emailOTP plugin enabled. Any provider works.
import { authClient } from "@/lib/auth-client";

export default function RegisterPage() {
  const router = useRouter();

  return (
    <RegisterForm
      variant="stepped"
      color="indigo"
      brandName="Northwind"
      loginHref="/login"
      termsHref="/terms"
      privacyHref="/privacy"
      // Step 2 submits: create the account, then email the code.
      onSubmit={async ({ firstName, lastName, email, password }) => {
        const { error } = await authClient.signUp.email({
          email,
          password,
          name: `${firstName} ${lastName}`.trim(),
        });
        if (error) throw new Error(error.message);
        await authClient.emailOtp.sendVerificationOtp({ email, type: "email-verification" });
      }}
      onVerifyCode={async (email, otp) => {
        const { error } = await authClient.emailOtp.verifyEmail({ email, otp });
        if (error) throw new Error(error.message);
      }}
      onResendCode={(email) =>
        authClient.emailOtp.sendVerificationOtp({ email, type: "email-verification" })
      }
      onSocialSignUp={(provider) =>
        authClient.signIn.social({ provider, callbackURL: "/onboarding" })
      }
      onSuccess={() => router.push("/onboarding")}
    />
  );
}
```

### Register — scenic

- Set `variant="scenic"` to place a floating onboarding card with an interactive welcome and registration flow over a full-bleed scenic nature backdrop. Adapts smoothly between light mode (frosted card) and dark mode (dark charcoal card).
- `bgImage` optional Cloudinary or CDN image URL for the scenic landscape backdrop.

```tsx
"use client";

import RegisterForm, { type RegisterFormValues } from "@/components/custom/blocks/RegisterForm";

export default function ScenicRegisterPage() {
  // "scenic" renders a floating onboarding card over a nature landscape backdrop.
  // Seamlessly adapts between light mode (frosted card) and dark mode (dark charcoal card).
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
        <RegisterForm
          variant="scenic"
          brandName="Docs UI"
          title="Take control of your financial wellbeing"
          subtitle="Understand your money, build healthier habits, and make confident financial decisions"
          bgImage="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146209/photo-1470071459604-3b5ec3a7fe05-1790146212205.jpg"
          getStartedLabel="Get Started"
          alreadyAccountLabel="I already have an account"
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

### Register — glass

- Set `variant="glass"` to go translucent — intended to sit over a photo or gradient.
- `bgImage` Cloudinary or CDN image URL for the full-bleed frosted backdrop.

```tsx
"use client";

import RegisterForm, { type RegisterFormValues } from "@/components/custom/blocks/RegisterForm";

export default function GlassRegisterPage() {
  // "glass" provides a self-contained full-bleed background with a floating frosted card.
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
        <RegisterForm
          variant="glass"
          title="Create an account"
          subtitle="Start your 14-day free trial. No credit card required."
          bgImage="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1600,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg"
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

### Register — liquid-glass

- Set `variant="liquid-glass"` to wrap the registration form in a multi-layered liquid glass effect with dynamic SVG displacement waves, specular edge highlights, and high-contrast styling.
- `bgImage` Cloudinary or CDN image URL for the animated displacement backdrop.

```tsx
"use client";

import RegisterForm, { type RegisterFormValues } from "@/components/custom/blocks/RegisterForm";

export default function LiquidGlassRegisterPage() {
  // "liquid-glass" uses SVG displacement turbulence, specular edge highlights, and high-contrast frosted styling.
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
        <RegisterForm
          variant="liquid-glass"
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

**What it is.** Two authentication blocks for React: `LoginForm` for returning users and `RegisterForm` for new ones. Each is one component with a `variant` prop. `passwordless` and `stepped` are short multi-step flows (passkey, emailed code, password fallback; account, question, verification), while `minimal`, `glass`, `liquid-glass`, `scenic` and `ribbon-drift` are single-screen designs.

**How it is built.** Fields and buttons are the library's [Input](https://avaraui.com/docs/nextjs/input) and [Button](https://avaraui.com/docs/nextjs/button), so the two forms match. The flows animate with CSS keyframes shipped inside the component (blur-in steps, a shaking code field, an animated card height), with no GSAP or Motion dependency, and skip all of it under `prefers-reduced-motion`. Colours come from your shadcn tokens, or from the `color` prop. Validation is client-side presentation only: your server must enforce it again.

**When to use it.** Use `passwordless` for a modern SaaS sign-in where you already send email codes or support passkeys, and `stepped` for a sign-up that must stay short on a phone. Choose `ribbon-drift` when the page doubles as a product showcase, and `glass`, `liquid-glass` or `scenic` when you have a strong photo. Login and register are separate items on purpose: install only the one a route needs.

## For AI agents

**When to use**

- A sign-in page, a sign-up page, or both, in a React or Next.js app
- Passkey, emailed one-time code or social sign-in: `variant="passwordless"`
- A short multi-step account creation with email verification: `variant="stepped"`

**When not to**

- A form with arbitrary fields (profile, checkout, contact): use [Form](https://avaraui.com/docs/nextjs/form)
- A standalone code entry that is not part of a sign-in: use [OTP Input](https://avaraui.com/docs/nextjs/otp-input)

**Agent notes**

- Install `login-form` or `register-form` (not both unless asked); import the default export from `@/components/custom/blocks/LoginForm` or `RegisterForm`. Ask the user which look they want, then set `variant`.
- `passwordless`: wire `onRequestCode(email)`, `onVerifyCode(email, code)`, `onPasskey()` and `onSubmit({ email, password, remember })` to the auth provider, and redirect in `onSuccess`. Throw an `Error` to show its message under the field. Without handlers the card simulates the round trip with the demo code `123456`.
- `stepped`: `onSubmit` runs when step 2 is confirmed (create the account and send the code), `onVerifyCode` when the code is complete. `useCases` replaces the answers on step 2 and arrives as `values.useCase`.
- `glass`, `liquid-glass` and `scenic` need a backdrop `bgImage`; `ribbon-drift` takes an `image` and hides its side panel below the lg breakpoint.

**Ask before you pick.** This page has 11 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 11 options as live previews: https://avaraui.com/view/auth-forms

**When to use it.** Sign-in and sign-up screens. Two forms (login and register), each as a modern step-by-step flow, a minimal form, a glass look over a photo, or a split layout with drifting ribbons. The user usually knows which form they need; the choice is the design.

**Gotchas:**

- Login and register are two registry items (`login-form`, `register-form`); each look is a `variant` prop on its item. Install only the form the user asked for.
- If the user already said which form they need (login or register), offer only that form's designs.
- `passwordless` and `stepped` are flows: wire `onRequestCode` / `onVerifyCode` (login) or `onSubmit` / `onVerifyCode` (register) to the user's auth provider. Without them the card simulates the round trip with the demo code 123456.
- `glass`, `liquid-glass` and the register `scenic` look need a backdrop image (`bgImage`); without one they render on a plain background.
- `ribbon-drift` takes an `image` for the side panel; it is hidden below the lg breakpoint.

### The 11 variants

1. **Login, passwordless flow** (`login-passwordless`): A passkey button, Google and GitHub, or an emailed one-time code, with a password fallback, all in one animated card.
   - Live: https://avaraui.com/view/auth-forms/login-passwordless
   - Best for: a modern SaaS sign-in; apps that already use passkeys or email codes
   - Avoid if: you want a plain email and password form with a photo or marketing panel
   - Traits: passkey, social buttons, 6-digit code with autofill, password fallback, success state, uses the `login-form` item
   - Install: `npx shadcn@latest add @avara-ui/login-form`
   - Set these props: `{"variant":"passwordless"}`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#login-passwordless
2. **Login, minimal** (`login-minimal`): Strips the card away and leaves the fields on your own background.
   - Live: https://avaraui.com/view/auth-forms/login-minimal
   - Best for: a sign-in embedded in your own page or dialog
   - Avoid if: you want the form contained in a card
   - Traits: no card, sits on your background, uses the `login-form` item
   - Install: `npx shadcn@latest add @avara-ui/login-form`
   - Set these props: `{"variant":"minimal"}`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#login-minimal
3. **Login, glass** (`login-glass`): A translucent form meant to sit over a photo or gradient.
   - Live: https://avaraui.com/view/auth-forms/login-glass
   - Best for: pages with a strong photo or gradient behind the form
   - Avoid if: you have no backdrop image or gradient
   - Traits: translucent, needs a backdrop image, uses the `login-form` item
   - Install: `npx shadcn@latest add @avara-ui/login-form`
   - Set these props: `{"variant":"glass"}`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#login-glass
4. **Login, liquid glass** (`login-liquid-glass`): The form wrapped in layered liquid glass with animated displacement waves and specular edge highlights.
   - Live: https://avaraui.com/view/auth-forms/login-liquid-glass
   - Best for: a showpiece sign-in over a photo, where the effect is part of the brand
   - Avoid if: you have no backdrop image; you want a quiet, conventional sign-in
   - Traits: liquid glass effect, animated SVG displacement, needs a backdrop image, uses the `login-form` item
   - Install: `npx shadcn@latest add @avara-ui/login-form`
   - Set these props: `{"variant":"liquid-glass"}`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#login-liquid-glass
5. **Login, ribbon drift** (`login-ribbon-drift`): A split layout with endlessly drifting marquee ribbons, an ambient gradient glow and a floating promo card.
   - Live: https://avaraui.com/view/auth-forms/login-ribbon-drift
   - Best for: a product sign-in that doubles as a showcase
   - Avoid if: you want a quiet sign-in page; you have no illustration or image for the promo card
   - Traits: drifting ribbons, gradient glow, promo card, split layout, uses the `login-form` item
   - Install: `npx shadcn@latest add @avara-ui/login-form`
   - Set these props: `{"variant":"ribbon-drift"}`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#login-ribbon-drift
6. **Register, stepped flow** (`register-stepped`): Three short steps: account with a live password-strength meter, a use-case question, then email-code verification.
   - Live: https://avaraui.com/view/auth-forms/register-stepped
   - Best for: a modern SaaS sign-up; phones, where one short screen per step beats a long form
   - Avoid if: you want every field visible on one screen; you have no email verification step
   - Traits: progress bar, password strength, use-case tiles, 6-digit code, success state, uses the `register-form` item
   - Install: `npx shadcn@latest add @avara-ui/register-form`
   - Set these props: `{"variant":"stepped"}`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#register-stepped
7. **Register, minimal** (`register-minimal`): Strips the card away and leaves the fields on your own background.
   - Live: https://avaraui.com/view/auth-forms/register-minimal
   - Best for: a sign-up embedded in your own page or dialog
   - Avoid if: you want the form contained in a card
   - Traits: no card, sits on your background, uses the `register-form` item
   - Install: `npx shadcn@latest add @avara-ui/register-form`
   - Set these props: `{"variant":"minimal"}`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#register-minimal
8. **Register, scenic welcome** (`register-scenic`): A floating onboarding card with an interactive welcome step before registration, over a full-bleed scenic backdrop.
   - Live: https://avaraui.com/view/auth-forms/register-scenic
   - Best for: consumer apps that want a gentle welcome before the form
   - Avoid if: you want the whole sign-up on one screen; you have no backdrop image
   - Traits: welcome, options and email steps, frosted card in light mode, charcoal in dark, needs a backdrop image, uses the `register-form` item
   - Install: `npx shadcn@latest add @avara-ui/register-form`
   - Set these props: `{"variant":"scenic"}`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#register-scenic
9. **Register, glass** (`register-glass`): A translucent sign-up form meant to sit over a photo or gradient.
   - Live: https://avaraui.com/view/auth-forms/register-glass
   - Best for: pages with a strong photo or gradient behind the form
   - Avoid if: you have no backdrop image or gradient
   - Traits: translucent, needs a backdrop image, uses the `register-form` item
   - Install: `npx shadcn@latest add @avara-ui/register-form`
   - Set these props: `{"variant":"glass"}`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#register-glass
10. **Register, liquid glass** (`register-liquid-glass`): The sign-up form wrapped in layered liquid glass with animated displacement waves and specular edge highlights.
   - Live: https://avaraui.com/view/auth-forms/register-liquid-glass
   - Best for: a showpiece sign-up over a photo, where the effect is part of the brand
   - Avoid if: you have no backdrop image; you want a quiet, conventional sign-up
   - Traits: liquid glass effect, animated SVG displacement, needs a backdrop image, uses the `register-form` item
   - Install: `npx shadcn@latest add @avara-ui/register-form`
   - Set these props: `{"variant":"liquid-glass"}`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#register-liquid-glass
11. **Register, ribbon drift** (`register-ribbon-drift`): The sign-up form over an animated silk drift background with two marquee ribbons and a promo card.
   - Live: https://avaraui.com/view/auth-forms/register-ribbon-drift
   - Best for: a product sign-up that doubles as a showcase
   - Avoid if: you want a quiet sign-up page; you have no illustration or image for the promo card
   - Traits: drifting ribbons, promo card, custom headline and subtitle, uses the `register-form` item
   - Install: `npx shadcn@latest add @avara-ui/register-form`
   - Set these props: `{"variant":"ribbon-drift"}`
   - Docs: https://avaraui.com/docs/nextjs/auth-forms#register-ribbon-drift

## Props Reference

### LoginForm

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "split" \| "liquid-glass" \| "glass" \| "minimal" \| "ribbon-drift" \| "passwordless"` | `"default"` | Applies overarching structural layouts. `"split"` wraps the form in a full-width marketing panel, `"liquid-glass"` adds an interactive liquid SVG glass stack, `"glass"` adds translucent styling, `"ribbon-drift"` features dual infinite marquee ribbons with animated ambient gradient drift backdrop, and `"passwordless"` is the passkey, email-code and password flow. |
| `color` | `"primary" \| "lavender" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"primary"` | Applies global color themes to the primary button, focus rings and the remember-me checkbox. Accepts valid hex codes (e.g. `"#8b5cf6"`). |
| `brandName` | `string` | `"Acme Inc."` | Brand name text displayed in the header of the `split` variant marketing panel. |
| `title` / `subtitle` | `string` | See defaults | Customizable headline and description displayed across all variants and the `split` marketing panel. |
| `bgImage` | `string` | Cloudinary image | Custom background image URL for `glass` and `liquid-glass` variants. |
| `image` | `string` | Cloudinary illustration | Hero illustration or 3D asset centered in the `ribbon-drift` panel. |
| `ribbonsTop` / `ribbonsBottom` | `string[]` | See defaults | Items rendered inside the top (-7deg) and bottom (+5deg) infinite floating marquee ribbons in `ribbon-drift`. |
| `promo` | `object` | See defaults | Interactive frosted promo card at the bottom of `ribbon-drift` featuring `title`, `body`, `href`, and `avatars`. |
| `signupHref` | `string` | `"#"` | Where the "Sign up" link at the foot of the form sends someone without an account — normally your `RegisterForm` page. |
| `forgotPasswordHref` | `string` | `"#"` | Target of the "Forgot password?" link. |
| `onSubmit` | `(values: LoginFormValues) => void \| Promise<void>` | `undefined` | Called with `{ email, password, remember }` once validation passes. Omit it and the form simulates a 1.5s round trip so the block is demonstrable before any auth provider exists. |
| `onSocialSignIn` | `(provider: "github" \| "google") => void` | `undefined` | Fires when a social button is clicked. The buttons are inert without it. |
| `onRequestCode` | `(email) => void \| Promise<void>` | `undefined` | `passwordless`: send the one-time code. Throw to show the message under the email field. Without it the card simulates sending. |
| `onVerifyCode` | `(email, code) => void \| Promise<void>` | `undefined` | `passwordless`: check the code. Throw when it is wrong; the cells shake and clear. Without it the demo code is `123456`. |
| `onPasskey / passkey` | `() => void \| Promise<void> / boolean` | `undefined` | `passwordless`: the passkey button handler, and `passkey={false}` to hide the button. |
| `onSuccess` | `() => void` | `undefined` | `passwordless`: runs once after a passkey, code or password signs the user in. Redirect here. |

### RegisterForm

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"scenic" \| "default" \| "split" \| "liquid-glass" \| "glass" \| "minimal" \| "ribbon-drift" \| "stepped"` | `"default"` | Distinct presentation presets. `"scenic"` renders a floating onboarding card over a landscape backdrop, `"liquid-glass"` wraps in an animated liquid SVG frosted glass stack, `"glass"` renders translucent panels, and `"ribbon-drift"` features dual infinite marquee ribbons with animated drift backdrop. |
| `color` | `"primary" \| "lavender" \| "indigo" \| "rose" \| "emerald" \| "zinc" \| string` | `"primary"` | Applies global color themes to the primary button, focus rings, the terms checkbox and the policy links. Accepts valid hex codes (e.g. `"#8b5cf6"`). |
| `brandName` | `string` | `"Docs UI"` | Brand name text displayed in the header of the `scenic` variant card. |
| `title` / `subtitle` | `string` | See defaults | Customizable headline and description displayed on the `scenic` onboarding card. |
| `getStartedLabel` | `string` | `"Get Started"` | Label on the primary CTA button in the `scenic` welcome card. |
| `alreadyAccountLabel` | `string` | `"I already have an account"` | Label on the secondary action button linking to `loginHref`. |
| `bgImage` | `string` | Cloudinary landscape | Custom background image URL for the `scenic` variant. |
| `image` | `string` | Cloudinary illustration | Hero illustration or 3D asset centered in the `ribbon-drift` panel. |
| `ribbonsTop` / `ribbonsBottom` | `string[]` | See defaults | Items rendered inside the top (-7deg) and bottom (+5deg) infinite floating marquee ribbons in `ribbon-drift`. |
| `promo` | `object` | See defaults | Interactive frosted promo card at the bottom of `ribbon-drift` featuring `title`, `body`, `href`, and `avatars`. |
| `initialStep` | `"welcome" \| "options" \| "email" \| "otp" \| "onboarding-intro" \| "goals" \| "finances" \| "confidence" \| "emergency-fund" \| "first-goal" \| "summary"` | `"welcome"` | Starting view for the `scenic` variant: `"welcome"` (intro CTA), `"options"` (auth methods), `"email"` (registration form), `"otp"` (6-digit verification), `"onboarding-intro"` (picture overview), `"goals"` (area focus), `"finances"` (income &amp; expenses), `"confidence"` (rating scales), `"emergency-fund"` (preparation status), `"first-goal"` (target planner), or `"summary"` (financial overview). |
| `loginHref` | `string` | `"#"` | Where the "Sign in" link at the foot of the form sends someone who already has an account. |
| `termsHref` / `privacyHref` | `string` | `"#"` | Targets of the two links inside the terms checkbox label. They are real anchors, and clicking one does not toggle the checkbox. |
| `minPasswordLength` | `number` | `8` | Client-side minimum only. It stops an obviously-too-short password before a round trip; your server still enforces the real policy. |
| `onSubmit` | `(values: RegisterFormValues) => void \| Promise<void>` | `undefined` | Called with all six fields once validation passes. Omit it and the form simulates a 1.5s round trip. |
| `onSocialSignUp` | `(provider: "github" \| "google") => void` | `undefined` | Fires when a social button is clicked. The buttons are inert without it. |
| `onVerifyCode / onResendCode` | `(email, code) => void \| Promise<void> / (email) => void` | `undefined` | `stepped`: check the emailed code and send it again. Throw to show a message. |
| `onSuccess` | `(values) => void` | `undefined` | `stepped`: runs once the email is verified. Redirect here. |
| `useCases / aboutQuestion` | `{ id, label, description }[] / string` | `undefined` | `stepped`: the answers and question on step 2. The chosen `id` arrives as `values.useCase`. |

## Works with other components

- Use [Input](https://avaraui.com/docs/nextjs/input) and [Button](https://avaraui.com/docs/nextjs/button) to build a matching forgot-password or onboarding screen.
- Pair with [OTP Input](https://avaraui.com/docs/nextjs/otp-input) when verification happens on its own screen instead of inside the flow.
- Use [Form](https://avaraui.com/docs/nextjs/form) for any form that is not authentication.

## Which login and register variants should I install?

Pick by the job: `passwordless` (login) and `stepped` (register) for a modern product, `minimal` to sit inside your own page or dialog, `ribbon-drift` for a showcase layout, and `glass`, `liquid-glass` or `scenic` over a photo. Each look is a `variant` prop on the same `login-form` or `register-form` item.

## How do I connect the passwordless login to my auth provider?

Pass `onRequestCode`, `onVerifyCode`, `onPasskey` and `onSubmit`. Each can be async, and throwing an `Error` shows its message under the field. The first example's code connects them to Better Auth, and any provider with email codes works the same way.

## Does the code field support SMS and email autofill?

Yes. It is one real input with `autoComplete="one-time-code"` and numeric input mode, drawn as separate cells, so paste and OS autofill fill it and it submits when the last digit lands. The resend link unlocks after 30 seconds.

## Why does the register form ask a question on step 2?

`stepped` splits the sign-up so each screen stays short on a phone. Step 2 asks how the person will use the product (`aboutQuestion`, `useCases`), and the chosen id is passed to `onSubmit` as `values.useCase`. Replace the answers with your own onboarding choices.

## Can I use it without Next.js?

Yes. Neither form imports from `next/*`; pass your own router calls in `onSuccess`, and your own links through `signupHref`, `loginHref` and the policy links.

---

Live previews and every example: https://avaraui.com/docs/nextjs/auth-forms
