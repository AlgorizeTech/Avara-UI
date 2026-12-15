import type { PageVariants } from "./types";

/**
 * Secure Envelope: 5 ready-made designs, each its own registry item
 * (`voucher-envelope`, `folder-envelope`, ...) and component, plus the `envelope`
 * core for a custom look. The demo picks one with `preset`. `interactionMode` (step-flip or auto-flip) is how the
 * card moves, a behaviour, so it is not a separate variant. Claims come from
 * src/app/docs/[framework]/secure-envelope/page.mdx.
 */
export const secureEnvelope: PageVariants = {
  slug: "secure-envelope",
  intro:
    "An interactive sleeve with a double-sided card that slides out, lands on the sleeve and flips in 3D. Five ready-made designs: a classic voucher, a confidential dossier folder, a biometric smartcard, a rail ticket and a boarding pass.",
  whenNot: [
    { use: "Wallet", slug: "wallet", reason: "you need a stack of several payment cards, not one flipping pass" },
    { use: "Folder", slug: "folder", reason: "you are showing files or photos in a folder, not a single pass" },
  ],
  gotchas: [
    "Each design is its own item (`voucher-envelope`, `folder-envelope`, `smart-card-envelope`, `train-ticket-envelope`, `boarding-pass-envelope`): install only the one the user picks, and render its component. Every design also installs `envelope`. For a new look, install `envelope` alone and compose `Envelope` with its parts. The old `secure-envelope` item still works but installs all of them.",
    "`interactionMode` is how it moves, not a design: `step-flip` (the default) takes three clicks (slide out, flip, return) and `auto-flip` slides and flips on the first click.",
    "Each design takes its own flat props (for example `holderName` for the smartcard, `passengerName` for the ticket), so pass the fields for the design you picked. The old `SecureEnvelope` with `cardDesign` and `data` is deprecated.",
  ],
  variants: [
    {
      id: "confidential-folder",
      label: "Confidential folder",
      group: "Dossier and ID",
      summary: "A manila dossier folder with a CONFIDENTIAL stamp and a hot pink card that slides out of it.",
      bestFor: ["a security dossier or classified-file reveal", "a bold, playful hero moment"],
      avoidIf: ["you want a serious payment or ticket look"],
      traits: ["manila folder", "stamp badge", "step-flip", "slide-out card"],
      item: "folder-envelope",
      demo: "secure-envelope",
      example: "Confidential dossier folder with a stamped slide-out memo card",
      props: { preset: "folder", interactionMode: "step-flip" },
    },
    {
      id: "smart-card",
      label: "Biometric smartcard",
      group: "Dossier and ID",
      summary: "An identity smartcard in an encrypted key-vault sleeve, with a chip, NFC glyph and clearance badge.",
      bestFor: ["a VIP access pass or digital ID", "a security or fintech product page"],
      avoidIf: ["you want a lighthearted look"],
      traits: ["smartcard", "chip and NFC glyph", "clearance badge", "step-flip"],
      item: "smart-card-envelope",
      demo: "secure-envelope",
      example: "Biometric smart ID card in a key-vault sleeve",
      props: { preset: "smart-card", interactionMode: "step-flip" },
    },
    {
      id: "classic-voucher",
      label: "Classic voucher",
      group: "Pass and ticket",
      summary: "A reward voucher in a sleeve: the first click slides it out and flips it, the second returns it.",
      bestFor: ["a reward or discount voucher", "a membership offer"],
      avoidIf: ["you need passenger or seat details"],
      traits: ["voucher", "auto-flip", "default design"],
      item: "voucher-envelope",
      demo: "secure-envelope",
      example: "Reward voucher that slides out and flips to its terms",
      props: { preset: "voucher", interactionMode: "auto-flip" },
    },
    {
      id: "train-ticket",
      label: "Rail ticket",
      group: "Pass and ticket",
      summary: "A high-speed rail ticket with passenger details, a vertical barcode and a tear-off stub.",
      bestFor: ["travel, event or transport ticketing", "a booking confirmation"],
      avoidIf: ["there is no route, seat or passenger to show"],
      traits: ["ticket", "barcode", "tear-off stub", "step-flip"],
      item: "train-ticket-envelope",
      demo: "secure-envelope",
      example: "Rail ticket with route, seat details and a barcode stub",
      props: { preset: "train-ticket", interactionMode: "step-flip" },
    },
    {
      id: "boarding-pass",
      label: "Boarding pass",
      group: "Pass and ticket",
      summary: "A boarding pass with large origin and destination codes, flight details and a barcode stub.",
      bestFor: ["airline or travel booking confirmations", "a VIP lounge or priority-boarding pass"],
      avoidIf: ["there is no route, flight or passenger to show"],
      traits: ["boarding pass", "airport codes", "barcode stub", "step-flip"],
      item: "boarding-pass-envelope",
      demo: "secure-envelope",
      example: "Airline boarding pass with route codes and flight details",
      props: { preset: "boarding-pass", interactionMode: "step-flip" },
    },
    {
      id: "custom",
      label: "Build your own",
      group: "Pass and ticket",
      summary: "An envelope assembled from the exported parts with your own content, such as an event invitation.",
      bestFor: ["a pass or invitation none of the five designs fits"],
      avoidIf: ["one of the five ready-made designs already matches"],
      traits: ["compose parts", "own content", "no preset fields"],
      item: "envelope",
      demo: "secure-envelope",
      example: "Event invitation built from the envelope parts",
      props: { preset: "custom" },
    },
  ],
};
