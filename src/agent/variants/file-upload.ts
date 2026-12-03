import type { PageVariants } from "./types";

/**
 * File upload: 5 designs. `upload` carries four of them as `Dropzone` variants
 * and the `UploadItem` queue; `folder` is a general-purpose component that
 * also does upload, so it is marked `generalItem` and its registry
 * description carries no ask-first notice. Claims come from
 * src/app/docs/[framework]/file-upload/page.mdx.
 */
export const fileUpload: PageVariants = {
  slug: "file-upload",
  intro: "Ways to let a visitor attach files: a dropzone card, an upload queue with per-file progress, a one-line row, a single image picker, and a folder you drop files onto.",
  gotchas: [
    "The dropzone designs and the queue are one `upload` item: install it once and set `variant` on `Dropzone`.",
    "`folder` is a general component used for much more than uploads. Install it for the folder design.",
  ],
  variants: [
    {
      id: "tray",
      label: "Dropzone card",
      group: "Dropzone",
      summary: "A card with fanned file chips that lift when you hover or drag a file over it.",
      bestFor: ["a main upload area on a page or in a dialog"],
      avoidIf: ["you only need a single image"],
      traits: ["fanned chips", "drag feedback", "browse button"],
      item: "upload",
      demo: "upload",
      example: "Dropzone",
      props: {"variant": "tray"},
      setProps: {"variant": "tray"},
    },
    {
      id: "inline",
      label: "One-line row",
      group: "Dropzone",
      summary: "A single row with an icon, text and a browse button, for forms and settings.",
      bestFor: ["attaching files inside a form"],
      avoidIf: ["you want a big drop area"],
      traits: ["one line", "drag feedback"],
      item: "upload",
      demo: "upload",
      example: "Inline",
      props: {"variant": "inline"},
      setProps: {"variant": "inline"},
    },
    {
      id: "photo",
      label: "Single image",
      group: "Dropzone",
      summary: "One image: drop it and it previews with Replace and Remove.",
      bestFor: ["an avatar or cover image field"],
      avoidIf: ["you accept many files"],
      traits: ["one file", "preview", "replace and remove"],
      item: "upload",
      demo: "upload",
      example: "Photo",
      props: {"variant": "photo"},
      setProps: {"variant": "photo"},
    },
    {
      id: "queue",
      label: "Upload queue",
      group: "Queue and folder",
      summary: "A dropzone with a row per file: progress, time left, retry and remove, with rows that make room as they come and go.",
      bestFor: ["multi-file uploads where users watch each file land"],
      avoidIf: ["you only need to attach one file"],
      traits: ["per-file progress", "retry", "remove", "rows animate in and out"],
      item: "upload",
      demo: "upload",
      example: "Upload queue",
      props: {"variant": "queue"},
    },
    {
      id: "folder-drop",
      label: "Folder drop target",
      group: "Queue and folder",
      summary: "A tactile folder that takes dropped or picked files; each file becomes a card with its own progress bar.",
      bestFor: ["galleries and file groups where a folder metaphor fits"],
      avoidIf: ["you want a plain form field"],
      traits: ["folder metaphor", "cards per file", "progress bar"],
      item: "folder",
      demo: "folder",
      example: "Folder drop target",
      props: {"example": "upload"},
      generalItem: true,
    },
  ],
};
