/**
 * How many separate installations each docs page offers, by page slug.
 *
 * A page with three preview variants that all install the same registry item
 * counts 1; a page whose variants install two different items counts 2. It is
 * the number of distinct `<Installation name="…">` on the page, so it can never
 * disagree with what the page tells the reader to install.
 *
 * Node-only: reads the MDX from disk, so call it at build time. next.config.ts
 * stamps the result into the bundle and src/constants/navigation.ts reads it
 * back, the same way the component count travels (see component-count.ts).
 * Only pages with two or more installations are listed; a single install is
 * the default and not worth a number in the sidebar.
 */

import fs from "node:fs";
import path from "node:path";
import { parseInstallations } from "./mdx-showcases";

const DOCS_DIR = path.join(process.cwd(), "src/app/docs/[framework]");

export function getInstallCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const entry of fs.readdirSync(DOCS_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const page = path.join(DOCS_DIR, entry.name, "page.mdx");
    if (!fs.existsSync(page)) continue;
    const n = parseInstallations(fs.readFileSync(page, "utf8")).length;
    if (n > 1) counts[entry.name] = n;
  }
  return counts;
}
