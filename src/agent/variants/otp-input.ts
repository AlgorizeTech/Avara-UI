import type { PageVariants } from "./types";

/**
 * OTP input: 2 looks of one registry item (`otp-input`), chosen with the
 * `variant` prop. Claims come from
 * src/app/docs/[framework]/otp-input/page.mdx.
 */
export const otpInput: PageVariants = {
  slug: "otp-input",
  intro: "A one-time-code card with no confirm button: the last digit starts the check, then it glides into a confirmation. Two looks for the boxes: soft boxes or a baseline rule.",
  gotchas: [
    "Both are looks of the one `otp-input` item: install it once and set `variant` from the index.",
    "Always pass `verify`: without it every code passes after a short wait, which is only a demo.",
  ],
  variants: [
    {
      id: "default",
      label: "Boxed",
      summary: "Soft rounded boxes, white once filled, with a ring on the next empty one. The default look.",
      bestFor: ["a verification step that should clearly read as a code entry"],
      avoidIf: ["you want a lighter, line-only field"],
      traits: ["soft boxes", "default look", "`length` prop"],
      item: "otp-input",
      demo: "otp-input",
      example: "Email",
      props: { destination: "jordan@lumen.app" },
    },
    {
      id: "underline",
      label: "Underline",
      summary: "Each box is reduced to a baseline rule that darkens as it fills.",
      bestFor: ["a minimal, editorial verification screen"],
      avoidIf: ["you want each digit in its own box"],
      traits: ["baseline rules"],
      item: "otp-input",
      demo: "otp-input",
      example: "Underline",
      props: { variant: "underline", destination: "jordan@lumen.app" },
      setProps: { variant: "underline" },
    },
  ],
};
