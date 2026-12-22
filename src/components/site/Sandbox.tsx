"use client";

import { useFramework } from "@/hooks/use-framework";
import {
  resolveMotion,
  resolveSnippet,
  resolveUsage,
  type ShowcaseSnippet,
} from "@/lib/snippet";
import { useMotionLibrary } from "@/contexts/motion-library-context";
import { MotionLibraryTabs } from "@/components/site/motion-library-tabs";
import { sandboxNames } from "@/preview/names";
import type { SandboxAlign } from "@/components/site/sandbox-align";
import { cn } from "@/lib/utils";
import type { BuiltinLanguage } from "shiki";
import {
  CODE_SURFACE,
  CodeBlockClient,
  isTransformable,
} from "@/components/site/code-block-client";
import { useSlidingPill } from "@/components/site/sliding-pill";
import CodeCopy from "@/components/site/code-copy";
import { useCodeLanguage } from "@/contexts/code-language-context";
import {
  Code2,
  GripVertical,
  LayoutGrid,
  Link as LinkIcon,
  Monitor,
  MonitorPlay,
  RotateCcw,
  Smartphone,
  Tablet,
  Terminal,
  Maximize2,
  MoveHorizontal,
  X,
} from "lucide-react";
import { PreviewFrameContext } from "@/components/site/preview-frame-context";
import { prefetchHighlight, warmHighlighter } from "@/components/custom/ui/code-renderer-core";
import { ThemeColorPicker } from "@/components/site/ThemeColorPicker";
import { isDefaultAccent, toBlockColor } from "@/lib/accent";
import { isThemeAccent } from "@/lib/theme-accent";
import { slugify } from "@/lib/open-in-v0";
import { OpenInV0Button, v0ItemFor } from "@/components/site/open-in-v0-button";
import { GetCodeSheet } from "@/components/site/GetCodeSheet";
import {
  ShowcaseControlCard,
  ShowcaseSliders,
  type SliderControl,
} from "@/components/site/ShowcaseSliders";
import {
  DEFAULT_SHOWCASE_COLOR,
  useShowcaseColorContext,
} from "@/components/site/showcase-color";
import React, { Fragment, useContext, useEffect, useId, useRef, useState } from "react";

/**
 * Hard floor for the preview viewport. Nothing — drag, keyboard, or the fluid
 * "100%" state on a sub-350px phone — renders the demo narrower than this; below
 * it the scale-to-fit math shrinks a real 350px viewport instead.
 */
const MIN_PREVIEW_WIDTH = 350;
// Standard breakpoint ranges: mobile < 640 <= tablet < 1024 <= desktop
const TABLET_MIN_WIDTH = 640;
const DESKTOP_MIN_WIDTH = 1024;
const SNAP_TO_FULL_THRESHOLD = 10;

type Device = "desktop" | "tablet" | "mobile";

/**
 * Every device button pins a REAL viewport width and lets the scale-to-fit
 * math shrink it into the available area. Desktop used to be "100%" (i.e.
 * whatever the docs column happened to be), so a desktop layout could never
 * be seen from a narrow screen — the one case tablet and mobile handled fine.
 * The Fit button returns to the fluid "100%" state at any time.
 */
const DESKTOP_PRESET_WIDTH = 1280;

/**
 * Floor for the fluid "100%" state on a desktop-class screen. A desktop visitor
 * should land on the desktop tab even when the docs column is narrower than a
 * desktop viewport, so the fluid state never drops below this: a column wider
 * than 1080 still fills edge to edge at a true 100%, a narrower one keeps a
 * real 1080px viewport and lets the scale-to-fit math shrink it.
 */
const DESKTOP_MIN_PREVIEW_WIDTH = 1080;

const DEVICE_PRESETS: Record<Device, number> = {
  desktop: DESKTOP_PRESET_WIDTH,
  tablet: 768,
  mobile: 375,
};

/** The sliding highlights behind the active tab and the active device. */
const TAB_PILL =
  "rounded-lg bg-background shadow-[0_1px_2px_rgb(0_0_0/0.06)] ring-1 ring-foreground/[0.06]";
const DEVICE_PILL =
  "rounded-md bg-background shadow-[0_1px_2px_rgb(0_0_0/0.06)] ring-1 ring-foreground/[0.06]";

/**
 * What the preview stage is painted with. The default stage is the neutral
 * grey from ExampleShowcaseV2; `ground: "stone"` swaps it for the soft stone
 * (#F5F5F4) that demos used to fake with their own wrapper div. The card's
 * chrome is mixed from whichever stage is active (see PREVIEW_SHELL and
 * PREVIEW_WELL), so the shell, the well and the stage always read as one tone
 * family instead of a fixed grey that clashes with a warm stage.
 */
export type PreviewGround = "stone" | "white";
const PREVIEW_GROUNDS: Record<PreviewGround, string> = {
  stone: "[--preview-stage:#F5F5F4] dark:[--preview-stage:#202023]",
  white: "[--preview-stage:#FFFFFF] dark:[--preview-stage:#202023]",
};
/** Outer tray: the stage tone, deepened toward the ink. */
const PREVIEW_SHELL = "bg-[color-mix(in_oklab,var(--preview-stage),var(--foreground)_5%)]";
/** The well around a narrowed stage: between the tray and the stage. */
const PREVIEW_WELL = "bg-[color-mix(in_oklab,var(--preview-stage),var(--foreground)_2%)]";

/** Borderless round icon button for the fullscreen preview (close, replay). */
const FULLSCREEN_BUTTON = cn(
  "flex items-center justify-center rounded-full backdrop-blur-md transition-colors active:scale-95 cursor-pointer",
  "bg-foreground/[0.06] text-foreground/70 hover:bg-foreground/[0.12] hover:text-foreground",
  "dark:bg-foreground/[0.1] dark:text-foreground/75 dark:hover:bg-foreground/[0.18] dark:hover:text-foreground",
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary",
);

const TAB_ICONS: Record<string, React.ReactNode> = {
  preview: <MonitorPlay className="w-4 h-4" />,
  usage: <Terminal className="w-4 h-4" />,
  component: <Code2 className="w-4 h-4" />,
  examples: <LayoutGrid className="w-4 h-4" />,
};

export interface SandboxTab {
  id: string;
  label: string;
  icon?: React.ReactNode;
  /** Rendered for non-sandbox tabs (code, usage, examples...). */
  content?: React.ReactNode;
  /**
   * A code snippet to render instead of `content`. Handing the Sandbox the
   * raw source (rather than a prebuilt code block) is what lets the TS/JS
   * switch live up in the header bar next to the tab pills.
   */
  code?: string;
  /** Language of `code`. Defaults to tsx. */
  lang?: BuiltinLanguage;
  /** Marks the tab that shows the sandboxed live preview. */
  resizable?: boolean;
}

export interface SandboxOptions {
  /** "Fit" button — snaps the preview back to a 100% fit-to-screen view. */
  fit?: boolean;
  /** @deprecated Renamed to `fit` when the zoom cycle became a single action. */
  zoom?: boolean;
  /** Fullscreen button — opens the demo in a chrome-free full-viewport modal. */
  fullscreen?: boolean;
  deviceSwitcher?: boolean;
  reset?: boolean;
  /** Open-in-v0 button — shown only for examples with a built v0 item. */
  openInV0?: boolean;
}

/**
 * Whether the VISITOR's screen is desktop-class — not the preview area, which
 * is only ever a fraction of it. Null until the first client effect so the
 * server render and first paint stay neutral.
 */
function useIsDesktopScreen() {
  const [isDesktop, setIsDesktop] = useState<boolean | null>(null);

  useEffect(() => {
    const query = window.matchMedia(`(min-width: ${DESKTOP_MIN_WIDTH}px)`);
    const sync = () => setIsDesktop(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return isDesktop;
}

/**
 * The page-level duties of the fullscreen preview: nothing behind it scrolls,
 * Escape leaves, focus moves to the close button and returns to whatever
 * opened it. Kept out of the render path so the overlay itself is just CSS on
 * the preview the reader was already looking at.
 */
function useFullscreenOverlay(
  active: boolean,
  closeRef: React.RefObject<HTMLButtonElement | null>,
  onExit: () => void,
) {
  const onExitRef = useRef(onExit);
  onExitRef.current = onExit;

  useEffect(() => {
    if (!active) return;

    const opener = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        onExitRef.current();
      }
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      opener?.focus?.();
    };
  }, [active, closeRef]);
}

/**
 * Tabbed component playground. The preview tab embeds /sandbox/[name] in an
 * iframe, so the demo runs as a REAL standalone page — its own window,
 * document, media queries, portals and scroll. Nothing that works on a real
 * device can break in the preview.
 *
 * `sandboxProps` are bridged live into the demo (postMessage), so multiple
 * Sandbox instances with different props render different variants of the
 * same registered demo.
 */
export function Sandbox({
  name,
  sandboxProps,
  accent,
  tabs,
  options = {},
  minHeight = 550,
  maxHeight = 820,
  desktopWidth = DESKTOP_MIN_PREVIEW_WIDTH,
  motionSwitch = false,
  v0Item,
  minimalBar = false,
  actions,
  ground,
  align,
}: {
  /** Registry name of the demo (src/preview/registry.tsx). */
  name: string;
  /** Where the demo sits in a card taller than it is. Default centred. */
  align?: SandboxAlign;
  /**
   * A preview-only card keeps just the view tools in its bar: no tab pills, no
   * build switch, no width readout, and no device switcher on a phone (it is
   * already the mobile view). The page puts the title and actions above it.
   */
  minimalBar?: boolean;
  /** Floats on the stage's bottom-right corner when `minimalBar` is set (the page's own action). */
  actions?: React.ReactNode;
  /** Paints the stage with a named ground instead of the neutral grey. */
  ground?: PreviewGround;
  /** JSON-serializable props bridged into the demo, live. */
  sandboxProps?: Record<string, unknown>;
  /**
   * This preview's example as a v0 item (`<name>/<example id>`, see
   * src/lib/open-in-v0.ts). Draws the Open-in-v0 button after fullscreen.
   */
  v0Item?: string;
  /** Page colour-picker value, applied as theme tokens inside the frame. */
  accent?: string;
  tabs: SandboxTab[];
  options?: SandboxOptions;
  minHeight?: number;
  maxHeight?: number;
  /** Viewport width a desktop visitor lands on when the docs column is narrower (scaled to fit). Defaults to 1080; `0` follows the column width at full size. */
  desktopWidth?: number;
  /**
   * Draws the GSAP / Motion switch in the bar, for a component that
   * ships both builds. The caller swaps `name` and the code tabs; the switch
   * only writes the page-wide pick.
   */
  motionSwitch?: boolean;
}) {
  const {
    fullscreen: fullscreenOption = true,
    deviceSwitcher = true,
    reset = true,
    openInV0 = true,
  } = options;

  // The preview surface: an iframe unless a page opts into another (see
  // ExampleShowcaseV2).
  const { Frame: PreviewFrame } = useContext(PreviewFrameContext);

  const previewTab = tabs.find((t) => t.resizable) ?? tabs[0];
  const [activeTab, setActiveTab] = useState<string>(tabs[0]?.id ?? "preview");

  // One selection shared by every code tab and every page (persisted), so
  // switching Usage → Code, or to the next component, keeps the reader in the
  // language they picked.
  const { language: codeLanguage, setLanguage: setCodeLanguage } = useCodeLanguage();

  // Responsive preview state (same semantics as the classic ComponentPreview)
  // Every preview opens fitted: fluid "100%", filling the card edge to edge.
  // That is the visitor's OWN viewport, so the first thing they see is the
  // component as it renders on the device they arrived on — except on a desktop
  // screen, where the fluid state is floored at DESKTOP_MIN_PREVIEW_WIDTH so a
  // desktop visitor lands on a real desktop viewport (and the desktop tab)
  // even though the docs column is narrower than one. The device buttons are
  // there for anyone who wants to check a class other than their own.
  const [previewWidth, setPreviewWidth] = useState<number | "100%">("100%");
  const [areaWidth, setAreaWidth] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  // The active tab and device each get a pill that slides between options
  // (plain CSS, see sliding-pill.tsx). Each card owns its own pair.
  const tabPill = useSlidingPill(activeTab);
  const areaRef = useRef<HTMLDivElement>(null);
  const closeFullscreenRef = useRef<HTMLButtonElement>(null);

  /**
   * Height the card holds on to while its preview is away being fullscreen.
   * The preview leaves the flow, so without this the page behind would shrink
   * by the height of every open card — and a shorter document clamps the
   * scroll position, which the reader would land on when they close it.
   */
  const [parkedHeight, setParkedHeight] = useState<number | null>(null);

  useFullscreenOverlay(isFullscreen, closeFullscreenRef, () =>
    setIsFullscreen(false),
  );

  const openFullscreen = () => {
    setParkedHeight(areaRef.current?.offsetHeight ?? null);
    setIsFullscreen(true);
  };

  // Highlight the code tabs just before they open, so Usage or Code paints
  // coloured on its first frame instead of flashing raw text and reflowing
  // when Shiki lands. Booting Shiki (its WASM engine) is ~0.7 s of main-thread
  // work, so it waits for the reader's first hover/focus/touch on a code tab
  // instead of running on every page load.
  const warmCodeTabs = () => {
    warmHighlighter();
    for (const tab of tabs) {
      if (tab.code) prefetchHighlight(tab.code, tab.lang ?? "tsx");
    }
  };

  // Track the available area width for icon sync / clamping / scale-to-fit.
  useEffect(() => {
    const area = areaRef.current;
    if (!area) return;
    const observer = new ResizeObserver((entries) => {
      // display:none while on other tabs reports 0 — keep the last real width
      if (entries[0].contentRect.width > 0) {
        setAreaWidth(entries[0].contentRect.width);
      }
    });
    observer.observe(area);
    return () => observer.disconnect();
  }, []);

  const availableWidth = areaWidth === null ? null : Math.max(areaWidth - 1, 0);
  const isDesktopScreen = useIsDesktopScreen();

  // Floor for the fluid state. A desktop visitor gets a desktop viewport even
  // when the docs column is narrower than one; every other screen keeps the
  // hard 350px floor and its own column width.
  const fluidFloor = isDesktopScreen
    ? Math.max(desktopWidth, MIN_PREVIEW_WIDTH)
    : MIN_PREVIEW_WIDTH;

  const viewportWidth =
    previewWidth === "100%"
      ? availableWidth === null
        ? null
        : Math.max(availableWidth, fluidFloor)
      : (previewWidth as number);

  // Wide device on a narrow area → keep the true viewport, shrink visually.
  const fitScale =
    viewportWidth !== null && availableWidth !== null && viewportWidth > availableWidth
      ? availableWidth / viewportWidth
      : 1;
  const visualScale = fitScale;
  /** The fluid state — the only one that fills the card edge to edge. When the
   *  column is narrower than the floor (a sub-350px phone, or any column under
   *  1080 on desktop) it is scaled rather than unscaled, but still edge to edge. */
  const isFitted = previewWidth === "100%";

  // Derived from the MEASURED width, including the fluid "100%" state — so on
  // first load the highlighted button is the visitor's own device class.
  // On a desktop screen the fluid state stays "desktop" even when the docs
  // column is narrower than a desktop viewport.
  const activeDevice: Device =
    viewportWidth === null || (isFitted && isDesktopScreen)
      ? "desktop"
      : viewportWidth < TABLET_MIN_WIDTH
        ? "mobile"
        : viewportWidth < DESKTOP_MIN_WIDTH
          ? "tablet"
          : "desktop";

  const applyWidth = (width: number, max: number) => {
    if (width >= max - SNAP_TO_FULL_THRESHOLD) {
      setPreviewWidth("100%");
    } else {
      // The floor wins over `max`: in an area narrower than 350px the preview
      // keeps a real 350px viewport and the scale-to-fit math shrinks it visually,
      // exactly like the mobile preset does.
      setPreviewWidth(Math.round(Math.max(Math.min(width, max), MIN_PREVIEW_WIDTH)));
    }
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
    const area = areaRef.current;
    if (!area) return;
    const rect = area.getBoundingClientRect();
    applyWidth(e.clientX - rect.left - 1, rect.width);
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    setIsDragging(false);
  };

  const handleResizeKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const max = areaWidth ?? Infinity;
    const current =
      previewWidth === "100%" ? (viewportWidth ?? DESKTOP_MIN_WIDTH) : previewWidth;
    const step = e.shiftKey ? 64 : 16;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      setPreviewWidth(Math.round(Math.max(current - step, MIN_PREVIEW_WIDTH)));
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      applyWidth(current + step, max);
    } else if (e.key === "Home") {
      e.preventDefault();
      setPreviewWidth(MIN_PREVIEW_WIDTH);
    } else if (e.key === "End") {
      e.preventDefault();
      setPreviewWidth("100%");
    }
  };

  const deviceButtons: Array<{ device: Device; icon: React.ReactNode; label: string }> = [
    {
      device: "desktop",
      icon: <Monitor className="w-4 h-4" />,
      label: `Desktop view (${DEVICE_PRESETS.desktop}px)`,
    },
    {
      device: "tablet",
      icon: <Tablet className="w-4 h-4" />,
      label: `Tablet view (${DEVICE_PRESETS.tablet}px)`,
    },
    {
      device: "mobile",
      icon: <Smartphone className="w-4 h-4" />,
      label: `Mobile view (${DEVICE_PRESETS.mobile}px)`,
    },
  ];

  const devicePill = useSlidingPill(activeDevice);

  // Visual box of the (possibly scaled) frame
  const visualWidth =
    viewportWidth === null ? null : Math.round(viewportWidth * visualScale);

  /** Fit lands on the desktop floor rather than a true 100% — say so. */
  const fitLandsOnDesktopFloor =
    availableWidth !== null &&
    fluidFloor > MIN_PREVIEW_WIDTH &&
    availableWidth < fluidFloor;
  const isPreviewActive = activeTab === (previewTab?.id ?? "preview");
  const currentTab = tabs.find((t) => t.id === activeTab);
  const currentLang = currentTab?.lang ?? "tsx";
  // The switch shows only where it does something: a code tab whose source
  // actually carries types.
  const showLanguageSwitch =
    !isPreviewActive &&
    currentTab?.code !== undefined &&
    isTransformable(currentLang);

  // The view tools are drawn in two places: in the bar's right slot, and, on a
  // preview-only card (`minimalBar`), laid out across the bar.
  // True viewport width, plus how far it was shrunk to fit the column.
  const readout = (
    <span className="flex items-baseline gap-1.5 font-mono text-[11px] text-foreground/50 min-w-[48px] justify-end tabular-nums whitespace-nowrap max-sm:min-w-0 max-sm:text-[10px]">
      <span>
        {viewportWidth === null
          ? "—"
          : `${Math.round(viewportWidth)}px`}
      </span>
      <span
        className={cn(
          "text-[11px] hidden sm:inline-block",
          fitScale < 1
            ? "text-foreground/35"
            : "text-foreground/25",
        )}
        title={
          fitScale < 1
            ? `Scaled to ${Math.round(fitScale * 100)}% to fit`
            : "Shown at full size"
        }
      >
        {Math.round(fitScale * 100)}%
      </span>
    </span>
  );

  const deviceSwitcherEl = deviceSwitcher && (
    <div
      ref={devicePill.ref}
      className={cn(
        "relative flex items-center gap-0.5 bg-foreground/[0.04] p-0.5 rounded-lg",
        // On a phone the row is shared with v0, the readout and two buttons,
        // so the icons and their padding shrink instead of the tabs going away.
        minimalBar && "max-sm:[&_button]:p-1 max-sm:[&_svg]:size-3.5",
      )}
    >
      {devicePill.pill(DEVICE_PILL)}
      {deviceButtons.map(({ device, icon, label }) => (
        <button
          key={device}
          onClick={() => setPreviewWidth(DEVICE_PRESETS[device])}
          data-pill-active={activeDevice === device || undefined}
          className={cn(
            "relative p-1.5 rounded-md transition-colors cursor-pointer",
            activeDevice === device
              ? "text-foreground"
              : "text-foreground/45 hover:text-foreground/80",
            activeDevice === device && !devicePill.ready && DEVICE_PILL,
          )}
          title={label}
          aria-label={label}
          aria-pressed={activeDevice === device}
        >
          <span className="relative flex">{icon}</span>
        </button>
      ))}
    </div>
  );

  // Fullscreen: the SAME running preview expands to a chrome-free
  // overlay at the real window size — the frame stays put in the
  // DOM and only its wrapper changes, so the demo is never torn
  // down and reloaded. The in-card preview is always a fraction of
  // the window and often scaled; this is the only view that shows
  // the component at true screen scale.
  const fullscreenButton = fullscreenOption && (
    <button
      onClick={openFullscreen}
      className="h-8 w-8 flex items-center justify-center rounded-lg transition-colors active:scale-95 cursor-pointer text-foreground/45 hover:text-foreground hover:bg-foreground/[0.06] [&_svg]:size-3.5"
      title="Open fullscreen preview"
      aria-label="Open fullscreen preview"
      aria-haspopup="dialog"
    >
      <Maximize2 className="w-4 h-4" />
    </button>
  );

  const resetButton = reset && (
    <button
      onClick={() => setResetKey((k) => k + 1)}
      className="h-8 w-8 flex items-center justify-center rounded-lg transition-colors active:scale-95 cursor-pointer text-foreground/45 hover:text-foreground [&_svg]:size-3.5"
      title="Reload preview"
      aria-label="Reload preview"
    >
      <RotateCcw className="w-4 h-4" />
    </button>
  );

  return (
    // The install box's anatomy — an ink-tint shell, a slim bar, the content
    // on an inset panel — with its own accents: a hairline ring and a larger
    // radius on the shell, a sliding pill (not an underline) for the tabs, and
    // the active tab's icon in the primary colour.
    <div
      data-sandbox-card
      className={cn(
        "w-full my-8 rounded-2xl ring-1 ring-inset ring-foreground/[0.06] flex flex-col not-prose relative",
        PREVIEW_SHELL,
        ground && PREVIEW_GROUNDS[ground],
      )}
    >
      {/* Top Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2 min-h-12 py-2 pl-2 pr-2.5">
        {minimalBar ? (
          // Open in v0 left, device tabs in the middle, view tools right. The
          // page's own action (`actions`) floats on the stage corner below.
          <div className="grid w-full grid-cols-[1fr_auto_1fr] items-center gap-2">
            <div className="flex items-center">
              {openInV0 && v0Item && (
                <OpenInV0Button
                  item={v0Item}
                  accent={accent}
                  showLabel
                  className="flex h-8 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-background px-3 text-[12px] font-medium text-foreground/70 max-sm:size-8 max-sm:justify-center max-sm:px-0 max-sm:[&>span]:hidden shadow-[0_1px_2px_rgb(0_0_0/0.06)] ring-1 ring-foreground/[0.08] transition-[color,box-shadow,transform] hover:text-foreground hover:ring-foreground/20 active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                />
              )}
            </div>
            <div>{deviceSwitcherEl}</div>
            <div className="flex items-center justify-end gap-1.5 sm:gap-3">
              {readout}
              <div className="flex items-center gap-0.5 max-sm:[&_button]:size-7">
                {fullscreenButton}
                {resetButton}
              </div>
            </div>
          </div>
        ) : (
        <>
        {/* Left: tab pills */}
        <div
          ref={tabPill.ref}
          className={cn("relative flex items-center gap-0.5", minimalBar && "hidden")}
        >
          {tabPill.pill(TAB_PILL)}
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                data-pill-active={isActive || undefined}
                onClick={() => setActiveTab(tab.id)}
                onPointerEnter={tab.code ? warmCodeTabs : undefined}
                onFocus={tab.code ? warmCodeTabs : undefined}
                className={cn(
                  "relative flex items-center gap-1.5 sm:gap-2 h-8 px-2.5 sm:px-3 text-[13px] font-medium rounded-lg transition-colors cursor-pointer capitalize",
                  isActive
                    ? "text-foreground"
                    : "text-foreground/45 hover:text-foreground/80",
                  isActive && !tabPill.ready && TAB_PILL,
                )}
              >
                <span
                  className={cn(
                    "relative flex items-center [&_svg]:size-3.5 transition-colors",
                    isActive && "text-primary",
                  )}
                >
                  {tab.icon ?? TAB_ICONS[tab.id]}
                </span>
                <span className="relative">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Right: the build switch on every tab of a dual component (it drives
            the preview AND the code), then the code tabs' TS/JS switch in the
            same slot the preview tab gets its device controls. */}
        <div className="ml-auto flex flex-wrap items-center justify-end gap-2 sm:gap-3">
        {motionSwitch && !minimalBar && <MotionLibraryTabs compact />}

        {showLanguageSwitch && (
          <CodeCopy
            selectedLanguage={codeLanguage}
            onLanguageChange={setCodeLanguage}
          />
        )}

        {/* Right: preview controls */}
        {isPreviewActive && (
          <div className="flex items-center gap-2 sm:gap-3">
            {readout}

            {deviceSwitcherEl}

            {/* Snaps back to the 100% fit-to-screen view from whatever device
                or drag width is active — and reads as selected while the
                preview is in that state, which is how every preview opens. */}
            {false && (
              <button
                onClick={() => setPreviewWidth("100%")}
                className={cn(
                  "h-8 w-8 flex items-center justify-center rounded-lg transition-all active:scale-95 cursor-pointer shadow-sm border",
                  isFitted
                    ? "bg-foreground/[0.05] dark:bg-foreground/[0.12] text-foreground border-foreground/15 dark:border-foreground/20"
                    : "bg-card dark:bg-foreground/[0.08] hover:bg-foreground/[0.05] dark:hover:bg-foreground/[0.12] text-foreground/55 hover:text-foreground/80 border-border dark:border-foreground/15",
                )}
                title={
                  fitLandsOnDesktopFloor
                    ? `Fit to screen (${fluidFloor}px desktop viewport)`
                    : "Fit to screen (100%)"
                }
                aria-label="Fit preview to screen"
                aria-pressed={isFitted}
              >
                <MoveHorizontal className="w-4 h-4" />
              </button>
            )}

            {fullscreenButton}

            {resetButton}
          </div>
        )}
        </div>
        </>
        )}
      </div>

      {/* Main Content Area — an inset panel inside the shell. Not clipped:
          the drag handle hangs over the stage's right edge. */}
      <div className="relative w-full px-1.5 pb-1.5">
        {/* The preview stays MOUNTED across tab switches (hidden, not removed)
            so the sandbox iframe never reloads when returning to Preview. */}
        <div
          ref={areaRef}
          className={cn(
            "flex items-stretch relative justify-start overflow-visible rounded-xl ring-1 ring-foreground/[0.08]",
            PREVIEW_WELL,
            !isPreviewActive && "hidden",
          )}
          style={{
            minHeight: isFullscreen ? (parkedHeight ?? minHeight) : minHeight,
          }}
        >
            {/* Dashed Grid Background */}
            <div className="absolute inset-0 pointer-events-none rounded-xl overflow-hidden">
              <svg width="100%" height="100%">
                <defs>
                  <pattern
                    id="sandbox-dashed-grid"
                    width="24"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M 24 0 L 0 0 0 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                    />
                  </pattern>
                </defs>
                <rect
                  width="100%"
                  height="100%"
                  fill="url(#sandbox-dashed-grid)"
                  className="text-foreground/[0.08] dark:text-foreground/10"
                />
              </svg>
            </div>

            <div
              /* Fullscreen is this same element pinned to the viewport: the
                 frame below keeps its place in the DOM, so the demo is resized
                 rather than reloaded. */
              role={isFullscreen ? "dialog" : undefined}
              aria-modal={isFullscreen ? true : undefined}
              aria-label={isFullscreen ? `${name} fullscreen preview` : undefined}
              /* +1px compensates the right border so the inner viewport is exact */
              style={
                isFullscreen
                  ? undefined
                  : {
                      width:
                        isFitted
                          ? "100%"
                          : visualWidth === null
                            ? "100%"
                            : `${visualWidth + 1}px`,
                      maxWidth: "100%",
                    }
              }
              className={cn(
                "flex justify-center bg-preview-stage",
                isFullscreen
                  ? "fixed inset-0 z-[9999] items-stretch"
                  : [
                      "relative items-start transition-[width] ease-out",
                      isDragging ? "duration-0" : "duration-300",
                      "border-r border-border",
                      isFitted ? "rounded-xl" : "rounded-l-xl rounded-r-none",
                    ],
              )}
            >
              <div
                className={cn(
                  "w-full overflow-hidden",
                  isFullscreen
                    ? "h-full"
                    : [
                        isFitted ? "rounded-xl" : "rounded-l-xl",
                        isDragging && "pointer-events-none select-none",
                      ],
                )}
              >
                <PreviewFrame
                  name={name}
                  sandboxProps={sandboxProps}
                  accent={accent}
                  viewportWidth={isFullscreen ? null : viewportWidth}
                  scale={isFullscreen ? 1 : visualScale}
                  resetKey={resetKey}
                  minHeight={minHeight}
                  maxHeight={maxHeight}
                  align={align}
                  fill={isFullscreen}
                  className={isFullscreen ? "h-full" : undefined}
                />
              </div>

              {/* Open in v0: this example's code, props and variant, in the
                  reader's current theme — a new chat in a new tab. A glass
                  pill on the stage's corner; transform-gpu lifts it over an
                  iframe whose document composites, like the fullscreen close. */}
              {!isFullscreen &&
                (minimalBar ? (
                  actions && (
                    <div className="absolute bottom-3 right-3 z-10 transform-gpu">{actions}</div>
                  )
                ) : (
                  openInV0 &&
                  v0Item && (
                    <OpenInV0Button
                          item={v0Item}
                          accent={accent}
                          showLabel
                          className="absolute bottom-3 right-3 z-10 transform-gpu flex h-8 items-center gap-1.5 rounded-full px-3 text-[12px] font-medium whitespace-nowrap text-foreground/70 hover:text-foreground bg-background/60 backdrop-blur-md backdrop-saturate-150 ring-1 ring-foreground/10 shadow-[0_2px_12px_rgb(0_0_0/0.08)] transition-colors active:scale-95 cursor-pointer"
                        />
                  )
                ))}

              {/* The only chrome in fullscreen: close (top-right) and replay
                  (bottom-right). transform-gpu gives each its own compositing
                  layer, which an iframe whose document composites (GSAP, video,
                  transforms) cannot paint over. The stage behind is the demo's
                  own surface (near-white or near-black), so each button carries
                  its own contrast rather than borrowing any. */}
              {isFullscreen && (
                <>
                  <button
                    ref={closeFullscreenRef}
                    type="button"
                    onClick={() => setIsFullscreen(false)}
                    className={cn(FULLSCREEN_BUTTON, "fixed top-4 right-4 z-10 h-10 w-10")}
                    title="Close fullscreen preview (Esc)"
                    aria-label="Close fullscreen preview"
                  >
                    <X className="w-5 h-5" />
                  </button>
                  {/* Replay: remounts the preview so its entrance animation plays
                      again from the start. */}
                  <button
                    type="button"
                    onClick={() => setResetKey((k) => k + 1)}
                    className={cn(FULLSCREEN_BUTTON, "fixed bottom-4 right-4 z-10 h-8 w-8")}
                    title="Replay animation"
                    aria-label="Replay animation: reload the preview to play it again from the start"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden />
                  </button>
                </>
              )}

              {/* Drag Handle — a width to drag is a card idea, not a screen one. */}
              {!isFullscreen && (
                <div
                  role="separator"
                  aria-orientation="vertical"
                  aria-label="Resize preview"
                  aria-valuemin={MIN_PREVIEW_WIDTH}
                  aria-valuemax={areaWidth ? Math.round(areaWidth) : undefined}
                  aria-valuenow={viewportWidth ? Math.round(viewportWidth) : undefined}
                  tabIndex={0}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerEnd}
                  onPointerCancel={handlePointerEnd}
                  onKeyDown={handleResizeKeyDown}
                  className="absolute -right-2.5 top-1/2 -translate-y-1/2 w-5 h-8 bg-card dark:bg-foreground/[0.08] border border-border dark:border-foreground/15 rounded-[3px] hidden sm:flex items-center justify-center cursor-ew-resize shadow-sm hover:shadow-md transition-shadow z-10 touch-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                >
                  <GripVertical className="w-3.5 h-3.5 text-foreground/40" />
                </div>
              )}
            </div>
          </div>

        {!isPreviewActive &&
          (currentTab?.code !== undefined ? (
            /* No height cap here: CodeBlocks sizes itself to the lines it is
               showing, so the panel opens without a scrollbar and only gains
               one once Show More adds lines past that height. */
            <div
              className={cn(
                "relative w-full overflow-hidden rounded-xl bg-background ring-1 ring-foreground/[0.05]",
                CODE_SURFACE,
              )}
            >
              <CodeBlockClient
                code={currentTab.code}
                lang={currentLang}
                selectedLanguage={codeLanguage}
                onLanguageChange={setCodeLanguage}
              />
            </div>
          ) : (
            <div className="relative w-full rounded-xl bg-background ring-1 ring-foreground/[0.05]">
              {currentTab?.content}
            </div>
          ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*  ExampleShowcase — shadcn-style stacked example gallery                    */
/*                                                                            */
/*  Purely additive: the Sandbox component above is unchanged, so pages that  */
/*  don't use ExampleShowcase are unaffected.                                 */
/* -------------------------------------------------------------------------- */

/**
 * Renders any number of named examples of the SAME registered demo
 * (src/preview/registry.tsx), each with its own title, optional subheading
 * and prop combination. Every example embeds the original Sandbox, so
 * example previews look identical to the classic showcase.
 *
 * Each Sandbox is gated behind an IntersectionObserver so below-fold
 * examples don't boot their iframe until scrolled near.
 *
 * Tabs per example are driven by the content you provide:
 *   - Preview: always
 *   - Usage:   when `usage` code string is given
 *   - Code:    when `code` code string is given
 *
 * `columns` controls the large-screen layout: 2 (default) lays examples out
 * side by side on lg+ screens; 1 stacks them vertically.
 */

/**
 * One line of the "What the props do" cheat sheet that sits above a preview.
 *
 * The point is that a reader can tell what a prop CHANGES without opening the
 * Usage tab: `prop` + `value` show the exact spelling to copy, `effect`
 * explains what happens when it is set — and, where it matters, what happens
 * when it is not.
 */
export interface PropNote {
  /**
   * Optional word or two placed BEFORE the badges so the row reads as one
   * sentence — `lead: "Use"` renders `Use variant = "ring" for a full track…`.
   */
  lead?: string;
  /** Prop name as written in JSX, e.g. `layout`. */
  prop: string;
  /**
   * The value this example uses, written the way you'd type it —
   * `"group-top"`, `{400}`, `true`. Omit for boolean props used bare, or when
   * the note is about the prop in general rather than one value.
   */
  value?: string;
  /** One short line on what setting it does. Backticks render as inline code. */
  effect: string;
}

export interface ShowcaseExample {
  title: string;
  /** One-line summary under the title. Backticks render as inline code. */
  subheading?: string;
  /** Short prop-by-prop cheat sheet rendered above the preview. */
  propNotes?: PropNote[];
  /** Anchor id override; defaults to a slug of the title. */
  id?: string;
  /** JSON-serializable props bridged into the sandbox demo for this preview. */
  props?: Record<string, unknown>;
  /**
   * Authored usage snippet — adds a Usage tab (TSX; JS toggle built in).
   *
   * A plain string is identical in every framework. Pass `{ nextjs, reactjs }`
   * only when the code genuinely differs — see src/lib/snippet.ts.
   */
  usage?: ShowcaseSnippet;
  /**
   * Component source — adds a Code tab. Same string-or-map rule; a component
   * with a Motion twin passes `{ gsap, motion }` (`extractMotionCode`)
   * so the tab follows the build switch.
   */
  code?: ShowcaseSnippet;
  /** Per-example overrides for the Sandbox. */
  options?: SandboxOptions;
  /**
   * Paints the preview stage with a named ground. `"stone"` is the soft
   * #F5F5F4 surface for components whose own white cards need a ground to read
   * against; leave it off to keep the neutral stage. A demo that sets this
   * should not draw its own stone wrapper.
   */
  ground?: PreviewGround;
  /** Where the demo sits in a card taller than it is: `"center"` (default), `"top"` or `"bottom"`. */
  align?: SandboxAlign;
  minHeight?: number;
  maxHeight?: number;
}

/**
 * A ShowcaseExample whose snippets have already been resolved to one framework.
 *
 * This type is the seam: ExampleShowcase resolves `usage` and `code` once, and
 * everything below it — the cards, the code tabs, the TSX→JS transform — deals
 * only in plain strings and never has to know a framework exists.
 */
export type ResolvedShowcaseExample = Omit<ShowcaseExample, "usage" | "code"> & {
  usage?: string;
  code?: string;
};

const toPascalCase = (str: string) =>
  str
    .split("-")
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join("");

const generateFallbackUsage = (
  componentName: string,
  variantTitle: string,
  props?: Record<string, unknown>
): string => {
  const pascalName = toPascalCase(componentName);
  const cleanTitle = variantTitle.replace(/[^a-zA-Z0-9]/g, "");

  const propEntries = props
    ? Object.entries(props)
        .filter(([key, val]) => {
          if (key === "color" && (val === undefined || isDefaultAccent(val as string))) {
            return false;
          }
          return true;
        })
        .map(([key, val]) => {
          if (typeof val === "string") return `${key}="${val}"`;
          if (typeof val === "boolean") return val ? key : `${key}={false}`;
          return `${key}={${JSON.stringify(val)}}`;
        })
        .join(" ")
    : "";

  const propString = propEntries ? ` ${propEntries}` : "";

  return `import { ${pascalName} } from "@/components/custom/blocks/${pascalName}Block";

export default function ${cleanTitle}Demo() {
  return <${pascalName}${propString} className="w-full" />;
}`;
};

/**
 * Injects or strips the active theme color into an authored usage code snippet.
 * When on "Default" / primary theme, removes any color prop so consumer gets clean default code.
 * When a specific color is picked (e.g. "indigo", "rose", hex), dynamically reflects it in the code snippet.
 */
function applyUsageColor(
  usage: string,
  color: string | undefined,
  colorProp: string = "color",
): string {
  const colorAttrRegex = new RegExp(
    `([ \\t]*)${colorProp}=(?:\\{"[^"]*"\\}|"[^"]*"|\\{'[^']*'\\}|'[^']*'|\\{[^}]*\\})`,
    "g",
  );

  if (isDefaultAccent(color)) {
    return usage
      .replace(colorAttrRegex, "")
      .replace(/\n[ \t]*\n([ \t]*\/>)/g, "\n$1");
  }

  const resolvedColor = color!;

  // If color prop already exists in snippet, update it
  if (colorAttrRegex.test(usage)) {
    return usage.replace(colorAttrRegex, `$1${colorProp}="${resolvedColor}"`);
  }

  // Find the primary component JSX tag (first element starting with uppercase)
  const tagMatch = usage.match(/<([A-Z][A-Za-z0-9_]*)([\s\S]*?)(\/?>)/);
  if (!tagMatch) return usage;

  const [fullMatch, compName, inner, closeTag] = tagMatch;

  if (inner.includes("\n")) {
    const indentMatch = inner.match(/\n([ \t]+)/);
    const indent = indentMatch ? indentMatch[1] : "  ";
    const replacement = `<${compName}\n${indent}${colorProp}="${resolvedColor}"${inner}${closeTag}`;
    return usage.replace(fullMatch, replacement);
  }

  const trimmedInner = inner.trimEnd();
  const replacement = `<${compName}${trimmedInner ? ` ${trimmedInner.trim()}` : ""} ${colorProp}="${resolvedColor}" ${closeTag.trim()}`;
  return usage.replace(fullMatch, replacement);
}

function applyUsageControls(
  usage: string,
  controls: Record<string, number>,
): string {
  let next = usage;
  for (const [propName, val] of Object.entries(controls)) {
    const propRegex = new RegExp(`(\\b${propName}=\\{)[0-9.]+(\\})`, "g");
    if (propRegex.test(next)) {
      next = next.replace(propRegex, `$1${val}$2`);
    }
  }
  return next;
}

/** Demos that have a Motion twin (`<name>-motion`). */
const DUAL_DEMOS = new Set(
  sandboxNames
    .filter((demo) => demo.endsWith("-motion"))
    .map((demo) => demo.replace(/-motion$/, "")),
);

/** Re-exported so docs pages can keep importing it from the showcase module. */
export type { SliderControl };

export function ExampleShowcase({
  name,
  examples,
  columns = 1,
  options,
  minHeight = 550,
  maxHeight = 1400,
  desktopWidth,
  align,
  className,
  colorControl = true,
  defaultColor = DEFAULT_SHOWCASE_COLOR,
  colorProp = "color",
  colorLabel = "Active Color",
  controls = [],
  motionVariants,
  headingLevel = 3,
  installation,
}: {
  /** Registry name of the demo (src/preview/registry.tsx). */
  name: string;
  /**
   * The install steps (`<Installation name="…" />`). Passing them switches
   * every example to the preview-first layout: the title keeps its place above
   * the card, with Open in v0 and a Get code button on its right. Get code
   * opens these steps and the example's usage in a side sheet, so the usage tab
   * and prop-notes no longer print on the page; the Markdown mirror still
   * carries them.
   */
  installation?: React.ReactNode;
  /**
   * Document level of each example's title. 2 for a gallery that sits
   * directly under the page's H1, before any `##`, so the outline does not
   * jump from h1 to h3. The table of contents keeps its usual indent.
   */
  headingLevel?: 2 | 3;
  examples: ShowcaseExample[];
  /** Previews per row on large screens. Default 2. */
  columns?: 1 | 2;
  /** Sandbox options applied to all examples (per-example wins). */
  options?: SandboxOptions;
  /** Defaults for all examples (per-example wins). */
  minHeight?: number;
  maxHeight?: number;
  /** Viewport width a desktop visitor lands on when the docs column is narrower (scaled to fit). Defaults to 1080; `0` follows the column width at full size. */
  desktopWidth?: number;
  align?: SandboxAlign;
  className?: string;
  /**
   * Opts this gallery into the page's theme color: every example gets the
   * color bridged into its props. The control itself is drawn once per page,
   * by whichever opted-in gallery sits highest, so a page reads as one accent
   * switch at the top rather than a picker above every section.
   */
  colorControl?: boolean;
  /** Initial value of the color control. */
  defaultColor?: string;
  /** Demo prop the color is bridged into. */
  colorProp?: string;
  colorLabel?: string;
  /** Optional numerical range sliders for interactive property tuning. */
  controls?: SliderControl[];
  /**
   * The component ships a GSAP default and a Motion twin: the previews
   * get the build switch, and follow it to the `<name>-motion` demo. Detected
   * from the preview registry when omitted — a `<name>-motion` demo is exactly
   * what makes a component dual.
   */
  motionVariants?: boolean;
}) {
  const shared = useShowcaseColorContext();
  const instanceId = useId();
  // Outside the docs layout there is no page-level provider, so a showcase
  // keeps its own color and draws its own picker.
  const [localColor, setLocalColor] = useState(defaultColor);
  const color = shared ? shared.color : localColor;
  const setColor = shared ? shared.setColor : setLocalColor;
  // The picker is a theme switcher, so every gallery offers it; `colorControl`
  // only decides whether the accent is also bridged into the demo's props.
  const ownsPicker = shared ? shared.claimPicker(instanceId) : true;

  const seededRef = useRef(false);
  useEffect(() => {
    if (!shared || !ownsPicker || seededRef.current) return;
    seededRef.current = true;
    if (defaultColor !== DEFAULT_SHOWCASE_COLOR) shared.setColor(defaultColor);
  }, [shared, ownsPicker, defaultColor]);

  // Snippets resolve once, here, against the framework in the URL. Everything
  // below this point works with plain strings, so the sandbox, the code tabs and
  // the TSX→JS transform needed no changes at all.
  const framework = useFramework();

  // Dual components resolve the build first, then the framework — so a build
  // can still differ per framework — then the TSX/JS toggle further down.
  const { library } = useMotionLibrary();
  const isDual = motionVariants ?? DUAL_DEMOS.has(name);
  const activeLibrary = isDual ? library : "gsap";
  const previewName = isDual && library === "motion" ? `${name}-motion` : name;
  const pick = (snippet: ShowcaseSnippet | undefined) =>
    resolveMotion(snippet, activeLibrary);

  // Find component source code fallback from any example that explicitly
  // provides it — or, failing that, from another showcase of the same demo
  // higher up the page, so every preview of a component gets its Code tab.
  const ownCode = examples.find((ex) => ex.code)?.code;
  if (ownCode !== undefined) shared?.sharedCode.set(name, ownCode);
  const fallbackCode = resolveSnippet(
    pick(ownCode ?? (shared?.sharedCode.get(name) as ShowcaseSnippet | undefined)),
    framework,
  );

  // Numerical slider control states
  const [controlValues, setControlValues] = useState<Record<string, number>>(() => {
    const initial: Record<string, number> = {};
    controls.forEach((ctrl) => {
      initial[ctrl.name] = ctrl.defaultValue;
    });
    return initial;
  });

  const handleControlChange = (name: string, value: number) => {
    setControlValues((prev) => ({ ...prev, [name]: value }));
    shared?.setSharedControl(name, value);
  };

  useEffect(() => {
    if (!shared || controls.length === 0) return;
    controls.forEach((ctrl) => {
      if (shared.sharedControls[ctrl.name] === undefined) {
        shared.setSharedControl(ctrl.name, ctrl.defaultValue);
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shared]);

  // Handed to the FIRST example so the card sits directly above its preview —
  // the controls read as part of that demo rather than as page furniture.
  // Preview-first pages draw just the picker's swatch pill: no card, no label.
  const bareSwatches = installation !== undefined && controls.length === 0;
  const controlCard =
    ownsPicker && bareSwatches ? (
      <ThemeColorPicker themes color={color} onChange={setColor} label="Theme" />
    ) : ownsPicker || controls.length > 0 ? (
      <ShowcaseControlCard>
        {ownsPicker && (
          <ThemeColorPicker
            themes
            color={color}
            onChange={setColor}
            label="Theme"
            className="sm:max-w-sm"
          />
        )}

        {controls.length > 0 && (
          <ShowcaseSliders
            controls={controls}
            values={controlValues}
            onChange={handleControlChange}
            // One or two sliders fit the right half; more than that need the
            // full width, so they take their own row under the picker. A single
            // slider matches ThemeColorPicker's compact sm:max-w-sm width.
            className={cn(
              controls.length === 1
                ? "sm:max-w-sm"
                : (!ownsPicker || controls.length > 2) && "lg:col-span-2",
            )}
          />
        )}
      </ShowcaseControlCard>
    ) : null;

  return (
    <div className={cn("not-prose my-8 flex flex-col gap-6", className)}>
      <div
        className={cn(
          "grid grid-cols-1 gap-10",
          columns === 2 && "lg:grid-cols-2 lg:gap-x-6",
        )}
      >
        {examples.map((example, index) => {
          const mergedControls = {
            ...(shared?.sharedControls ?? {}),
            ...controlValues,
          };
          const filteredControls: Record<string, number> = {};
          for (const [k, v] of Object.entries(mergedControls)) {
            if (k === "intervalTime" && (example.props?.interval === false || example.props?.interval === 0)) {
              continue;
            }
            filteredControls[k] = v;
          }
          const effectiveProps = {
            ...example.props,
            ...filteredControls,
          };
          // A picked website theme restyles the preview through tokens alone;
          // the component, its props and the copied code stay on "Default".
          const propColor = isThemeAccent(color) ? DEFAULT_SHOWCASE_COLOR : color;
          if (colorControl) {
            effectiveProps[colorProp] = propColor;
          }

          // The demos know the picker's "lavender" id, the blocks don't — so the
          // snippet a reader copies spells it as the hex it stands for.
          const rawUsage =
            resolveUsage(pick(example.usage), framework) ??
            generateFallbackUsage(
              name,
              example.title,
              colorControl
                ? {
                    ...effectiveProps,
                    [colorProp]: isDefaultAccent(propColor)
                      ? undefined
                      : toBlockColor(propColor),
                  }
                : effectiveProps,
            );

          const colorAppliedUsage =
            rawUsage && colorControl
              ? applyUsageColor(rawUsage, propColor, colorProp)
              : rawUsage;

          const effectiveUsage = colorAppliedUsage
            ? applyUsageControls(colorAppliedUsage, filteredControls)
            : colorAppliedUsage;

          const effectivePropNotes = example.propNotes?.map((note) =>
            note.prop in filteredControls && note.value !== undefined
              ? { ...note, value: String(filteredControls[note.prop]) }
              : note,
          );

          const effectiveCode = resolveSnippet(pick(example.code), framework) ?? fallbackCode;

          return (
            <ExampleCard
              key={example.id ?? slugify(example.title)}
              name={previewName}
              motionSwitch={isDual}
              example={{
                ...example,
                propNotes: effectivePropNotes,
                props: effectiveProps,
                usage: effectiveUsage,
                code: effectiveCode,
              }}
              controlCard={index === 0 ? controlCard : null}
              accent={color}
              options={example.options ?? options}
              minHeight={example.minHeight ?? minHeight}
              maxHeight={example.maxHeight ?? maxHeight}
              desktopWidth={desktopWidth}
              align={example.align ?? align}
              headingLevel={headingLevel}
              installation={installation}
            />
          );
        })}
      </div>
    </div>
  );
}

/* Live previews are the heaviest thing on a docs page: each is a whole second
   page (its own Next.js runtime, GSAP or Motion, the demo). They are not content
   a crawler needs (the usage snippet is in <noscript>), so they stay out of the
   load window entirely:
   - nothing boots until the visitor shows up (first input) or PREVIEW_FALLBACK_MS
     after `load`, whichever comes first;
   - then previews boot one at a time, PREVIEW_GAP_MS apart, each on an idle
     callback, instead of all the near-viewport ones at once;
   - clicking a placeholder boots that preview immediately. */
const PREVIEW_FALLBACK_MS = 5000;
const PREVIEW_GAP_MS = 400;
const PREVIEW_INPUT_EVENTS = ["pointerdown", "pointermove", "keydown", "scroll", "touchstart", "wheel"] as const;

let previewsAllowed: Promise<void> | undefined;
let previewQueue: Promise<void> = Promise.resolve();

function whenPreviewsAllowed(): Promise<void> {
  previewsAllowed ??= new Promise<void>((resolve) => {
    let timer: number | undefined;
    const done = () => {
      window.clearTimeout(timer);
      window.removeEventListener("load", arm);
      PREVIEW_INPUT_EVENTS.forEach((type) => window.removeEventListener(type, done));
      resolve();
    };
    const arm = () => {
      timer = window.setTimeout(done, PREVIEW_FALLBACK_MS);
    };
    PREVIEW_INPUT_EVENTS.forEach((type) =>
      window.addEventListener(type, done, { once: true, passive: true }),
    );
    if (document.readyState === "complete") arm();
    else window.addEventListener("load", arm, { once: true });
  });
  return previewsAllowed;
}

/** Resolves when it is this preview's turn: after the one queued before it, on an idle moment. */
function nextPreviewSlot(): Promise<void> {
  const turn = previewQueue.then(
    () =>
      new Promise<void>((resolve) => {
        const w = window as Window & {
          requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        };
        const idle = (cb: () => void) =>
          typeof w.requestIdleCallback === "function"
            ? w.requestIdleCallback(cb, { timeout: 1500 })
            : window.setTimeout(cb, 50);
        idle(() => window.setTimeout(resolve, PREVIEW_GAP_MS));
      }),
  );
  previewQueue = turn;
  return turn;
}

function ExampleCard({
  name,
  motionSwitch,
  example,
  controlCard,
  accent,
  options,
  minHeight,
  maxHeight,
  desktopWidth,
  align,
  headingLevel,
  installation,
}: {
  name: string;
  align?: SandboxAlign;
  headingLevel: 2 | 3;
  /** Set → the preview-first card; see ExampleShowcase. */
  installation?: React.ReactNode;
  /** Draw the GSAP / Motion switch in the preview bar. */
  motionSwitch?: boolean;
  example: ResolvedShowcaseExample;
  /** The gallery's live-control card, drawn just above this preview. */
  controlCard?: React.ReactNode;
  /** The gallery's colour-picker value, applied as theme tokens in the frame. */
  accent?: string;
  options?: SandboxOptions;
  minHeight: number;
  maxHeight: number;
  desktopWidth?: number;
}) {
  // `code` feeds the Code tab below, hidden for now — rename back to `code` with it.
  const { title, props, usage, code: _code, ground } = example;
  const anchor = example.id ?? slugify(title);
  const Heading = headingLevel === 2 ? "h2" : "h3";

  // The Sandbox (and its iframe) mounts only once the card nears the viewport.
  const [mounted, setMounted] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const { eager } = useContext(PreviewFrameContext);

  useEffect(() => {
    const el = rootRef.current;
    if (!el || mounted) return;
    if (typeof IntersectionObserver === "undefined") {
      setMounted(true);
      return;
    }
    // Near the viewport, then after the visitor's first input (or the fallback
    // timer), then in this preview's turn in the queue: see whenPreviewsAllowed.
    let cancelled = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        // An eager page (inline previews) skips the wait and the queue.
        (eager ? Promise.resolve() : whenPreviewsAllowed().then(nextPreviewSlot))
          .then(() => {
            if (!cancelled) setMounted(true);
          });
      },
      { rootMargin: eager ? "600px" : "200px" },
    );
    observer.observe(el);
    return () => {
      cancelled = true;
      observer.disconnect();
    };
  }, [mounted, eager]);

  const tabs: SandboxTab[] = [
    { id: "preview", label: "Preview", resizable: true },
  ];
  // Preview-first cards keep the usage out of the card: it opens in the Get
  // code sheet instead.
  const previewFirst = installation !== undefined;
  if (usage && !previewFirst) {
    tabs.push({ id: "usage", label: "Usage", code: usage, lang: "tsx" });
  }
  // The source `shadcn add` writes — for a dual component, the build the
  // switch has picked. Hidden for now; uncomment (and restore `code` in the
  // destructure above) to bring the Code tab back.
  // if (code) {
  //   tabs.push({ id: "component", label: "Code", code, lang: "tsx" });
  // }

  // Preview-first: Get code sits in the card's bar, Open in v0 on the stage
  // corner (both drawn by the Sandbox); the title above stays plain.
  const v0Item = v0ItemFor(name, anchor);
  const getCode = previewFirst ? (
    <GetCodeSheet title={title} usage={usage} installation={installation} dual={motionSwitch} />
  ) : null;

  return (
    <section ref={rootRef} aria-labelledby={anchor} className="flex flex-col min-w-0">
      {controlCard && <div className="mb-6">{controlCard}</div>}

      {/* Title only: subheading and propNotes stay in the data (agent docs, v0) but are not shown. */}
      <div>
      <div className="min-w-0">
        <Heading
          id={anchor}
          data-toc-level={headingLevel === 2 ? 3 : undefined}
          className="scroll-m-20 group text-lg font-semibold text-foreground"
        >
          <a href={`#${anchor}`} className="inline-flex items-center gap-2">
            {title}
            <LinkIcon className="w-3.5 h-3.5 text-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity" />
          </a>
        </Heading>
      </div>
      </div>

      {/* Sandbox has its own my-8 — tighten it to the heading. */}
      <div className="flex-1 [&>div]:!my-4">
        {mounted ? (
          <Sandbox
            name={name}
            sandboxProps={props}
            accent={accent}
            tabs={tabs}
            options={options}
            minHeight={minHeight}
            maxHeight={maxHeight}
            desktopWidth={desktopWidth}
            motionSwitch={motionSwitch}
            v0Item={v0Item}
            minimalBar={previewFirst}
            actions={getCode}
            ground={ground}
            align={align}
          />
        ) : (
          <button
            type="button"
            onClick={() => setMounted(true)}
            aria-label={`Load the ${title} live preview`}
            className={cn(
              "my-8 w-full cursor-pointer rounded-2xl ring-1 ring-inset ring-foreground/[0.06] flex items-center justify-center outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
              PREVIEW_SHELL,
              ground && PREVIEW_GROUNDS[ground],
            )}
            style={{ minHeight: (minHeight || 420) + 54 /* 48px bar + 6px inset */ }}
          >
            <span className="h-5 w-5 rounded-full border-2 border-foreground/15 border-t-transparent animate-spin motion-reduce:animate-none" />
          </button>
        )}
        {/* The Usage tab only exists once the Sandbox mounts, which takes
            JavaScript. Readers without it, AI crawlers among them, get the
            snippet here instead of a spinner. */}
        {!mounted && usage && (
          <noscript>
            <pre>
              <code>{usage}</code>
            </pre>
          </noscript>
        )}
      </div>
    </section>
  );
}