"use client";

import { TopActionMenu } from "@/components/custom/ui/dashboard-menus";
import {
  createElement,
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "@/lib/utils";
import {
  ArrowDownIcon,
  ArrowUpIcon,
  ChevronDownIcon,
  ChevronRightIcon,
  ChevronUpIcon,
  Maximize2Icon,
  MinusIcon,
  PhoneIcon,
  PlusIcon,
} from "@/components/custom/ui/animated-icons";
import { toneText } from "@/components/custom/ui/chart-kit";
import {
  DashCard,
  IconChip,
  MiniChart,
  RoundIconButton,
  RouteCard,
  StepTimeline,
  TickRings,
  formatDate,
  formatNumber,
  formatPercent,
  useControllableState,
  type RouteStop,
  type TimelineStep,
} from "@/components/custom/ui/dashboard-kit";
import {
  BlurIn,
  MapCanvas,
  MapLine,
  MapMarker,
  useMapCtx,
  type LngLat,
} from "@/components/custom/ui/map-kit";
import { Avatar, AvatarFallback } from "@/components/custom/ui/avatar";
import { Button } from "@/components/custom/ui/button";
import { Skeleton, SkeletonSwap } from "./SkeletonBlock";
import { CircularProgress } from "./ProgressBlock";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./CollapsibleBlock";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "./DialogBlock";
import { InputBlock } from "./InputBlock";

// ==========================================
// DATA TYPES
// ==========================================
export type { LngLat };

export interface LogisticsTopAction {
  id: string;
  label: string;
  icon: ReactNode;
  /** An unread dot. */
  dot?: boolean;
}

/** A sparkline under a KPI. `bars` and `dots` take numbers, `range` takes `[low, high]` pairs. */
export interface LogisticsSeries {
  type: "bars" | "range" | "dots";
  values: Array<number | [number, number]>;
  /** Tick labels under the chart, one per value. Shown at the roomy dashboard width. */
  labels?: string[];
  highlightIndex?: number;
  /** Spoken summary of the chart. */
  ariaLabel: string;
}

export interface LogisticsStat {
  id: string;
  label: string;
  icon: ReactNode;
  value: number;
  /** Written after the value in the same size: `lbs`, `mi`. */
  unit?: string;
  /** Change in percent units. Negative renders as a decrease. */
  change?: number;
  series: LogisticsSeries;
}

export interface LogisticsMeasure {
  id: string;
  label: string;
  value: number;
  unit: string;
}

export interface LogisticsReceiver {
  name: string;
  phone: string;
  image?: string;
}

export interface LogisticsDelivery {
  id: string;
  label: string;
  detail?: string;
  /** ISO date-time. */
  at?: string;
}

export interface LogisticsStep {
  id: string;
  label: string;
  /** ISO date-time without an offset reads as that wall-clock time. */
  at: string;
}

export interface LogisticsPlace {
  code: string;
  name?: string;
  /** ISO date-time of the departure or arrival. */
  at?: string;
}

export interface LogisticsMapMarker {
  id: string;
  label: string;
  lngLat: LngLat;
  kind: "origin" | "destination";
}

export interface LogisticsSpec {
  id: string;
  label: string;
  value: string;
}

export interface LogisticsDashboardData {
  greeting: { title: string; subtitle: string };
  topActions: LogisticsTopAction[];
  stats: LogisticsStat[];
  package: {
    title: string;
    /** Parts of the line under the title, joined by a divider. */
    subtitle: string[];
    measures: LogisticsMeasure[];
    receiver: LogisticsReceiver;
  };
  order: {
    title: string;
    id: string;
    /** Where "View more" goes. Without one it is a button that calls `onViewMore`. */
    href?: string;
    origin: LogisticsPlace;
    destination: LogisticsPlace;
    /** Vehicle mark between the codes and the track. */
    icon: ReactNode;
    /** 0 to 1. */
    progress: number;
    /** Small caption above the track, for example the time left. */
    progressLabel?: string;
    steps: LogisticsStep[];
    /** Index of the current step. */
    activeStep: number;
    deliveries: LogisticsDelivery[];
  };
  speed: {
    title: string;
    /** Current speed. */
    value: number;
    average: number;
    /** Value that fills a ring. */
    max: number;
    unit: string;
    currentLabel: string;
    averageLabel: string;
  };
  map: {
    title: string;
    center: LngLat;
    zoom: number;
    markers: LogisticsMapMarker[];
    /** The part of the route already driven, in order. */
    done: LngLat[];
    /** The part still to drive, starting where `done` ends. */
    remaining: LngLat[];
    distance: { travelled: number; total: number; unit: string };
  };
  vehicle: {
    title: string;
    model: string;
    specs: LogisticsSpec[];
    imageSrc: string;
    imageAlt: string;
  };
}

/** Every piece of fixed text the dashboard shows, so it can be translated. */
export interface LogisticsLabels {
  createOrder: string;
  loading: string;
  viewMore: string;
  receiver: string;
  callReceiver: string;
  departure: string;
  arrival: string;
  /** Word after the percent in the progress row: "Completed". */
  completed: string;
  deliveries: string;
  emptyDeliveries: string;
  routeProgress: string;
  speedRings: string;
  vehiclePrevious: string;
  vehicleNext: string;
  zoomIn: string;
  zoomOut: string;
  fullscreen: string;
  dialog: {
    title: string;
    description: string;
    receiver: string;
    receiverPlaceholder: string;
    origin: string;
    destination: string;
    weight: string;
    cancel: string;
    action: string;
  };
}

export interface LogisticsOrderPayload {
  receiver: string;
  origin: string;
  destination: string;
  /** Weight in the unit of the weight KPI. */
  weight: number;
}

export type LogisticsRegion = "stats" | "package" | "order" | "speed" | "map" | "vehicle";

export interface LogisticsDashboardProps {
  data: LogisticsDashboardData;
  labels: LogisticsLabels;
  /** BCP 47 tag used for every number and time. */
  locale?: string;
  /** Shows skeletons in every card. */
  loading?: boolean;
  /** A failed region: replaces its body with an alert. */
  errors?: Partial<Record<LogisticsRegion, string>>;
  /** Shown before the greeting, usually the drawer trigger of the sidebar. */
  leading?: ReactNode;

  deliveriesOpen?: boolean;
  defaultDeliveriesOpen?: boolean;
  onDeliveriesOpenChange?: (open: boolean) => void;

  onTopAction?: (id: string) => void;
  onCreateOrder?: (payload: LogisticsOrderPayload) => void;
  onViewMore?: () => void;
  onCall?: (receiver: LogisticsReceiver) => void;
  /** The up and down buttons of the vehicle card. */
  onVehicleChange?: (direction: "previous" | "next") => void;
  onMapExpand?: () => void;

  linkComponent?: ElementType;
  imageComponent?: ElementType;
  className?: string;
}

// ==========================================
// STYLE TOKENS
// ==========================================
const SETTLE = "ease-[cubic-bezier(0.22,1,0.36,1)]";
const FOCUS = "outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

/** The card surface of this design: a well on the white shell, no shadow, no ring. */
const CARD = "rounded-2xl bg-[#F7F7F6] shadow-none ring-0 dark:bg-background/50 @2xl/dash:rounded-[14px]";

/**
 * Tight padding and type for the reference width (the dashboard column is 672
 * px or more). Below that the cards keep their roomy defaults.
 */
const DENSE =
  "@2xl/dash:[&>div]:py-0 @2xl/dash:[&>div]:pt-[11px] @2xl/dash:[&>div>header]:px-[14px] @2xl/dash:[&>div>header]:gap-1.5 @2xl/dash:[&>div>div]:px-[14px] @2xl/dash:[&_h3]:text-[13.5px] @2xl/dash:[&_h3]:font-medium @2xl/dash:[&_h3]:leading-4 @2xl/dash:[&_h3]:tracking-tight @2xl/dash:[&_header_p]:text-[6.5px] @2xl/dash:[&_header_p]:leading-[9px] @2xl/dash:[&_header_p]:mt-[3px]";

const MINI_WIDTH: Record<LogisticsSeries["type"], string> = {
  bars: "w-[70px]",
  range: "w-[58px]",
  dots: "w-[60px]",
};

// ==========================================
// HELPERS
// ==========================================
const time = (iso: string | undefined, locale: string | undefined) =>
  iso ? formatDate(iso, locale, { hour: "numeric", minute: "2-digit" }) : undefined;

const initialsOf = (name: string) =>
  name
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

/**
 * MapLibre paints cannot read CSS variables or oklch. This resolves a theme
 * token to `rgb()` and follows the theme (class or style changes on the page).
 */
function useThemeColor(token: string, fallback: string) {
  const [color, setColor] = useState(fallback);
  useEffect(() => {
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = 1;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    const read = () => {
      if (!ctx) return;
      const probe = document.createElement("span");
      probe.style.color = `var(${token})`;
      document.body.appendChild(probe);
      const computed = getComputedStyle(probe).color;
      probe.remove();
      ctx.clearRect(0, 0, 1, 1);
      ctx.fillStyle = computed;
      ctx.fillRect(0, 0, 1, 1);
      const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
      if (a) setColor(`rgb(${r}, ${g}, ${b})`);
    };
    read();
    const observer = new MutationObserver(read);
    const options = { attributes: true, attributeFilter: ["class", "style"] };
    observer.observe(document.documentElement, options);
    observer.observe(document.body, options);
    return () => observer.disconnect();
  }, [token]);
  return color;
}

/** Compass heading of a segment in degrees (0 is north), on the flat map. */
const heading = (from: LngLat, to: LngLat) => {
  const dx = (to[0] - from[0]) * Math.cos((from[1] * Math.PI) / 180);
  const dy = to[1] - from[1];
  return (Math.atan2(dx, dy) * 180) / Math.PI;
};

function ViewMore({
  as: Link,
  href,
  onClick,
  children,
}: {
  as: ElementType;
  href?: string;
  onClick: () => void;
  children: ReactNode;
}) {
  const className = cn(
    "inline-flex cursor-pointer items-center gap-0.5 rounded-full text-xs text-muted-foreground transition-colors duration-500 hover:text-foreground @2xl/dash:mt-[4px] @2xl/dash:text-[7px]",
    FOCUS,
  );
  return href ? (
    <Link href={href} onClick={onClick} className={className}>
      {children}
    </Link>
  ) : (
    <button type="button" onClick={onClick} className={className}>
      {children}
    </button>
  );
}

// ==========================================
// KPI
// ==========================================
function StatCard({
  stat,
  locale,
  loading,
  error,
  className,
}: {
  stat: LogisticsStat;
  locale?: string;
  loading: boolean;
  error?: string;
  className?: string;
}) {
  const { series } = stat;
  const down = (stat.change ?? 0) < 0;
  return (
    <section className={cn("@container/stat flex min-w-0 flex-col p-4 @2xl/dash:h-[77px] @2xl/dash:px-[14px] @2xl/dash:pb-0 @2xl/dash:pt-3", CARD, className)}>
      <SkeletonSwap loading={loading} label="Loading" skeleton={<Skeleton className="h-16 w-full rounded-xl @2xl/dash:h-[50px]" />}>
        {error ? (
          <p role="alert" className="text-xs text-destructive">
            {error}
          </p>
        ) : (
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="truncate text-xs font-medium leading-[14px] text-foreground @2xl/dash:text-[11px]">{stat.label}</p>
              <div className="mt-2 flex items-center gap-2 @2xl/dash:gap-2">
                <IconChip tone="foreground" className="size-9 @2xl/dash:size-7 [&_svg]:size-[18px] [&_svg]:stroke-[1.5] @2xl/dash:[&_svg]:size-[14px]">
                  {stat.icon}
                </IconChip>
                <span className="flex min-w-0 items-baseline gap-[3px] whitespace-nowrap text-[28px] font-medium leading-none tracking-[-0.03em] tabular-nums text-foreground @2xl/dash:text-[24px]">
                  <span>
                    {formatNumber(stat.value, { locale })}
                    {stat.unit ? <span className="ml-[0.28em]">{stat.unit}</span> : null}
                  </span>
                  {stat.change !== undefined ? (
                    <span
                      className={cn(
                        "inline-flex items-center text-[11px] font-normal tracking-normal @2xl/dash:text-[6px]",
                        down ? toneText.down : toneText.up,
                      )}
                    >
                      {down ? <ArrowDownIcon animated={false} className="size-3 @2xl/dash:size-[6px]" /> : <ArrowUpIcon animated={false} className="size-3 @2xl/dash:size-[6px]" />}
                      {formatPercent(Math.abs(stat.change), { locale, decimals: 0 })}
                    </span>
                  ) : null}
                </span>
              </div>
            </div>
            <div className={cn("mt-0.5 hidden shrink-0 @[10rem]/stat:block", MINI_WIDTH[series.type])}>
              <MiniChart
                type={series.type}
                values={series.values}
                highlightIndex={series.highlightIndex}
                ariaLabel={series.ariaLabel}
                height={41}
              />
              {series.labels ? (
                <div aria-hidden className="mt-[3px] hidden justify-between text-[5px] leading-[7px] text-muted-foreground @2xl/dash:flex">
                  {series.labels.map((label, i) => (
                    <span key={`${label}-${i}`}>{label}</span>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        )}
      </SkeletonSwap>
    </section>
  );
}

// ==========================================
// NEW ORDER DIALOG
// ==========================================
function CreateOrderDialog({
  labels,
  onCreate,
}: {
  labels: LogisticsLabels;
  onCreate: (payload: LogisticsOrderPayload) => void;
}) {
  const [open, setOpen] = useState(false);
  const [receiver, setReceiver] = useState("");
  const [origin, setOrigin] = useState("");
  const [destination, setDestination] = useState("");
  const [weight, setWeight] = useState("");
  const dialog = labels.dialog;
  const valid = receiver.trim() !== "" && origin.trim() !== "" && destination.trim() !== "";

  const confirm = () => {
    onCreate({ receiver: receiver.trim(), origin: origin.trim(), destination: destination.trim(), weight: Number(weight) || 0 });
    setOpen(false);
    setReceiver("");
    setOrigin("");
    setDestination("");
    setWeight("");
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        variant="plain"
        className={cn(
          "inline-flex h-10 cursor-pointer items-center justify-center whitespace-nowrap rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-[background-color,transform] duration-500 hover:bg-primary/90 active:scale-[0.98] @2xl/dash:h-7 @2xl/dash:w-[105px] @2xl/dash:px-0 @2xl/dash:text-[9.5px]",
          SETTLE,
          FOCUS,
        )}
      >
        {labels.createOrder}
      </DialogTrigger>
      <DialogContent size="sm">
        <DialogHeader>
          <DialogTitle>{dialog.title}</DialogTitle>
          <DialogDescription>{dialog.description}</DialogDescription>
        </DialogHeader>
        <DialogBody>
          <div className="flex flex-col gap-3 py-2">
            <div data-row>
              <InputBlock
                data-arrive
                variant="soft"
                label={dialog.receiver}
                placeholder={dialog.receiverPlaceholder}
                value={receiver}
                onChange={(event) => setReceiver(event.target.value)}
              />
            </div>
            <div data-row className="grid grid-cols-2 gap-3">
              <InputBlock data-arrive variant="soft" label={dialog.origin} value={origin} onChange={(event) => setOrigin(event.target.value)} />
              <InputBlock
                data-arrive
                variant="soft"
                label={dialog.destination}
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
              />
            </div>
            <div data-row>
              <InputBlock
                data-arrive
                variant="soft"
                label={dialog.weight}
                type="number"
                inputMode="decimal"
                min={0}
                placeholder="0"
                value={weight}
                onChange={(event) => setWeight(event.target.value)}
              />
            </div>
          </div>
        </DialogBody>
        <DialogFooter>
          <DialogClose>{dialog.cancel}</DialogClose>
          <Button
            type="button"
            disabled={!valid}
            onClick={confirm}
            className="h-11 rounded-full bg-primary px-6 text-sm font-medium text-primary-foreground hover:bg-primary/90"
          >
            {dialog.action}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

// ==========================================
// MAP
// ==========================================
function MapControlsOverlay({ labels, onExpand }: { labels: LogisticsLabels; onExpand: () => void }) {
  const { map } = useMapCtx();
  // The compact attribution opens by default and would sit on the title; the "i" button stays.
  useEffect(() => {
    const box = map.getContainer().querySelector(".maplibregl-ctrl-attrib");
    box?.removeAttribute("open");
    box?.classList.remove("maplibregl-compact-show");
  }, [map]);
  const pill =
    "grid size-9 cursor-pointer place-items-center rounded-full text-foreground transition-[background-color,transform] duration-500 hover:bg-foreground/[0.06] active:scale-[0.98] motion-reduce:transition-none @2xl/dash:size-6 [&_svg]:size-4 @2xl/dash:[&_svg]:size-[11px]";
  return (
    <>
      <BlurIn delay={400} y={8} className="absolute bottom-[56px] right-[15px] z-10 @2xl/dash:bottom-[47px]">
        <div className="flex flex-col items-center rounded-full bg-card/80 p-0.5 backdrop-blur-md @2xl/dash:p-0">
          <button type="button" aria-label={labels.zoomIn} onClick={() => map.zoomIn({ duration: 500 })} className={cn(pill, SETTLE, FOCUS)}>
            <PlusIcon />
          </button>
          <button type="button" aria-label={labels.zoomOut} onClick={() => map.zoomOut({ duration: 500 })} className={cn(pill, SETTLE, FOCUS)}>
            <MinusIcon />
          </button>
        </div>
      </BlurIn>
      <BlurIn delay={480} y={8} className="absolute bottom-[15px] right-[15px] z-10">
        <button
          type="button"
          aria-label={labels.fullscreen}
          onClick={onExpand}
          className={cn(
            "grid size-9 cursor-pointer place-items-center rounded-full bg-card/80 text-foreground backdrop-blur-md transition-[background-color,transform] duration-500 hover:bg-card active:scale-[0.98] motion-reduce:transition-none @2xl/dash:size-6 [&_svg]:size-4 @2xl/dash:[&_svg]:size-[11px]",
            SETTLE,
            FOCUS,
          )}
        >
          <Maximize2Icon />
        </button>
      </BlurIn>
    </>
  );
}

function MapCard({
  map,
  labels,
  locale,
  loading,
  error,
  onExpand,
  className,
}: {
  map: LogisticsDashboardData["map"];
  labels: LogisticsLabels;
  locale?: string;
  loading: boolean;
  error?: string;
  onExpand?: () => void;
  className?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const primary = useThemeColor("--primary", "rgb(139, 127, 230)");
  const ink = useThemeColor("--foreground", "rgb(28, 28, 28)");
  const last = map.done[map.done.length - 1];
  const next = map.remaining[1] ?? map.remaining[0];
  const turn = last && next ? heading(last, next) : 0;
  const expand = () => {
    const el = ref.current;
    if (el && document.fullscreenEnabled) {
      if (document.fullscreenElement) void document.exitFullscreen();
      else void el.requestFullscreen();
    }
    onExpand?.();
  };

  return (
    <section ref={ref} aria-label={map.title} className={cn("relative isolate min-h-[340px] overflow-hidden [&_.maplibregl-ctrl-bottom-right]:bottom-auto [&_.maplibregl-ctrl-bottom-right]:top-0", CARD, className)}>
      {loading ? (
        <Skeleton className="absolute inset-0 rounded-none" />
      ) : error ? (
        <p role="alert" className="grid h-full min-h-[340px] place-items-center px-4 text-center text-xs text-destructive">
          {error}
        </p>
      ) : (
        <MapCanvas center={map.center} zoom={map.zoom} accent={primary} className="absolute inset-0">
          <MapLine id="logistics-remaining" coordinates={map.remaining} color={ink} width={2} />
          <MapLine id="logistics-done" coordinates={map.done} color={primary} width={3} />
          {last ? (
            <MapMarker lngLat={last} delay={300}>
              <svg aria-hidden viewBox="0 0 16 16" className="size-[14px] fill-primary" style={{ transform: `rotate(${turn + 180}deg)` }}>
                <path d="M8 1.5 14 14 8 11 2 14Z" strokeLinejoin="round" className="stroke-primary" strokeWidth="1.5" />
              </svg>
            </MapMarker>
          ) : null}
          {map.markers.map((marker, i) => (
            <MapMarker key={marker.id} lngLat={marker.lngLat} delay={250 + i * 80}>
              <span className="relative block size-[5px] rounded-full bg-foreground">
                {marker.kind === "destination" ? (
                  <span aria-hidden className="absolute left-1/2 top-1/2 size-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-foreground/10" />
                ) : null}
                <span
                  className={cn(
                    "pointer-events-none absolute whitespace-nowrap text-[11px] font-medium leading-none text-foreground",
                    marker.kind === "destination" ? "left-1/2 top-[16px] -translate-x-1/2" : "bottom-[9px] left-1/2 -translate-x-1/2",
                  )}
                >
                  {marker.label}
                </span>
              </span>
            </MapMarker>
          ))}
          <MapControlsOverlay labels={labels} onExpand={expand} />
        </MapCanvas>
      )}
      <h3 className="pointer-events-none absolute left-4 top-4 z-10 text-base font-semibold text-foreground @2xl/dash:left-[14px] @2xl/dash:top-[11px] @2xl/dash:text-[13.5px] @2xl/dash:font-medium @2xl/dash:leading-4 @2xl/dash:tracking-tight">
        {map.title}
      </h3>
      {!loading && !error ? (
        <p className="pointer-events-none absolute bottom-[21px] left-4 z-10 text-sm tabular-nums text-foreground @2xl/dash:bottom-[20px] @2xl/dash:left-[14px] @2xl/dash:text-[9.5px] @2xl/dash:leading-[14px]">
          {formatNumber(map.distance.travelled, { locale, decimals: 1 })}
          <span className="text-muted-foreground">
            {" / "}
            {formatNumber(map.distance.total, { locale, decimals: 1 })} {map.distance.unit}
          </span>
        </p>
      ) : null}
    </section>
  );
}

// ==========================================
// DASHBOARD
// ==========================================
/**
 * A logistics overview: greeting with quick actions, three KPI cards with
 * sparklines, package details, an order card with route, steps and deliveries,
 * a speed gauge, a route map and a vehicle card. It holds no data: everything
 * visible arrives in `data` and `labels`. The sidebar is a separate item
 * (`CompactSidebar`); compose them in a shell.
 */
export function LogisticsDashboard({
  data,
  labels,
  locale,
  loading = false,
  errors = {},
  leading,
  deliveriesOpen: deliveriesOpenProp,
  defaultDeliveriesOpen = false,
  onDeliveriesOpenChange,
  onTopAction,
  onCreateOrder,
  onViewMore,
  onCall,
  onVehicleChange,
  onMapExpand,
  linkComponent: LinkComponent = "a",
  imageComponent = "img",
  className,
}: LogisticsDashboardProps) {
  const { order, speed, vehicle } = data;
  const [deliveriesOpen, setDeliveriesOpen] = useControllableState(
    deliveriesOpenProp,
    defaultDeliveriesOpen,
    onDeliveriesOpenChange,
  );
  const percent = Math.round(order.progress * 100);
  const route: { origin: RouteStop; destination: RouteStop } = {
    origin: { code: order.origin.code, name: order.origin.name, time: time(order.origin.at, locale), caption: labels.departure },
    destination: { code: order.destination.code, name: order.destination.name, time: time(order.destination.at, locale), caption: labels.arrival },
  };
  const steps: TimelineStep[] = order.steps.map((step) => ({ id: step.id, label: step.label, time: time(step.at, locale) }));
  const receiver = data.package.receiver;

  return (
    <div className={cn("@container/dash w-full min-w-0 flex-1 bg-card", className)}>
      {/* greeting and actions */}
      <header className="flex flex-wrap items-start gap-x-3 gap-y-3 px-4 pb-4 pt-4 @2xl/dash:pb-[15px] @2xl/dash:pl-0 @2xl/dash:pr-[19px] @2xl/dash:pt-[15px]">
        {leading}
        <div className="min-w-0 flex-1 basis-40">
          <h1 className="truncate text-xl font-semibold tracking-tight text-foreground @2xl/dash:text-[14px] @2xl/dash:font-medium @2xl/dash:leading-[18px]">
            {data.greeting.title}
          </h1>
          <p className="truncate text-sm text-muted-foreground @2xl/dash:mt-[3px] @2xl/dash:text-[7px] @2xl/dash:leading-[10px]">{data.greeting.subtitle}</p>
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-2 @2xl/dash:mt-1 @2xl/dash:gap-[10.5px]">
          {data.topActions.map((action) => (
            <TopActionMenu key={action.id} id={action.id} label={action.label}>
              <RoundIconButton
                label={action.label}
                tone="foreground"
                dot={action.dot}
                size="sm"
                className="size-10 @2xl/dash:size-7 [&_svg:not([class*='size-'])]:size-[18px] @2xl/dash:[&_svg:not([class*='size-'])]:size-[13px]"
                onClick={() => onTopAction?.(action.id)}
              >
                {action.icon}
              </RoundIconButton>
            </TopActionMenu>
          ))}
          <CreateOrderDialog labels={labels} onCreate={(payload) => onCreateOrder?.(payload)} />
        </div>
      </header>

      <div className="flex flex-col gap-[10px] px-4 pb-4 @2xl/dash:pb-[19px] @2xl/dash:pl-0 @2xl/dash:pr-[19px]">
        {/* KPI row */}
        <div className="grid grid-cols-1 gap-[10px] @lg/dash:grid-cols-2 @2xl/dash:grid-cols-3">
          {data.stats.map((stat, i) => (
            <StatCard
              key={stat.id}
              stat={stat}
              locale={locale}
              loading={loading}
              error={errors.stats}
              className={cn(i === 2 && "@lg/dash:col-span-2 @2xl/dash:col-span-1")}
            />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-[10px] @lg/dash:grid-cols-2 @2xl/dash:[grid-template-columns:162fr_277fr_221fr]">
          {/* column 1: package and speed */}
          <div className="flex flex-col gap-[10px] @lg/dash:col-start-1 @lg/dash:row-start-1">
            <DashCard
              className={cn(CARD, DENSE, "@2xl/dash:h-[150px] @2xl/dash:[&>div]:pt-[12px] @2xl/dash:[&>div>header]:mb-[8px]")}
              title={data.package.title}
              subtitle={
                <span className="inline-flex items-center gap-1.5">
                  {data.package.subtitle.map((part, i) => (
                    <span key={`${part}-${i}`} className="inline-flex items-center gap-1.5">
                      {i > 0 ? <span aria-hidden className="h-2 w-px bg-muted-foreground/40" /> : null}
                      {part}
                    </span>
                  ))}
                </span>
              }
              loading={loading}
              error={errors.package}
              bodyMinHeight={96}
            >
              <div className="grid grid-cols-3 gap-[6px]">
                {data.package.measures.map((measure) => (
                  <div key={measure.id} className="flex flex-col items-center justify-center rounded-xl bg-card py-2 @2xl/dash:h-[31px] @2xl/dash:rounded-lg @2xl/dash:py-0">
                    <p className="text-sm font-medium tabular-nums text-foreground @2xl/dash:text-[7px] @2xl/dash:leading-[9px]">
                      {formatNumber(measure.value, { locale })} {measure.unit}
                    </p>
                    <p className="text-xs text-muted-foreground @2xl/dash:text-[5px] @2xl/dash:leading-[7px]">{measure.label}</p>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-sm font-medium text-foreground @2xl/dash:mt-[8px] @2xl/dash:text-[9px] @2xl/dash:leading-3">{labels.receiver}</p>
              <div className="mt-2 flex items-center gap-2 @2xl/dash:mt-[7px] @2xl/dash:gap-[7px]">
                <Avatar className="size-9 @2xl/dash:size-7">
                  {receiver.image ? (
                    createElement(imageComponent, { src: receiver.image, alt: "", className: "size-full object-cover" })
                  ) : (
                    <AvatarFallback className="bg-primary/15 text-xs font-medium text-primary">{initialsOf(receiver.name)}</AvatarFallback>
                  )}
                </Avatar>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium leading-4 text-foreground @2xl/dash:text-[10px] @2xl/dash:leading-3">{receiver.name}</p>
                  <p className="truncate text-xs text-muted-foreground @2xl/dash:text-[6.5px] @2xl/dash:leading-[9px]">{receiver.phone}</p>
                </div>
                <RoundIconButton
                  label={`${labels.callReceiver}: ${receiver.name}`}
                  tone="primary"
                  size="sm"
                  className="@2xl/dash:size-6 @2xl/dash:[&_svg:not([class*='size-'])]:size-[11px]"
                  onClick={() => onCall?.(receiver)}
                >
                  <PhoneIcon />
                </RoundIconButton>
              </div>
            </DashCard>

            <DashCard
              className={cn(CARD, DENSE, "@2xl/dash:min-h-[211px] @2xl/dash:flex-1 @2xl/dash:[&>div>header]:mb-[14px] @2xl/dash:[&>div]:pt-[12px]")}
              title={speed.title}
              loading={loading}
              error={errors.speed}
              bodyMinHeight={150}
            >
              <div className="flex items-center justify-between gap-3 text-xs text-foreground @2xl/dash:text-[6.5px] @2xl/dash:leading-[9px]">
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden className="size-2 rounded-full bg-foreground @2xl/dash:size-[7px]" />
                  {speed.averageLabel}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden className="size-2 rounded-full bg-primary @2xl/dash:size-[7px]" />
                  {speed.currentLabel}
                </span>
              </div>
              <TickRings
                className="mt-3 max-w-[260px] @2xl/dash:mt-[12px]"
                ariaLabel={labels.speedRings}
                rings={[
                  { value: speed.value, max: speed.max, tone: "primary", label: speed.currentLabel },
                  { value: speed.average, max: speed.max, tone: "foreground", label: speed.averageLabel },
                ]}
              >
                <p className="text-4xl font-medium leading-none tracking-tight tabular-nums text-foreground @2xl/dash:text-[24px]">
                  {formatNumber(speed.value, { locale })}
                </p>
                <p className="mt-1 text-xs text-muted-foreground @2xl/dash:mt-px @2xl/dash:text-[7px] @2xl/dash:leading-[9px]">{speed.unit}</p>
              </TickRings>
            </DashCard>
          </div>

          {/* column 2: order and vehicle */}
          <div className="flex flex-col gap-[10px] @lg/dash:col-start-2 @lg/dash:row-start-1">
            <DashCard
              className={cn(CARD, DENSE, "@2xl/dash:min-h-[211px] @2xl/dash:[&>div]:pb-[15px] @2xl/dash:[&>div>header]:mb-[11px]")}
              title={order.title}
              action={
                <ViewMore
                  as={LinkComponent}
                  href={order.href}
                  onClick={() => onViewMore?.()}
                >
                  {labels.viewMore}
                  <ChevronRightIcon className="size-3.5 @2xl/dash:size-[7px]" />
                </ViewMore>
              }
              loading={loading}
              error={errors.order}
              bodyMinHeight={150}
            >
              <div className="grid grid-cols-1 gap-[10px] @md:grid-cols-2 @2xl/dash:grid-cols-2">
                <RouteCard
                  origin={route.origin}
                  destination={route.destination}
                  progress={order.progress}
                  progressLabel={order.progressLabel}
                  icon={order.icon}
                  ariaLabel={labels.routeProgress}
                  className="@2xl/dash:h-[118px]"
                />
                <div className="rounded-2xl bg-card p-4 @2xl/dash:h-[117px] @2xl/dash:rounded-[10px] @2xl/dash:p-[11px]">
                  <p className="text-xl font-medium leading-6 tracking-tight text-foreground @2xl/dash:text-[15px] @2xl/dash:leading-[18px]">#{order.id}</p>
                  <StepTimeline className="mt-3 @2xl/dash:mt-[5.5px]" steps={steps} activeIndex={order.activeStep} />
                </div>
              </div>

              <Collapsible open={deliveriesOpen} onOpenChange={setDeliveriesOpen} className="mt-[10px]">
                <CollapsibleTrigger
                  className={cn(
                    "group flex w-full cursor-pointer items-center gap-2.5 rounded-full bg-card px-4 py-2.5 text-left transition-colors duration-500 hover:bg-card/80 @2xl/dash:h-[30px] @2xl/dash:gap-[7px] @2xl/dash:px-[8px] @2xl/dash:py-0",
                    FOCUS,
                  )}
                >
                  <CircularProgress
                    value={percent}
                    circleSize={15}
                    thickness={1.6}
                    trackClassName="text-muted-foreground/25"
                    showValue={false}
                    animate
                    aria-label={`${percent}% ${labels.completed}`}
                  />
                  <span className="text-sm font-medium text-foreground @2xl/dash:ml-[1px] @2xl/dash:text-[9px]">
                    {formatNumber(percent, { locale })}% {labels.completed}
                  </span>
                  <span aria-hidden className="h-3 w-px bg-muted @2xl/dash:mx-[6px]" />
                  <span className="text-xs text-muted-foreground @2xl/dash:text-[6px]">{labels.deliveries}</span>
                  <ChevronDownIcon className="ml-auto size-4 text-foreground transition-transform duration-500 group-data-[state=open]:rotate-180 @2xl/dash:size-[10px]" />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  {order.deliveries.length ? (
                    <ul className="mt-2 flex flex-col gap-1 px-1">
                      {order.deliveries.map((delivery) => (
                        <li
                          key={delivery.id}
                          className="flex items-center justify-between gap-3 rounded-xl bg-card px-3 py-2 text-xs text-foreground @2xl/dash:text-[7px]"
                        >
                          <span className="min-w-0 truncate">
                            {delivery.label}
                            {delivery.detail ? <span className="ml-1.5 text-muted-foreground">{delivery.detail}</span> : null}
                          </span>
                          {delivery.at ? <span className="shrink-0 tabular-nums text-muted-foreground">{time(delivery.at, locale)}</span> : null}
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-2 px-3 text-xs text-muted-foreground">{labels.emptyDeliveries}</p>
                  )}
                </CollapsibleContent>
              </Collapsible>
            </DashCard>

            <section
              aria-label={vehicle.title}
              className={cn("relative isolate overflow-hidden bg-gradient-to-br from-muted to-[#F7F7F6] p-4 dark:to-background/50 @2xl/dash:min-h-[150px] @2xl/dash:flex-1 @2xl/dash:p-0", CARD)}
            >
              {loading ? (
                <Skeleton className="absolute inset-0 rounded-none" />
              ) : errors.vehicle ? (
                <p role="alert" className="grid min-h-24 place-items-center text-center text-xs text-destructive">
                  {errors.vehicle}
                </p>
              ) : (
                <>
                  {createElement(imageComponent, {
                    src: vehicle.imageSrc,
                    alt: vehicle.imageAlt,
                    className:
                      "pointer-events-none absolute bottom-0 right-0 hidden h-[88%] w-[64%] object-contain object-right-bottom @md/dash:block",
                  })}
                  <div className="relative z-10 flex h-full flex-col @2xl/dash:px-[14px] @2xl/dash:pt-[11px]">
                    <h3 className="max-w-[9rem] text-lg font-semibold leading-tight tracking-tight text-foreground @2xl/dash:max-w-[5.2rem] @2xl/dash:text-[14px] @2xl/dash:font-medium @2xl/dash:leading-[15px]">
                      {vehicle.title}
                    </h3>
                    <p className="mt-1 text-xs text-muted-foreground @2xl/dash:mt-[6px] @2xl/dash:text-[6px] @2xl/dash:leading-[8px]">{vehicle.model}</p>
                    <dl className="mt-4 grid w-fit grid-cols-2 gap-x-5 gap-y-3 rounded-xl bg-card/70 p-3 backdrop-blur-sm @2xl/dash:mt-auto @2xl/dash:mb-[22px] @2xl/dash:h-[57px] @2xl/dash:w-[91px] @2xl/dash:grid-cols-[37px_auto] @2xl/dash:gap-x-0 @2xl/dash:gap-y-0 @2xl/dash:rounded-lg @2xl/dash:px-[11px] @2xl/dash:py-[7px]">
                      {vehicle.specs.map((spec) => (
                        <div key={spec.id} className="@2xl/dash:h-[21px]">
                          <dt className="text-[11px] text-muted-foreground @2xl/dash:text-[4.5px] @2xl/dash:leading-[6px]">{spec.label}</dt>
                          <dd className="whitespace-nowrap text-sm font-medium tabular-nums text-foreground @2xl/dash:text-[8px] @2xl/dash:leading-[11px]">{spec.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                  <div className="absolute right-3 top-3 z-10 flex flex-col gap-1 @2xl/dash:right-[14px] @2xl/dash:top-[14px] @2xl/dash:gap-[5px]">
                    <RoundIconButton
                      label={labels.vehiclePrevious}
                      tone="card"
                      size="sm"
                      className="shadow-none @2xl/dash:size-6 @2xl/dash:[&_svg:not([class*='size-'])]:size-[11px]"
                      onClick={() => onVehicleChange?.("previous")}
                    >
                      <ChevronUpIcon />
                    </RoundIconButton>
                    <RoundIconButton
                      label={labels.vehicleNext}
                      tone="card"
                      size="sm"
                      className="shadow-none @2xl/dash:size-6 @2xl/dash:[&_svg:not([class*='size-'])]:size-[11px]"
                      onClick={() => onVehicleChange?.("next")}
                    >
                      <ChevronDownIcon />
                    </RoundIconButton>
                  </div>
                </>
              )}
            </section>
          </div>

          {/* column 3: map */}
          <MapCard
            map={data.map}
            labels={labels}
            locale={locale}
            loading={loading}
            error={errors.map}
            onExpand={onMapExpand}
            className="@lg/dash:col-span-2 @lg/dash:row-start-2 @2xl/dash:col-span-1 @2xl/dash:col-start-3 @2xl/dash:row-start-1"
          />
        </div>
      </div>
    </div>
  );
}
