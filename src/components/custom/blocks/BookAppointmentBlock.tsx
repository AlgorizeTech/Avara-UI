"use client";

import { BookingCard, type Booking, type BookingSlot } from "@/components/custom/blocks/BookingCardBlock";
import { GlassBackdrop, GlassPanel, type SurfaceVariant } from "@/components/custom/blocks/GlassPanelBlock";
import { StarRating } from "@/components/custom/blocks/StarRatingBlock";
import { ClockIcon, MapPinIcon } from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import React from "react";

// ==========================================
// BOOK APPOINTMENT — a whole page that ends in a booking
// ==========================================
// Composed from library pieces: `GlassBackdrop` + `GlassPanel` for the surface,
// `StarRating` for the scores, and `BookingCard` for the booking itself.
// The services price list is optional.

export interface Practitioner {
  /** Full name as shown in the heading, e.g. "Dr. Priya Nair, MD". */
  name: string;
  /** How the confirmation refers to them, e.g. "Dr. Nair". Falls back to `name`. */
  shortName?: string;
  /** One line under the name, e.g. "Cardiology and general internal medicine". */
  specialties: string;
  /** Where they work; appended to the confirmation. */
  practice: string;
  photo: string;
  photoAlt?: string;
  /** Overall score out of 5. Omit it (with `reviews`) to leave the score out. */
  rating?: number;
  reviews?: number;
  /** A sentence or two about them, shown over the portrait. */
  summary?: string;
  /** Shown with a pin under the summary, e.g. "Brooklyn, NY". */
  location?: string;
}

/** One thing they offer, e.g. a first consultation. */
export interface Service {
  name: string;
  /** One short line on what the visit covers. */
  description?: string;
  /** Marks the one people book most; it is drawn first, on a tinted row. */
  popular?: boolean;
  /** e.g. "45 min". */
  duration: string;
  /** As shown, so it can say "From $120" or "Free". */
  price?: string;
}

/** A group of times, e.g. "Morning". */
export interface SlotGroup {
  label: string;
  slots: BookingSlot[];
}

export interface BookAppointmentProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  practitioner: Practitioner;
  /** What they offer, as a price list under the portrait and booker. Omit to leave it out. */
  services?: Service[];
  /** Time slots on offer. The groups are joined, in order, into one line of times. */
  slotGroups: SlotGroup[];
  /** Days with nothing free, struck through in the day strip. */
  unavailable?: (day: Date) => boolean;
  /**
   * Called when the person confirms. Return a promise to keep the button busy
   * until the booking is really made; a rejection returns to the form.
   */
  onBook?: (booking: Booking) => void | Promise<void>;
  /** Heading over the booking panel. */
  bookingHeading?: string;
  /** Frosted glass over an aurora, or solid cards with a shadow. */
  variant?: SurfaceVariant;
  /** The three aurora colours behind the glass. Ignored by `solid`, and by `glass` when `bgImage` is set. */
  aurora?: [string, string, string];
  /** A photograph behind the glass panels, shown instead of the aurora. Only the `glass` look uses it. */
  bgImage?: string;
}

// The panels arrive in turn: blur and 14px down, 80ms apart (--i). The
// portrait drifts in scale on hover. Both hold still under prefers-reduced-motion.
const BOOK_APPOINTMENT_CSS = `
.ba-in { animation: ba-in 0.5s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--i, 0) * 80ms) backwards; }
@keyframes ba-in { from { opacity: 0; transform: translateY(14px); filter: blur(10px); } }
.ba-photo { transition: transform 0.9s cubic-bezier(0.22, 1, 0.36, 1); }
.ba-portrait:hover .ba-photo { transform: scale(1.03); }
@media (prefers-reduced-motion: reduce) {
  .ba-root *, .ba-root { animation: none !important; transition-duration: 0s !important; }
}
`;

const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;
// Over a photograph the glass needs more body, or small text loses its contrast.
const ON_PHOTO = "bg-card/65 dark:bg-card/45";

export function BookAppointment({
  practitioner,
  services = [],
  slotGroups,
  unavailable,
  onBook,
  bookingHeading = "Schedule a visit",
  variant = "glass",
  aurora = ["#c4b5fd", "#99f6e4", "#fde68a"],
  bgImage,
  className,
  ...props
}: BookAppointmentProps) {
  const photo = bgImage && variant === "glass" ? ON_PHOTO : "";
  const hasScore = practitioner.rating !== undefined;
  // The most-booked service leads, as the price-list guidance says.
  const orderedServices = [...services].sort((a, b) => Number(!!b.popular) - Number(!!a.popular));

  return (
    <GlassBackdrop
      variant={variant}
      aurora={aurora}
      {...(bgImage ? { bgImage } : {})}
      gridClassName="ba-root gap-3 sm:gap-4"
      className={className}
      {...props}
    >
      <style>{BOOK_APPOINTMENT_CSS}</style>

      {/* The portrait fills its panel; the introduction sits on a dark fade at the foot. */}
      <GlassPanel
        shape="slab"
        className="ba-in ba-portrait relative min-h-[26rem] overflow-hidden md:col-span-6 lg:col-span-7"
        style={stagger(0)}
      >
        <img
          src={practitioner.photo}
          alt={practitioner.photoAlt ?? practitioner.name}
          loading="lazy"
          className="ba-photo absolute inset-0 size-full object-cover object-top"
        />
        <div
          aria-hidden
          className="absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/80 via-black/45 to-transparent"
        />
        <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 text-white sm:p-7">
          {hasScore && (
            <div className="flex items-center gap-2">
              <StarRating
                rating={practitioner.rating ?? 0}
                size={14}
                showText={false}
                activeColor="text-amber-400"
                inactiveColor="text-white/30"
                role="img"
                aria-label={`${practitioner.rating} out of 5`}
              />
              <p className="text-xs tabular-nums text-white/85">
                <span className="font-semibold text-white">{practitioner.rating}</span>
                {practitioner.reviews !== undefined && ` · ${practitioner.reviews} reviews`}
              </p>
            </div>
          )}
          <div>
            <h1 className="text-2xl font-semibold tracking-tight text-balance sm:text-3xl">{practitioner.name}</h1>
            <p className="mt-1 text-sm text-white/80">{practitioner.specialties}</p>
          </div>
          {practitioner.summary && (
            <p className="max-w-md text-[13px] leading-relaxed text-white/75 text-pretty sm:text-sm">{practitioner.summary}</p>
          )}
          {practitioner.location && (
            <p className="flex items-center gap-1.5 text-xs text-white/75">
              <MapPinIcon className="size-3.5 shrink-0" /> {practitioner.location}
            </p>
          )}
        </div>
      </GlassPanel>

      {/* The BookingCard is the panel's whole inside, so its confirmation covers the panel edge to edge. */}
      <GlassPanel
        shape="slab"
        className={cn("ba-in flex flex-col md:col-span-6 lg:col-span-5", photo)}
        style={stagger(1)}
      >
        <BookingCard className="flex flex-1 flex-col p-5 sm:p-6" {...(onBook ? { onBook } : {})}>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-3">
            <div className="min-w-[8.5rem] flex-1">
              <h2 className="text-base font-semibold tracking-tight sm:text-lg">{bookingHeading}</h2>
              <p className="flex items-center gap-1 truncate text-xs text-foreground/60">
                <ClockIcon className="size-3 shrink-0" /> with {practitioner.shortName ?? practitioner.name}
              </p>
            </div>
            <BookingCard.Month />
          </div>
          <BookingCard.Days className="-mx-1 mt-5" {...(unavailable ? { unavailable } : {})} />
          <BookingCard.Times slots={slotGroups.flatMap((group) => group.slots)} />
          <span aria-hidden className="flex-1" />
          <BookingCard.Submit className="mt-6" />
          <BookingCard.Confirmation
            withName={practitioner.shortName ?? practitioner.name}
            place={practitioner.practice}
          />
        </BookingCard>
      </GlassPanel>

      {services.length > 0 && (
        <GlassPanel
          className={cn("ba-in p-5 sm:p-7 md:col-span-6 lg:col-span-12", photo)}
          style={stagger(2)}
        >
          <section aria-labelledby="ba-services">
            <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
              <h2 id="ba-services" className="text-lg font-semibold tracking-tight sm:text-xl">Services</h2>
              <p className="text-xs text-foreground/60">Prices are starting prices. Pick a time above to book.</p>
            </div>
            <ul className="mt-5 grid gap-x-12 gap-y-1 lg:grid-cols-2">
              {orderedServices.map((service, i) => (
                <li
                  key={service.name}
                  className={cn(
                    "ba-in rounded-2xl px-4 py-3.5",
                    service.popular ? "bg-primary/[0.08] lg:col-span-2" : "border-b border-foreground/10 last:border-b-0",
                  )}
                  style={stagger(3 + i)}
                >
                  <div className="flex items-baseline gap-3">
                    <h3 className="shrink-0 text-sm font-semibold sm:text-base">{service.name}</h3>
                    {service.popular && (
                      <span className="shrink-0 rounded-full bg-primary px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-primary-foreground">
                        Most booked
                      </span>
                    )}
                    <span aria-hidden className="mb-1 min-w-4 flex-1 self-end border-b border-dotted border-foreground/25" />
                    {service.price && <span className="shrink-0 text-sm font-semibold tabular-nums sm:text-base">{service.price}</span>}
                  </div>
                  <p className="mt-1 flex flex-wrap items-center gap-x-2 text-xs text-foreground/60 sm:text-[13px]">
                    <span className="inline-flex items-center gap-1 tabular-nums">
                      <ClockIcon className="size-3 shrink-0" /> {service.duration}
                    </span>
                    {service.description && (
                      <>
                        <span aria-hidden>·</span>
                        <span className="text-pretty">{service.description}</span>
                      </>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        </GlassPanel>
      )}
    </GlassBackdrop>
  );
}

export default BookAppointment;
