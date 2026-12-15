import { flushSync } from "react-dom";

// ==========================================
// CIRCULAR REVEAL
// The new theme grows out of the control as a circle, using the View
// Transitions API. Everything it needs lives here — the rules below go into
// <head> the first time a switcher mounts — so an installed copy works
// without touching globals.css.
// ==========================================
const REVEAL_STYLE_ID = "theme-switcher-reveal";
const REVEAL_CSS = `
::view-transition-old(root),
::view-transition-new(root) {
  animation: none;
  mix-blend-mode: normal;
}
::view-transition-old(root) { z-index: 1; }
::view-transition-new(root) { z-index: 9999; }
/* No CSS transitions while the reveal runs, or colours fade twice. */
html.theme-transitioning *,
html.theme-transitioning *::before,
html.theme-transitioning *::after {
  transition: none !important;
}
`;

export function ensureRevealStyles() {
  if (typeof document === "undefined" || document.getElementById(REVEAL_STYLE_ID)) return;
  const style = document.createElement("style");
  style.id = REVEAL_STYLE_ID;
  style.textContent = REVEAL_CSS;
  document.head.appendChild(style);
}

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

/**
 * Applies `apply` behind a circle that grows from the centre of `origin` to
 * the far corner of the viewport. Falls back to a plain switch when the
 * browser has no View Transitions API or the user prefers reduced motion.
 */
export function revealFrom(origin: Element, apply: () => void, duration: number) {
  const doc = document as ViewTransitionDocument;
  if (
    !doc.startViewTransition ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    apply();
    return;
  }

  const rect = origin.getBoundingClientRect();
  const x = rect.left + rect.width / 2;
  const y = rect.top + rect.height / 2;
  const endRadius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );

  const root = document.documentElement;
  const done = () => root.classList.remove("theme-transitioning");
  // Belt and braces: never leave transitions disabled if `finished` is slow.
  window.setTimeout(done, duration + 250);

  const transition = doc.startViewTransition(() => {
    root.classList.add("theme-transitioning");
    // Flush so the new theme class is on <html> before the snapshot is taken.
    flushSync(apply);
  });

  transition.ready.then(() => {
    root.animate(
      {
        clipPath: [
          `circle(0px at ${x}px ${y}px)`,
          `circle(${endRadius}px at ${x}px ${y}px)`,
        ],
      },
      { duration, easing: "ease-in-out", pseudoElement: "::view-transition-new(root)" },
    );
  });
  transition.finished.then(done, done);
}
