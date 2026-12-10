import fs from "fs";
import path from "path";

export const extractCode = (filePath: string) => {
  const fileContent = fs.readFileSync(filePath, "utf-8");

  return fileContent;
};

/**
 * Both builds of a component that ships a GSAP default and a Motion
 * twin, for a `code` field: the twin is the same basename in the `motion/`
 * folder beside it.
 *
 *   code: extractMotionCode("src/components/custom/blocks/DockBlock.tsx")
 *
 * Throws at build time when the twin is missing, rather than rendering a Code
 * tab that silently shows GSAP under the Motion tab.
 */
export const extractMotionCode = (filePath: string) => {
  const twin = path.join(path.dirname(filePath), "motion", path.basename(filePath));
  if (!fs.existsSync(twin)) {
    throw new Error(`extractMotionCode: no Motion twin at ${twin}`);
  }
  return { gsap: extractCode(filePath), motion: extractCode(twin) };
};

/**
 * One example's usage snippet, cut from the demo that renders it, so the code
 * tab and the preview cannot drift. The demo marks the example:
 *
 *   // #region post
 *   function PostSkeleton() { ... }
 *   // #endregion post
 *
 * The function becomes the page's default export, and only the imports it
 * actually uses are kept.
 */
export const extractSnippet = (filePath: string, region: string) => {
  const source = fs.readFileSync(filePath, "utf-8");
  const found = source.match(new RegExp(`// #region ${region}\\r?\\n([\\s\\S]*?)// #endregion ${region}`));
  if (!found) throw new Error(`extractSnippet: no region "${region}" in ${filePath}`);
  const body = found[1].trim().replace(/^function /, "export default function ");
  const used = (name: string) => new RegExp(`\\b${name}\\b`).test(body);
  const imports = [...source.matchAll(/^import\s*\{([^}]*)\}\s*from\s*"([^"]+)";/gm)]
    .map(([, names, from]) => {
      const kept = names.split(",").map((n) => n.trim()).filter((n) => n && used(n.replace(/^type\s+/, "")));
      return kept.length ? `import { ${kept.join(", ")} } from "${from}";` : "";
    })
    .filter(Boolean);
  return `${imports.join("\n")}\n\n${body}\n`;
};
