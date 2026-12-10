import type { PageVariants } from "./types";

/**
 * Split flap: 3 skins of one registry item (`split-flap`), chosen with the
 * `variant` prop. Claims come from
 * src/app/docs/[framework]/split-flap/page.mdx.
 */
export const splitFlap: PageVariants = {
  slug: "split-flap",
  intro: "A split-flap (Solari board) display with 3D flipping cards, a horizontal crease and synthesised click sounds, in three skins: soft, ivory and flip clock. Characters follow the theme's --primary colour, and `clock` shows the live time.",
  gotchas: [
    "All three are looks of the one `split-flap` item: install it once and set `variant` from the index.",
    "Characters use the `--primary` token unless `color` is passed.",
    "`clock` ignores `text` and `messages` and shows the visitor's local time as HH:MM:SS.",
    "The click sounds are synthesised with the Web Audio API, so no audio files are needed.",
  ],
  variants: [
    {
      id: "soft",
      group: "Modern",
      label: "Soft",
      summary: "Borderless cards on your theme tokens, lit by shadow. The default.",
      bestFor: ["products that follow the Avara or shadcn theme"],
      avoidIf: ["you want a strong retro feel"],
      traits: ["theme tokens", "no border", "soft shadow"],
      item: "split-flap",
      demo: "split-flap",
      example: "Soft",
      props: { variant: "soft" },
      setProps: { variant: "soft" },
    },
    {
      id: "ivory",
      group: "Retro",
      label: "Ivory, classic mechanical",
      summary: "Warm off-white flap cards in a retro Solari style.",
      bestFor: ["a retro, travel or departures-board feel"],
      avoidIf: ["your brand is clean and modern"],
      traits: ["warm off-white flaps", "click sounds"],
      item: "split-flap",
      demo: "split-flap",
      example: "Ivory",
      props: { variant: "ivory" },
      setProps: { variant: "ivory" },
    },
    {
      id: "flip-clock",
      group: "Bold",
      label: "Flip clock",
      summary: "Large rounded dark cards. With `clock` it shows the live time with seconds.",
      bestFor: ["clocks, countdown-style numbers and big digits"],
      avoidIf: ["long sentences"],
      traits: ["big rounded cards", "dark tiles", "live clock"],
      item: "split-flap",
      demo: "split-flap",
      example: "Flip clock",
      props: { variant: "flip-clock", clock: true },
      setProps: { variant: "flip-clock" },
    },
  ],
};
