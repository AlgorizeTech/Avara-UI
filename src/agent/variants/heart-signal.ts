import type { PageVariants } from "./types";

/**
 * Heart signal: 2 designs of one registry item (`heart-signal`), chosen with
 * the `variant` prop. Claims come from
 * src/app/docs/[framework]/heart-signal/page.mdx.
 */
export const heartSignal: PageVariants = {
  slug: "heart-signal",
  intro: "A heart-rate readout in two designs: a vitals card with a live ECG trace and a compact strip that opens into it. It animates the bpm you pass; it does not read a sensor.",
  whenNot: [
    { use: "Chart", slug: "chart", reason: "you need real history over time rather than a live-looking readout" },
    { use: "Live Pulse Pill", slug: "live-pulse-pill", reason: "you only need a small live status badge" },
  ],
  gotchas: [
    "Both are looks of the one `heart-signal` item: install it once and set `variant` from the index.",
    "`bpm` is a number you supply, not a measured value.",
  ],
  variants: [
    {
      id: "monitor",
      label: "Vitals monitor",
      summary: "A card with the reading, its zone, a scrolling ECG trace and min, average and max wells.",
      bestFor: ["a health or fitness dashboard"],
      avoidIf: ["you need a one-line status"],
      traits: ["ECG trace", "live drift", "min avg max", "zone chip"],
      item: "heart-signal",
      demo: "heart-signal",
      example: "Vitals monitor",
      props: {"variant": "monitor"},
      setProps: {"variant": "monitor"},
    },
    {
      id: "strip",
      label: "Compact strip",
      summary: "The reading and a short ECG trace in one pill that grows into the vitals card when pressed.",
      bestFor: ["a header or a watch face"],
      avoidIf: ["you always want the full card showing"],
      traits: ["one pill", "expands on press", "mini trace"],
      item: "heart-signal",
      demo: "heart-signal",
      example: "Compact strip",
      props: {"variant": "strip"},
      setProps: {"variant": "strip"},
    },
  ],
};
