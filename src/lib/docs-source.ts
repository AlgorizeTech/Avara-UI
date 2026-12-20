/**
 * What a docs page says about itself, read from its MDX source.
 *
 * Shared by the page metadata (src/lib/docs-metadata.ts) and /llms.txt, so the
 * search snippet, the social card and the LLM index all describe a page with
 * the same words — the page's own — and none of them can drift from it.
 *
 * Node-only: reads from disk. Call it from server code at build time.
 */

import fs from "node:fs";
import path from "node:path";

import { SITE_NAME } from "@/config/site";
import { formatComponentCount } from "@/lib/component-count";
import { FORKED_SLUGS, type Framework } from "@/lib/framework";
import { parseShowcases } from "@/lib/mdx-showcases";
import { REGISTRY_ADD_ARGS, REGISTRY_NAMESPACE } from "@/lib/registry";

type RegistryItem = {
  name: string;
  description?: string;
  dependencies?: string[];
  registryDependencies?: string[];
  files?: { path: string }[];
};

export const DOCS_DIR = path.join(process.cwd(), "src/app/docs/[framework]");

export const registryItems = (
  JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "registry.json"), "utf8"),
  ) as { items: RegistryItem[] }
).items;

export const itemsByName = new Map(registryItems.map((item) => [item.name, item]));

export const COMPONENT_COUNT = formatComponentCount();

/** `https://…/r/button.json` and `button` both name the item `button`. */
const depName = (dep: string) => dep.replace(/^.*\/r\//, "").replace(/\.json$/, "");

/**
 * Whether an item animates with GSAP — directly, or through an item it
 * installs (a section built on a GSAP card still needs GSAP).
 */
export function usesGsap(name: string, seen = new Set<string>()): boolean {
  if (seen.has(name)) return false;
  seen.add(name);
  const item = itemsByName.get(name);
  if (!item) return false;
  if (item.dependencies?.some((d) => d === "gsap" || d.startsWith("gsap@") || d.startsWith("@gsap/")))
    return true;
  return (item.registryDependencies ?? []).some((d) => usesGsap(depName(d), seen));
}

/** Motion builds only exist as `<name>-motion` twins of a GSAP item. */
export const hasMotionTwin = (name: string) => itemsByName.has(`${name}-motion`);

/**
 * What in a source file means something really moves: an animation library, a
 * keyframe animation, a frame loop, or a transition on transform or opacity.
 * A hover `transition-colors` does not count, and neither does one lone
 * `transition-all`, which is usually a hover state too.
 */
const ANIMATION_IN_SOURCE =
  /from ["'](?:gsap|motion|framer-motion)(?:\/[^"']*)?["']|@keyframes|\banimate-[a-z[]|\.animate\(|requestAnimationFrame|\btransition-(?:transform|opacity|\[)|\btransition:\s/;

const sourceAnimates = (source: string) =>
  ANIMATION_IN_SOURCE.test(source) || (source.match(/\btransition-all\b/g) ?? []).length > 1;

/**
 * Whether an item animates, read from its own files. Items it installs are not
 * followed: a table is not animated because its button can show a spinner.
 */
export function animates(name: string): boolean {
  if (usesGsap(name) || hasMotionTwin(name)) return true;
  return (itemsByName.get(name)?.files ?? []).some((file) => {
    const full = path.join(process.cwd(), file.path);
    return fs.existsSync(full) && sourceAnimates(fs.readFileSync(full, "utf8"));
  });
}

/** A keyframe animation or a Tailwind `animate-*` utility; hover transitions don't count. */
const CSS_ANIMATION_IN_SOURCE = /@keyframes|\banimate-(?!none)[a-z[]|\banimation(?:-name)?:/;

/**
 * Whether an item animates with plain CSS / Tailwind and no animation library,
 * read from its own files (items it installs are not followed, as in `animates`).
 */
export function usesCssAnimation(name: string): boolean {
  if (usesGsap(name) || hasMotionTwin(name)) return false;
  return (itemsByName.get(name)?.files ?? []).some((file) => {
    const full = path.join(process.cwd(), file.path);
    return fs.existsSync(full) && CSS_ANIMATION_IN_SOURCE.test(fs.readFileSync(full, "utf8"));
  });
}

/** Below this, a lead sentence is a teaser rather than a description. */
const MIN_SUMMARY_LENGTH = 80;

/** The MDX source behind a slug for one framework, if the page is MDX. */
export function pageSource(slug: string, framework: Framework): string | undefined {
  const file = FORKED_SLUGS.includes(slug)
    ? path.join(DOCS_DIR, slug, "_content", `${framework}.mdx`)
    : path.join(DOCS_DIR, slug, "page.mdx");
  return fs.existsSync(file) ? fs.readFileSync(file, "utf8") : undefined;
}

/**
 * Slug -> number of previews its docs page shows (examples across its
 * `<ExampleShowcase>`s), for pages with more than one. Cards badge the extras.
 */
export function previewCounts(slugs: string[]): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const slug of slugs) {
    const source = pageSource(slug, "nextjs");
    const count = source
      ? parseShowcases(source).reduce((n, show) => n + show.examples.length, 0)
      : 0;
    if (count > 1) counts[slug] = count;
  }
  return counts;
}

export const pageExists = (slug: string) =>
  ["page.mdx", "page.tsx"].some((file) =>
    fs.existsSync(path.join(DOCS_DIR, slug, file)),
  );

/** The site values a page prints as `{NAME}`, resolved the way the page renders them. */
const PAGE_CONSTANTS: Record<string, string> = {
  COMPONENT_COUNT,
  SITE_NAME,
  REGISTRY_NAMESPACE,
  REGISTRY_ADD_ARGS,
};

/** Markdown and JSX reduced to the plain text a reader sees. */
const plainText = (text: string) =>
  text
    .replace(/\{(COMPONENT_COUNT|SITE_NAME|REGISTRY_NAMESPACE|REGISTRY_ADD_ARGS)\}/g, (_, name: string) => PAGE_CONSTANTS[name])
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    // JSX goes; a tag quoted in inline code (`<select>`) is prose and stays.
    .replace(/`[^`]*`|<[^>]+>/g, (match) => (match.startsWith("`") ? match : ""))
    .replace(/\s+/g, " ")
    .trim();

/** The page's H1, as text. */
export function pageHeading(source: string): string | undefined {
  const heading = source.match(/^# (.+)$/m)?.[1];
  return heading ? plainText(heading).replace(/`/g, "") : undefined;
}

/**
 * The first sentences under the page's H1 — the page's own summary of itself.
 *
 * Only the paragraph directly under the heading counts. If the heading is
 * followed by code or an export block instead, the page has no lead and the
 * caller falls back to the registry description rather than guessing.
 */
export function leadSentence(source: string): string | undefined {
  const lines = source.split(/\r?\n/);
  const heading = lines.findIndex((line) => /^# /.test(line));
  if (heading < 0) return undefined;

  const paragraph: string[] = [];
  for (const raw of lines.slice(heading + 1)) {
    const line = raw.trim();
    if (!line) {
      if (paragraph.length) break;
      continue;
    }
    if (!paragraph.length) {
      // A self-closing component on its own line (the framework switch note).
      if (/^<[A-Z][^>]*\/>$/.test(line)) continue;
      // Anything but prose under the heading means the page has no lead. A
      // printed constant, as in "{SITE_NAME} is a library…", is prose.
      if (/^(?!\{(?:SITE_NAME|COMPONENT_COUNT)\})[<{#`|>*-]|^(import|export)\s/.test(line)) break;
    } else if (/^(```|<|\{)|^(import|export)\s/.test(line)) {
      break;
    }
    paragraph.push(line);
  }
  if (!paragraph.length) return undefined;

  // Whole sentences until the summary says something: a short opener such as
  // "Two very different answers to the same problem." needs the one after it.
  let summary = "";
  for (const sentence of plainText(paragraph.join(" ")).split(/(?<=[.!?])\s+(?=[A-Z`])/)) {
    summary = summary ? `${summary} ${sentence}` : sentence;
    if (summary.length >= MIN_SUMMARY_LENGTH) break;
  }
  return summary;
}

/**
 * The question-and-answer pairs on a page: every H2 that ends in a question
 * mark, with the prose under it. Read from the page so that its FAQPage
 * structured data cannot say anything the page does not.
 */
export function pageQuestions(source: string): { question: string; answer: string }[] {
  return [...source.matchAll(/^## (.+\?)\r?\n([\s\S]*?)(?=^## |^import |(?![\s\S]))/gm)].map(
    ([, question, body]) => ({
      question: plainText(question),
      answer: plainText(body.replace(/^<[A-Z][^>]*\/>$/gm, "")).replace(/`/g, ""),
    }),
  );
}

/** Registry items a page installs, in the order it lists them. */
export function installedItems(source: string): string[] {
  const names = [...source.matchAll(/<Installation\s+name="([^"]+)"/g)].map(
    (match) => match[1],
  );
  return [...new Set(names)].filter((name) => itemsByName.has(name));
}

/** The page's lead, or failing that the registry description of what it installs. */
export function pageSummary(source: string): string | undefined {
  return (
    leadSentence(source) ??
    itemsByName.get(installedItems(source)[0] ?? "")?.description
  );
}
