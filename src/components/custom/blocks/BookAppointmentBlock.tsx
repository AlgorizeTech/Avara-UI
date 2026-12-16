"use client";

import { BookingCard, type Booking, type BookingSlot } from "@/components/custom/blocks/BookingCardBlock";
import { ProfileCard, type ProfileStat } from "@/components/custom/blocks/ProfileCardBlock";
import {
  Wizard,
  WizardContainer,
  WizardDescription,
  WizardInput,
  WizardNavigation,
  WizardOption,
  WizardOptionGroup,
  WizardProgress,
  WizardStep,
  WizardTextarea,
  WizardTitle,
  useWizard,
} from "@/components/custom/blocks/WizardBlock";
import {
  ArrowLeftIcon,
  CalendarDaysIcon,
  ClockIcon,
  HomeIcon,
  LockIcon,
  MailCheckIcon,
  MapPinIcon,
  VideoIcon,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import React, { useState } from "react";

// ==========================================
// BOOK APPOINTMENT — a whole page that ends in a booking
// ==========================================
// Composed from library pieces: `ProfileCard` introduces the practitioner,
// a card `Wizard` gathers the visit, who it is for and the concern, and the
// last step is a `BookingCard` that takes the day and time and confirms.

export interface Practitioner {
  /** Full name as shown on the profile card, e.g. "Dr. Priya Nair, MD". */
  name: string;
  /** How the page and the confirmation refer to them, e.g. "Dr. Nair". Falls back to `name`. */
  shortName?: string;
  /** One line under the name, e.g. "Cardiology and general internal medicine". */
  specialties: string;
  /** Where they work; shown under the profile and appended to the confirmation. */
  practice: string;
  photo: string;
  photoAlt?: string;
  /** Overall score out of 5. With `reviews`, it feeds the default stats. */
  rating?: number;
  reviews?: number;
  /** A sentence or two about them, shown on the profile card. */
  summary?: string;
  /** Shown with a pin on the profile card, e.g. "Brooklyn, NY". */
  location?: string;
  /** Chips on the profile card, e.g. `["Hypertension", "Heart failure"]`. */
  skills?: string[];
  /** Up to three numbers on the profile card. Defaults to reviews and rating. */
  stats?: ProfileStat[];
  /** The line on the card's cover. Defaults to "Accepting new patients". */
  status?: string;
}

/** One thing they offer, e.g. a first consultation. */
export interface Service {
  name: string;
  /** One short line on what the visit covers. */
  description?: string;
  /** Marks the one people book most; it is listed first with a badge. */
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

export type VisitMode = "clinic" | "video";
export type PatientType = "new" | "returning";

/** Everything gathered by the page when the person confirms. */
export interface Appointment extends Booking {
  service?: Service;
  mode: VisitMode;
  name: string;
  email: string;
  phone?: string;
  patient: PatientType;
  /** What brings them in, in their own words. */
  reason: string;
  /** How long it has been going on, if they said. */
  since?: string;
}

export interface BookAppointmentProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, "onSubmit"> {
  practitioner: Practitioner;
  /** What they offer. The first step lists them; omit to skip the choice and only ask how to meet. */
  services?: Service[];
  /** Time slots on offer. The groups are joined, in order, into one line of times. */
  slotGroups: SlotGroup[];
  /** Days with nothing free, struck through in the day strip. */
  unavailable?: (day: Date) => boolean;
  /**
   * Called when the person confirms. Return a promise to keep the button busy
   * until the booking is really made; a rejection returns to the form.
   */
  onBook?: (appointment: Appointment) => void | Promise<void>;
  /** Short reassurances under the form, such as the cancellation policy. Up to three show. */
  policies?: string[];
}

// The three columns arrive in turn: blur and 14px down, 80ms apart (--i).
// Both hold still under prefers-reduced-motion.
const BOOK_APPOINTMENT_CSS = `
.ba-in { animation: ba-in 0.6s cubic-bezier(0.22, 1, 0.36, 1) calc(var(--i, 0) * 90ms) backwards; }
@keyframes ba-in { from { opacity: 0; transform: translateY(14px); filter: blur(10px); } }
@media (prefers-reduced-motion: reduce) {
  .ba-root *, .ba-root { animation: none !important; transition-duration: 0s !important; }
}
`;

const stagger = (i: number) => ({ "--i": i }) as React.CSSProperties;

const WELL = "bg-[#F7F7F6] dark:bg-background/50";
const WELL_HOVER = "hover:bg-[#EFEFED] dark:hover:bg-background/70";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const DEFAULT_POLICIES = [
  "Free to reschedule up to 24 hours before",
  "Your details stay private to the clinic",
  "A reminder lands in your inbox the day before",
];
const POLICY_ICONS = [CalendarDaysIcon, LockIcon, MailCheckIcon];

const MODES: { value: VisitMode; title: string; icon: React.ReactNode }[] = [
  { value: "clinic", title: "In the clinic", icon: <HomeIcon /> },
  { value: "video", title: "Video call", icon: <VideoIcon /> },
];
const PATIENTS: { value: PatientType; title: string; description: string }[] = [
  { value: "new", title: "First visit", description: "I have not been seen here before" },
  { value: "returning", title: "Returning", description: "I am already a patient" },
];
const SINCE = ["Just started", "A few days", "A few weeks", "Months or longer"];

/** A field's `error` prop, left out when there is nothing to say (the wizard types forbid `undefined`). */
const problem = (message: string | false) => (message ? { error: message } : {});

/** The same quiet pill the wizard's own Back button wears, for the one step that has no Continue. */
function BackButton({ label = "Back" }: { label?: string }) {
  const { prevStep } = useWizard();
  return (
    <div data-arrive="" className="mt-1 flex">
      <button
        type="button"
        onClick={prevStep}
        className={cn(
          "inline-flex h-10 items-center gap-1.5 rounded-full px-4 text-[13px] font-medium text-foreground sm:h-11 sm:px-5 sm:text-sm",
          "transition-[background-color,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] active:duration-200",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
          WELL,
          WELL_HOVER,
        )}
      >
        <ArrowLeftIcon className="size-4" /> {label}
      </button>
    </div>
  );
}

/** What was chosen so far, shown above the calendar, with a way back to change it. */
function VisitRecap({ service, mode, practiceName }: { service: Service | undefined; mode: VisitMode; practiceName: string }) {
  const { goToStep } = useWizard();
  const ModeIcon = mode === "video" ? VideoIcon : MapPinIcon;
  return (
    <div data-arrive="" className={cn("flex items-center gap-3 rounded-[1.25rem] p-3 sm:p-3.5", WELL)}>
      <span className="grid size-10 shrink-0 place-items-center rounded-full bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06)] [&_svg]:size-4">
        <ModeIcon />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block truncate text-[13px] font-medium text-foreground sm:text-sm">
          {service?.name ?? (mode === "video" ? "Video visit" : "Clinic visit")}
        </span>
        <span className="block truncate text-xs text-muted-foreground">
          {[mode === "video" ? "Video call" : practiceName, service?.duration, service?.price].filter(Boolean).join(" · ")}
        </span>
      </span>
      <button
        type="button"
        onClick={() => goToStep(0)}
        className="shrink-0 rounded-full px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:bg-card hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
      >
        Change
      </button>
    </div>
  );
}

export function BookAppointment({
  practitioner,
  services = [],
  slotGroups,
  unavailable,
  onBook,
  policies = DEFAULT_POLICIES,
  className,
  ...props
}: BookAppointmentProps) {
  const who = practitioner.shortName ?? practitioner.name;
  // The most-booked service leads.
  const orderedServices = [...services].sort((a, b) => Number(!!b.popular) - Number(!!a.popular));

  const [serviceName, setServiceName] = useState("");
  const [mode, setMode] = useState<VisitMode>("clinic");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [patient, setPatient] = useState<PatientType | "">("");
  const [reason, setReason] = useState("");
  const [since, setSince] = useState("");
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  // Once booked the form behind the confirmation is done; the summary takes its place.
  const [booked, setBooked] = useState(false);

  const touch = (field: string) => setTouched((t) => ({ ...t, [field]: true }));
  const service = services.find((s) => s.name === serviceName);
  const stats =
    practitioner.stats ??
    [
      ...(practitioner.reviews !== undefined ? [{ label: "Reviews", value: practitioner.reviews }] : []),
      ...(practitioner.rating !== undefined ? [{ label: "Rating", value: practitioner.rating, decimals: 1 }] : []),
    ];

  const nameOk = name.trim().length >= 2;
  const emailOk = EMAIL.test(email.trim());
  const youOk = nameOk && emailOk && patient !== "";
  const reasonOk = reason.trim().length >= 10;

  const book = async ({ day, slot }: Booking) => {
    await onBook?.({
      day,
      slot,
      ...(service ? { service } : {}),
      mode,
      name: name.trim(),
      email: email.trim(),
      ...(phone.trim() ? { phone: phone.trim() } : {}),
      patient: patient || "new",
      reason: reason.trim(),
      ...(since ? { since } : {}),
    });
    setBooked(true);
  };

  const summary: [string, string][] = [
    ["Visit", [service?.name, mode === "video" ? "Video call" : "In the clinic"].filter(Boolean).join(" · ")],
    ["Patient", `${name.trim()} · ${email.trim()}`],
    ["Concern", reason.trim()],
  ];

  return (
    <div
      className={cn("ba-root w-full bg-muted/50 p-3 text-foreground sm:p-5 lg:p-8", className)}
      {...props}
    >
      <style>{BOOK_APPOINTMENT_CSS}</style>
      <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-8">
        {/* The practitioner stays in view while the form moves. */}
        <aside className="ba-in flex flex-col gap-3 lg:sticky lg:top-6" style={stagger(0)}>
          <ProfileCard
            name={practitioner.name}
            role={practitioner.specialties}
            avatar={practitioner.photo}
            location={practitioner.location ?? null}
            status={practitioner.status ?? "Accepting new patients"}
            stats={stats}
            {...(practitioner.summary ? { bio: practitioner.summary } : {})}
            {...(practitioner.skills ? { skills: practitioner.skills } : {})}
            className="w-full"
          />
          <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <HomeIcon className="size-3.5 shrink-0" /> {practitioner.practice}
          </p>
        </aside>

        <div className="flex min-w-0 flex-col gap-4 sm:gap-5">
          <header className="ba-in px-1" style={stagger(1)}>
            <p className="text-xs font-medium uppercase tracking-wide text-primary">Book an appointment</p>
            <h1 className="mt-1.5 text-balance text-2xl font-semibold tracking-tight sm:text-3xl">
              See {who} in four quick steps
            </h1>
            <p className="mt-1.5 flex items-center gap-1.5 text-[13px] text-muted-foreground sm:text-sm">
              <ClockIcon className="size-3.5 shrink-0" /> Takes about two minutes
            </p>
          </header>

          <Wizard className="ba-in" style={stagger(2)}>
            <WizardProgress />
            <WizardContainer>
              <WizardStep index={0} label="Visit">
                <WizardTitle>What would you like to book?</WizardTitle>
                <WizardDescription>
                  {services.length ? "Pick the visit that fits, then how you would like to meet." : `Tell us how you would like to meet ${who}.`}
                </WizardDescription>
                {orderedServices.length > 0 && (
                  <WizardOptionGroup columns={1} value={serviceName} onValueChange={setServiceName} aria-label="Service">
                    {orderedServices.map((s) => (
                      <WizardOption
                        key={s.name}
                        value={s.name}
                        title={
                          <>
                            {s.name}
                            {s.popular && (
                              <span className="ml-2 rounded-full bg-primary px-2 py-0.5 align-middle text-[10px] font-semibold uppercase tracking-wide text-primary-foreground">
                                Most booked
                              </span>
                            )}
                          </>
                        }
                        description={
                          <>
                            <span className="tabular-nums">{[s.duration, s.price].filter(Boolean).join(" · ")}</span>
                            {s.description && <> — {s.description}</>}
                          </>
                        }
                      />
                    ))}
                  </WizardOptionGroup>
                )}
                <p className="-mb-2 text-xs font-medium text-foreground sm:text-[13px]">How would you like to meet?</p>
                <WizardOptionGroup value={mode} onValueChange={(v) => setMode(v as VisitMode)} aria-label="Visit type">
                  {MODES.map((m) => (
                    <WizardOption
                      key={m.value}
                      value={m.value}
                      title={m.title}
                      icon={m.icon}
                      description={m.value === "clinic" ? practitioner.practice : "A secure link arrives by email"}
                    />
                  ))}
                </WizardOptionGroup>
                <WizardNavigation disabled={services.length > 0 && !service} />
              </WizardStep>

              <WizardStep index={1} label="You">
                <WizardTitle>Who is the visit for?</WizardTitle>
                <WizardDescription>We only use this to confirm the booking and send reminders.</WizardDescription>
                <WizardInput
                  label="Full name"
                  placeholder="Jordan Lee"
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  onBlur={() => touch("name")}
                  {...problem(touched.name === true && !nameOk && "Please enter your name.")}
                />
                <WizardInput
                  label="Email"
                  type="email"
                  inputMode="email"
                  placeholder="jordan@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => touch("email")}
                  {...problem(touched.email === true && !emailOk && "That email does not look right.")}
                />
                <WizardInput
                  label="Phone (optional)"
                  type="tel"
                  inputMode="tel"
                  placeholder="(555) 010-0199"
                  autoComplete="tel"
                  hint="Only used if the clinic needs to reach you on the day."
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
                <p className="-mb-2 text-xs font-medium text-foreground sm:text-[13px]">Have you been seen here before?</p>
                <WizardOptionGroup value={patient} onValueChange={(v) => setPatient(v as PatientType)} aria-label="Patient type">
                  {PATIENTS.map((p) => (
                    <WizardOption key={p.value} {...p} />
                  ))}
                </WizardOptionGroup>
                <WizardNavigation disabled={!youOk} />
              </WizardStep>

              <WizardStep index={2} label="Concern">
                <WizardTitle>What brings you in?</WizardTitle>
                <WizardDescription>A few words help {who} prepare, so the time goes to you.</WizardDescription>
                <WizardTextarea
                  label="Describe the problem"
                  placeholder="For example: chest tightness when climbing stairs, on and off for a month."
                  rows={4}
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  onBlur={() => touch("reason")}
                  {...(touched.reason === true && !reasonOk
                    ? { error: "A sentence or so is enough, at least 10 characters." }
                    : { hint: "Not for emergencies. If it is urgent, call your local emergency number." })}
                />
                <p className="-mb-2 text-xs font-medium text-foreground sm:text-[13px]">How long has it been going on? (optional)</p>
                <WizardOptionGroup value={since} onValueChange={setSince} aria-label="How long">
                  {SINCE.map((s) => (
                    <WizardOption key={s} value={s} title={s} />
                  ))}
                </WizardOptionGroup>
                <WizardNavigation disabled={!reasonOk} nextLabel="Choose a time" />
              </WizardStep>

              <WizardStep index={3} label="Time">
                <WizardTitle>{booked ? "Your visit is booked" : "Pick a day and time"}</WizardTitle>
                <WizardDescription>
                  {booked ? `All set, ${name.trim().split(/\s+/)[0]}. Here is what we have.` : `Open slots with ${who}. You can still change it after booking.`}
                </WizardDescription>
                {!booked && <VisitRecap service={service} mode={mode} practiceName={practitioner.practice} />}
                <div data-arrive="">
                  <BookingCard onBook={book}>
                    <BookingCard.Month />
                    <BookingCard.Days className="-mx-1 mt-4" {...(unavailable ? { unavailable } : {})} />
                    <BookingCard.Times slots={slotGroups.flatMap((group) => group.slots)} />
                    <BookingCard.Submit className="mt-6">Confirm booking</BookingCard.Submit>
                    <BookingCard.Confirmation
                      description={`We sent the details to ${email.trim()}.`}
                      withName={who}
                      place={practitioner.practice}
                    />
                  </BookingCard>
                </div>
                {booked ? (
                  <dl className={cn("ba-in rounded-[1.25rem] px-4 py-1.5 text-sm", WELL)} style={stagger(1)}>
                    {summary.map(([term, detail]) => (
                      <div key={term} className="flex items-start justify-between gap-6 py-2.5">
                        <dt className="shrink-0 text-muted-foreground">{term}</dt>
                        <dd className="min-w-0 text-pretty text-right font-medium text-foreground">{detail}</dd>
                      </div>
                    ))}
                  </dl>
                ) : (
                  <BackButton label="Back to your concern" />
                )}
              </WizardStep>
            </WizardContainer>
          </Wizard>

          {policies.length > 0 && (
            <ul className="ba-in grid gap-2 sm:grid-cols-3" style={stagger(3)}>
              {policies.slice(0, 3).map((policy, i) => {
                const Icon = POLICY_ICONS[i] ?? CalendarDaysIcon;
                return (
                  <li key={policy} className="flex items-start gap-2.5 px-1 text-xs leading-snug text-muted-foreground">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-card text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                      <Icon className="size-3.5" />
                    </span>
                    <span className="pt-1 text-pretty">{policy}</span>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default BookAppointment;
