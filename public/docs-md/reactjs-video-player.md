---
title: "Shadcn Video Player"
description: "Four video players for landing pages and docs: a poster hero, a native player, Plyr and JW Player. Free shadcn/ui component for React and Tailwind CSS."
url: https://avaraui.com/docs/nextjs/video-player
---

# Shadcn Video Player

Four video players for landing pages and docs: a poster hero, a native player, Plyr and JW Player.

## Installation

Add the component by URL — no setup needed:

```bash
npx shadcn@latest add https://avaraui.com/r/video-player-jw.json
```

Or register the @avara-ui registry once per project and add it by name:

```bash
npx shadcn@latest registry add @avara-ui=https://avaraui.com/r/{name}.json
npx shadcn@latest add @avara-ui/video-player-jw
```

### JW Player — default skin

JW's own control bar, untouched, around a JW-hosted playlist.

- `libraryUrl` is the JW library script. It defaults to JW's public docs library so the component works out of the box — replace it with your own player id before shipping.
- `playlistUrl` points at a JW playlist or media endpoint; use `file` instead for a plain mp4 or HLS manifest.

```tsx
import { JwPlayer } from "@/components/custom/blocks/VideoPlayerJwBlock";

export default function JwHero() {
  return (
    <JwPlayer
      libraryUrl="https://cdn.jwplayer.com/libraries/YOUR_PLAYER_ID.js"
      playlistUrl="https://cdn.jwplayer.com/v2/media/hWF9vG66"
      posterUrl="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1920,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg"
      title="Enterprise-grade video delivery"
      subtitle="JW's own control bar, untouched."
    />
  );
}
```

### JW Player — skinned

The same player with a colour preset applied to the control bar, menus, time slider and tooltips.

- `skin="midnight"` picks a pre-mixed colour config — default | midnight | neon | sunset | minimal.
- `skinConfig` takes the raw JW skin object and wins over `skin`; `skinUrl` and `skinName` point at a custom stylesheet instead.

```tsx
import { JwPlayer } from "@/components/custom/blocks/VideoPlayerJwBlock";

export default function SkinnedJwHero() {
  return (
    <JwPlayer
      libraryUrl="https://cdn.jwplayer.com/libraries/YOUR_PLAYER_ID.js"
      skin="midnight"
      playlistUrl="https://cdn.jwplayer.com/v2/media/hWF9vG66"
      posterUrl="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1920,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg"
      title="Skinned to your brand"
      subtitle="Control bar, menus, time slider and tooltips, all from one skin config."
    />
  );
}
```

### JW Player — custom palette

A transparent control bar over your own media, with extra JW options merged into setup.

- `skin="minimal"` removes the control bar background so it sits directly on the frame.
- `playerOptions` is merged last into `jwplayer().setup()` — the escape hatch for anything the props do not cover.

```tsx
import { JwPlayer } from "@/components/custom/blocks/VideoPlayerJwBlock";

export default function BrandedJwHero() {
  return (
    <JwPlayer
      libraryUrl="https://cdn.jwplayer.com/libraries/YOUR_PLAYER_ID.js"
      file="https://cdn.example.com/media/launch-film.m3u8"
      posterUrl="https://cdn.example.com/media/launch-film.jpg"
      skinConfig={{
        controlbar: { background: "rgba(0,0,0,0)", icons: "#fafafa", iconsActive: "#f43f5e", text: "#fafafa" },
        timeslider: { progress: "#f43f5e", rail: "rgba(255,255,255,0.25)" },
      }}
      playerOptions={{ playbackRateControls: true, stretching: "uniform" }}
      title="Your palette, JW's pipeline"
      subtitle="skinConfig takes the raw JW skin object; playerOptions merges into setup()."
    />
  );
}
```

## JW Player setup

`JwPlayer` has no npm dependency: JW ships a licensed library from its own CDN, and the component loads it at runtime.

1. Create a player in the [JW Dashboard](https://dashboard.jwplayer.com) and copy its cloud-hosted library URL — `https://cdn.jwplayer.com/libraries/<PLAYER_ID>.js`.
2. Pass it as `libraryUrl`. For a self-hosted build, also pass the `licenseKey` from your player settings.
3. Leave `libraryUrl` unset only while evaluating. The default is JW's public documentation library, which carries JW's branding and can be rotated or rate-limited without notice.

If the library fails to load, the component renders a native `<video>` with the poster and a visible warning rather than a black box — so a licence problem degrades instead of breaking the page.

## Which player should I use?

Each of the four components installs on its own:

- **`VideoPlayer`** — the poster hero. `playbackMode` opens the video in a **modal**, swaps it **inline** into the card, or renders it **directly** on load; `source` puts either a YouTube embed or a native HTML5 `<video>` behind it. No player library.
- **`NativePlayer`** — a plain `<video>` with Avara's own floating control bar: chapters, hover time, speed, captions, picture-in-picture and keyboard shortcuts. No player library.
- **`PlyrPlayer`** — [Plyr](https://plyr.io) driving HTML5 files, YouTube and Vimeo behind one skinnable control bar.
- **`JwPlayer`** — [JW Player](https://jwplayer.com) with colour skin presets, for teams already on JW's platform.

Reach for the first unless you need adaptive streaming, DRM or a shared control bar across providers — it adds no player dependency at all. Looking for audio? The [Audio Player](https://avaraui.com/docs/reactjs/audio-player) has its own page.

## About Shadcn Video Player

**What it is.** **Shadcn Video Player** provides four independently installable video components: `VideoPlayer` (zero-dependency YouTube/HTML5 poster hero), `NativePlayer` (a plain `<video>` with Avara's own floating controls), `PlyrPlayer` (unified Plyr bar across HTML5, YouTube, and Vimeo), and `JwPlayer` (JW Player skin presets with native `<video>` fallback).

**How it is built.** `VideoPlayer` supports `modal`, `inline`, and `direct` `playbackMode` values, deferring iframe/video loading until interaction in `modal` and `inline` modes so LCP stays fast. `NativePlayer` is a plain `<video>` with a CSS-driven control bar (chapters, speed, captions, picture-in-picture, keys), and `PlyrPlayer` dynamically imports `plyr` client-side, while `JwPlayer` loads your `libraryUrl` at runtime.

**When to use it.** Use `VideoPlayer` for lightweight landing-page heroes and docs walkthroughs, `NativePlayer` for a self-hosted file that should match the rest of your UI, `PlyrPlayer` for a unified skinnable bar across providers, and `JwPlayer` for existing JW deployments.

## For AI agents

**When to use**

- `VideoPlayer` for lightweight landing-page heroes and docs walkthroughs, `NativePlayer` for a self-hosted file with chapters, speed and captions, `PlyrPlayer` for a unified skinnable bar across providers, and `JwPlayer` for existing JW deployments

**When not to use**

- Audio-only playback: use [Audio Player](https://avaraui.com/docs/reactjs/audio-player)
- A strip of expanding video panels: use [Video Accordion](https://avaraui.com/docs/reactjs/video-accordion)

**Agent notes**

- Install `video-player-native` for `NativePlayer` (`src`, optional `chapters`, `tracks`, `skipSeconds`). It plays files only, so for YouTube or Vimeo use one of the others. Ask the user which look they want.
- Install `video-player` for `VideoPlayer` (`playbackMode`: `"modal" | "inline" | "direct"`, `source`: `"youtube" | "video"`), `video-player-plyr` for `PlyrPlayer`, or `video-player-jw` for `JwPlayer`.
- Match `thumbnailUrl` to `aspectRatio` (`"16/9" | "21/9" | "4/3" | "1/1"`) so the poster and `<video>` frame align cleanly.
- Replace the default `libraryUrl` on `JwPlayer` with your own JW Dashboard library URL before shipping to production.

**Ask before you pick.** This page has 5 variants. If the user has not named one and has not asked you to choose for them, ask which they want before you install anything or write code, and show every option with its live link. If they ask you to choose, pick from each variant's best-for and avoid-if lines against their brief, and say why. If the user named a variant, use it and do not ask.

All 5 options as live previews: https://avaraui.com/view/video-player

**When to use it.** A video for a landing page or section. Choose how it plays: opened in a modal or in place with the built-in player, or through the Plyr or JW Player library.

**Gotchas:**

- The built-in `video-player` item also plays a self-hosted file (`source: "video"`) and can embed directly with no thumbnail (`playbackMode: "direct"`). Those are props, not separate designs.
- JW Player loads JW's library script. The default points at JW's public docs library; replace it with your own player before shipping.

### The 5 variants

1. **Video hero, plays in a modal** (`modal`): A thumbnail with a glassmorphism call to action that opens the video in a centred dialog.
   - Live: https://avaraui.com/view/video-player/modal
   - Best for: a landing-page hero where the video should not push content around
   - Avoid if: you want the video to play where it sits on the page
   - Traits: thumbnail and glow, modal dialog, Esc closes, focus returns to the button, dialog size md to full
   - Install: `npx shadcn@latest add @avara-ui/video-player`
   - Set these props: `{"playbackMode":"modal"}`
   - Docs: https://avaraui.com/docs/nextjs/video-player#modal-player
2. **Video hero, plays inline** (`inline`): The player replaces the poster in place; nothing covers the page and body scrolling is untouched.
   - Live: https://avaraui.com/view/video-player/inline
   - Best for: a video mid-page, inside a scrolling column or a carousel slide
   - Avoid if: you want a focused, full-attention viewing dialog
   - Traits: plays in the card, no overlay, no scroll lock
   - Install: `npx shadcn@latest add @avara-ui/video-player`
   - Set these props: `{"playbackMode":"inline"}`
   - Docs: https://avaraui.com/docs/nextjs/video-player#inline-player
3. **Native player with Avara controls** (`native`): A plain video element with a floating bar: chapters, speed, captions, picture-in-picture and shortcuts.
   - Live: https://avaraui.com/view/video-player/native
   - Best for: a self-hosted file that should look like the rest of the product, with no player library
   - Avoid if: the video lives on YouTube or Vimeo (use the embed player or Plyr)
   - Traits: no dependency, auto-hiding bar, chapters, captions, speed menu, keyboard shortcuts
   - Install: `npx shadcn@latest add @avara-ui/video-player-native`
   - Docs: https://avaraui.com/docs/nextjs/video-player#native-player
4. **Plyr player** (`plyr`): One accessible, skinnable control bar in front of HTML5 files, YouTube or Vimeo.
   - Live: https://avaraui.com/view/video-player/plyr
   - Best for: one consistent control bar across self-hosted video, YouTube and Vimeo
   - Avoid if: you want no extra library (the built-in player needs none)
   - Traits: Plyr library, HTML5, YouTube, Vimeo, colourable controls, choose which controls show
   - Install: `npx shadcn@latest add @avara-ui/video-player-plyr`
   - Docs: https://avaraui.com/docs/nextjs/video-player#plyr-youtube
5. **JW Player** (`jw`): A video player built on JW Player, with colour skin presets and a native fallback if the library is unavailable.
   - Live: https://avaraui.com/view/video-player/jw
   - Best for: a site that already uses JW Player for streaming or playlists
   - Avoid if: you have no JW Player library or licence
   - Traits: JW Player library, skin presets, playlist or file source, native fallback
   - Install: `npx shadcn@latest add @avara-ui/video-player-jw`
   - Docs: https://avaraui.com/docs/nextjs/video-player#jw-player-skinned

## Props Reference

### NativePlayer

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | required | Media file the browser plays: mp4, webm or ogg. |
| `srcType` | `string` | — | MIME type, e.g. `video/mp4`. |
| `posterUrl` | `string` | — | Frame shown before playback. |
| `title`, `subtitle` | `string` | — | Copy at the top left, shown with the controls. |
| `chapters` | `{ time: number; title: string }[]` | — | Splits the timeline and names the section under the pointer. |
| `tracks` | `{ src; srcLang; label }[]` | — | WebVTT captions. Adds the captions button and the `C` key. |
| `aspectRatio` | `"16/9" \| "21/9" \| "4/3" \| "1/1"` | `"16/9"` | Frame shape. |
| `skipSeconds` | `number` | `10` | Jump of the skip buttons and the `J` / `L` keys. `0` hides the buttons. |
| `autoPlay`, `muted`, `loop` | `boolean` | `false` | Native behaviour. `autoPlay` also mutes, as browsers require. |
| `onPlay`, `onPause`, `onEnded` | `() => void` | — | Playback callbacks. |

### VideoPlayer

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `videoUrl` | `string` | `"https://www.youtube..."` | Embed URL for `source="youtube"`, or a playable media file for `source="video"`. |
| `playbackMode` | `"modal" \| "inline" \| "direct"` | `"modal"` | How the player is revealed: a centered dialog, an in-place swap inside the card, or immediately on load with the title laid over the frame. |
| `source` | `"youtube" \| "video"` | `"youtube"` | Renders an iframe embed or a native `<video>` element. Independent of `playbackMode`. |
| `videoType` | `string` | `undefined` | MIME type on the `<source>` for `source="video"`, e.g. `video/mp4`. |
| `thumbnailUrl` | `string` | `"https://images.unsplash..."` | Poster image for the card, and the `poster` attribute of the native player. |
| `thumbnailAlt` | `string` | `"Nature Wilderness..."` | Alt text for the poster image. |
| `badge` | `string` | `"Wilderness Exploration"` | Pill badge with an animated icon, top-left over the poster. Poster hero only — `direct` mode shows just the title and subtitle. |
| `title` | `string` | `"Experience Untouched..."` | Headline, and the accessible name of the modal dialog. |
| `subtitle` | `string` | `"Embark on an immersive..."` | Secondary paragraph under the title. |
| `playButtonLabel` | `string` | `"Watch Nature Documentary"` | Label inside the glassmorphic CTA. Not rendered in `direct` mode. |
| `aspectRatio` | `"16/9" \| "21/9" \| "4/3" \| "1/1"` | `"16/9"` | Aspect ratio of the card and of the modal frame. |
| `modalSize` | `"md" \| "lg" \| "xl" \| "full"` | `"lg"` | Width of the dialog. `full` fills the viewport at 90vh. Only read in `modal` mode. |
| `autoPlay` | `boolean` | `false` | Starts playback on load. Only read in `direct` mode; the native player mutes itself when it is set. |
| `muted` / `loop` / `controls` | `boolean` | `false` / `false` / `true` | Passed to the native `<video>`. Ignored for `source="youtube"`. |
| `showOverlay` | `boolean` | `true` | The title treatment in `direct` mode: at the foot of the frame until the video is first played, then a hover-only bar at the top. `source="video"` only — an embed keeps its own title chrome. |
| `enableGlow` | `boolean` | `true` | Ambient blur gradient behind the card. |
| `onPlay` / `onClose` | `() => void` | `undefined` | Fire when the player opens and when it is dismissed. Not called in `direct` mode, which never opens or closes. |
| `className` | `string` | `undefined` | Classes on the outer wrapper. All other standard div attributes pass through. |

### PlyrPlayer

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | `"https://cdn.plyr.io/..."` | A media file for `html5`; a watch URL or bare video id for `youtube` and `vimeo`. |
| `provider` | `"html5" \| "youtube" \| "vimeo"` | `"html5"` | Which backend Plyr wraps. All three get the same control bar and keyboard shortcuts. |
| `mediaType` | `"video" \| "audio"` | `"video"` | HTML5 only. `audio` drops the video frame and sizes the card to the control bar. |
| `srcType` | `string` | `"video/mp4"` | MIME type on the HTML5 `<source>`. |
| `posterUrl` | `string` | `"https://cdn.plyr.io/..."` | Poster for the HTML5 video. Embeds supply their own. |
| `accentColor` | `string` | `undefined` | Sets Plyr's `--plyr-color-main` on the wrapper — control bar, progress fill and focus ring. |
| `controls` | `string[]` | `undefined` | Plyr control names in bar order. Omit for Plyr's default set. |
| `aspectRatio` | `"16/9" \| "21/9" \| "4/3" \| "1/1"` | `"16/9"` | Frame ratio, forwarded to Plyr's own `ratio` option in `w:h` form. |
| `iconUrl` | `string` | `undefined` | Overrides Plyr's CDN icon sprite. Point it at a self-hosted `plyr.svg` to avoid a third-party request. |
| `autoPlay` / `muted` / `loop` | `boolean` | `false` | Passed to Plyr. `autoPlay` forces `muted`, since browsers block the alternative. |
| `title` / `subtitle` | `string` | `"View From A Blue Moon"` / … | Laid over the frame: at the foot until the video is first played (clear of the control bar), then a hover-only bar at the top. An audio player has no picture, so its copy sits above the bar in normal flow instead. |
| `showOverlay` | `boolean` | `true` | Whether the title/subtitle overlay renders at all. |
| `onReady` | `() => void` | `undefined` | Fires once Plyr has initialised and replaced the raw media element. |

### JwPlayer

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `libraryUrl` | `string` | `JW_DEMO_LIBRARY_URL` | JW library script. Defaults to JW's public documentation library — replace it with your own `https://cdn.jwplayer.com/libraries/<PLAYER_ID>.js` before shipping. |
| `licenseKey` | `string` | `undefined` | Only for a self-hosted library build. Cloud-hosted libraries embed their own licence. |
| `playlistUrl` | `string` | `"https://cdn.jwplayer.com/v2/media/hWF9vG66"` | A JW playlist or media endpoint. Takes precedence over `file`. |
| `file` | `string` | `undefined` | A direct mp4 or HLS manifest. Also the source of the native fallback player. |
| `posterUrl` | `string` | `"https://images.unsplash..."` | Passed to JW as `image`, and used as the fallback player's poster. |
| `skin` | `"default" \| "midnight" \| "neon" \| "sunset" \| "minimal"` | `"default"` | Pre-mixed JW colour config for the control bar, menus, time slider and tooltips. |
| `skinConfig` | `JwSkinConfig` | `undefined` | Raw JW `skin` object. Wins over `skin` when both are set. |
| `skinUrl` / `skinName` | `string` | `undefined` | An external skin stylesheet and the class name it defines, for a fully custom look. |
| `autoStart` / `muted` / `repeat` / `controls` | `boolean` | `false` / `false` / `false` / `true` | JW playback flags. `autoStart` forces `muted`. |
| `aspectRatio` | `"16/9" \| "21/9" \| "4/3" \| "1/1"` | `"16/9"` | Frame ratio, forwarded to JW's `aspectratio` in `w:h` form. |
| `playerOptions` | `Record<string, unknown>` | `undefined` | Merged last into `jwplayer().setup()`. The escape hatch for any JW option the props do not cover. |
| `title` / `subtitle` | `string` | `"Enterprise-grade video delivery"` / … | Laid over the frame: at the foot until the video is first played (clear of JW's control bar), then a hover-only bar at the top. |
| `showOverlay` | `boolean` | `true` | Whether the title/subtitle overlay renders at all. |
| `onReady` | `() => void` | `undefined` | Fires on JW's `ready` event. A failed load or setup falls back to the native player instead. |

## Works with other components

Pair `VideoPlayer` with [Audio Player](https://avaraui.com/docs/reactjs/audio-player) for podcast and audio tracks, [Video Accordion](https://avaraui.com/docs/reactjs/video-accordion) for expanding multi-video reels, and [Modal](https://avaraui.com/docs/reactjs/modal) for custom dialog overlays.

## How do I add a video hero with a play button modal in React?

Render `VideoPlayer` with a `videoUrl`, a `thumbnailUrl`, a `title` and a `playButtonLabel`. With the default `playbackMode="modal"`, clicking the glass play button opens the video in a centred dialog. Choose `source="youtube"` for an embed or `"video"` for a file.

## Which playbackMode should I use?

Use `modal` for above-the-fold hero videos, `inline` when the card sits mid-page inside a column or carousel, and `direct` when the player itself should load immediately, such as a documentation walkthrough. `"modal"` is the default.

## Does VideoPlayer impact initial page load performance?

Not in `modal` and `inline` modes. Only the thumbnail poster loads until the user clicks play, so the video embed stays out of your page's Largest Contentful Paint. The `direct` mode loads the player immediately on purpose.

## What keyboard shortcuts does NativePlayer have?

Focus the player, then `Space` or `K` plays, `J` and `L` skip by `skipSeconds`, the arrow keys seek 5 seconds and change volume, `M` mutes, `F` goes fullscreen, `C` toggles captions, `0` to `9` jump to that tenth of the video, and `Home` / `End` go to the ends. Double-clicking the left or right third of the frame skips; the middle goes fullscreen.

## Why do my NativePlayer captions not show?

`tracks` takes WebVTT files, and the browser only reads them from another origin if that server sends CORS headers. The component sets `crossOrigin="anonymous"` on the video when `tracks` is present, so a file without the header fails to load.

## How do I play Vimeo or audio files with Plyr?

Use `PlyrPlayer` instead. Set `provider` to `"html5"`, `"youtube"` or `"vimeo"`, and `src` to a media file or video URL. All three providers get the same control bar and keyboard shortcuts, and `mediaType="audio"` drops the video frame for audio-only files.

## How do I change the video size, ratio or modal width?

`aspectRatio` accepts `"16/9"`, `"21/9"`, `"4/3"` or `"1/1"` and applies to the card and the modal frame. `modalSize` is `"md"`, `"lg"`, `"xl"` or `"full"` and is read only in `modal` mode. `enableGlow` toggles the blurred gradient behind the card.

---

Live previews and every example: https://avaraui.com/docs/nextjs/video-player
