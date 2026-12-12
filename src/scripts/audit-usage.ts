/**
 * Per-page usage vs preview check that is safe to run in parallel sessions
 * (each run uses its own temp folder, unlike check-usage-parity.ts).
 *
 *   npx tsx src/scripts/audit-usage.ts <page-slug> [<page-slug> ...] [--tmp <name>]
 *
 * Renders each example's Usage snippet and its preview demo, drops noise (React
 * ids, opacity/transform/filter/transition inline styles, stage wrappers), and
 * prints MATCH or the first real difference as TEXT, ATTR or CLASS.
 * It never writes to anything except its own temp folder.
 */
import "./load-env";
import fs from "fs";
import path from "path";
import { pathToFileURL } from "url";
import React, { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { resolveMotion, resolveUsage } from "../lib/snippet";
import registry from "../../registry.json";
import { ROOT, galleryPages, readShowcases } from "./read-showcases";
(globalThis as { React?: typeof React }).React = React;

const args = process.argv.slice(2);
const ti = args.indexOf("--tmp");
const tmpName = ti >= 0 ? args[ti + 1] : `p${process.pid}`;
const only = args.filter((a, i) => !a.startsWith("--") && (ti < 0 || (i !== ti + 1)));
const TMP = path.join(ROOT, `src/.audit-${tmpName}`);
const DEMOS = path.join(ROOT, "src/preview/demos");
const DUAL = new Set((registry.items as { name: string }[]).map((i) => i.name).filter((n) => n.endsWith("-motion")).map((n) => n.replace(/-motion$/, "")));

function norm(html: string) {
  const seen = new Map<string, string>();
  html = html.replace(/«[^»]*»|:r[a-z0-9]+:|_r_[a-z0-9]+_/gi, (m) => { if (!seen.has(m)) seen.set(m, `#id${seen.size}`); return seen.get(m)!; });
  html = html.replace(/jw-player-R\d+/g, "jw-player-X");
  html = html.replace(/ style="([^"]*)"/g, (_m, s: string) => {
    const keep = s.split(";").filter((d) => d.trim() && !/^\s*(opacity|transform|filter|transition[a-z-]*|will-change|visibility|translate|scale|clip-path)\s*:/i.test(d));
    return keep.length ? ` style="${keep.join(";")}"` : "";
  });
  return html.replace(/ (data-state|aria-hidden)="[^"]*"/g, "");
}
const STAGE = /^<div(?: class="([^"]*)")?>/;
const stageClass = (c: string) => c.split(/\s+/).filter(Boolean).every((x) => /^(?:w-full|w-fit|mx-auto|flex|items-center|justify-center|overflow-hidden|min-h-\[?[\w.]+\]?|(?:[a-z]+:)?p[xytblr]?-[\w.\[\]]+|max-w-[\w.\[\]]+|gap-\d+|h-full|flex-col|relative)$/.test(x));
function strip(h: string) {
  let n = 0;
  for (;;) { const m = h.match(STAGE); if (!m || !stageClass(m[1] ?? "")) break; h = h.slice(m[0].length); n++; }
  while (n > 0 && h.endsWith("</div>")) { h = h.slice(0, -6); n--; }
  return h;
}
const unesc = (s: string) => s.replace(/&quot;/g, '"').replace(/&#x27;/g, "'").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">");
function texts(h: string) {
  h = h.replace(/<style[\s\S]*?<\/style>/g, "").replace(/<script[\s\S]*?<\/script>/g, "");
  return unesc(h.replace(/<[^>]+>/g, "\0")).split("\0").map((x) => x.trim()).filter(Boolean);
}
function attrs(h: string) {
  const out: string[] = [];
  for (const m of h.matchAll(/\s(src|href|alt|accept|aria-label|title|placeholder|value|poster|name|role|type|data-[a-z-]+)="([^"]*)"/g)) {
    if (m[1] === "href" && m[2].startsWith("/docs")) continue;
    out.push(`${m[1]}=${m[2].slice(0, 80)}`);
  }
  return out;
}
function classes(h: string) { const c = new Map<string, number>(); for (const m of h.matchAll(/ class="([^"]*)"/g)) for (const t of m[1].split(/\s+/).filter(Boolean)) c.set(t, (c.get(t) ?? 0) + 1); return c; }
const diffMulti = (a: string[], b: string[]) => { const m = new Map<string, number>(); b.forEach((x) => m.set(x, (m.get(x) ?? 0) + 1)); const out: string[] = []; for (const x of a) { const n = m.get(x) ?? 0; if (n > 0) m.set(x, n - 1); else out.push(x); } return out; };
async function load(f: string) { return ((await import(`${pathToFileURL(f).href}?t=${Date.now()}`)) as { default: never }).default; }

async function main() {
  if (only.length === 0) { console.error("usage: audit-usage.ts <page-slug> ..."); process.exit(2); }
  fs.rmSync(TMP, { recursive: true, force: true }); fs.mkdirSync(TMP, { recursive: true });
  let c = 0; const tally: Record<string, number> = {};
  const bump = (k: string) => (tally[k] = (tally[k] ?? 0) + 1);
  for (const page of galleryPages().filter((p) => only.includes(p))) {
    let sc; try { sc = await readShowcases(page); } catch (e) { console.log(`[${page}] page could not be read: ${e}`); continue; }
    for (const { name, examples, motionVariants: mv } of sc) {
      const libs = (mv ?? DUAL.has(name)) ? (["gsap", "motion"] as const) : (["gsap"] as const);
      for (const lib of libs) {
        const pn = lib === "motion" ? `${name}-motion` : name;
        const demoFile = path.join(DEMOS, `${pn}-demo.tsx`);
        for (const ex of examples) {
          const tag = `[${page}] ${pn} / ${ex.title}`;
          const usage = resolveUsage(resolveMotion(ex.usage, lib), "nextjs");
          if (!usage || !/\bexport\s+default\b/.test(usage) || !fs.existsSync(demoFile)) { console.log(`SKIP     ${tag} (no page-style usage or no demo)`); bump("SKIP"); continue; }
          const uf = path.join(TMP, `u${c++}.tsx`); fs.writeFileSync(uf, usage);
          let uh: string, dh: string;
          try { uh = renderToStaticMarkup(createElement((await load(uf)) as never)); } catch (e) { console.log(`NORENDER ${tag}: ${e instanceof Error ? e.message.split("\n")[0] : e}`); bump("NORENDER"); continue; }
          try { dh = renderToStaticMarkup(createElement((await load(demoFile)) as never, (ex.props ?? {}) as never)); } catch (e) { console.log(`DEMOFAIL ${tag}: ${e instanceof Error ? e.message.split("\n")[0] : e}`); bump("DEMOFAIL"); continue; }
          const u = strip(norm(uh)), d = strip(norm(dh));
          if (u === d || d.includes(u)) { console.log(`MATCH    ${tag}`); bump("MATCH"); continue; }
          const tu = texts(u), td = texts(d);
          if (tu.join("\0") !== td.join("\0")) {
            const i = tu.findIndex((x, k) => x !== td[k]);
            console.log(`TEXT     ${tag}\n         usage: ${JSON.stringify((tu[i] ?? `(ends after ${tu.length} text nodes)`).slice(0, 100))}\n         preview: ${JSON.stringify((td[i] ?? `(ends after ${td.length} text nodes)`).slice(0, 100))}`); bump("TEXT"); continue;
          }
          const au = attrs(u), ad = attrs(d);
          if (au.slice().sort().join("\0") !== ad.slice().sort().join("\0")) {
            console.log(`ATTR     ${tag}\n         only in usage: ${diffMulti(au, ad).slice(0, 4).join(" | ") || "-"}\n         only in preview: ${diffMulti(ad, au).slice(0, 4).join(" | ") || "-"}`); bump("ATTR"); continue;
          }
          const cu = classes(u), cd = classes(d);
          const onlyU = [...cu].filter(([k, n]) => n > (cd.get(k) ?? 0)).map(([k]) => k), onlyD = [...cd].filter(([k, n]) => n > (cu.get(k) ?? 0)).map(([k]) => k);
          console.log(`CLASS    ${tag}\n         only in usage classes: ${onlyU.slice(0, 8).join(" ") || "-"}\n         only in preview classes: ${onlyD.slice(0, 8).join(" ") || "-"}`); bump("CLASS");
        }
      }
    }
  }
  fs.rmSync(TMP, { recursive: true, force: true });
  console.log("\n" + JSON.stringify(tally));
}
main().catch((e) => { fs.rmSync(TMP, { recursive: true, force: true }); console.error(e); process.exit(1); });
