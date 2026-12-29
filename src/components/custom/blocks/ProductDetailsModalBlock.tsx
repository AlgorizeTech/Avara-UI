"use client";

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import {
  AirVent,
  Bath,
  BedDouble,
  CalendarX2,
  Car,
  ChevronRight,
  ClipboardList,
  Coffee,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Tv,
  Utensils,
  Wifi,
  Wind,
  X,
} from "lucide-react";
import Button from "@/components/custom/blocks/Button";
import {
  ImageViewerEye,
  type ImageViewerEyeImage,
} from "@/components/custom/blocks/ImageViewerEyeBlock";
import { Modal } from "@/components/custom/blocks/ModalBlock";
import { cn } from "@/lib/utils";

export type RoomAmenityIconName =
  | "wifi"
  | "ac"
  | "tv"
  | "hair-dryer"
  | "essentials"
  | "smoke-alarm"
  | "bath"
  | "coffee"
  | "kitchen"
  | "parking"
  | "bed";

export interface RoomAmenity {
  label: string;
  icon?: RoomAmenityIconName | React.ReactNode;
}

export interface RoomListingOption {
  id: string;
  title: string;
  specs: string;
  price: string;
  priceNote: string;
  description: string;
  images: ImageViewerEyeImage[];
  amenities: RoomAmenity[];
  totalAmenitiesCount?: number;
  ctaLabel?: string;
}

export interface ProductDetailsModalProps {
  /** Room/listing variants shown in the left thumbnail switcher. */
  rooms?: RoomListingOption[];
  /** Controlled open state. When omitted, a compact trigger card is rendered. */
  isOpen?: boolean;
  /** Called when the modal requests to close. */
  onClose?: () => void;
  /** Called when the Reserve / primary CTA button is clicked. */
  onReserve?: (room: RoomListingOption) => void;
  /** Initial active room index. Default 0. */
  defaultRoomIndex?: number;
  /** Hide the built-in trigger card when controlling the modal externally. */
  hideTrigger?: boolean;
  className?: string;
}

const DEFAULT_ROOMS: RoomListingOption[] = [
  {
    id: "deluxe-queen",
    title: "Deluxe queen",
    specs: "2 queen beds · 2 guests · 150 sq ft",
    price: "$526",
    priceNote: "for 2 nights · Jan 1 – 3",
    description:
      "Deluxe queen room provides a simple city view retreat with seating area, suited to short stays, work trips, and relaxed breaks. Enjoy air conditioning, private bathroom with shower, free toiletries, towels, and high-speed Wi-Fi throughout your stay.",
    totalAmenitiesCount: 15,
    ctaLabel: "Reserve",
    images: [
      {
        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg",
        alt: "Deluxe queen room main view",
      },
      {
        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg",
        alt: "Deluxe queen room bedding detail",
      },
      {
        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg",
        alt: "Deluxe queen room workspace",
      },
      {
        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg",
        alt: "Deluxe queen room side desk",
      },
    ],
    amenities: [
      { label: "Wifi", icon: "wifi" },
      { label: "Air conditioning", icon: "ac" },
      { label: "TV", icon: "tv" },
      { label: "Hair dryer", icon: "hair-dryer" },
      { label: "Essentials", icon: "essentials" },
      { label: "Smoke alarm", icon: "smoke-alarm" },
      { label: "Private bathroom", icon: "bath" },
      { label: "Coffee maker", icon: "coffee" },
      { label: "Mini kitchenette", icon: "kitchen" },
      { label: "Paid parking", icon: "parking" },
    ],
  },
  {
    id: "studio-king",
    title: "Studio king",
    specs: "1 king bed · 2 guests · 190 sq ft",
    price: "$640",
    priceNote: "for 2 nights · Jan 1 – 3",
    description:
      "Bright corner studio with a king-size bed, dedicated work desk, and floor-to-ceiling city windows. Includes rainfall shower, espresso station, and blackout curtains.",
    totalAmenitiesCount: 15,
    ctaLabel: "Reserve",
    images: [
      {
        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg",
        alt: "Studio king main view",
      },
      {
        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg",
        alt: "Studio king lounge",
      },
      {
        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg",
        alt: "Studio king desk",
      },
      {
        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg",
        alt: "Studio king bath",
      },
    ],
    amenities: [
      { label: "Wifi", icon: "wifi" },
      { label: "Air conditioning", icon: "ac" },
      { label: "TV", icon: "tv" },
      { label: "Hair dryer", icon: "hair-dryer" },
      { label: "Essentials", icon: "essentials" },
      { label: "Smoke alarm", icon: "smoke-alarm" },
      { label: "Coffee maker", icon: "coffee" },
      { label: "King bed", icon: "bed" },
    ],
  },
  {
    id: "twin-loft",
    title: "Twin city loft",
    specs: "2 twin beds · 2 guests · 165 sq ft",
    price: "$490",
    priceNote: "for 2 nights · Jan 1 – 3",
    description:
      "Compact twin loft designed for friends or colleagues travelling together, featuring two plush twin beds, reading lamps, and under-bed luggage storage.",
    totalAmenitiesCount: 12,
    ctaLabel: "Reserve",
    images: [
      {
        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516399/blue-shows-1790516403806.jpg",
        alt: "Twin city loft main view",
      },
      {
        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516397/baby-pink-shows-1790516403806.jpg",
        alt: "Twin city loft side view",
      },
      {
        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516400/red-shows-1790516403807.jpg",
        alt: "Twin city loft seating",
      },
      {
        src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1790516403/purple-shows-1790516403806.jpg",
        alt: "Twin city loft storage",
      },
    ],
    amenities: [
      { label: "Wifi", icon: "wifi" },
      { label: "Air conditioning", icon: "ac" },
      { label: "TV", icon: "tv" },
      { label: "Hair dryer", icon: "hair-dryer" },
      { label: "Essentials", icon: "essentials" },
      { label: "Smoke alarm", icon: "smoke-alarm" },
    ],
  },
];

function AmenityIcon({ icon }: { icon?: RoomAmenityIconName | React.ReactNode }) {
  if (!icon) return null;
  if (typeof icon !== "string") return <>{icon}</>;
  const cls = "size-4 shrink-0 text-foreground/80";
  switch (icon) {
    case "wifi":
      return <Wifi className={cls} strokeWidth={1.75} />;
    case "ac":
      return <AirVent className={cls} strokeWidth={1.75} />;
    case "tv":
      return <Tv className={cls} strokeWidth={1.75} />;
    case "hair-dryer":
      return <Wind className={cls} strokeWidth={1.75} />;
    case "essentials":
      return <Sparkles className={cls} strokeWidth={1.75} />;
    case "smoke-alarm":
      return <ShieldCheck className={cls} strokeWidth={1.75} />;
    case "bath":
      return <Bath className={cls} strokeWidth={1.75} />;
    case "coffee":
      return <Coffee className={cls} strokeWidth={1.75} />;
    case "kitchen":
      return <Utensils className={cls} strokeWidth={1.75} />;
    case "parking":
      return <Car className={cls} strokeWidth={1.75} />;
    case "bed":
      return <BedDouble className={cls} strokeWidth={1.75} />;
    default:
      return null;
  }
}

/**
 * A split room/listing details modal built with the center-opening `Modal`
 * and `ImageViewerEye`, complete with a vertical room-thumbnail switcher,
 * amenities grid, scrollable description, and sticky price/reserve bar.
 */
export function ProductDetailsModal({
  rooms = DEFAULT_ROOMS,
  isOpen: controlledOpen,
  onClose,
  onReserve,
  defaultRoomIndex = 0,
  hideTrigger = false,
  className,
}: ProductDetailsModalProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(defaultRoomIndex);
  const [mobileSlide, setMobileSlide] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [showAllAmenities, setShowAllAmenities] = useState(false);
  const [thumb, setThumb] = useState<{ visible: boolean; heightPct: number; topPct: number }>({
    visible: false,
    heightPct: 0,
    topPct: 0,
  });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const leftContentRef = useRef<HTMLDivElement>(null);
  const prevRoomRef = useRef(defaultRoomIndex);
  const rightScrollRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef(0);

  const syncScrollbar = useCallback(() => {
    const el = rightScrollRef.current;
    if (!el) return;
    const { scrollTop, scrollHeight, clientHeight } = el;
    if (scrollHeight <= clientHeight + 1) {
      setThumb((prev) => (prev.visible ? { visible: false, heightPct: 0, topPct: 0 } : prev));
      return;
    }
    const heightPct = 32;
    const maxScroll = scrollHeight - clientHeight;
    const topPct = maxScroll > 0 ? (scrollTop / maxScroll) * (100 - heightPct) : 0;
    setThumb({ visible: true, heightPct, topPct });
  }, []);

  const goToMobileSlide = (idx: number) => {
    const clamped = Math.max(0, Math.min(activeRoom.images.length - 1, idx));
    setMobileSlide(clamped);
    setDragOffset(0);
  };

  const isControlled = controlledOpen !== undefined;
  const open = isControlled ? controlledOpen : uncontrolledOpen;

  useLayoutEffect(() => {
    if (!open || prevRoomRef.current === activeIndex) {
      prevRoomRef.current = activeIndex;
      return;
    }
    prevRoomRef.current = activeIndex;
    const targets = [leftContentRef.current, rightScrollRef.current].filter(
      Boolean,
    ) as HTMLElement[];
    if (!targets.length) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const tween = gsap.fromTo(
      targets,
      { opacity: 0.25, filter: "blur(5px)" },
      {
        opacity: 1,
        filter: "blur(0px)",
        duration: 0.22,
        ease: "power2.out",
        clearProps: "opacity,filter",
      },
    );
    return () => {
      tween.kill();
    };
  }, [activeIndex, open]);

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(syncScrollbar);
    const timer = setTimeout(syncScrollbar, 520);
    return () => {
      cancelAnimationFrame(id);
      clearTimeout(timer);
    };
  }, [open, activeIndex, showAllAmenities, syncScrollbar]);
  const close = () => {
    if (isControlled) {
      onClose?.();
    } else {
      setUncontrolledOpen(false);
    }
  };

  const activeRoom = rooms[activeIndex] ?? rooms[0];
  if (!activeRoom) return null;

  const baseAmenities = activeRoom.amenities.slice(0, 6);
  const extraAmenities = activeRoom.amenities.slice(6);
  const totalAmenities =
    activeRoom.totalAmenitiesCount ?? activeRoom.amenities.length;

  return (
    <div className={cn("w-full", className)}>
      {!hideTrigger && !isControlled && (
        <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {rooms.map((room, idx) => (
            <div
              key={room.id}
              className="flex flex-col items-center gap-4 rounded-[1.5rem] bg-card p-4 text-center shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] ring-1 ring-[#F7F7F6] dark:ring-border/60 sm:p-5"
            >
              <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl bg-muted">
                {/* eslint-disable-next-line @next/next/img-element */}
                <img
                  src={room.images[0]?.src}
                  alt={room.title}
                  className="size-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-semibold text-foreground">
                  {room.title}
                </h3>
                <p className="text-xs text-muted-foreground">{room.specs}</p>
              </div>
              <button
                ref={idx === activeIndex ? triggerRef : undefined}
                type="button"
                onClick={() => {
                  setActiveIndex(idx);
                  setMobileSlide(0);
                  setDragOffset(0);
                  setShowAllAmenities(false);
                  setUncontrolledOpen(true);
                }}
                className="mt-auto inline-flex cursor-pointer items-center justify-center rounded-full bg-foreground px-5 py-2 text-xs font-medium text-background transition-transform hover:opacity-90 active:scale-[0.98]"
              >
                View room details
              </button>
            </div>
          ))}
        </div>
      )}

      <Modal
        isOpen={open}
        onClose={close}
        variant="custom"
        hideCloseButton
        triggerRef={triggerRef}
        ariaLabel={activeRoom.title}
        contentClassName="-mx-2 -mb-2 w-[calc(100%+1rem)] max-w-none max-h-[92%] rounded-t-[1.5rem] rounded-b-none sm:-mx-6 sm:-mb-6 sm:w-[calc(100%+3rem)] md:mx-0 md:mb-0 md:w-[calc(100%-2.5rem)] md:max-w-[min(94%,1040px)] md:max-h-[calc(100%-2.5rem)] lg:max-w-[1080px] border-0 bg-transparent p-0 shadow-none ring-0 overflow-visible flex flex-col justify-end md:justify-center [&>div:first-child]:hidden"
      >
        <div className="relative flex max-h-full min-h-0 w-full flex-col items-center md:flex-row md:items-center md:gap-4">
          {/* Left vertical room thumbnail switcher (desktop only) */}
          {rooms.length > 1 && (
            <div className="hidden shrink-0 flex-col gap-2.5 md:flex">
              {rooms.map((room, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => {
                      setActiveIndex(idx);
                      setMobileSlide(0);
                      setDragOffset(0);
                      setShowAllAmenities(false);
                    }}
                    aria-label={`Select ${room.title}`}
                    aria-pressed={selected}
                    className={cn(
                      "size-10 shrink-0 cursor-pointer overflow-hidden rounded-xl border-2 bg-card transition-all sm:size-12",
                      selected
                        ? "border-foreground shadow-md ring-2 ring-background"
                        : "border-transparent opacity-75 hover:opacity-100",
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/img-element */}
                    <img
                      src={room.images[0]?.src}
                      alt={room.title}
                      className="size-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}

          {/* Main split modal card */}
          <div className="relative flex max-h-full min-h-0 w-full flex-1 flex-col overflow-hidden rounded-t-[1.5rem] rounded-b-none bg-card text-foreground md:grid md:grid-cols-[0.92fr_1fr] md:rounded-[1.5rem] md:shadow-2xl md:ring-1 md:ring-border/60">
            {/* Top-right close button */}
            <button
              type="button"
              onClick={close}
              aria-label="Close room details"
              className="absolute right-3 top-3 z-20 flex size-8 cursor-pointer items-center justify-center rounded-full bg-card/90 text-foreground shadow-sm backdrop-blur-xs transition-colors hover:bg-muted sm:right-4 sm:top-4"
            >
              <X className="size-4" strokeWidth={2} aria-hidden="true" />
            </button>

            {/* Desktop left column: ImageViewerEye bento grid (sets natural modal height on md+) */}
            <div className="hidden min-h-0 items-center justify-center p-3.5 md:flex">
              <div ref={leftContentRef} className="w-full">
                <ImageViewerEye
                  images={activeRoom.images}
                  className="w-full rounded-none bg-transparent p-0 shadow-none ring-0"
                />
              </div>
            </div>

            {/* Right column: pinned to left column's height on md+ via absolute inset-0 so expanding never changes parent height */}
            <div className="flex min-h-0 flex-1 flex-col md:relative">
              <div className="relative flex min-h-0 flex-1 flex-col md:absolute md:inset-0">
                <div
                  ref={rightScrollRef}
                  onScroll={syncScrollbar}
                  className="relative flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                {/* Mobile edge-to-edge single-image horizontal slider */}
                <div className="group/slider relative overflow-hidden md:hidden">
                  <div
                    onPointerDown={(e) => {
                      setIsDragging(true);
                      dragStartX.current = e.clientX;
                      e.currentTarget.setPointerCapture(e.pointerId);
                    }}
                    onPointerMove={(e) => {
                      if (!isDragging) return;
                      setDragOffset(e.clientX - dragStartX.current);
                    }}
                    onPointerUp={(e) => {
                      if (!isDragging) return;
                      setIsDragging(false);
                      e.currentTarget.releasePointerCapture(e.pointerId);
                      const dx = e.clientX - dragStartX.current;
                      if (dx < -40) {
                        goToMobileSlide(mobileSlide + 1);
                      } else if (dx > 40) {
                        goToMobileSlide(mobileSlide - 1);
                      } else {
                        setDragOffset(0);
                      }
                    }}
                    onPointerCancel={() => {
                      setIsDragging(false);
                      setDragOffset(0);
                    }}
                    style={{
                      transform: `translate3d(calc(-${mobileSlide * 100}% + ${dragOffset}px), 0, 0)`,
                    }}
                    className={cn(
                      "flex flex-row flex-nowrap cursor-grab touch-pan-y select-none active:cursor-grabbing",
                      !isDragging && "transition-transform duration-300 ease-out",
                    )}
                  >
                    {activeRoom.images.map((img, i) => (
                      <div
                        key={`${img.src}-m-${i}`}
                        className="aspect-[16/11] w-full flex-none shrink-0 bg-muted"
                      >
                        {/* eslint-disable-next-line @next/next/img-element */}
                        <img
                          src={img.src}
                          alt={img.alt ?? activeRoom.title}
                          draggable={false}
                          className="size-full object-cover"
                        />
                      </div>
                    ))}
                  </div>
                  {activeRoom.images.length > 1 && (
                    <div className="pointer-events-none absolute bottom-3 left-0 right-0 flex items-center justify-center gap-1.5">
                      {activeRoom.images.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          aria-label={`Go to photo ${i + 1}`}
                          onClick={() => goToMobileSlide(i)}
                          className={cn(
                            "pointer-events-auto h-1.5 cursor-pointer rounded-full transition-all",
                            i === mobileSlide
                              ? "w-2 bg-white shadow-xs"
                              : "w-1.5 bg-white/60",
                          )}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="px-5 pb-6 pt-5 sm:px-7 sm:pt-6">
                  <div className="text-center">
                    <h2 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">
                      {activeRoom.title}
                    </h2>
                    <p className="mt-1 text-xs text-muted-foreground sm:text-sm">
                      {activeRoom.specs}
                    </p>
                  </div>

                  <div className="my-5 border-t border-border/60" />

                  {/* Mobile puts description before amenities, desktop keeps amenities first */}
                  <div className="md:hidden">
                    <p className="text-[13px] leading-relaxed text-muted-foreground">
                      {activeRoom.description}
                    </p>
                    <div className="my-5 border-t border-border/60" />
                  </div>

                  <div>
                    <h3 className="mb-3.5 hidden text-sm font-semibold text-foreground md:block">
                      What this room offers
                    </h3>
                    <div className="grid grid-cols-1 gap-x-4 gap-y-3.5 md:grid-cols-2 md:gap-y-3">
                      {baseAmenities.map((item) => (
                        <div
                          key={item.label}
                          className="flex items-center gap-3 text-[13px] text-foreground/85 md:gap-2.5"
                        >
                          <AmenityIcon icon={item.icon} />
                          <span className="truncate">{item.label}</span>
                        </div>
                      ))}
                    </div>

                    {extraAmenities.length > 0 && (
                      <div
                        aria-hidden={!showAllAmenities}
                        className={cn(
                          "grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                          showAllAmenities
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0",
                        )}
                      >
                        <div className="overflow-hidden">
                          <div className="grid grid-cols-1 gap-x-4 gap-y-3.5 pt-3.5 md:grid-cols-2 md:gap-y-3 md:pt-3">
                            {extraAmenities.map((item) => (
                              <div
                                key={item.label}
                                className="flex items-center gap-3 text-[13px] text-foreground/85 md:gap-2.5"
                              >
                                <AmenityIcon icon={item.icon} />
                                <span className="truncate">{item.label}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}

                    {activeRoom.amenities.length > 6 && (
                      <button
                        type="button"
                        onClick={() => setShowAllAmenities((v) => !v)}
                        className="mt-4 flex w-full cursor-pointer items-center justify-center rounded-lg bg-muted/80 px-3.5 py-2.5 text-xs font-medium text-foreground transition-colors hover:bg-muted md:inline-flex md:w-auto md:py-2"
                      >
                        {showAllAmenities
                          ? "Show fewer amenities"
                          : `Show all ${totalAmenities} amenities`}
                      </button>
                    )}
                  </div>

                  <div className="my-5 border-t border-border/60" />

                  <div className="hidden md:block">
                    <h3 className="mb-2 text-sm font-semibold text-foreground">
                      About this room
                    </h3>
                    <p className="text-xs leading-relaxed text-muted-foreground sm:text-[13px]">
                      {activeRoom.description}
                    </p>
                  </div>

                  {/* Mobile "Keep in mind" section */}
                  <div className="md:hidden">
                    <h3 className="mb-3.5 text-sm font-semibold text-foreground">
                      Keep in mind
                    </h3>
                    <div className="space-y-3.5">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <CalendarX2 className="mt-0.5 size-4 shrink-0 text-foreground/80" strokeWidth={1.75} />
                          <div>
                            <div className="text-[13px] font-medium text-foreground">
                              Cancellation policy
                            </div>
                            <p className="mt-0.5 text-xs text-muted-foreground">
                              This reservation is non-refundable. Review this host&apos;s full policy for details.
                            </p>
                          </div>
                        </div>
                        <ChevronRight className="mt-0.5 size-4 shrink-0 text-muted-foreground" />
                      </div>
                      <div className="flex items-start gap-3">
                        <ClipboardList className="mt-0.5 size-4 shrink-0 text-foreground/80" strokeWidth={1.75} />
                        <div>
                          <div className="text-[13px] font-medium text-foreground">
                            Room rules
                          </div>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            Up to 2 overnight guests · No smoking
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <ShieldAlert className="mt-0.5 size-4 shrink-0 text-[#E51D54]" strokeWidth={1.75} />
                        <div>
                          <div className="text-[13px] font-medium text-foreground">
                            Safety
                          </div>
                          <p className="mt-0.5 text-xs text-muted-foreground">
                            No carbon monoxide alarm · Smoke alarm installed
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Custom absolute 5px centered overlay scrollbar (desktop only, zero layout jump, no arrows) */}
              {thumb.visible && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2 top-1/2 z-20 hidden h-28 w-[5px] -translate-y-1/2 md:block"
                >
                  <div
                    className="w-full rounded-full bg-neutral-300/85 transition-transform duration-75 dark:bg-neutral-600/75"
                    style={{
                      height: `${thumb.heightPct}%`,
                      transform: `translateY(${(thumb.topPct / thumb.heightPct) * 100}%)`,
                    }}
                  />
                </div>
              )}

              {/* Sticky bottom price + reserve CTA */}
              <div className="flex shrink-0 items-center justify-between border-t border-border/60 bg-card px-5 py-3.5 sm:px-7 sm:py-4">
                <div>
                  <div className="text-base font-semibold text-foreground underline underline-offset-2">
                    {activeRoom.price}
                  </div>
                  <div className="text-[11px] text-muted-foreground sm:text-xs">
                    {activeRoom.priceNote}
                  </div>
                </div>

                <Button
                  type="button"
                  variant="scenic-primary"
                  onClick={() => onReserve?.(activeRoom)}
                  className="rounded-full px-6"
                >
                  {activeRoom.ctaLabel ?? "Reserve"}
                </Button>
              </div>
              </div>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}

export default ProductDetailsModal;
