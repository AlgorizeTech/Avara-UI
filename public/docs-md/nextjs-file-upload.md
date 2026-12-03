---
title: "Shadcn File Upload"
description: "A file upload dropzone in three designs, an upload queue with progress and retry, and a folder drop target. Shadcn/ui with GSAP and Motion builds."
url: https://avaraui.com/docs/nextjs/file-upload
---

# Shadcn File Upload

A file upload suite: a drag-and-drop dropzone in three designs, an upload queue with progress and retry, and a folder drop target.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/folder.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/folder
```

Or the Motion build (same props, same file — install one):

```bash
npx shadcn@latest add https://avaraui.com/r/folder-motion.json
```

### Folder drop target

The `Folder` block as an upload surface: drop files on it or click to browse. Each dropped file becomes a card with its own progress bar.

- Use `interactive` to enable drag-and-drop and click-to-browse. `onFiles` receives the dropped or picked `File[]`.
- `peek={0}` keeps the folder empty until the first drop. Without it the folder shows three placeholder cards.
- `progress` drives the bar across the pocket (0–100); a per-file `progress` draws a bar on that card.

```tsx
"use client";

import { Folder, type FolderFile } from "@/components/custom/blocks/FolderBlock";
import { Image } from "lucide-react";
import { useState } from "react";

export default function DropZone() {
  const [files, setFiles] = useState<FolderFile[]>([]);
  const [progress, setProgress] = useState<number>();

  // Replace the timer with your real upload — set each file's progress and
  // the overall figure as bytes go out; the bars vanish once they reach 100.
  const onFiles = (incoming: File[]) => {
    setFiles((prev) => [
      ...prev,
      ...incoming.map((f) => ({
        name: f.name,
        progress: 0,
        thumb: f.type.startsWith("image/") ? URL.createObjectURL(f) : undefined,
      })),
    ]);
    let p = 0;
    const id = setInterval(() => {
      p = Math.min(100, p + 4);
      setProgress(p);
      setFiles((prev) => prev.map((f) => (f.progress! < 100 ? { ...f, progress: p } : f)));
      if (p >= 100) clearInterval(id);
    }, 80);
  };

  return (
    // The folder takes a soft tint of the theme colour by default; pass `color` to pin one.
    <Folder
      interactive
      peek={0}
      icon={Image}
      label="Drop zone"
      files={files}
      progress={progress}
      onFiles={onFiles}
      onRemoveFile={(i) => setFiles((prev) => prev.filter((_, idx) => idx !== i))}
      accept="image/*,.pdf"
    />
  );
}
```

## About Shadcn File Upload

**What it is.** `Dropzone` and `UploadItem` make up an upload flow: a drop target in three designs (`tray`, `inline`, `photo`) and a row per file with progress, retry and remove. The `Folder` block below is a playful drop target too.

**How it is built.** React and the Web Animations API, no animation library. The dropzone hands files to `onFilesDrop` as a `File[]`; it does not upload anything or check sizes. Each `UploadItem` renders one `FileUploadState` (`idle`, `uploading`, `paused`, `error` or `success`), and its colour, note and icon follow the status. Files drop and pick with the keyboard too.

**When to use it.** Attachments, media libraries, avatar and cover pickers, and any form that takes files.

## For AI agents

**When to use**

- A drop target with a per-file queue (`Dropzone` + `UploadItem`), a one-line attach row (`inline`) or a single image picker (`photo`)
- A visual folder target (`Folder` with `interactive`)

**When not to use**

- Plain text fields: use [Input](https://avaraui.com/docs/nextjs/input)

**Agent notes**

- Install `upload` for `Dropzone` and `UploadItem` (`@/components/custom/blocks/UploadBlock`); `folder` for the folder target
- `maxSize` is in megabytes and only changes the helper text; validate size and type yourself in `onFilesDrop`
- The components do not upload: create each `FileUploadState` (`id`, `file`, `progress`, `status`, optional `timeLeft`, `errorMessage`, `previewUrl`) and update `progress` and `status` as your request runs
- `UploadItem` shows Retry on `"error"` rows when `onRetry` is passed, and calls `onRemove(id)` after its exit has played, so remove the row from state there
- The dropzone is focusable: Enter or Space opens the file picker
- Honours `prefers-reduced-motion`

**Ask before you pick.** This page has 5 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 5 options as live previews: https://avaraui.com/view/file-upload

**When to use it.** Ways to let a visitor attach files: a dropzone card, an upload queue with per-file progress, a one-line row, a single image picker, and a folder you drop files onto.

**Gotchas:**

- The dropzone designs and the queue are one `upload` item: install it once and set `variant` on `Dropzone`.
- `folder` is a general component used for much more than uploads. Install it for the folder design.

### The 5 variants

1. **Dropzone card** (`tray`): A card with fanned file chips that lift when you hover or drag a file over it.
   - Live: https://avaraui.com/view/file-upload/tray
   - Best for: a main upload area on a page or in a dialog
   - Avoid if: you only need a single image
   - Traits: fanned chips, drag feedback, browse button
   - Install: `npx shadcn@latest add @avara-ui/upload`
   - Set these props: `{"variant":"tray"}`
   - Docs: https://avaraui.com/docs/nextjs/file-upload#dropzone
2. **One-line row** (`inline`): A single row with an icon, text and a browse button, for forms and settings.
   - Live: https://avaraui.com/view/file-upload/inline
   - Best for: attaching files inside a form
   - Avoid if: you want a big drop area
   - Traits: one line, drag feedback
   - Install: `npx shadcn@latest add @avara-ui/upload`
   - Set these props: `{"variant":"inline"}`
   - Docs: https://avaraui.com/docs/nextjs/file-upload#inline
3. **Single image** (`photo`): One image: drop it and it previews with Replace and Remove.
   - Live: https://avaraui.com/view/file-upload/photo
   - Best for: an avatar or cover image field
   - Avoid if: you accept many files
   - Traits: one file, preview, replace and remove
   - Install: `npx shadcn@latest add @avara-ui/upload`
   - Set these props: `{"variant":"photo"}`
   - Docs: https://avaraui.com/docs/nextjs/file-upload#photo
4. **Upload queue** (`queue`): A dropzone with a row per file: progress, time left, retry and remove, with rows that make room as they come and go.
   - Live: https://avaraui.com/view/file-upload/queue
   - Best for: multi-file uploads where users watch each file land
   - Avoid if: you only need to attach one file
   - Traits: per-file progress, retry, remove, rows animate in and out
   - Install: `npx shadcn@latest add @avara-ui/upload`
   - Docs: https://avaraui.com/docs/nextjs/file-upload#upload-queue
5. **Folder drop target** (`folder-drop`): A tactile folder that takes dropped or picked files; each file becomes a card with its own progress bar.
   - Live: https://avaraui.com/view/file-upload/folder-drop
   - Best for: galleries and file groups where a folder metaphor fits
   - Avoid if: you want a plain form field
   - Traits: folder metaphor, cards per file, progress bar
   - Install: `npx shadcn@latest add @avara-ui/folder`
   - Docs: https://avaraui.com/docs/nextjs/file-upload#folder-drop-target

## Props Reference

| Component | Prop | Type | Default | Description |
| --- | --- | --- | --- | --- |
| `Dropzone` | `onFilesDrop` | `(files: File[]) => void` | Required | Called with the dropped or picked files, unfiltered. |
| `Dropzone` | `variant` | `<code>"tray" \| "inline" \| "photo"` | `"tray"` | The design. `photo` takes one image and previews it. |
| `Dropzone` | `maxSize` | `number` | `50` | Megabytes shown in the helper text. Display only. |
| `Dropzone` | `accept` | `string` | - | Native accept string for the file picker. Dropped files are not filtered by it. |
| `Dropzone` | `multiple` | `boolean` | `true` | More than one file. `false` for `photo`. |
| `Dropzone` | `heading / hint` | `string` | - | Replace the heading and the helper line. |
| `Dropzone` | `onClear` | `() => void` | - | Photo only: the preview was removed. |
| `Dropzone` | `items` | `FileUploadState[]` | - | Tray and inline: your uploads, listed under the card as progress rows. Pair with `onItemRetry` and `onItemRemove`. |
| `Dropzone` | `showFiles` | `boolean` | `true` | Tray and inline: list the picked files under the card. Turn off to render your own list. |
| `Dropzone` | `onFileRemove` | `(file: File) => void` | - | Tray and inline: a file was removed from the list. |
| `UploadItem` | `item` | `FileUploadState` | Required | `id`, `file`, `progress` (0 to 100), `status`, and optional `timeLeft`, `errorMessage`, `previewUrl`. |
| `UploadItem` | `onRetry` | `(id: string) => void` | - | Shows a retry button on error rows. |
| `UploadItem` | `onRemove` | `(id: string) => void` | - | Called after the row has left. |

## Works with other components

- Wrap the queue in a [Card](https://avaraui.com/docs/nextjs/card) or a [Dialog](https://avaraui.com/docs/nextjs/dialog) for an import flow.
- Use the `photo` variant inside [Form](https://avaraui.com/docs/nextjs/form) for an avatar or cover field.
- Show overall progress beside the queue with [Counter](https://avaraui.com/docs/nextjs/counter) (`circular`).

## Does the Dropzone upload files?

No. It hands the files to `onFilesDrop`. You send them to your storage, then update each row's `progress` and `status` so `UploadItem` reflects it.

## How do I limit file types and size?

Pass `accept` for the file picker and check `file.type` and `file.size` in `onFilesDrop`, because dropped files bypass `accept`. `maxSize` only prints the limit in the helper text.

## How do I show progress, errors and retries?

Render an `UploadItem` per file with its `status`: `uploading` fills the bar, `success` turns it green with a tick and `error` turns it red with your `errorMessage` and a Retry button when `onRetry` is set.

## Can I use it for a single image like an avatar?

Yes. `variant="photo"` accepts one file, previews it and offers Replace and Remove. Remove calls `onClear` and frees the preview URL.

## Is the Dropzone keyboard accessible?

Yes. It is a focusable button: Enter or Space opens the file picker, and every action in an `UploadItem` is a labelled button with a visible focus ring.

---

Live previews and every example: https://avaraui.com/docs/nextjs/file-upload
