/**
 * Adds the flat prefetch filenames the Next 16 client router asks for.
 *
 * With `output: "export"` the router prefetches each route's segments from
 * `<route>/__next.<seg>.<seg>.__PAGE__.txt` (dots, one flat file). The
 * Turbopack export writes the same files nested instead,
 * `<route>/__next.<seg>/<seg>/__PAGE__.txt`, so every prefetch on a plain
 * static host (`serve`, Vercel with framework: null) is a 404 and the router
 * falls back to a full page load. This copies each nested file to its flat
 * name next to it. The nested originals are left untouched.
 *
 * Runs automatically after `npm run build` (npm's `postbuild` hook). Safe to
 * run again: existing flat files are overwritten with identical content.
 */

import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "out");

function* filesUnder(dir: string, rel = ""): Generator<string> {
  for (const entry of fs.readdirSync(path.join(dir, rel), { withFileTypes: true })) {
    const next = rel ? `${rel}/${entry.name}` : entry.name;
    if (entry.isDirectory()) yield* filesUnder(dir, next);
    else yield next;
  }
}

function walk(dir: string): number {
  let copied = 0;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const full = path.join(dir, entry.name);
    if (entry.name.startsWith("__next.")) {
      for (const rel of filesUnder(full)) {
        const flat = `${entry.name}.${rel.replace(/\//g, ".")}`;
        fs.copyFileSync(path.join(full, rel), path.join(dir, flat));
        copied++;
      }
    } else if (entry.name !== "_next") {
      copied += walk(full);
    }
  }
  return copied;
}

if (!fs.existsSync(OUT)) {
  console.log("flatten:segments  no static export in out/, nothing to do");
  process.exit(0);
}

console.log(`flatten:segments  wrote ${walk(OUT)} flat prefetch files`);
