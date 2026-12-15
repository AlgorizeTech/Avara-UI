/**
 * How many live previews each docs page shows, by page slug.
 *
 * It is the number of examples in the page's `<ExampleShowcase examples={[…]}>`
 * blocks, so it can never disagree with what the reader sees on the page. Pages
 * without previews (guides, hubs) are left out and get no number.
 *
 * Node-only: reads the MDX from disk, so call it at build time. next.config.ts
 * stamps the result into the bundle and src/constants/navigation.ts reads it
 * back, the same way the component count travels (see component-count.ts).
 */

import fs from "node:fs";
import path from "node:path";
import { parseShowcases } from "./mdx-showcases";

const DOCS_DIR = path.join(process.cwd(), "src/app/docs/[framework]");

export function getPreviewCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const entry of fs.readdirSync(DOCS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const page = path.join(DOCS_DIR, entry.name, "page.mdx");
    if (!fs.existsSync(page)) continue;
    const n = parseShowcases(fs.readFileSync(page, "utf8")).reduce(
      (sum, showcase) => sum + showcase.examples.length,
      0,
    );
    if (n > 0) counts[entry.name] = n;
  }
  return counts;
}
