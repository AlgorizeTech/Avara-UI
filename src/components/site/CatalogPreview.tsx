"use client";

import {
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

import { previewFrameId, type CatalogPreviewSpec } from "@/components/site/catalog-previews";

/**
 * Pixels beyond the viewport at which a card starts loading its component.
 * Far enough that it is ready as it scrolls in, near enough that a long page
 * never has more than a screen or two of live previews at once.
 */
const LOAD_MARGIN = "200px 0px";

/**
 * Pause after a card becomes near before its component mounts. It lets the
 * page's first paint, LCP and hydration finish first, and a fast scroll past a
 * card never loads it.
 */
const MOUNT_DELAY_MS = 350;

/** How long a frame may take to report before the card gives up on it. */
const LOAD_TIMEOUT_MS = 15000;

/** The frame is a desktop window: this tall at least, and grown to what the component paints. */
const FRAME_HEIGHT = 900;
const FRAME_SLACK = 16;
const MAX_FRAME_HEIGHT = 3000;

/** Breathing room kept between the component and the panel edge, in card px. */
const PANEL_PADDING = 9;

/**
 * Most previews that may be live at once, page-wide. A screenful of cards is
 * about a dozen; beyond that a card waits (an empty panel, exactly what the
 * server rendered) until another scrolls away. It bounds the work a long page
 * or a crawler with a very tall viewport can start at the same moment.
 */
const MAX_LIVE = 14;
const liveSlots = {
  active: new Set<symbol>(),
  queue: [] as { id: symbol; grant: () => void }[],
};

function requestSlot(id: symbol, grant: () => void) {
  if (liveSlots.active.size < MAX_LIVE) {
    liveSlots.active.add(id);
    grant();
  } else {
    liveSlots.queue.push({ id, grant });
  }
}

function releaseSlot(id: symbol) {
  liveSlots.active.delete(id);
  liveSlots.queue = liveSlots.queue.filter((entry) => entry.id !== id);
  while (liveSlots.active.size < MAX_LIVE && liveSlots.queue.length) {
    const next = liveSlots.queue.shift()!;
    liveSlots.active.add(next.id);
    next.grant();
  }
}

type Box = { left: number; top: number; right: number; bottom: number };

/**
 * Live previews download a component's code each, so they are skipped for
 * readers who asked to save data or are on a slow connection: those cards keep
 * their static miniature and fetch nothing.
 */
function liveAllowed(): boolean {
  const connection = (
    navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }
  ).connection;
  if (connection?.saveData) return false;
  if (connection?.effectiveType && /^(slow-2g|2g|3g)$/.test(connection.effectiveType)) {
    return false;
  }
  return !window.matchMedia("(prefers-reduced-data: reduce)").matches;
}

/**
 * The live preview inside a catalog card: the real component in an iframe
 * `spec.width` wide, scaled down and centred so the WHOLE thing is visible
 * inside the panel. Nothing is cropped.
 *
 * It is an iframe, not an in-page stage, because a component answers to its
 * window: viewport media queries (`lg:`) and `window.innerWidth` hooks follow
 * the real screen, so on a phone an in-page stage lays out the mobile design
 * however wide it is made. The frame is its own window at the desktop width,
 * so every device shows the same large-screen layout, only smaller. The frame
 * page (CatalogFrame) reports the box it paints; this component fits it.
 *
 * Built so the page stays cheap:
 *  - the server HTML is an empty, fixed-ratio panel, so the card costs no DOM
 *    and no layout shift before it loads;
 *  - the frame is requested only once the card is near the viewport, and
 *    mounted after a short delay, so first paint is never competing with it;
 *  - it is removed again when the card scrolls far away, so animation loops
 *    and timers are bounded by what is on screen, not by the length of the page;
 *  - it is `inert`, so it adds nothing to the tab order or the accessibility
 *    tree: the card's own link is the one control and the one label.
 */
export function CatalogPreview({
  spec,
  fallback,
}: {
  spec: CatalogPreviewSpec;
  /** Shown only if the demo crashes; until then the panel is simply empty. */
  fallback?: ReactNode;
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [panel, setPanel] = useState({ width: 0, height: 0 });
  const [box, setBox] = useState<Box | null>(null);
  const [near, setNear] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [failed, setFailed] = useState(false);
  // Decided on the client after hydration; the server renders the empty panel either way.
  const [allowed, setAllowed] = useState(true);

  const id = previewFrameId(spec);

  useEffect(() => {
    if (!liveAllowed()) setAllowed(false);
  }, []);

  useEffect(() => {
    const el = panelRef.current;
    if (!el || !allowed) return;
    const resize = new ResizeObserver(([entry]) =>
      setPanel({
        width: entry.contentRect.width,
        height: entry.contentRect.height,
      }),
    );
    const visibility = new IntersectionObserver(
      ([entry]) => setNear(entry.isIntersecting),
      { rootMargin: LOAD_MARGIN },
    );
    resize.observe(el);
    visibility.observe(el);
    return () => {
      resize.disconnect();
      visibility.disconnect();
    };
  }, [allowed]);

  useEffect(() => {
    if (!near) {
      setMounted(false);
      setBox(null);
      return;
    }
    const slot = Symbol("catalog-preview");
    const timer = window.setTimeout(
      () => requestSlot(slot, () => setMounted(true)),
      MOUNT_DELAY_MS,
    );
    return () => {
      window.clearTimeout(timer);
      releaseSlot(slot);
    };
  }, [near]);

  const live = mounted && !failed && allowed && id !== undefined;

  // The frame reports what it paints, and again as it settles.
  useEffect(() => {
    if (!live) return;
    const onMessage = (event: MessageEvent) => {
      if (event.origin !== window.location.origin) return;
      if (event.source !== frameRef.current?.contentWindow) return;
      const data = event.data;
      if (!data || data.id !== id) return;
      if (data.type === "catalog:failed") setFailed(true);
      if (data.type === "catalog:box") {
        const next: Box = data.box;
        setBox((prev) =>
          prev &&
          Math.abs(prev.left - next.left) < 1 &&
          Math.abs(prev.top - next.top) < 1 &&
          Math.abs(prev.right - next.right) < 1 &&
          Math.abs(prev.bottom - next.bottom) < 1
            ? prev
            : next,
        );
      }
    };
    window.addEventListener("message", onMessage);
    // A frame that never reports (the page failed to load) falls back to the miniature.
    const timeout = window.setTimeout(() => setBox((b) => { if (!b) setFailed(true); return b; }), LOAD_TIMEOUT_MS);
    return () => {
      window.removeEventListener("message", onMessage);
      window.clearTimeout(timeout);
    };
  }, [live, id]);

  const { width } = spec;
  const ready = live && panel.width > 0 && box !== null;
  // Tall enough to hold what the component paints; never shorter than a desktop window.
  const height = Math.min(
    MAX_FRAME_HEIGHT,
    Math.max(FRAME_HEIGHT, box ? Math.ceil(box.bottom) + FRAME_SLACK : 0),
  );

  // Unscaled until measured: the frame is hidden until it has reported.
  let transform = "translate(0px, 0px) scale(1)";
  if (ready && box) {
    const boxWidth = Math.max(box.right - box.left, 1);
    const boxHeight = Math.max(box.bottom - box.top, 1);
    // Fit inside the padded panel, and never scale a component up past 1:1.
    const scale = Math.min(
      1,
      (panel.width - PANEL_PADDING * 2) / boxWidth,
      (panel.height - PANEL_PADDING * 2) / boxHeight,
    );
    const centreX = (box.left + box.right) / 2;
    const centreY = (box.top + box.bottom) / 2;
    transform = `translate(${panel.width / 2 - centreX * scale}px, ${
      panel.height / 2 - centreY * scale
    }px) scale(${scale})`;
  }

  return (
    <div ref={panelRef} className="absolute inset-0 overflow-hidden contain-[paint]">
      {(failed || !allowed) && fallback && (
        <div className="absolute inset-0 p-2">{fallback}</div>
      )}
      {live && (
        <iframe
          ref={frameRef}
          src={`/preview-card?id=${encodeURIComponent(id)}`}
          title=""
          aria-hidden
          tabIndex={-1}
          // React 19 types `inert` as a boolean; older typings reject it.
          {...({ inert: true } as object)}
          className="pointer-events-none absolute left-0 top-0 origin-top-left select-none border-0"
          style={{
            width,
            height,
            transform,
            // Hidden (not just transparent) until settled: the browser ignores a
            // hidden element when scoring layout shift, so the component loading in
            // and being scaled to fit cannot count against the page.
            visibility: ready ? "visible" : "hidden",
            opacity: ready ? 1 : 0,
            transition: "opacity 300ms ease-out",
          }}
        />
      )}
    </div>
  );
}
