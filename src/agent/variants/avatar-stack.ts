import type { PageVariants } from "./types";

/**
 * Avatar stack: 2 items. `avatar-stack` is the row you feed an `avatars` array (zoom or spread on
 * hover, plus a +N disc and an action); `avatar-group` is the composable shift-on-hover group you
 * fill with `Avatar` children. The old `avatar-stack` item with `variant="shift"` still works and
 * installs both. Claims come from src/app/docs/[framework]/avatar-stack/page.mdx.
 */
export const avatarStack: PageVariants = {
  slug: "avatar-stack",
  intro:
    "A row of overlapping faces with hover tooltips. Find out whether the faces come from a list or are composed by hand, and how the row should react to the pointer.",
  gotchas: [
    "`avatar-stack` renders `AvatarStack` from an `avatars` array (`variant` default, zoom or spread); `avatar-group` renders `AvatarGroup` with `Avatar` children you place yourself.",
    "Give each avatar a unique `src`, because `AvatarStack` uses it as the React key.",
    "Set `ringClassName` (stack) or the `Avatar` ring class (group) to the surface behind the row so the gaps match.",
  ],
  variants: [
    {
      id: "stack",
      label: "Avatar stack (zoom or spread)",
      summary: "A row built from an avatars array; the hovered face zooms, or the row fans apart, with a name tooltip and a +N disc.",
      bestFor: ["social proof under a hero headline", "a collaborator row from data"],
      avoidIf: ["you want the faces to lift on a spring with a gliding tooltip", "you need custom children inside each face"],
      traits: ["avatars array", "zoom or spread", "+N disc", "action button"],
      item: "avatar-stack",
      demo: "avatar-stack",
      example: "With tooltip (Zoom on hover)",
    },
    {
      id: "group",
      label: "Avatar group (shift on hover)",
      summary: "Composable faces that lift on a spring when hovered, with one tooltip that glides between them.",
      bestFor: ["active viewer indicators", "a team row where each face has its own tooltip"],
      avoidIf: ["you just have an array of people and want the smallest setup"],
      traits: ["compound parts", "spring shift", "gliding tooltip"],
      item: "avatar-group",
      demo: "avatar-stack",
      example: "Avatar Group (Shift on hover)",
    },
  ],
};
