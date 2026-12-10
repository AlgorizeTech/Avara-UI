import { TiltedCard } from "@/components/custom/blocks/TiltedCardBlock";
import {
  CalendarDaysIcon,
  ClockIcon,
  MapPinIcon,
} from "@/components/custom/ui/animated-icons";

export default function EventTicket() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-md p-4 sm:p-6 md:p-8">
        <div className="mx-auto w-full max-w-[320px]">
          <TiltedCard tiltIntensity={8} scaleOnHover={1.02} innerClassName="rounded-[1.75rem]">
            <div
              data-icon-host
              className="relative flex w-full flex-col overflow-hidden rounded-[1.75rem] bg-card ring-1 ring-[#F7F7F6] dark:ring-border/60"
            >
              {/* Poster */}
              <div className="relative h-40 shrink-0">
                <img
                  src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80"
                  alt=""
                  className="absolute inset-0 size-full object-cover"
                />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-medium text-neutral-900 backdrop-blur">
                  General admission
                </span>
                <div className="absolute inset-x-5 bottom-4 text-white">
                  <p className="text-xs text-white/75">Harbour Sound presents</p>
                  <h3 className="text-2xl font-semibold leading-tight tracking-tight">Night Signals Festival</h3>
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3 px-5 pt-5">
                <ul className="space-y-2 text-sm text-foreground">
                  <li className="flex items-center gap-2.5"><CalendarDaysIcon className="size-4 text-muted-foreground" />Sat, 14 June 2026</li>
                  <li className="flex items-center gap-2.5"><ClockIcon className="size-4 text-muted-foreground" />Doors 6:30 PM · Show 8:00 PM</li>
                  <li className="flex items-center gap-2.5"><MapPinIcon className="size-4 text-muted-foreground" />Pier 9, Harbour Stage</li>
                </ul>
                <div className="grid grid-cols-3 gap-2">
                  {[["Gate", "B"], ["Row", "12"], ["Seat", "7"]].map(([k, v]) => (
                    <div key={k} className="rounded-[1.25rem] bg-[#F7F7F6] px-3 py-2 dark:bg-background/50">
                      <p className="text-xs text-muted-foreground">{k}</p>
                      <p className="text-base font-semibold text-foreground">{v}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Perforation: dashed line with a punched half-circle at each edge. */}
              <div className="relative mt-5 h-px">
                <span aria-hidden className="absolute -left-3 -top-3 size-6 rounded-full bg-[#F7F7F6] dark:bg-background/50" />
                <span aria-hidden className="absolute -right-3 -top-3 size-6 rounded-full bg-[#F7F7F6] dark:bg-background/50" />
                <div aria-hidden className="mx-5 h-px bg-[repeating-linear-gradient(90deg,var(--muted-foreground)_0_6px,transparent_6px_12px)] opacity-40" />
              </div>

              {/* Stub: barcode */}
              <div className="px-5 pb-5 pt-5">
                <div
                  aria-hidden
                  className="h-12 w-full rounded-md bg-[repeating-linear-gradient(90deg,var(--foreground)_0_2px,transparent_2px_4px,var(--foreground)_4px_5px,transparent_5px_9px,var(--foreground)_9px_12px,transparent_12px_14px)] opacity-85"
                />
                <p className="mt-2 text-center font-mono text-xs tracking-[0.3em] text-muted-foreground">NS-2026-048201</p>
              </div>
            </div>
          </TiltedCard>
        </div>
      </div>
    </div>
  );
}
