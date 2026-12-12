---
title: "Shadcn Voice Note"
description: "Shadcn Voice Note. A hold-to-record voice note pill that morphs into a recorder and a player, with a live waveform, slide-to-cancel."
url: https://avaraui.com/docs/nextjs/voice-note
---

# Shadcn Voice Note

A hold-to-record voice note pill that morphs into a recorder and a player, with a live waveform, slide-to-cancel, slide-up-to-lock and scrubbable playback.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/voice-note.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/voice-note
```

## Voice Note

Hold to record: the pill grows and blurs into a live recorder. Slide left to cancel or up to lock, release to get a player you can play and scrub. Default on top, aurora below.

- `variant="default" | "aurora"` aurora is an inverted pill with a glow that follows your voice.

```tsx
"use client";

import { VoiceNote } from "@/components/custom/blocks/VoiceNoteBlock";

export default function VoiceNoteDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-xl flex-col items-center gap-24 px-4 pb-14 pt-20 sm:px-6 md:px-8">
        <VoiceNote variant="default" initialState="idle" />
        <VoiceNote variant="aurora" initialState="idle" />
      </div>
    </div>
  );
}
```

## About Shadcn Voice Note

**What it is.** **Shadcn Voice Note** (`VoiceNote`) is a hold-to-record audio capture pill with a live waveform that follows the microphone level, slide-left-to-cancel, slide-up-to-lock for hands-free recording, and inline playback with waveform scrubbing and discard. `variant` picks `default` or `aurora`.

**How it is built.** One pill morphs its width between four faces (idle, holding, locked, recorded), blurring each face in and out. Recording uses `MediaRecorder` with an `AnalyserNode` for levels; without a microphone it falls back to a simulated waveform and a simulated player, so every state still works. It uses the dependency-free animated icon set and honours `prefers-reduced-motion`. Enter or Space starts a hands-free recording for keyboard users.

**When to use it.** Use it for chat composers, voice feedback widgets, audio journaling apps, and customer support message inputs.

## For AI agents

**When to use**

- Chat composers, voice feedback widgets
- Audio journaling apps, customer support message inputs

**When not to use**

- Playing back an existing audio file: use [Audio Player](https://avaraui.com/docs/nextjs/audio-player)
- A complete messenger interface: use [Chat](https://avaraui.com/docs/nextjs/chat)

**Agent notes**

- `VoiceNote` accepts `variant`, `holdLabel`, `slideCancelLabel`, `lockable`, `themeColor`, `onRecordComplete`, and `onCancel`.
- Ask the user which look they want: `default` (calm white pill) or `aurora` (inverted pill with a mic-reactive glow).
- Leave about 5rem above and 3rem below the pill: the lock chip and the cancel hint sit outside it.

## Props Reference

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `"default" \| "aurora"` | `"default"` | Skin of the pill. `aurora` is inverted with a glow that follows the mic level. |
| `lockable` | `boolean` | `true` | Slide up while holding to lock into hands-free recording with stop and trash buttons. |
| `holdLabel` | `string` | `"Hold to record"` | Label displayed inside the pill during the idle state. |
| `slideCancelLabel` | `string` | `"Slide to cancel"` | Subtext displayed underneath the pill during active recording. |
| `themeColor` | `string` | `undefined` | Custom theme accent color applied to the play button, active soundwave bars, and pulse indicators. |
| `maxDuration` | `number` | `60` | Maximum recording duration in seconds before auto-completing. |
| `minDuration` | `number` | `0.4` | Minimum duration in seconds required to accept the recording. A short tap below this threshold cancels the record immediately. |
| `enableMic` | `boolean` | `true` | Captures real audio via navigator.mediaDevices when microphone permission is granted. |
| `initialState` | `"idle" \| "recording" \| "recorded"` | `"idle"` | Initial visual state for previews and testing. |
| `onRecordStart` | `() => void` | `undefined` | Callback invoked when the user starts holding to record. |
| `onRecordComplete` | `(result: VoiceNoteRecordResult) => void` | `undefined` | Callback invoked when recording successfully finishes. |
| `onCancel` | `() => void` | `undefined` | Callback invoked when recording is cancelled (slide, short tap, trash) or a finished note is discarded. |

## Works with other components

Pair `VoiceNote` with [Audio Player](https://avaraui.com/docs/nextjs/audio-player) for published audio playback, [Chat](https://avaraui.com/docs/nextjs/chat) and [Chat Bubble](https://avaraui.com/docs/nextjs/chat-bubble) for messaging threads, and [Toast](https://avaraui.com/docs/nextjs/toast) for recording permission alerts.

## How do I build a hold-to-record voice message button in React?

Render `VoiceNote` and handle `onRecordComplete`. Users press and hold the pill to record, with live waveform bars, then release to get an inline player with a discard option. With `enableMic` on, which is the default, it captures real audio through `navigator.mediaDevices`.

## How do users cancel a recording before releasing?

While holding the pill, sliding the pointer or finger to the left cancels the recording and fires `onCancel`. A tap shorter than `minDuration`, which is `0.4` seconds by default, also cancels immediately, so accidental presses do not create empty notes.

## Can I customize the prompt text inside the pill?

Yes. Pass custom strings to `holdLabel` and `slideCancelLabel` to adapt the prompts to your product or locale. The defaults are "Hold to record" while idle and a "Slide to cancel" hint while holding.

## How do I limit how long a voice note can be?

Set `maxDuration` in seconds. It defaults to `60`, and recording auto-completes when the limit is reached. `minDuration` is the shortest recording accepted. Use `onRecordStart`, `onRecordComplete` and `onCancel` to hook the lifecycle into your upload logic.

## Can I record hands-free?

Yes. Slide up while holding (`lockable`, on by default) and the pill locks with a stop button and a trash button. Keyboard users press Enter or Space on the pill to start a locked recording, and Escape cancels.

## Does VoiceNote ask for microphone permission?

Yes, when `enableMic` is `true` it requests access through `navigator.mediaDevices` and records real audio once permission is granted. Set `initialState` to `"recording"` or `"recorded"` to preview those states in a design or test without a microphone.

---

Live previews and every example: https://avaraui.com/docs/nextjs/voice-note
