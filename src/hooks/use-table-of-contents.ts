"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

export interface TOCItem {
  id: string;
  text: string;
  level: number;
}

/** Distance between a scrolled-to heading and the top of the viewport, clear of the fixed header. */
const HASH_SCROLL_OFFSET = 88;

export function useTableOfContents() {
  const [toc, setToc] = useState<TOCItem[]>([]);
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const extractHeadings = () => {
      const mainContent = document.querySelector("main");
      if (!mainContent) return;

      const headings = mainContent.querySelectorAll("h1, h2, h3");
      const tocItems: TOCItem[] = [];
      const usedIds = new Set<string>();

      headings.forEach((heading, index) => {
        // ── EXCLUSION FILTER ──────────────────────────────────────────────────
        // `data-toc-skip` opts a subtree out explicitly. Headings that are
        // steps within a section — "1. Install X", "2. Install dependencies" —
        // are structure, not destinations, and a page documenting several
        // components would otherwise list the same step name four times.
        if (
          heading.id === "features" ||
          heading.closest(
            "[data-toc-skip], .props-reference, .props-section, [data-preview], [data-showcase], [role='dialog'], [role='alert'], table, aside, nav, footer, header, [class*='showcase' i], [class*='card' i]"
          )
        ) {
          return;
        }
        // ──────────────────────────────────────────────────────────────────────

        const text = heading.textContent?.trim();
        if (!text) return;

        let id = heading.id;

        // ── THE BUG FIX: Enforce global ID uniqueness in the DOM ──
        if (!id || usedIds.has(id)) {
          const baseId =
            id ||
            text
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/(^-|-$)/g, "") || `heading-${index}`;

          id = baseId;
          let counter = 1;
          while (usedIds.has(id)) {
            id = `${baseId}-${counter}`;
            counter++;
          }

          // Force-update the browser DOM tag so intersection observers match uniquely
          heading.id = id;
        }

        usedIds.add(id);

        // `data-toc-level` lets a heading take its correct document level (an
        // example title directly under the H1 is an h2) while keeping the
        // indent it has always had in this list.
        const level =
          Number((heading as HTMLElement).dataset.tocLevel) ||
          parseInt(heading.tagName.charAt(1));
        tocItems.push({ id, text, level });
      });

      setToc(tocItems);
    };

    extractHeadings();
    requestAnimationFrame(extractHeadings);

    const observer = new MutationObserver(() => {
      extractHeadings();
    });

    const mainContent = document.querySelector("main");
    if (mainContent) {
      observer.observe(mainContent, { childList: true, subtree: true });
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const headings = toc
        .map((item) => document.getElementById(item.id))
        .filter(Boolean);

      if (headings.length === 0) return;

      let activeHeading = headings[0];
      for (const heading of headings) {
        if (heading) {
          const rect = heading.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.3) {
            activeHeading = heading;
          } else {
            break;
          }
        }
      }

      if (activeHeading?.id !== activeId) {
        setActiveId(activeHeading?.id || "");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, [toc, activeId]);

  // A deep link (`#route-planner`) is scrolled to once, on load, while the live
  // previews above it still hold placeholder heights. They resize as they
  // mount and push the target away, so the reader lands on the wrong example.
  // Keep the target pinned until the layout has settled or the reader scrolls.
  const pathname = usePathname();
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;

    const OFFSET = HASH_SCROLL_OFFSET;
    let stopped = false;
    let lastHeight = -1;
    let stableSince = performance.now();

    const align = () => {
      if (stopped) return;
      const target = document.getElementById(id);
      const height = document.documentElement.scrollHeight;
      if (height !== lastHeight) {
        lastHeight = height;
        stableSince = performance.now();
      }
      if (target) {
        const delta = target.getBoundingClientRect().top - OFFSET;
        if (Math.abs(delta) > 2) {
          window.scrollBy({ top: delta, behavior: "instant" });
          stableSince = performance.now();
        }
      }
      // Done once nothing has moved for a while, or after a hard limit.
      if (performance.now() - stableSince > 1500 || performance.now() - startedAt > 10000) stop();
    };

    const startedAt = performance.now();
    const interval = window.setInterval(align, 120);
    const observer = new ResizeObserver(align);
    observer.observe(document.body);
    const inputs = ["wheel", "touchstart", "keydown", "pointerdown"] as const;
    const stop = () => {
      stopped = true;
      window.clearInterval(interval);
      observer.disconnect();
      inputs.forEach((type) => window.removeEventListener(type, stop));
      window.removeEventListener("hashchange", stop);
    };
    inputs.forEach((type) => window.addEventListener(type, stop, { passive: true }));
    window.addEventListener("hashchange", stop);
    align();

    return stop;
  }, [pathname]);

  const scrollToHeading = (id: string, offset: number = HASH_SCROLL_OFFSET) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return { toc, activeId, scrollToHeading };
}