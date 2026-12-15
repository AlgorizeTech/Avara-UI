import type { PageVariants } from "./types";

/**
 * Color Picker: 3 styles over 2 registry items: `color-picker` (studio, palette, chosen with
 * `variant`) and `gradient-picker`. All three rest as the same short pill and open in the page
 * flow. Claims come from src/app/docs/[framework]/color-picker/page.mdx.
 */
export const colorPicker: PageVariants = {
  slug: "color-picker",
  intro: "A colour field that stays a short pill until it is used, then blurs open in place. Three styles: a full studio, a tone palette and a CSS gradient editor.",
  whenNot: [
    {
      use: "Popover",
      slug: "popover",
      reason: "when the picker should float over a toolbar instead of opening in the page",
    },
  ],
  gotchas: [
    "Studio and palette are looks of the one `color-picker` item (set `variant`). The gradient editor is its own `gradient-picker` item: install only the one the user picked.",
    "`onChange` receives a colour string in `format` for studio and palette, and a CSS gradient string for gradient. The HEX / RGB / HSL switch inside the panel only changes what is shown and copied.",
    "It opens in the page flow and pushes content down. Wrap it in a Popover to float it.",
  ],
  variants: [
    {
      id: "studio",
      label: "Studio",
      summary: "Saturation area, hue and opacity sliders, a typed value, presets and recent colours.",
      bestFor: ["a brand or theme colour where people need any exact colour"],
      avoidIf: ["people should only choose from a fixed set of tones"],
      traits: ["2D area", "hue and opacity sliders", "typed HEX, RGB or HSL", "eyedropper", "recent colours"],
      item: "color-picker",
      demo: "color-picker",
      example: "Studio",
      props: { variant: "studio" },
      setProps: { variant: "studio" },
    },
    {
      id: "palette",
      label: "Palette",
      summary: "Eight hue families in five tones plus neutrals, with a field for an exact value.",
      bestFor: ["tag, label or highlight colours that should always look good"],
      avoidIf: ["you need fine control over saturation and brightness or an opacity value"],
      traits: ["tone grid", "one tap to pick", "typed value", "no opacity"],
      item: "color-picker",
      demo: "color-picker",
      example: "Palette",
      props: { variant: "palette" },
      setProps: { variant: "palette" },
    },
    {
      id: "gradient",
      label: "Gradient",
      summary: "Two to four draggable stops, linear, radial or conic, and one-click CSS copy.",
      bestFor: ["backdrops, banners and button fills that use a gradient"],
      avoidIf: ["you only need a single flat colour"],
      traits: ["draggable stops", "linear, radial and conic", "angle slider", "outputs a CSS gradient string"],
      item: "gradient-picker",
      demo: "color-picker",
      example: "Gradient",
      props: { variant: "gradient" },
      setProps: { variant: "gradient" },
    },
  ],
};
