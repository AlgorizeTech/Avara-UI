---
title: "Shadcn Form"
description: "Form parts on a soft tray: fields in wells, errors that make room, choices, multi-step progress and a success state. Free shadcn/ui Form."
url: https://avaraui.com/docs/nextjs/form
---

# Shadcn Form

Form parts on a soft tray: fields in wells, errors that make room, choices, multi-step progress and a success state.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/form.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/form
```

## Sign up

Fields check as you leave them, errors make room instead of jumping, and the button shows its progress. Works with react-hook-form and Zod.

- `FormField` wires its label, hint and error to the control inside it.
- `isSubmitting` on `FormSubmit` swaps the label for a spinner and disables the button.

```tsx
"use client";

import {
  FormField,
  FormInput,
  FormSubmit,
  FormSuccess,
  FormWrapper,
} from "@/components/custom/blocks/FormBlock";
import {
  LockIcon,
  MailIcon,
  UserRoundIcon,
} from "@/components/custom/ui/animated-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

const signupSchema = z.object({
  name: z.string().min(2, "Tell us your name."),
  email: z.string().email("That email does not look right."),
  password: z.string().min(8, "Use at least 8 characters."),
});
type SignupValues = z.infer<typeof signupSchema>;

function SignupForm() {
  const [done, setDone] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({ resolver: zodResolver(signupSchema), mode: "onTouched" });

  return (
    <FormWrapper
      title="Create your account"
      description="Leave a field and it is checked. Submit to see the loading state."
      icon={<UserRoundIcon />}
      onSubmit={handleSubmit(async (values) => {
        await wait(1400);
        setDone(values.name);
      })}
    >
      {done ? (
        <FormSuccess
          title={`Welcome, ${done.split(" ")[0]}`}
          description="Your workspace is ready. We sent a confirmation to your inbox."
          actionLabel="Start over"
          onAction={() => {
            reset();
            setDone(null);
          }}
        />
      ) : (
        <>
          <FormField label="Full name" error={errors.name?.message}>
            <FormInput {...register("name")} placeholder="Ada Lovelace" autoComplete="name" icon={<UserRoundIcon />} />
          </FormField>
          <FormField label="Work email" error={errors.email?.message}>
            <FormInput {...register("email")} type="email" placeholder="ada@company.com" autoComplete="email" icon={<MailIcon />} />
          </FormField>
          <FormField label="Password" hint="At least 8 characters." error={errors.password?.message}>
            <FormInput {...register("password")} type="password" placeholder="••••••••" autoComplete="new-password" icon={<LockIcon />} />
          </FormField>
          <FormSubmit isSubmitting={isSubmitting} loadingLabel="Creating workspace">
            Create account
          </FormSubmit>
        </>
      )}
    </FormWrapper>
  );
}

export default function Signup() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-lg p-4 sm:p-6 md:p-8">
        <SignupForm />
      </div>
    </div>
  );
}
```

## Contact

A choice, a message and a thank-you state that replaces the form.

- `FormChoices` is one choice out of a few, with a pill that glides to the selected option.
- `FormSuccess` takes the form's place once it is sent.

```tsx
"use client";

import {
  FormChoices,
  FormField,
  FormSubmit,
  FormSuccess,
  FormTextarea,
  FormWrapper,
} from "@/components/custom/blocks/FormBlock";
import {
  MessageCircleIcon,
  SendIcon,
} from "@/components/custom/ui/animated-icons";
import { useState } from "react";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function ContactForm() {
  const [topic, setTopic] = useState("sales");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  return (
    <FormWrapper
      title="Talk to us"
      description="We reply within one working day."
      icon={<MessageCircleIcon />}
      onSubmit={async (e) => {
        e.preventDefault();
        if (message.trim().length < 10) {
          setError("Add a few more words so we can help.");
          return;
        }
        setError("");
        setSending(true);
        await wait(1400);
        setSending(false);
        setSent(true);
      }}
    >
      {sent ? (
        <FormSuccess
          title="Message sent"
          description="Thanks. Someone from the team will be in touch shortly."
          actionLabel="Send another"
          onAction={() => {
            setSent(false);
            setMessage("");
          }}
        />
      ) : (
        <>
          <FormField label="What is it about?">
            <FormChoices
              label="Topic"
              value={topic}
              onChange={setTopic}
              options={[
                { value: "sales", label: "Sales" },
                { value: "support", label: "Support" },
                { value: "other", label: "Other" },
              ]}
            />
          </FormField>
          <FormField label="Message" error={error}>
            <FormTextarea
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (error) setError("");
              }}
              placeholder="Tell us a little about what you need"
            />
          </FormField>
          <FormSubmit isSubmitting={sending} loadingLabel="Sending">
            Send message
            <SendIcon className="size-4" />
          </FormSubmit>
        </>
      )}
    </FormWrapper>
  );
}

export default function Contact() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-lg p-4 sm:p-6 md:p-8">
        <ContactForm />
      </div>
    </div>
  );
}
```

## Multi-step

A progress bar, back and continue, and fields that blur in at each step.

- `FormStep` blurs its children in whenever its `key` changes.
- `FormProgress` takes the current `step` and the `total`.

```tsx
"use client";

import {
  FormField,
  FormInput,
  FormProgress,
  FormStep,
  FormSubmit,
  FormSuccess,
  FormWrapper,
} from "@/components/custom/blocks/FormBlock";
import {
  ArrowRightIcon,
  BotIcon,
  MailIcon,
} from "@/components/custom/ui/animated-icons";
import { useState } from "react";

const STEPS = ["Account", "Workspace", "Invite"];

function StepsForm() {
  const [step, setStep] = useState(1);
  const [values, setValues] = useState({ email: "", workspace: "", teammate: "" });
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);
  const set = (key: keyof typeof values) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((v) => ({ ...v, [key]: e.target.value }));
    if (error) setError("");
  };

  const next = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 1 && !/^\S+@\S+\.\S+$/.test(values.email)) return setError("Enter a valid email to continue.");
    if (step === 2 && values.workspace.trim().length < 2) return setError("Give your workspace a name.");
    setError("");
    if (step === 3) return setDone(true);
    setStep(step + 1);
  };

  return (
    <FormWrapper title="Set up your workspace" icon={<BotIcon />} onSubmit={next}>
      {done ? (
        <FormSuccess
          title="You are all set"
          description={`${values.workspace} is ready. Invites go out in a moment.`}
          actionLabel="Run it again"
          onAction={() => {
            setDone(false);
            setStep(1);
            setValues({ email: "", workspace: "", teammate: "" });
          }}
        />
      ) : (
        <>
          <FormProgress step={step} total={3} label={STEPS[step - 1]} />
          <FormStep key={step}>
            {step === 1 && (
              <FormField label="Email" error={error}>
                <FormInput type="email" value={values.email} onChange={set("email")} placeholder="ada@company.com" icon={<MailIcon />} />
              </FormField>
            )}
            {step === 2 && (
              <FormField label="Workspace name" error={error}>
                <FormInput value={values.workspace} onChange={set("workspace")} placeholder="Acme Studio" />
              </FormField>
            )}
            {step === 3 && (
              <FormField label="Invite a teammate" optional hint="We will send them a link.">
                <FormInput type="email" value={values.teammate} onChange={set("teammate")} placeholder="grace@company.com" icon={<MailIcon />} />
              </FormField>
            )}
          </FormStep>
          <div className="flex gap-3">
            {step > 1 && (
              <button
                type="button"
                onClick={() => {
                  setError("");
                  setStep(step - 1);
                }}
                className="h-12 rounded-full bg-[#F7F7F6] px-6 text-sm font-medium text-foreground transition-colors duration-500 hover:bg-[#EFEFED] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-background/50 dark:hover:bg-background/70"
              >
                Back
              </button>
            )}
            <FormSubmit className="mt-0 flex-1">
              {step === 3 ? "Finish" : "Continue"}
              <ArrowRightIcon className="size-4" />
            </FormSubmit>
          </div>
        </>
      )}
    </FormWrapper>
  );
}

export default function SetupSteps() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-lg p-4 sm:p-6 md:p-8">
        <StepsForm />
      </div>
    </div>
  );
}
```

## About Shadcn Form

**What it is.** A set of form parts on one soft tray: `FormWrapper`, `FormField`, `FormInput`, `FormTextarea`, `FormChoices`, `FormSubmit`, `FormProgress`, `FormStep` and `FormSuccess`. They carry layout, labels, errors and motion; the state is yours, with `useState` or `react-hook-form` and Zod.

**How it is built.** React with no animation library. Fields sit in soft gray wells with no border, an error opens a row for itself and blurs in, and the form arrives top to bottom. `FormField` links its label, hint and error to the control with `id`, `aria-invalid` and `aria-describedby`. It follows your theme's `--primary`, so the Themes page restyles it.

**When to use it.** Sign-up and contact forms, onboarding flows, settings pages and anywhere fields need consistent spacing and validation styling.

## For AI agents

**When to use**

- Any form that needs consistent fields, validation messages and a submit button: sign-up, contact, onboarding, settings

**When not to use**

- A login or register screen with social buttons: use [Auth Forms](https://avaraui.com/docs/nextjs/auth-forms)
- Selecting from a long list: use [Select](https://avaraui.com/docs/nextjs/select)

**Agent notes**

- Named exports from `@/components/custom/blocks/FormBlock`: `FormWrapper`, `FormField`, `FormError`, `FormInput`, `FormTextarea`, `FormChoices`, `FormSubmit`, `FormProgress`, `FormStep`, `FormSuccess`
- Layout and styling only: bring your own state. With react-hook-form, spread `register("name")` on `FormInput` or `FormTextarea` (they forward the ref) and pass `errors.name?.message` to `FormField`
- `FormField` clones its single child to add `id`, `aria-invalid` and `aria-describedby`, so give it one control as the child
- `FormSubmit` is `type="submit"`; pass `isSubmitting` to disable it and show `loadingLabel`
- Honours `prefers-reduced-motion`: fields and errors appear without animating

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `FormWrapper` | `title / description` | `string` | - | Header text. |
| `FormWrapper` | `icon` | `ReactNode` | - | A chip above the title. |
| `FormWrapper` | `onSubmit` | `(e: FormEvent) => void` | - | Renders a `form` element. Without it the children render in a `div`. |
| `FormField` | `label / hint` | `string` | - | The label, and a note under the control. |
| `FormField` | `error` | `string` | - | Opens an error row under the control. |
| `FormField` | `optional` | `boolean` | `false` | Marks the field as optional. |
| `FormInput` | `icon` | `ReactNode` | - | A leading icon inside the field. Other `input` attributes pass through. |
| `FormTextarea` | `rows` | `number` | `4` | Visible lines. Other `textarea` attributes pass through. |
| `FormChoices` | `options / value / onChange` | `&#123; value, label &#125;[], string, function` | Required | One choice out of a few. |
| `FormChoices` | `label` | `string` | Required | Names the group for screen readers. |
| `FormSubmit` | `isSubmitting` | `boolean` | `false` | Disables the button and shows a spinner. |
| `FormSubmit` | `loadingLabel` | `string` | `"Please wait"` | Text beside the spinner. |
| `FormProgress` | `step / total / label` | `number, number, string` | step, total required | The current step from 1, the number of steps, and its name. |
| `FormSuccess` | `title / description / actionLabel / onAction` | `string, string, string, function` | - | The state after a submit. |

## Works with other components

- Open a form in a [Dialog](https://avaraui.com/docs/nextjs/dialog) or a [Drawer](https://avaraui.com/docs/nextjs/drawer).
- Add a photo field with the `photo` [File Upload](https://avaraui.com/docs/nextjs/file-upload) dropzone.
- Collect a score with [Star Rating](https://avaraui.com/docs/nextjs/star-rating) (`RatingPicker`) at the end of a flow.

## Does Form require react-hook-form or Zod?

No. The parts hold no state, so plain `useState` works. With react-hook-form, spread `register("field")` on `FormInput` and pass `errors.field?.message` to `FormField`.

## How do I show validation errors?

Pass the message to `FormField` as `error`. The row opens under the control, the text blurs in, the control gets a destructive ring and `aria-invalid`, and an empty `error` closes it again.

## How do I stop users from submitting twice?

Pass `isSubmitting` to `FormSubmit`, for example react-hook-form's `formState.isSubmitting`. The button disables itself and swaps its label for a spinner and `loadingLabel`.

## How do I build a multi-step form?

Hold the step in state, render `FormProgress` with it, and put each step's fields in a `FormStep` with `key={step}` so they blur in on every change.

## How do I change the form colours?

The button, the focus ring and the progress bar use your theme's `--primary`. Change the theme or the picker above rather than passing a colour.

---

Live previews and every example: https://avaraui.com/docs/nextjs/form
