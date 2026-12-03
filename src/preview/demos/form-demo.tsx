"use client";

import {
  FormChoices,
  FormField,
  FormInput,
  FormProgress,
  FormStep,
  FormSubmit,
  FormSuccess,
  FormTextarea,
  FormWrapper,
} from "@/components/custom/blocks/FormBlock";
import {
  ArrowRightIcon,
  BotIcon,
  LockIcon,
  MailIcon,
  MessageCircleIcon,
  SendIcon,
  UserRoundIcon,
} from "@/components/custom/ui/animated-icons";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import * as z from "zod";

export type FormDemoType = "signup" | "contact" | "steps";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/* ---------------------------------------------------------------- signup */
const signupSchema = z.object({
  name: z.string().min(2, "Tell us your name."),
  email: z.string().email("That email does not look right."),
  password: z.string().min(8, "Use at least 8 characters."),
});
type SignupValues = z.infer<typeof signupSchema>;

function Signup() {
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

/* --------------------------------------------------------------- contact */
function Contact() {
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

/* ----------------------------------------------------------------- steps */
const STEPS = ["Account", "Workspace", "Invite"];

function Steps() {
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

export default function FormDemo({ demoType = "signup" }: { demoType?: FormDemoType }) {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-lg p-4 sm:p-6 md:p-8">
        {demoType === "signup" && <Signup />}
        {demoType === "contact" && <Contact />}
        {demoType === "steps" && <Steps />}
      </div>
    </div>
  );
}
