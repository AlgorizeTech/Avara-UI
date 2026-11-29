"use client";

import {
    useState,
    useEffect,
    useLayoutEffect,
    useCallback,
    useRef,
    forwardRef,
    useImperativeHandle,
} from "react";
import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import {
    ChevronLeftIcon as ChevronLeft,
    ChevronRightIcon as ChevronRight,
    RotateCcwIcon as RotateCcw,
    GlobeIcon as Globe,
    QrCodeIcon as QrCode,
    SparklesIcon as Sparkles,
} from "@/components/custom/ui/animated-icons";

export interface PageFlipLeaf {
    id?: string | number;
    frontImage: string;
    backImage: string;
    frontTitle?: string;
    backTitle?: string;
    frontSubtitle?: string;
    backSubtitle?: string;
    frontBadge?: string;
    backBadge?: string;
    frontColor?: string;
    backColor?: string;
}

export interface BookFlipProps {
    /** Array of page leaves, each containing front and back images & metadata */
    pages?: PageFlipLeaf[];
    /** Default turned page count (0 = closed book on cover) */
    defaultTurnedIndex?: number;
    /** Controlled turned page count */
    turnedIndex?: number;
    /** Callback fired when page flip changes */
    onPageChange?: (turnedCount: number, totalLeaves: number) => void;
    /** Width of a single page in pixels (default: 260) */
    pageWidth?: number;
    /** Height of a single page in pixels (default: 380) */
    pageHeight?: number;
    /** 3D perspective depth in pixels (default: 1400) */
    perspective?: number;
    /** Maximum hover peek angle in degrees (default: 14) */
    peekAngle?: number;
    /** Total turn angle in degrees (default: 180) */
    turnAngle?: number;
    /** Transition flip animation duration in seconds (default: 0.7) */
    duration?: number;
    /** Easing curve for flip animation (default: "cubic-bezier(0.4, 0, 0.2, 1)") */
    easing?: string;
    /** Shadow intensity factor (0.0 to 1.0, default: 0.35) */
    shadowIntensity?: number;
    /** Dynamically shift spine horizontally when book is open to center the 2-page spread (default: true) */
    spineShift?: boolean;
    /** Outer corner radius of pages; the spine side stays nearly square like a bound book (default: "8px") */
    radius?: string | number;
    /** Enable page numbering tags (default: true) */
    showPageNumbers?: boolean;
    /** Enable outer book spine binding shadow (default: true) */
    showSpineBinding?: boolean;
    /** Enable automatic page flipping (default: false) */
    autoplay?: boolean;
    /** Autoplay interval in milliseconds (default: 3500) */
    autoplayInterval?: number;
    /** Pause autoplay on hover (default: true) */
    pauseOnHover?: boolean;
    /** Enable interactive click on pages to flip (default: true) */
    interactive?: boolean;
    /** Enable navigation buttons (default: true) */
    showControls?: boolean;
    /** Optional container class name */
    className?: string;
    /** Optional container inline style */
    style?: CSSProperties;
}

export interface BookFlipHandle {
    next: () => void;
    prev: () => void;
    reset: () => void;
    goTo: (index: number) => void;
    getTurnedCount: () => number;
    getTotalLeaves: () => number;
}

const DEFAULT_PAGES: PageFlipLeaf[] = [
    {
        id: 1,
        frontImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146211/photo-1518709268805-4e9042af9f23-1790146212209.jpg",
        backImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145141/photo-1448375240586-882707db888b-1790145143491.jpg",
        frontTitle: "TERRA INCOGNITA",
        frontSubtitle: "A Visual Exploration of Earth's Most Remote Frontiers",
        frontBadge: "LIMITED EDITION",
        frontColor: "from-amber-400 to-yellow-600",
        backTitle: "Whispering Evergreens",
        backSubtitle: "Highland Ridges & Ancient Pines",
        backBadge: "Plate 01",
        backColor: "from-emerald-500 to-teal-600",
    },
    {
        id: 2,
        frontImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145141/photo-1434394354979-a235cd36269d-1790145143490.jpg",
        backImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145141/photo-1469854523086-cc02fe5d8800-1790145143492.jpg",
        frontTitle: "Cascading Emerald",
        frontSubtitle: "Basalt Columns & Rainforest Mist",
        frontBadge: "Plate 02",
        frontColor: "from-teal-500 to-cyan-600",
        backTitle: "Crimson Canyons",
        backSubtitle: "Red Rock Gorges & Sunset Radiance",
        backBadge: "Plate 03",
        backColor: "from-rose-500 to-pink-600",
    },
    {
        id: 3,
        frontImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1517411032315-54ef2cb783bb-1790146212209.jpg",
        backImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145141/photo-1464822759023-fed622ff2c3b-1790145143491.jpg",
        frontTitle: "Celestial Auroras",
        frontSubtitle: "Polar Nights & Luminous Fjord Skies",
        frontBadge: "Plate 04",
        frontColor: "from-indigo-500 to-purple-600",
        backTitle: "Summit Horizons",
        backSubtitle: "Glacial Peaks & Alpenglow Glow",
        backBadge: "Plate 05",
        backColor: "from-blue-500 to-indigo-600",
    },
    {
        id: 4,
        frontImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1509316975850-ff9c5deb0cd9-1790146212209.jpg",
        backImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1507525428034-b723cf961d3e-1790146212208.jpg",
        frontTitle: "Velvet Saharas",
        frontSubtitle: "Wind Sculpted Dunes & Sunset Glow",
        frontBadge: "Plate 06",
        frontColor: "from-amber-600 to-yellow-500",
        backTitle: "Azure Lagoons",
        backSubtitle: "Coral Gardens & Crystal Waters",
        backBadge: "Plate 07",
        backColor: "from-cyan-500 to-blue-500",
    },
    {
        id: 5,
        frontImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145142/photo-1500530855697-b586d89ba3ee-1790145143493.jpg",
        backImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146210/photo-1506744038136-46273834b3fb-1790146212208.jpg",
        frontTitle: "Zen Bamboo Sanctuary",
        frontSubtitle: "Whispering Canopy & Sunlit Paths",
        frontBadge: "Plate 08",
        frontColor: "from-emerald-600 to-lime-600",
        backTitle: "Alpine Glaciers",
        backSubtitle: "Glacial Reflections & Peak Shadows",
        backBadge: "Plate 09",
        backColor: "from-sky-500 to-blue-600",
    },
    {
        id: 6,
        frontImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145142/photo-1476820865390-c52aeebb9891-1790145143492.jpg",
        backImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145141/photo-1454496522488-7a8e488e8606-1790145143491.jpg",
        frontTitle: "Golden Autumn",
        frontSubtitle: "Amber Woods & Crisp Air",
        frontBadge: "Plate 10",
        frontColor: "from-amber-500 to-orange-600",
        backTitle: "Nordic Glaciers",
        backSubtitle: "Fjord Passages & Ice Peaks",
        backBadge: "Plate 11",
        backColor: "from-cyan-600 to-teal-700",
    },
    {
        id: 7,
        frontImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145140/photo-1426604966848-d7adac402bff-1790145143490.jpg",
        backImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790146211/photo-1519681393784-d120267933ba-1790146212210.jpg",
        frontTitle: "Wilderness Meadows",
        frontSubtitle: "Alpine Wildflowers & Valley Breezes",
        frontBadge: "Plate 12",
        frontColor: "from-green-500 to-emerald-600",
        backTitle: "Starlit Peaks",
        backSubtitle: "Cosmic Heavens Above Mountain Ridges",
        backBadge: "Plate 13",
        backColor: "from-indigo-600 to-violet-700",
    },
    {
        id: 8,
        frontImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145142/photo-1495616811223-4d98c6e9c869-1790145143493.jpg",
        backImage: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_1200,c_limit/v1790145141/photo-1451187580459-43490279c0fa-1790145143491.jpg",
        frontTitle: "Twilight Solitude",
        frontSubtitle: "Ocean Horizon & Evening Glow",
        frontBadge: "Plate 14",
        frontColor: "from-rose-500 to-purple-600",
        backTitle: "THE INFINITE COSMOS",
        backSubtitle: "Published by Avara Fine Art Press",
        backBadge: "HARDCOVER MONOGRAPH",
        backColor: "from-purple-600 to-violet-800",
    },
];

/** Fine light rim plus a soft inner falloff so the cut edge of a page reads as paper, not a crop. */
function PaperEdge() {
    return (
        <div
            aria-hidden
            className="absolute inset-0 pointer-events-none z-20"
            style={{
                borderRadius: "inherit",
                boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.08), inset 0 0 22px rgba(0,0,0,0.16)",
            }}
        />
    );
}

export const BookFlip = forwardRef<BookFlipHandle, BookFlipProps>(({
    pages = DEFAULT_PAGES,
    defaultTurnedIndex = 0,
    turnedIndex: controlledTurnedIndex,
    onPageChange,
    pageWidth = 260,
    pageHeight = 380,
    perspective = 1400,
    peekAngle = 14,
    turnAngle = 180,
    duration = 0.7,
    easing = "cubic-bezier(0.4, 0, 0.2, 1)",
    shadowIntensity = 0.35,
    spineShift = true,
    radius = "8px",
    showPageNumbers = true,
    showSpineBinding = true,
    autoplay = false,
    autoplayInterval = 3500,
    pauseOnHover = true,
    interactive = true,
    showControls = true,
    className,
    style,
}, ref) => {
    const [internalTurned, setInternalTurned] = useState<number>(defaultTurnedIndex);
    const [isHovered, setIsHovered] = useState<boolean>(false);
    const [peekingIndex, setPeekingIndex] = useState<number | null>(null);
    const [windowWidth, setWindowWidth] = useState<number>(typeof window !== "undefined" ? window.innerWidth : 1200);

    useEffect(() => {
        const handleResize = () => setWindowWidth(window.innerWidth);
        window.addEventListener("resize", handleResize);
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    // Dynamically adjust page scale on small mobile screens (<640px)
    const isSmallScreen = windowWidth < 640;
    const effectivePageWidth = isSmallScreen ? Math.min(pageWidth, Math.floor((windowWidth - 48) / 2)) : pageWidth;
    const effectivePageHeight = isSmallScreen ? Math.floor(effectivePageWidth * (pageHeight / pageWidth)) : pageHeight;

    const totalLeaves = pages.length;
    const currentTurned = controlledTurnedIndex !== undefined ? controlledTurnedIndex : internalTurned;

    // Leaves that are mid-turn, kept above every other leaf until the
    // rotation finishes. Without this, turning BACK flickered: the leaf
    // lifting off the left stack lost its top z-index on the very first
    // frame (the stack order re-ranks the leaf beneath it as "last turned"),
    // so the page under it showed through until the rotation carried it
    // far enough out of plane for 3D depth sorting to take over. Turning
    // forward never showed it because the flipping leaf keeps the top slot
    // in the static ordering. A layout effect runs before paint, so the
    // z-index and the rotation change land in the same frame.
    const [flipping, setFlipping] = useState<{ from: number; to: number; forward: boolean } | null>(null);
    const previousTurnedRef = useRef<number>(currentTurned);
    useLayoutEffect(() => {
        const previous = previousTurnedRef.current;
        if (previous === currentTurned) return;
        previousTurnedRef.current = currentTurned;
        setFlipping({
            from: Math.min(previous, currentTurned),
            to: Math.max(previous, currentTurned),
            forward: currentTurned > previous,
        });
        const timer = setTimeout(() => setFlipping(null), duration * 1000 + 50);
        return () => clearTimeout(timer);
    }, [currentTurned, duration]);

    const parsedRadius = typeof radius === "number" ? `${radius}px` : radius;
    // A bound book is nearly square at the spine and rounded on the outer edges.
    // The back face is mirrored inside the leaf, so its outer edge is local-left.
    const spineRadius = `min(2px, ${parsedRadius})`;
    const frontRadius = `${spineRadius} ${parsedRadius} ${parsedRadius} ${spineRadius}`;
    const backRadius = `${parsedRadius} ${spineRadius} ${spineRadius} ${parsedRadius}`;

    const setTurned = useCallback((newCount: number) => {
        const clamped = Math.max(0, Math.min(newCount, totalLeaves));
        if (controlledTurnedIndex === undefined) {
            setInternalTurned(clamped);
        }
        if (onPageChange) {
            onPageChange(clamped, totalLeaves);
        }
    }, [controlledTurnedIndex, totalLeaves, onPageChange]);

    const flipNext = useCallback(() => {
        if (currentTurned < totalLeaves) {
            setTurned(currentTurned + 1);
        }
    }, [currentTurned, totalLeaves, setTurned]);

    const flipPrev = useCallback(() => {
        if (currentTurned > 0) {
            setTurned(currentTurned - 1);
        }
    }, [currentTurned, setTurned]);

    const resetBook = useCallback(() => {
        setTurned(0);
    }, [setTurned]);

    useImperativeHandle(ref, () => ({
        next: flipNext,
        prev: flipPrev,
        reset: resetBook,
        goTo: (idx) => setTurned(idx),
        getTurnedCount: () => currentTurned,
        getTotalLeaves: () => totalLeaves,
    }));

    // Autoplay Timer
    useEffect(() => {
        if (!autoplay || (pauseOnHover && isHovered) || totalLeaves <= 1) return;
        const timer = setInterval(() => {
            setInternalTurned((prev) => (prev >= totalLeaves ? 0 : prev + 1));
        }, autoplayInterval);
        return () => clearInterval(timer);
    }, [autoplay, autoplayInterval, pauseOnHover, isHovered, totalLeaves]);

    // Preload Page Images to eliminate initial flip rendering jump/flash
    useEffect(() => {
        pages.forEach((page) => {
            if (page.frontImage) {
                const imgFront = new Image();
                imgFront.src = page.frontImage;
            }
            if (page.backImage) {
                const imgBack = new Image();
                imgBack.src = page.backImage;
            }
        });
    }, [pages]);

    // Keyboard Navigation
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "ArrowRight") flipNext();
            if (e.key === "ArrowLeft") flipPrev();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [flipNext, flipPrev]);

    const handleLeafClick = (index: number) => {
        if (!interactive) return;
        if (index === currentTurned) {
            flipNext();
        } else if (index === currentTurned - 1) {
            flipPrev();
        }
    };

    // Container Translation for Spine Centering:
    let containerTranslateX = 0;
    if (spineShift) {
        if (currentTurned > 0 && currentTurned < totalLeaves) {
            containerTranslateX = effectivePageWidth / 2;
        } else if (currentTurned === totalLeaves) {
            containerTranslateX = effectivePageWidth;
        }
    }

    // Page-block edge: a fixed thin strip with two hairlines on any side that
    // still holds pages, so it reads as paper without crowding the cover.
    const edgeThickness = 5;
    const rightThickness = currentTurned < totalLeaves ? edgeThickness : 0;
    const leftThickness = currentTurned > 0 ? edgeThickness : 0;
    // Landing on the first or last page empties one half of the spread. Drop that
    // half's shadow and edge at once so no page-sized ghost lingers behind.
    const snap = flipping !== null && (currentTurned === 0 || currentTurned === totalLeaves);
    const shadowTransition = snap ? "none" : `left ${duration}s ${easing}, width ${duration}s ${easing}`;
    const paperEdge = "#eee8da";
    const paperLine = "rgba(70, 55, 30, 0.3)";
    const twoLines = (dir: string) =>
        `linear-gradient(${dir}, ${paperEdge} 0 1.4px, ${paperLine} 1.4px 2px, ${paperEdge} 2px 3.4px, ${paperLine} 3.4px 4px, ${paperEdge} 4px)`;
    // Ground shadow spans only what is open: the closed cover, or the full spread.
    const shadowLeft = currentTurned === 0 ? 0 : -effectivePageWidth;
    const shadowRight = currentTurned === totalLeaves ? 0 : effectivePageWidth;

    return (
        <div
            className={cn("w-full flex flex-col items-center justify-center select-none py-6", className)}
            style={style}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => {
                setIsHovered(false);
                setPeekingIndex(null);
            }}
        >
            {/* 3D Book Viewport Stage */}
            <div
                className="relative flex items-center justify-center transition-all duration-500"
                style={{
                    perspective: `${perspective}px`,
                    width: `${effectivePageWidth * 2 + (isSmallScreen ? 12 : 40)}px`,
                    height: `${effectivePageHeight + 40}px`,
                }}
            >
                {/* 3D Book Container */}
                <div
                    className="relative transition-transform"
                    style={{
                        width: `${effectivePageWidth}px`,
                        height: `${effectivePageHeight}px`,
                        transformStyle: "preserve-3d",
                        transition: `transform ${duration}s ${easing}`,
                        transform: `translateX(${containerTranslateX}px)`,
                    }}
                >
                    {/* Spine hinge shading: only on the closed book. Once open, each
                        page's own gutter gradient meets in the centre. */}
                    {showSpineBinding && (
                        <div
                            className="absolute top-0 bottom-0 pointer-events-none z-[999]"
                            style={{
                                left: 0,
                                width: 24,
                                background: "linear-gradient(to right, rgba(0,0,0,0.3) 0%, rgba(0,0,0,0.18) 20%, rgba(0,0,0,0.08) 45%, rgba(0,0,0,0.02) 75%, transparent 100%)",
                                filter: "blur(3px)",
                                opacity: currentTurned === 0 ? 1 : 0,
                                transition: `opacity ${duration}s ${easing}`,
                            }}
                        />
                    )}

                    {/* Soft ground shadow: a wide ambient pool plus a tight contact line */}
                    {shadowIntensity > 0 && (
                        <>
                            <div
                                aria-hidden
                                className="absolute pointer-events-none"
                                style={{
                                    zIndex: 0,
                                    left: shadowLeft - 14,
                                    width: shadowRight - shadowLeft + 28,
                                    bottom: -26,
                                    height: 44,
                                    borderRadius: "50%",
                                    background: `radial-gradient(ellipse at center, rgba(0,0,0,${shadowIntensity * 0.75}) 0%, rgba(0,0,0,${shadowIntensity * 0.35}) 45%, transparent 72%)`,
                                    filter: "blur(10px)",
                                    transition: shadowTransition,
                                }}
                            />
                            <div
                                aria-hidden
                                className="absolute pointer-events-none"
                                style={{
                                    zIndex: 0,
                                    left: shadowLeft + 4,
                                    width: shadowRight - shadowLeft - 8,
                                    bottom: -6,
                                    height: 10,
                                    borderRadius: "50%",
                                    background: `rgba(0,0,0,${shadowIntensity * 0.9})`,
                                    filter: "blur(5px)",
                                    transition: shadowTransition,
                                }}
                            />
                        </>
                    )}

                    {/* Page blocks: the paper edges peeking out beside the covers */}
                    {[
                        { side: "right" as const, t: rightThickness },
                        { side: "left" as const, t: leftThickness },
                    ].map(({ side, t }) => (
                        <div
                            key={side}
                            aria-hidden
                            className="absolute pointer-events-none overflow-hidden"
                            style={{
                                zIndex: 0,
                                top: 2,
                                // The left stack lies over x in [-pageWidth, 0] of the container.
                                left: side === "left" ? -(effectivePageWidth + t) : 0,
                                right: side === "left" ? effectivePageWidth : -t,
                                bottom: 2,
                                borderRadius: side === "right" ? `0 ${parsedRadius} ${parsedRadius} 0` : `${parsedRadius} 0 0 ${parsedRadius}`,
                                opacity: t < 0.5 ? 0 : 1,
                                // A side that just lost its pages vanishes at once; one that
                                // gains them fades in as the turning leaves arrive.
                                transition: t < 0.5 ? "none" : `opacity ${duration * 0.4}s ${easing} ${duration * 0.6}s`,
                            }}
                        >
                            <div
                                className="absolute top-0 bottom-0"
                                style={{
                                    [side]: 0,
                                    width: Math.max(t, 0),
                                    background: `${twoLines(side === "right" ? "to right" : "to left")}`,
                                }}
                            />
                        </div>
                    ))}

                    {/* Book Leaves Stacking Loop */}
                    {pages.map((leaf, index) => {
                        const isTurned = index < currentTurned;
                        const isCanPeek = index === currentTurned;
                        const isPeeking = peekingIndex === index;
                        const isFrontCover = index === 0;
                        const isBackCover = index === totalLeaves - 1;

                        // Calculate robust stack zIndex
                        // Unturned leaves stack downwards (top leaf highest)
                        // Turned leaves stack upwards (last turned leaf highest)
                        let zIndex = isTurned ? index + 1 : totalLeaves - index;

                        // Give highest z-index priority to the active leaf currently flipping
                        if (index === currentTurned - 1) {
                            // Leaf that was just flipped to the left stays on top of left stack
                            zIndex = totalLeaves + 20;
                        } else if (index === currentTurned) {
                            // Leaf about to flip from right stays on top of right stack
                            zIndex = totalLeaves + 10;
                        }

                        // A leaf in motion outranks everything for the duration of the
                        // turn. When several turn at once (goTo), order them the way the
                        // stack they are landing on will order them, so nothing reshuffles
                        // when the flight ends.
                        if (flipping && index >= flipping.from && index < flipping.to) {
                            zIndex = totalLeaves + 30 + (flipping.forward ? index - flipping.from : flipping.to - index);
                        }

                        let leafRotation = isTurned ? -turnAngle : 0;
                        if (!isTurned && isPeeking) {
                            leafRotation = -peekAngle;
                        }

                        const frontGrad = leaf.frontColor || "from-emerald-500 to-teal-600";
                        const backGrad = leaf.backColor || "from-indigo-500 to-purple-600";

                        return (
                            <div
                                key={leaf.id ?? index}
                                onClick={() => handleLeafClick(index)}
                                onMouseEnter={() => {
                                    if (isCanPeek) setPeekingIndex(index);
                                }}
                                onMouseLeave={() => {
                                    if (peekingIndex === index) setPeekingIndex(null);
                                }}
                                className={cn(
                                    "absolute inset-0 origin-left border-0 shadow-none transition-transform",
                                    interactive ? "cursor-pointer" : "pointer-events-none"
                                )}
                                style={{
                                    transformStyle: "preserve-3d",
                                    transition: `transform ${duration}s ${easing}`,
                                    transform: `rotateY(${leafRotation}deg)`,
                                    zIndex,
                                    borderRadius: frontRadius,
                                }}
                            >
                                {/* FRONT FACE */}
                                <div
                                    className="absolute inset-0 w-full h-full bg-zinc-900 dark:bg-zinc-950 overflow-hidden flex flex-col justify-between"
                                    style={{
                                        backfaceVisibility: "hidden",
                                        WebkitBackfaceVisibility: "hidden",
                                        borderRadius: frontRadius,
                                    }}
                                >
                                    <img
                                        src={leaf.frontImage}
                                        alt={leaf.frontTitle ?? `Plate ${index * 2 + 1}`}
                                        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                                        loading="eager"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent pointer-events-none" />

                                    {/* Integrated Spine Crease Overlay on Front Face */}
                                    <div
                                        className="absolute top-0 bottom-0 left-0 w-[18%] pointer-events-none z-30"
                                        style={{ background: "linear-gradient(to right, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.2) 16%, rgba(0,0,0,0.09) 38%, rgba(0,0,0,0.03) 68%, transparent 100%)" }}
                                    />
                                    <PaperEdge />

                                     {/* Top Header */}
                                    <div className="relative p-2 sm:p-3.5 z-10 flex items-center justify-between pointer-events-none">
                                        {!isFrontCover && leaf.frontBadge ? (
                                            <span className={cn(
                                                "px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[7px] sm:text-[9px] font-bold uppercase tracking-widest text-white bg-gradient-to-r ml-1 sm:ml-2",
                                                frontGrad
                                            )}>
                                                {leaf.frontBadge}
                                            </span>
                                        ) : <div />}
                                        {/* Page Number */}
                                        {showPageNumbers && !isFrontCover && (
                                            <span className="px-1.5 sm:px-2.5 py-0.5 rounded-md text-[8px] sm:text-[10px] font-mono font-extrabold bg-black/60 backdrop-blur-md text-emerald-300">
                                                #{index * 2}
                                            </span>
                                        )}
                                    </div>

                                    {/* Bottom Content Metadata */}
                                    {isFrontCover ? (
                                        /* High-Fashion Minimalist Magazine Editorial Cover Design */
                                        <div className="relative p-3 sm:p-6 z-10 w-full h-full flex flex-col justify-between pointer-events-none">
                                            {/* Top Brand Header */}
                                            <div className="flex items-center justify-between z-20 pt-1 sm:pt-2">
                                                <div className="flex items-center gap-1 bg-black/70 backdrop-blur-md px-2 sm:px-3 py-0.5 sm:py-1 rounded-full border border-white/20">
                                                    <Globe className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-emerald-400" />
                                                    <span className="text-[7px] sm:text-[9px] font-mono font-semibold tracking-widest text-white uppercase">
                                                        VOL. 08 — EDITION I
                                                    </span>
                                                </div>
                                                <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400" />
                                            </div>

                                            {/* Bottom Magazine Monograph Header */}
                                            <div className="z-20 space-y-1 sm:space-y-2 pb-2 sm:pb-6">
                                                <div className="w-6 sm:w-10 h-0.5 sm:h-1 bg-gradient-to-r from-emerald-400 to-teal-500 rounded-full" />
                                                <h1 className="text-xl sm:text-4xl font-bold tracking-tighter text-white uppercase font-sans leading-tight sm:leading-none drop-shadow-2xl">
                                                    {leaf.frontTitle || "TERRA INCOGNITA"}
                                                </h1>
                                                <p className="text-[10px] sm:text-xs font-medium text-emerald-200/90 leading-tight sm:leading-relaxed max-w-[95%] sm:max-w-[90%] line-clamp-2 sm:line-clamp-none">
                                                    {leaf.frontSubtitle || "A Visual Exploration of Earth's Most Remote Frontiers"}
                                                </p>
                                                <div className="pt-0.5 sm:pt-2 text-[7px] sm:text-[9px] font-mono font-semibold tracking-widest text-zinc-300 uppercase">
                                                    AVARA MAGNATE PRESS
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        /* Standard Plate Front Layout */
                                        <div className="relative p-2 sm:p-4 z-10 space-y-0.5 sm:space-y-1 pointer-events-none">
                                            {leaf.frontTitle && (
                                                <h4 className="text-xs sm:text-base font-bold tracking-tight text-white leading-tight">
                                                    {leaf.frontTitle}
                                                </h4>
                                            )}
                                            {leaf.frontSubtitle && (
                                                <p className="text-[9px] sm:text-xs font-semibold text-emerald-200/90 line-clamp-1">
                                                    {leaf.frontSubtitle}
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </div>

                                {/* BACK FACE */}
                                <div
                                    className="absolute inset-0 w-full h-full bg-zinc-900 dark:bg-zinc-950 overflow-hidden flex flex-col justify-between"
                                    style={{
                                        backfaceVisibility: "hidden",
                                        WebkitBackfaceVisibility: "hidden",
                                        transform: "rotateY(180deg)",
                                        borderRadius: backRadius,
                                    }}
                                >
                                    <img
                                        src={leaf.backImage}
                                        alt={leaf.backTitle ?? `Plate ${index * 2 + 2}`}
                                        className="absolute inset-0 w-full h-full object-cover pointer-events-none select-none"
                                        loading="eager"
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent pointer-events-none" />

                                    {/* Integrated Spine Crease Overlay on Back Face */}
                                    <div
                                        className="absolute top-0 bottom-0 right-0 w-[18%] pointer-events-none z-30"
                                        style={{ background: "linear-gradient(to left, rgba(0,0,0,0.34) 0%, rgba(0,0,0,0.2) 16%, rgba(0,0,0,0.09) 38%, rgba(0,0,0,0.03) 68%, transparent 100%)" }}
                                    />
                                    <PaperEdge />

                                    {/* Top Header */}
                                    <div className="relative p-2 sm:p-3.5 z-10 flex items-center justify-between pointer-events-none">
                                        {!isBackCover && leaf.backBadge ? (
                                            <span className={cn(
                                                "px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-md text-[7px] sm:text-[9px] font-bold uppercase tracking-widest text-white bg-gradient-to-r",
                                                backGrad
                                            )}>
                                                {leaf.backBadge}
                                            </span>
                                        ) : <div />}
                                        {/* Page Number */}
                                        {showPageNumbers && !isBackCover && (
                                            <span className="px-1.5 sm:px-2.5 py-0.5 rounded-md text-[8px] sm:text-[10px] font-mono font-extrabold bg-black/60 backdrop-blur-md text-cyan-300 mr-1 sm:mr-2">
                                                #{index * 2 + 1}
                                            </span>
                                        )}
                                    </div>

                                    {/* Bottom Content Metadata */}
                                    {isBackCover ? (
                                        /* Luxurious Royal Back Cover Design */
                                        <div className="relative p-3 sm:p-6 z-10 w-full space-y-1.5 sm:space-y-3 pointer-events-none bg-gradient-to-t from-black/95 via-black/85 to-transparent text-center flex flex-col items-center justify-end pb-4 sm:pb-9">
                                            <div className="w-8 sm:w-12 h-0.5 bg-gradient-to-r from-purple-400 to-indigo-500 rounded-full mb-0.5" />
                                            <h3 className="text-xs sm:text-base font-bold tracking-[0.15em] sm:tracking-[0.2em] uppercase text-white font-serif">
                                                {leaf.backTitle || "THE INFINITE COSMOS"}
                                            </h3>
                                            <p className="text-[9px] sm:text-[11px] font-medium text-zinc-300/90 leading-tight sm:leading-relaxed max-w-[95%] sm:max-w-[92%] line-clamp-2 sm:line-clamp-none">
                                                {leaf.backSubtitle || "Published by Avara Fine Art Press. All rights reserved."}
                                            </p>
                                            <div className="pt-1 sm:pt-2 w-full flex items-center justify-between border-t border-white/15 text-zinc-400 text-[7px] sm:text-[9px] font-mono">
                                                <span>ISBN 978-0-321-12345-6</span>
                                                <QrCode className="w-3 h-3 sm:w-4 sm:h-4 text-white/80" />
                                            </div>
                                        </div>
                                    ) : (
                                        /* Standard Plate Back Layout */
                                        <div className="relative p-2 sm:p-4 z-10 space-y-0.5 sm:space-y-1 pointer-events-none">
                                            {leaf.backTitle && (
                                                <h4 className="text-xs sm:text-base font-bold tracking-tight text-white leading-tight">
                                                    {leaf.backTitle}
                                                </h4>
                                            )}
                                            {leaf.backSubtitle && (
                                                <p className="text-[9px] sm:text-xs font-semibold text-cyan-200/90 line-clamp-1">
                                                    {leaf.backSubtitle}
                                                </p>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Minimal Shadowless Icon-Only Controls Toolbar */}
            {showControls && (
                <div className="flex items-center justify-center gap-2 mt-5 p-1.5 rounded-full bg-card shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)] z-50 select-none">
                    {/* Prev Button (Icon Only) */}
                    <button
                        onClick={flipPrev}
                        disabled={currentTurned === 0}
                        aria-label="Previous Page"
                        className="p-2.5 rounded-full flex items-center justify-center bg-[#F7F7F6] dark:bg-background/50 hover:bg-[#EFEFED] dark:hover:bg-background/70 text-foreground active:scale-[0.98] disabled:opacity-30 disabled:pointer-events-none transition-[background-color,transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>

                    {/* Reset Button (Icon Only) */}
                    <button
                        onClick={resetBook}
                        disabled={currentTurned === 0}
                        aria-label="Reset Book"
                        className="p-2.5 rounded-full flex items-center justify-center bg-[#F7F7F6] dark:bg-background/50 hover:bg-[#EFEFED] dark:hover:bg-background/70 text-muted-foreground hover:text-foreground active:scale-[0.98] disabled:opacity-30 disabled:pointer-events-none transition-[background-color,transform,color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer group focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                        <RotateCcw animated={false} className="w-4 h-4 group-hover:-rotate-90 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" />
                    </button>

                    {/* Page Leaves Counter Badge */}
                    <div className="px-3.5 py-1.5 rounded-full bg-[#F7F7F6] dark:bg-background/50 text-xs font-mono font-semibold text-foreground flex items-center gap-1.5">
                        <span className="text-primary font-extrabold">{currentTurned}</span>
                        <span className="text-muted-foreground/60 font-normal">/</span>
                        <span>{totalLeaves}</span>
                    </div>

                    {/* Next Button (Icon Only) */}
                    <button
                        onClick={flipNext}
                        disabled={currentTurned === totalLeaves}
                        aria-label="Next Page"
                        className="p-2.5 rounded-full flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground active:scale-[0.98] disabled:opacity-30 disabled:pointer-events-none transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                </div>
            )}
        </div>
    );
});

BookFlip.displayName = "BookFlip";

export default BookFlip;
export { BookFlip as ThreeDImagePageflip };
