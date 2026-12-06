import type { PageVariants } from "./types";

/**
 * Input: 3 looks of one registry item (`input`), chosen with the `variant`
 * prop. Clear button, count, validation and autocomplete are props, so those
 * examples are not listed. Claims come from
 * src/app/docs/[framework]/input/page.mdx.
 */
export const input: PageVariants = {
  slug: "input",
  intro: "A soft, shadow-lit text field in three looks: a gray well in a white pill, a floating label, and a password field with a live strength meter.",
  whenNot: [
    {
      use: "File Upload",
      slug: "file-upload",
      reason: "for drag-and-drop or file selection fields",
    },
    {
      use: "OTP Input",
      slug: "otp-input",
      reason: "for one-time and verification codes",
    },
  ],
  gotchas: [
    "All three are looks of the one `input` item: install it once and set `variant` from the index.",
    "A clear button is `clearable`, a character count is `showCount` and autocomplete is the `suggestions` prop: none of them is a different design.",
  ],
  variants: [
    {
      id: "soft",
      label: "Soft",
      group: "Fields",
      summary: "A gray well inside a white, shadowed pill that deepens on hover and focus.",
      bestFor: ["a calm field on a busy or tinted surface"],
      avoidIf: ["the form must be as compact as possible"],
      traits: ["gray well", "white margin", "soft shadow"],
      item: "input",
      demo: "input",
      example: "Soft",
      props: { variant: "soft" },
      setProps: { variant: "soft" },
      generalItem: true,
    },
    {
      id: "floating",
      label: "Floating label",
      group: "Fields",
      summary: "A taller field whose label glides from the placeholder spot to the top on focus.",
      bestFor: ["compact sign-in and checkout forms"],
      avoidIf: ["fields need a long visible instruction above them"],
      traits: ["label inside", "glides up on focus"],
      item: "input",
      demo: "input",
      example: "Floating label",
      props: { variant: "floating" },
      setProps: { variant: "floating" },
      generalItem: true,
    },
    {
      id: "password-strength",
      label: "Password strength",
      group: "Password",
      summary: "A password field with a 4-segment meter, rule chips and a strong-password generator.",
      bestFor: ["sign-up or password-reset forms that need immediate feedback"],
      avoidIf: ["you only need a plain masked password input"],
      traits: ["4-segment meter", "rule chips", "generate button"],
      item: "input",
      demo: "input",
      example: "Password strength",
      props: { variant: "password-strength" },
      setProps: { variant: "password-strength" },
      generalItem: true,
    },
  ],
};
