"use client";

import { Component, Suspense, useEffect, useRef, useState, type ReactNode } from "react";

import { PREVIEW_FRAMES } from "@/components/site/catalog-previews";

/**
 * Re-measure after mount at these delays: entrance animations and late-loading
 * content move things for a moment, and the fit should settle on the final layout.
 */
const REMEASURE_MS = [500, 1400, 3000];

type Box = { left: number; top: number; right: number; bottom: number };

/**
 * Best-effort guard against video and audio loading inside a card: demos can
 * autoplay full-size clips, which would stream tens of megabytes for a thumbnail.
 * Stripped of their source they show their poster instead. It is not airtight:
 * React can set `src` while rendering, before the element is inserted, and the
 * browser may start fetching then. A demo that plays media therefore needs a
 * card scene without a source (see catalog-scenes/VideoAccordionScene).
 */
function silenceMedia(root: HTMLElement): () => void {
  const strip = (media: HTMLMediaElement) => {
    media.autoplay = false;
    media.removeAttribute("autoplay");
    media.preload = "none";
    media.muted = true;
    let changed = false;
    for (const el of [media, ...media.querySelectorAll("source")]) {
      const src = el.getAttribute("src");
      if (src) {
        el.setAttribute("data-card-src", src);
        el.removeAttribute("src");
        changed = true;
      }
    }
    if (changed) media.load();
  };
  const scan = (node: Node) => {
    if (!(node instanceof Element)) return;
    if (node instanceof HTMLMediaElement) strip(node);
    node.querySelectorAll<HTMLMediaElement>("video, audio").forEach(strip);
  };
  const observer = new MutationObserver((records) => {
    for (const record of records) {
      if (record.type === "attributes") scan(record.target);
      record.addedNodes.forEach(scan);
    }
  });
  observer.observe(root, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ["src", "autoplay"],
  });
  scan(root);
  return () => observer.disconnect();
}

/**
 * The part of the stage a reader would actually see, in the stage's own
 * pixels: the union of every rendered element, each clipped by the overflow of
 * its ancestors. Measuring what is drawn rather than the container's box is
 * what keeps overflowing text, absolutely positioned pieces and shadows from
 * being cut off, while content hidden inside an inner scroller is ignored.
 */
function measureVisible(stage: HTMLElement): Box | null {
  const stageRect = stage.getBoundingClientRect();
  const clipCache = new Map<Element, DOMRect | null>();

  /** The rect an element's descendants are clipped to, or null if they are not. */
  const clipOf = (el: Element): DOMRect | null => {
    if (clipCache.has(el)) return clipCache.get(el)!;
    const style = getComputedStyle(el);
    const clips =
      style.overflowX !== "visible" ||
      style.overflowY !== "visible" ||
      style.contain.includes("paint");
    const rect = clips ? el.getBoundingClientRect() : null;
    clipCache.set(el, rect);
    return rect;
  };

  let left = Infinity;
  let top = Infinity;
  let right = -Infinity;
  let bottom = -Infinity;

  for (const node of stage.querySelectorAll("*")) {
    if (getComputedStyle(node).display === "none") continue;
    const r = node.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    let l = r.left;
    let t = r.top;
    let rt = r.right;
    let b = r.bottom;
    for (let p = node.parentElement; p && p !== stage; p = p.parentElement) {
      const clip = clipOf(p);
      if (!clip) continue;
      l = Math.max(l, clip.left);
      t = Math.max(t, clip.top);
      rt = Math.min(rt, clip.right);
      b = Math.min(b, clip.bottom);
    }
    if (rt <= l || b <= t) continue;
    left = Math.min(left, l);
    top = Math.min(top, t);
    right = Math.max(right, rt);
    bottom = Math.max(bottom, b);
  }

  if (!Number.isFinite(left)) return null;
  return {
    left: left - stageRect.left,
    top: top - stageRect.top,
    right: right - stageRect.left,
    bottom: bottom - stageRect.top,
  };
}

/** Catches a demo that throws, so one broken card never blanks the grid. */
class FrameBoundary extends Component<
  { onError: () => void; children: ReactNode },
  { failed: boolean }
> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onError();
  }
  render() {
    return this.state.failed ? null : this.props.children;
  }
}

/**
 * The page inside a catalog card's iframe: the live component on a transparent,
 * chrome-free stage, in its own window, so its media queries and window
 * measurements see the frame's (desktop) width. It reports the box it paints to
 * the card, which scales the frame to fit. See CatalogPreview.
 */
export function CatalogFrame() {
  // Which card to show, from `?id=`; known only on the client.
  const [id, setId] = useState<string | null>(null);
  useEffect(() => {
    setId(new URLSearchParams(window.location.search).get("id"));
  }, []);
  const spec = id ? PREVIEW_FRAMES[id] : undefined;
  const stageRef = useRef<HTMLDivElement>(null);

  const post = (message: object) => {
    if (window.parent !== window) window.parent.postMessage({ id, ...message }, window.location.origin);
  };

  // The card provides the surface, and the root layout's min-h-screen on <body>
  // would feed back into the frame's height.
  useEffect(() => {
    const { body, documentElement: html } = document;
    const previous = {
      background: body.style.background,
      minHeight: body.style.minHeight,
      margin: body.style.margin,
      overflow: html.style.overflow,
    };
    body.style.background = "transparent";
    body.style.minHeight = "0";
    body.style.margin = "0";
    html.style.overflow = "hidden";
    // Dev only: the Next.js overlay mounts in every document and would float over the demo.
    const overlay = document.createElement("style");
    overlay.textContent = "nextjs-portal { display: none !important; }";
    document.head.appendChild(overlay);
    return () => {
      body.style.background = previous.background;
      body.style.minHeight = previous.minHeight;
      body.style.margin = previous.margin;
      html.style.overflow = previous.overflow;
      overlay.remove();
    };
  }, []);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || !spec) return;
    const report = () => {
      const box = measureVisible(stage);
      if (box) post({ type: "catalog:box", box });
    };
    const resize = new ResizeObserver(report);
    resize.observe(stage);
    const timers = REMEASURE_MS.map((ms) => window.setTimeout(report, ms));
    const stopMedia = silenceMedia(stage);
    return () => {
      resize.disconnect();
      timers.forEach(window.clearTimeout);
      stopMedia();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, spec]);

  if (!spec) return null;
  const { component: Demo, props } = spec;

  return (
    <div ref={stageRef} className="w-full select-none">
      <div className="flex w-full justify-center">
        <FrameBoundary onError={() => post({ type: "catalog:failed" })}>
          <Suspense fallback={null}>
            <Demo {...props} />
          </Suspense>
        </FrameBoundary>
      </div>
    </div>
  );
}
