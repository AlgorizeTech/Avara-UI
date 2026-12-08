---
title: "Shadcn QR Code"
description: "Shadcn QR Code. A QR code suite for React: a studio where people make their own codes, the soft-animated generator it is built on, and a reader for QR images."
url: https://avaraui.com/docs/nextjs/qr-code-generator
---

# Shadcn QR Code

A QR code suite for React: a studio where people make their own codes, the soft-animated generator it is built on, and a reader for QR images.

Everything runs in the browser. Type, pick a pattern and the code re-forms with a soft blur, then save it as PNG or SVG. The studio, the generator and the reader are separate components with separate install commands.

## QR studio

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/qr-code-studio.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/qr-code-studio
```

### QR studio

Pick what the code holds, style it, then save it as PNG or SVG.

- `defaultType="wifi"` opens on another tab: `link`, `text`, `wifi` or `contact`. Wi-Fi and contact tabs make codes a phone camera acts on.

```tsx
"use client";

import { QrCodeStudio } from "@/components/custom/blocks/QrCodeStudioBlock";

export default function QrStudioExample() {
  return <QrCodeStudio />;
}
```

### QR generator

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/qr-code-generator.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/qr-code-generator
```

### Patterns & levels

- `shape="dots"` sets the module style: `square`, `rounded` or `dots`. The three corner markers follow it.
- `level` sets redundancy: `L`, `M`, `Q` or `H`. Higher survives more damage but packs the pattern denser.
- `logo` takes an image URL and cuts its square out of the centre; `L` and `M` are lifted to `Q` so the code still scans.

```tsx
import { QrCodeGenerator } from "@/components/custom/blocks/QrCodeGeneratorBlock";

const tiles = [
  { shape: "square", size: 112, level: "M" },
  { shape: "rounded", size: 144, level: "Q" },
  { shape: "dots", size: 176, level: "H" },
] as const;

export default function QrGallery() {
  return (
    <div className="flex flex-wrap items-end justify-center gap-4 sm:gap-6">
      {tiles.map((t) => (
        <div key={t.shape} className="flex flex-col items-center gap-3">
          <div className="rounded-[1.25rem] bg-card p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]">
            <QrCodeGenerator
              value="https://example.com"
              size={t.size}
              shape={t.shape}
              level={t.level}
              bgColor="transparent"
              fgColor="currentColor"
              className="text-primary"
            />
          </div>
          <span className="text-xs text-muted-foreground">
            {t.shape} · level {t.level}
          </span>
        </div>
      ))}
    </div>
  );
}
```

## QR reader

A separate component with its own dependencies. Decoding happens entirely in the browser.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/qr-code-reader.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/qr-code-reader
```

### QR reader

- `onRead` on `QrCodeReader` receives the decoded payload. Nothing is uploaded.

```tsx
"use client";

import { QrCodeReader } from "@/components/custom/blocks/QrCodeReaderBlock";

export default function ReaderExample() {
  // Click or drag-and-drop a QR image; onRead fires with the decoded string.
  return <QrCodeReader onRead={(data) => console.log("Scanned QR:", data)} />;
}
```

## About Shadcn QR Code

**What it is.** **Shadcn QR Code** is three client-side components. `QrCodeStudio` is a finished tool with link, text, Wi-Fi and contact tabs, pattern, theme-coloured pattern and logo controls and PNG, SVG and copy actions. `QrCodeGenerator` is the SVG renderer under it. `QrCodeReader` decodes uploaded or dropped QR images.

**How it is built.** The matrix comes from `uqr`, and the generator draws it as SVG paths, one per row, so a square code stays a few hundred path commands. The code blurs in row by row on mount and on every change, then clears its filter; `prefers-reduced-motion` shows the end state. The studio uses the house sliding-pill switch, animated icons and theme tokens. `QrCodeReader` draws the image to a hidden canvas and decodes it with `jsqr`.

**When to use it.** Use the studio where people make their own codes (a link-in-bio page, a Wi-Fi card, a business contact), and the generator for fixed codes such as tickets, checkout links and two-factor setup screens.

## For AI agents

**When to use**

- Letting a user make a QR code for a link, text, Wi-Fi network or contact and save it as PNG or SVG (`QrCodeStudio`)
- Showing a known string as a scannable SVG code (`QrCodeGenerator`)
- Reading the text out of an uploaded or dropped QR image, entirely in the browser (`QrCodeReader`)

**When not to use**

- A plain file upload with no QR decoding: use [File Upload](https://avaraui.com/docs/nextjs/file-upload)
- Copying a value to the clipboard: use [Copy Button](https://avaraui.com/docs/nextjs/copy-button)

**Agent notes**

- Install `qr-code-studio`, `qr-code-generator` or `qr-code-reader`. The studio pulls the generator in as a dependency.
- `QrCodeStudio` takes `defaultType`, `defaultUrl` and `className` only. Its preview sits on a white plate so exports stay scannable in dark mode.
- `QrCodeGenerator` takes `value` (required), `size`, `shape` (`"square" | "rounded" | "dots"`), `level`, `logo`, `fgColor`, `bgColor`, `includeMargin` and `animate`. The scanned text always equals `value`. Ask which pattern the user wants.
- Pass `onRead={(data) => ...}` to `QrCodeReader`. It reads still images (dropped, browsed or pasted, no camera) and calls the latest `onRead` once per successful decode.

## Props Reference

### QrCodeStudio

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `defaultType` | `"link" \| "text" \| "wifi" \| "contact"` | `"link"` | The tab shown first. |
| `defaultUrl` | `string` | `"https://example.com"` | The link filled in at the start. |
| `className` | `string` | `undefined` | Classes for the outer tray. |

### QrCodeGenerator

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | Required | The text to encode. An empty string shows a quiet "No value" placeholder; text too long for one code shows "Too much data". |
| `size` | `number` | `128` | Width and height in pixels. The SVG shrinks to fit a narrower parent. |
| `shape` | `"square" \| "rounded" \| "dots"` | `"square"` | Module style. The three corner markers follow it. |
| `level` | `"L" \| "M" \| "Q" \| "H"` | `"M"` | Error correction. Applied as given, with nothing added to `value`. |
| `logo` | `string` | `undefined` | Image URL or data URL for the centre. Its square is cut out of the pattern and `L` or `M` is lifted to `Q`. |
| `fgColor` | `string` | `"#000000"` | Pattern colour. Any CSS colour, including `"currentColor"`. |
| `bgColor` | `string` | `"#FFFFFF"` | Background colour, including `"transparent"`. |
| `includeMargin` | `boolean` | `false` | Adds the 4-module quiet zone. |
| `animate` | `boolean` | `true` | Blur the code in, row by row, on mount and when the pattern changes. |
| `className` | `string` | `undefined` | Classes for the wrapping `div`. Other `div` attributes and a `ref` go there too. |

### QrCodeReader

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `onRead` | `(data: string) => void` | `undefined` | Called with the text decoded from an image. |
| `className` | `string` | `undefined` | Classes for the outer wrapper. |

## Works with other components

- Place `QrCodeGenerator` beside an [Invoice](https://avaraui.com/docs/nextjs/invoice) to give the bill a scannable payment link.
- Add a [Copy Button](https://avaraui.com/docs/nextjs/copy-button) next to the generator to copy the string you encode.
- Use [File Upload](https://avaraui.com/docs/nextjs/file-upload) when the upload is a plain document and no QR decoding is needed.

## What can `QrCodeStudio` encode?

Four things. A link or plain text is encoded as written. The Wi-Fi tab builds a `WIFI:T:...;S:...;P:...;;` payload, and the Contact tab a vCard 3.0, and both are recognised by phone cameras, which offer to join the network or save the contact.

## How do I save a code from `QrCodeStudio`?

PNG renders the SVG at 1024 px and downloads it, SVG downloads the vector with the colour baked in, and the round button copies the encoded text. All three stay disabled until a field has content.

## Why does `level` no longer change the scanned text?

Older versions appended a suffix such as `#m1` to `value` for `M`, `Q` and `H`, so scanners read it back. `QrCodeGenerator` now encodes `value` exactly and passes `level` to the encoder, which makes the pattern denser without touching the text.

## What do the `L`, `M`, `Q` and `H` levels mean?

They are the four QR error-correction levels (about 7, 15, 25 and 30 percent recoverable). Higher survives more smudging or a logo but packs a denser pattern, so raise `size` for `Q` and `H`.

## Does `logo` hurt scanning?

The logo covers about 22 percent of the width, and its modules are removed rather than hidden. With a logo, `L` and `M` are lifted to `Q` so enough redundancy remains. Test with a real phone, and keep the logo high-contrast.

## How do I colour `QrCodeGenerator` with my theme?

Set `fgColor="currentColor"` and give `className` a text colour such as `text-primary`. Keep strong contrast between pattern and background, or scanners fail.

## Does `QrCodeReader` upload the image or use the camera?

Neither. It accepts one still image by click or drag-and-drop, draws it to a hidden canvas scaled to at most 800 px, and decodes it in the browser with `jsqr`. Nothing is sent to a server.

---

Live previews and every example: https://avaraui.com/docs/nextjs/qr-code-generator
