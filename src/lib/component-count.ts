/**
 * How many components Avara UI ships, counted from the registry.
 *
 * This is the one definition of the number. Everything that prints it — site
 * copy, metadata, structured data, the Markdown docs, the README and the web
 * manifest — gets it from here, so no two places can disagree.
 *
 * A component is one registry item. A `-motion` item is the Motion build
 * of a component that is already counted under its GSAP name, so it is not
 * counted a second time. A `registry:item` is not a component either: the agent
 * skill items install files for an AI agent, not UI. Nor is a `registry:lib`:
 * `accent` and `chart-tokens` are helper modules, not UI. Template sections are
 * not components either: an item named after a template in
 * src/app/docs/[framework]/templates (`veloce-hero`, `footer-veloce`) is a piece
 * of that template, so it belongs to the template.
 *
 * Node-only: `getComponentCount` reads registry.json from disk, so call it at
 * build time. next.config.ts stamps the result into the bundle, and client code
 * reads it as `COMPONENT_COUNT` from src/config/site.ts — importing the ~200 KB
 * registry into a page just to count it would ship all of it to the browser.
 */

import fs from "node:fs";
import path from "node:path";

type RegistryItem = { name: string; type?: string };

/** True for the Motion build of a component, e.g. `dock-motion`. */
export const isMotionTwin = (name: string) => name.endsWith("-motion");

/** The templates, by slug, read from their docs folders. */
function templateSlugs(): string[] {
  const dir = path.join(process.cwd(), "src/app/docs/[framework]/templates");
  return fs.existsSync(dir) ? fs.readdirSync(dir) : [];
}

/** Counts the distinct components in a list of registry items. */
export function countComponents(items: readonly RegistryItem[], templates: readonly string[] = templateSlugs()): number {
  const isTemplatePart = (name: string) => name.split("-").some((word) => templates.includes(word));
  return items.filter(
    (item) =>
      !isMotionTwin(item.name) &&
      item.type !== "registry:item" &&
      item.type !== "registry:lib" &&
      !isTemplatePart(item.name),
  ).length;
}

/**
 * The label printed when NEXT_PUBLIC_COMPONENT_COUNT_LABEL is empty. CI builds
 * without a .env, so this is what the committed registry, skill and docs carry.
 * Keep it equal to the value in .env, and raise it by hand now and then.
 */
export const DEFAULT_COMPONENT_COUNT_LABEL = "470+";

/**
 * The count as copy should print it: NEXT_PUBLIC_COMPONENT_COUNT_LABEL when set
 * (e.g. `230+`), else DEFAULT_COMPONENT_COUNT_LABEL. A rounded label keeps the
 * public number steady while components are added; the exact count is not used.
 */
export function formatComponentCount(): string {
  return process.env.NEXT_PUBLIC_COMPONENT_COUNT_LABEL?.trim() || DEFAULT_COMPONENT_COUNT_LABEL;
}

/** Reads registry.json and returns the number of components it ships. */
export function getComponentCount(
  registryPath = path.join(process.cwd(), "registry.json"),
): number {
  const { items } = JSON.parse(fs.readFileSync(registryPath, "utf8")) as {
    items: RegistryItem[];
  };
  return countComponents(items);
}
