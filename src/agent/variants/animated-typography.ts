import type { PageVariants } from "./types";

/**
 * Animated typography: 3 registry items for 3 kinds of text motion. `animated-typography`
 * holds the ten per-text effects; `rotating-text` and `text-entrance` hold the rotators and
 * the one-shot entrances that used to be `variant` values of the same item. The old values
 * still work on `animated-typography`, which forwards them and so installs all three.
 * Claims come from src/app/docs/[framework]/animated-typography/page.mdx.
 */
export const animatedTypography: PageVariants = {
  slug: "animated-typography",
  intro: "Headings and paragraphs whose wording moves: a per-text effect that plays once, words that rotate inside a line, or letters and words that enter one after another.",
  gotchas: [
    "Each kind is its own item: `animated-typography` renders `AnimatedTypographyBlock` (`variant`), `rotating-text` renders `RotatingText` (`effect`, `words`) and `text-entrance` renders `TextEntrance` (`effect`). Install only the one the user picks.",
    "Passing `variant=\"typewriter\"` or `variant=\"char-rise\"` to `AnimatedTypographyBlock` still works but forwards to the other two items, which installing `animated-typography` also pulls in.",
    "`text` is what screen readers announce: for rotating words set it to the first word and pass the list in `words`.",
  ],
  variants: [
    {
      id: "text-effects",
      label: "Per-text effects",
      summary: "One effect plays over the whole text: scramble, colour reveal, flip, spring, spotlight, underline, blur rise and more.",
      bestFor: ["a section title or callout that should draw the eye once", "text that animates in as a whole line"],
      avoidIf: ["a word in the middle of a line should change over time"],
      traits: ["ten effects", "plays once", "rich children for blur-rise and color-wipe"],
      item: "animated-typography",
      demo: "animated-typography",
      example: "Matrix Scramble Decryption",
      props: { singleVariant: "matrix-scramble" },
      setProps: { variant: "matrix-scramble" },
    },
    {
      id: "rotating-text",
      label: "Rotating words",
      summary: "A list of words cycles inside a line, with the text before it fixed or following the word.",
      bestFor: ["a value proposition such as \"Build beautiful interfaces\" where the last word changes"],
      avoidIf: ["the text is a single fixed sentence"],
      traits: ["letter-bounce, typewriter, word-flip, blur-swap", "words list", "prefix fixed or fluid"],
      item: "rotating-text",
      demo: "animated-typography",
      example: "Letter Bounce Word Rotator",
      props: { singleVariant: "letter-bounce", titlePrefix: "Build beautiful ", customText: "interfaces", words: ["interfaces", "components", "products"] },
      setProps: { effect: "letter-bounce" },
    },
    {
      id: "text-entrance",
      label: "Letter and word entrances",
      summary: "Each letter or word enters in turn from a small offset, a turn or a blur, once.",
      bestFor: ["a headline that arrives letter by letter or word by word"],
      avoidIf: ["the wording changes over time"],
      traits: ["char-rise, wave, spin-in, blur-in-up", "per-token stagger", "renderWord for blur-in-up"],
      item: "text-entrance",
      demo: "animated-typography",
      example: "Char Rise",
      props: { singleVariant: "char-rise" },
      setProps: { effect: "char-rise" },
    },
  ],
};
