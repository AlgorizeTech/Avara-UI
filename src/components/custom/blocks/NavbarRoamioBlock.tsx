"use client";

import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { ArrowLeft, ChevronDown, ChevronLeft, ChevronRight, CircleUserRound, Heart, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Modal } from "@/components/custom/blocks/ModalBlock";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/custom/ui/roamio-navigation-menu";
import {
  DateRangePicker,
  type DateRange,
  type DateRangePreset,
} from "@/components/custom/ui/roamio-date-range-picker";
import { addDays, isSameDay, startOfDay } from "@/components/custom/ui/date-picker-kit";
import {
  CalendarIcon,
  CircleHelpIcon,
  GlobeIcon,
  MapPinIcon,
  MenuIcon,
  MinusIcon,
  PlusIcon,
  SearchIcon,
  UserIcon,
  XIcon,
} from "@/components/custom/ui/animated-icons";
import { getThemeStyles } from "./navbar-theme";

export type AirbnbTab = "all" | "homes" | "hotels" | "experiences" | "services";
type SearchSegment = "where" | "when" | "who" | null;

export interface NavbarRoamioProps {
  homeHref?: string;
  brandName?: string;
  color?: "primary" | "indigo" | "rose" | "emerald" | "zinc" | (string & {});
  linkComponent?: React.ElementType;
  activeTab?: AirbnbTab;
  alwaysCompact?: boolean;
  hideMobileCategories?: boolean;
  hideMobileHeader?: boolean;
  hideAllTab?: boolean;
  nonSticky?: boolean;
  hideMobileBottomNav?: boolean;
  onTabChange?: (tab: AirbnbTab) => void;
  onSearch?: (query: {
    tab: AirbnbTab;
    location: string;
    dateLabel: string;
    guests: number;
  }) => void;
}

interface GuestCounts {
  adults: number;
  children: number;
  infants: number;
  pets: number;
}

const ROAMIO_ANIMATIONS_CSS = `
@keyframes roamio-pop-in {
  from { opacity: 0; scale: 0.9; translate: 0 -6px; }
  to { opacity: 1; scale: 1; translate: 0 0; }
}
.roamio-animate-pop-in {
  animation: roamio-pop-in 240ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@keyframes roamio-sheet-up {
  from { transform: translateY(100%); }
  to { transform: translateY(0); }
}
.roamio-animate-sheet-up {
  animation: roamio-sheet-up 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
@media (prefers-reduced-motion: reduce) {
  .roamio-animate-pop-in,
  .roamio-animate-sheet-up {
    animation: none;
  }
}
`;

const SUGGESTED_DESTINATIONS = [
  { name: "Nearby", subtitle: "Find what's around you", accent: "bg-[#EFF6FF] text-[#2563EB]" },
  { name: "Kathmandu, Nepal", subtitle: "Popular cultural & mountain stay", accent: "bg-[#FEF2F2] text-[#DC2626]" },
  { name: "Paris, France", subtitle: "For sights like Eiffel Tower", accent: "bg-[#FFF7ED] text-[#EA580C]" },
  { name: "Tokyo, Japan", subtitle: "For bustling nightlife and food", accent: "bg-[#ECFDF5] text-[#059669]" },
  { name: "Sylhet, Bangladesh", subtitle: "Tea gardens & nature retreats", accent: "bg-[#F5F3FF] text-[#7C3AED]" },
];

const DATE_TOLERANCES = ["Exact dates", "± 1 day", "± 2 days", "± 3 days", "± 7 days", "± 14 days"];
const FLEXIBLE_DURATIONS = ["Weekend", "Week", "Month"] as const;
const FLEXIBLE_MONTH_CARDS = Array.from({ length: 12 }, (_, i) => {
  const d = new Date(2027, i, 1);
  return {
    key: `${d.getFullYear()}-${d.getMonth()}`,
    month: d.toLocaleString("en-US", { month: "long" }),
    year: d.getFullYear(),
  };
});

function ServiceChipIcon({ name }: { name: string }) {
  switch (name) {
    case "Photography":
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0 stroke-current" fill="none" strokeWidth="1.5">
          <rect x="2.5" y="5.5" width="15" height="11" rx="2" />
          <path d="M7 5.5l1.2-2h3.6l1.2 2" />
          <circle cx="10" cy="11" r="2.8" />
        </svg>
      );
    case "Chefs":
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0 stroke-current" fill="none" strokeWidth="1.5">
          <path d="M5.5 11.5C4 11.5 3 10.3 3 8.8a2.7 2.7 0 0 1 2.2-2.7A3.5 3.5 0 0 1 10 3.5a3.5 3.5 0 0 1 4.8 2.6A2.7 2.7 0 0 1 17 8.8c0 1.5-1 2.7-2.5 2.7V16h-9v-4.5z" />
          <path d="M5.5 13.5h9" />
        </svg>
      );
    case "Massage":
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0 stroke-current" fill="none" strokeWidth="1.5">
          <path d="M3 12.5h14M5 12.5v3.5M15 12.5v3.5" strokeLinecap="round" />
          <circle cx="6.5" cy="9.5" r="1.4" />
          <path d="M9 10.5h6.5" strokeLinecap="round" />
        </svg>
      );
    case "Prepared meals":
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0 stroke-current" fill="none" strokeWidth="1.5">
          <rect x="3" y="7" width="14" height="9" rx="1.8" />
          <path d="M3 10.5h14M7 7V5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V7" />
        </svg>
      );
    case "Training":
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0 stroke-current" fill="none" strokeWidth="1.5">
          <circle cx="10" cy="11" r="5.5" />
          <path d="M10 11l2.2-2.2M8.5 3.5h3" strokeLinecap="round" />
        </svg>
      );
    case "Makeup":
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0 stroke-current" fill="none" strokeWidth="1.5">
          <rect x="4" y="9" width="4" height="7.5" rx="1" />
          <path d="M4.8 9V6.2L7.2 5v4M12.5 4.5v12M11 8.5h3" strokeLinecap="round" />
        </svg>
      );
    case "Hair":
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0 stroke-current" fill="none" strokeWidth="1.5">
          <path d="M4 9.5a3.5 3.5 0 0 1 3.5-3.5h5.5l2 1.5v4l-2 1.5H7.5A3.5 3.5 0 0 1 4 9.5z" />
          <path d="M7.5 13l-1 4h2.5l1-4" strokeLinejoin="round" />
        </svg>
      );
    case "Spa treatments":
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0 stroke-current" fill="none" strokeWidth="1.5">
          <rect x="4" y="4" width="12" height="12" rx="2" />
          <path d="M10 13c2 0 3.2-1.4 3.2-3 0-1.4-1.2-2.5-3.2-3.5C8 7.5 6.8 8.6 6.8 10c0 1.6 1.2 3 3.2 3z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 20 20" className="size-4 shrink-0 stroke-current" fill="none" strokeWidth="1.5">
          <path d="M3.5 14h13M5 14a5 5 0 0 1 10 0M10 7.5V9" strokeLinecap="round" />
        </svg>
      );
  }
}

const SERVICE_TYPES = [
  "Photography",
  "Chefs",
  "Massage",
  "Prepared meals",
  "Training",
  "Makeup",
  "Hair",
  "Spa treatments",
  "Catering",
];

const SERVICE_DATE_PRESETS: DateRangePreset[] = [
  {
    label: "Today",
    range: () => {
      const t = startOfDay(new Date());
      return { from: t, to: t };
    },
  },
  {
    label: "Tomorrow",
    range: () => {
      const d = addDays(startOfDay(new Date()), 1);
      return { from: d, to: d };
    },
  },
  {
    label: "This weekend",
    range: () => {
      const today = startOfDay(new Date());
      const dow = today.getDay();
      const daysToFri = dow === 0 ? 5 : dow <= 5 ? 5 - dow : 0;
      const start = addDays(today, daysToFri);
      const daysToSun = dow === 0 ? 0 : 7 - dow;
      const end = addDays(today, daysToSun);
      return { from: start, to: end };
    },
  },
];

const LANGUAGES = [
  { language: "English", region: "United States", currency: "USD ($)" },
  { language: "English", region: "United Kingdom", currency: "GBP (£)" },
  { language: "Français", region: "France", currency: "EUR (€)" },
  { language: "Español", region: "España", currency: "EUR (€)" },
  { language: "বাংলা", region: "বাংলাদেশ", currency: "BDT (৳)" },
];

function RoamioMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-8 shrink-0", className)}>
      <path
        d="M16 2.5C10.2 2.5 5.5 7.2 5.5 13c0 7.4 8.7 15.1 9.8 16.1a1 1 0 0 0 1.4 0c1.1-1 9.8-8.7 9.8-16.1 0-5.8-4.7-10.5-10.5-10.5z"
        className="fill-current"
      />
      <path
        d="M16 7.5a5.5 5.5 0 1 0 0 11 5.5 5.5 0 0 0 0-11zm0 2.4a3.1 3.1 0 1 1 0 6.2 3.1 3.1 0 0 1 0-6.2z"
        className="fill-white"
      />
      <circle cx="16" cy="13" r="1.4" className="fill-current" />
    </svg>
  );
}

/** Illustrated category icons matching Airbnb's 5-tab header */
function CategoryIllustration({ id }: { id: AirbnbTab }) {
  if (id === "all") {
    return (
      <svg viewBox="0 0 36 36" className="size-8 shrink-0" aria-hidden="true">
        <circle cx="17" cy="16" r="10.5" fill="#F2E8CF" stroke="#5C4D3C" strokeWidth="1.4" />
        <path
          d="M12 11c2-1 5 0 6 2s-1 4 1 5 4 0 5 2c-1 3-4 5-8 5-4 0-7-3-7-7 0-3 1-5 3-7z"
          fill="#A3B18A"
        />
        <path d="M23.5 6.5a13 13 0 0 1 0 19" fill="none" stroke="#6B5B45" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M17 27v4M12 31h10" stroke="#6B5B45" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === "homes") {
    return (
      <svg viewBox="0 0 36 36" className="size-8 shrink-0" aria-hidden="true">
        <path d="M6 17L18 7l12 10v13H6V17z" fill="#E5E5E5" stroke="#3F3F46" strokeWidth="1.4" strokeLinejoin="round" />
        <path d="M4 17.5L18 6l14 11.5" fill="none" stroke="#27272A" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="13" y="20" width="6" height="10" rx="0.8" fill="#E11D48" />
        <rect x="21" y="19" width="5" height="5" rx="0.8" fill="#93C5FD" stroke="#3F3F46" strokeWidth="1" />
        <circle cx="29" cy="14" r="3.5" fill="#4ADE80" />
      </svg>
    );
  }
  if (id === "hotels") {
    return (
      <svg viewBox="0 0 36 36" className="size-8 shrink-0" aria-hidden="true">
        <path d="M9 24V12a9 9 0 0 1 18 0v12" fill="none" stroke="#CA8A04" strokeWidth="2" />
        <rect x="11" y="15" width="14" height="9" rx="1.5" fill="#92400E" />
        <rect x="14" y="13" width="8" height="2" rx="0.8" fill="#78350F" />
        <rect x="6" y="24" width="24" height="3" rx="1.2" fill="#D97706" />
        <circle cx="11" cy="29.5" r="2" fill="#27272A" />
        <circle cx="25" cy="29.5" r="2" fill="#27272A" />
      </svg>
    );
  }
  if (id === "experiences") {
    return (
      <svg viewBox="0 0 36 36" className="size-8 shrink-0" aria-hidden="true">
        <path d="M18 5c-5.5 0-9.5 4.2-9.5 9.4 0 4.6 4.2 8.9 6.5 11.6h6c2.3-2.7 6.5-7 6.5-11.6C27.5 9.2 23.5 5 18 5z" fill="#FF385C" />
        <path d="M18 5c-2.6 0-4.6 4.2-4.6 9.4 0 4.6 1.8 8.9 3.1 11.6h3c1.3-2.7 3.1-7 3.1-11.6C22.6 9.2 20.6 5 18 5z" fill="#FB923C" />
        <rect x="15" y="28" width="6" height="4" rx="1" fill="#92400E" />
        <path d="M15.5 26l0.5 2M20.5 26l-0.5 2" stroke="#78350F" strokeWidth="1.2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className="size-8 shrink-0" aria-hidden="true">
      <circle cx="18" cy="11" r="2" fill="#52525B" />
      <path d="M7 24a11 11 0 0 1 22 0H7z" fill="#A1A1AA" stroke="#3F3F46" strokeWidth="1.4" />
      <path d="M11 21a7.5 7.5 0 0 1 6-6" fill="none" stroke="#F4F4F5" strokeWidth="1.5" strokeLinecap="round" />
      <rect x="5" y="24" width="26" height="3" rx="1.5" fill="#3F3F46" />
    </svg>
  );
}

const CATEGORY_TABS: { id: AirbnbTab; label: string }[] = [
  { id: "all", label: "All" },
  { id: "homes", label: "Homes" },
  { id: "hotels", label: "Hotels" },
  { id: "experiences", label: "Experiences" },
  { id: "services", label: "Services" },
];

const shortDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
});

function formatShortDate(d: Date) {
  return shortDateFormatter.format(d);
}

function FlexibleMonthsCarousel({
  flexibleMonths,
  onToggleMonth,
}: {
  flexibleMonths: string[];
  onToggleMonth: (key: string) => void;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const syncScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollWidth - el.clientWidth - el.scrollLeft > 4);
  };

  useEffect(() => {
    syncScroll();
  }, []);

  const scrollBy = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 280, behavior: "smooth" });
  };

  return (
    <div className="relative">
      {canPrev && (
        <button
          type="button"
          aria-label="Previous months"
          onClick={() => scrollBy(-1)}
          className="absolute -left-3 top-1/2 z-10 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-[#DDDDDD] bg-white text-[#222222] shadow-md transition-transform hover:scale-105"
        >
          <ChevronLeft className="size-4" />
        </button>
      )}
      <div
        ref={trackRef}
        onScroll={syncScroll}
        className="flex snap-x snap-mandatory gap-3 [overflow-x:auto] scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {FLEXIBLE_MONTH_CARDS.map((m) => {
          const selected = flexibleMonths.includes(m.key);
          return (
            <button
              key={m.key}
              type="button"
              onClick={() => onToggleMonth(m.key)}
              className={cn(
                "flex w-[calc((100%-24px)/3)] shrink-0 snap-start flex-col items-center justify-center rounded-2xl border px-3 py-5 transition-colors sm:w-[calc((100%-60px)/6)]",
                selected
                  ? "border-[#222222] bg-[#F7F7F7]"
                  : "border-[#DDDDDD] bg-white hover:border-[#222222]",
              )}
            >
              <CalendarIcon className="mb-2.5 size-7 text-[#484848]" animated={false} />
              <span className="text-sm font-semibold text-[#222222]">{m.month}</span>
              <span className="mt-0.5 text-xs text-[#717171]">{m.year}</span>
            </button>
          );
        })}
      </div>
      {canNext && (
        <button
          type="button"
          aria-label="Next months"
          onClick={() => scrollBy(1)}
          className="absolute -right-3 top-1/2 z-10 grid size-8 -translate-y-1/2 place-items-center rounded-full border border-[#DDDDDD] bg-white text-[#222222] shadow-md transition-transform hover:scale-105"
        >
          <ChevronRight className="size-4" />
        </button>
      )}
    </div>
  );
}

export function NavbarRoamioBlock({
  homeHref = "/",
  brandName = "ROAMIO",
  color = "primary",
  linkComponent: LinkComp = "a",
  activeTab: activeTabProp,
  alwaysCompact = false,
  hideMobileCategories = false,
  hideMobileHeader = false,
  hideAllTab = false,
  nonSticky = false,
  hideMobileBottomNav = false,
  onTabChange,
  onSearch,
}: NavbarRoamioProps) {
  const { theme, style } = getThemeStyles(color);
  const [innerActiveTab, setInnerActiveTab] = useState<AirbnbTab>("all");
  const activeTab = activeTabProp ?? innerActiveTab;
  const setActiveTab = (next: AirbnbTab) => {
    setInnerActiveTab(next);
    onTabChange?.(next);
  };
  const [scrolled, setScrolled] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  const [forceExpanded, setForceExpanded] = useState(false);
  const [activeSegment, setActiveSegment] = useState<SearchSegment>(null);

  const [location, setLocation] = useState("");
  const [dateMode, setDateMode] = useState<"dates" | "flexible">("dates");
  const [dateRange, setDateRange] = useState<DateRange>({ from: null, to: null });
  const [dateTolerance, setDateTolerance] = useState("Exact dates");
  const [flexibleDuration, setFlexibleDuration] = useState<(typeof FLEXIBLE_DURATIONS)[number]>("Weekend");
  const [flexibleMonths, setFlexibleMonths] = useState<string[]>([]);
  const [selectedServices, setSelectedServices] = useState<string[]>([]);

  const [guests, setGuests] = useState<GuestCounts>({
    adults: 0,
    children: 0,
    infants: 0,
    pets: 0,
  });

  const [menuOpen, setMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [langModalOpen, setLangModalOpen] = useState(false);
  const modalAnchorRef = useRef<HTMLSpanElement>(null);
  const [selectedLang, setSelectedLang] = useState(LANGUAGES[0]);
  const [authInput, setAuthInput] = useState("");

  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [mobileStep, setMobileStep] = useState<"where" | "when" | "who">("where");
  const [mobileWhereFocused, setMobileWhereFocused] = useState(false);
  const [mobileNavTab, setMobileNavTab] = useState<"explore" | "wishlists" | "login">("explore");

  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const mobileWhereListRef = useRef<HTMLDivElement>(null);

  // Sliding active underline for category tabs
  const categoryNavRef = useRef<HTMLElement>(null);
  const categoryTabRefs = useRef<Record<AirbnbTab, HTMLButtonElement | null>>({
    all: null,
    homes: null,
    hotels: null,
    experiences: null,
    services: null,
  });
  const [tabLineRect, setTabLineRect] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  useLayoutEffect(() => {
    const updateTabLine = () => {
      const target = categoryTabRefs.current[activeTab];
      if (target) {
        setTabLineRect({ left: target.offsetLeft, width: target.offsetWidth });
      }
    };
    updateTabLine();
    const raf = requestAnimationFrame(updateTabLine);
    window.addEventListener("resize", updateTabLine);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", updateTabLine);
    };
  }, [activeTab, scrolled, forceExpanded, hideAllTab, alwaysCompact]);

  useEffect(() => {
    const onScroll = () => {
      const isScrolled = window.scrollY > 24;
      setScrolled(isScrolled);
      if (isScrolled && !forceExpanded) {
        setActiveSegment(null);
      }
      if (!isScrolled && !alwaysCompact) {
        setForceExpanded(false);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [forceExpanded, alwaysCompact]);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      const target = e.target as Node;
      if (headerRef.current && !headerRef.current.contains(target)) {
        setActiveSegment(null);
        setForceExpanded(false);
      }
      if (menuRef.current && !menuRef.current.contains(target)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveSegment(null);
        setMenuOpen(false);
        setAuthModalOpen(false);
        setLangModalOpen(false);
        setMobileSearchOpen(false);
        setForceExpanded(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  const totalGuests = guests.adults + guests.children;
  const guestLabel = (() => {
    if (totalGuests === 0 && guests.infants === 0 && guests.pets === 0) {
      return "Add guests";
    }
    const parts: string[] = [];
    if (totalGuests > 0) parts.push(`${totalGuests} guest${totalGuests > 1 ? "s" : ""}`);
    if (guests.infants > 0) parts.push(`${guests.infants} infant${guests.infants > 1 ? "s" : ""}`);
    if (guests.pets > 0) parts.push(`${guests.pets} pet${guests.pets > 1 ? "s" : ""}`);
    return parts.join(", ");
  })();

  const isCompactDesktop = (alwaysCompact || scrolled) && !forceExpanded;
  const serviceLabel =
    selectedServices.length === 0
      ? "Add service"
      : selectedServices.length === 1
        ? selectedServices[0]
        : `${selectedServices.length} services`;

  const isServiceOrExp = activeTab === "services" || activeTab === "experiences";

  const whenLabel = useMemo(() => {
    if (dateMode === "flexible" && !isServiceOrExp) {
      if (flexibleMonths.length === 0) return "Anytime";
      const first = FLEXIBLE_MONTH_CARDS.find((m) => m.key === flexibleMonths[0]);
      if (flexibleMonths.length === 1 && first) {
        return `${flexibleDuration} in ${first.month}`;
      }
      return `${flexibleDuration} · ${flexibleMonths.length} months`;
    }
    if (dateRange.from && dateRange.to && !isSameDay(dateRange.from, dateRange.to)) {
      return `${formatShortDate(dateRange.from)} – ${formatShortDate(dateRange.to)}`;
    }
    if (dateRange.from) {
      return formatShortDate(dateRange.from);
    }
    return "Add dates";
  }, [dateMode, isServiceOrExp, flexibleDuration, flexibleMonths, dateRange]);

  const updateGuest = (key: keyof GuestCounts, delta: number) => {
    setGuests((prev) => ({
      ...prev,
      [key]: Math.max(0, prev[key] + delta),
    }));
  };

  const handleSubmitSearch = () => {
    onSearch?.({
      tab: activeTab,
      location: location || "Anywhere",
      dateLabel: whenLabel === "Add dates" ? "Any week" : whenLabel,
      guests: totalGuests,
    });
    setActiveSegment(null);
    setForceExpanded(false);
    setMobileSearchOpen(false);
  };

  return (
    <>
      <style>{ROAMIO_ANIMATIONS_CSS}</style>
      {(forceExpanded || activeSegment !== null) && (
        <div
          aria-hidden="true"
          onClick={() => {
            setActiveSegment(null);
            setForceExpanded(false);
          }}
          className="fixed inset-0 z-[35] hidden bg-black/25 transition-opacity duration-300 md:block"
        />
      )}
      <header
        ref={headerRef}
        style={style}
        className={cn(
          "z-40 w-full border-b border-[#EBEBEB] bg-gradient-to-b from-white via-white to-[#FBFBFB] transition-shadow duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]",
          nonSticky
            ? "relative"
            : "sticky top-0 md:fixed md:left-0 md:right-[var(--scrollbar-gap,0px)] md:top-0 md:w-auto",
          hideMobileHeader && "hidden md:block",
          scrolled && !nonSticky && "shadow-[0_1px_8px_rgba(0,0,0,0.06)]",
        )}
      >
        {/* DESKTOP & TABLET HEADER (md+) */}
        <div className="relative mx-auto hidden max-w-[1440px] px-4 md:block md:px-8">
          {/* Top 3-column bar */}
          <div className="flex h-20 items-center justify-between gap-4">
            {/* Left: Brand Logo */}
            <div className="flex flex-1 items-center">
              <LinkComp
                href={homeHref}
                className="inline-flex items-center gap-1.5 rounded-full py-1 pr-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#222222]"
                aria-label={`${brandName} homepage`}
              >
                <RoamioMark className={theme.text} />
                <span className={cn("hidden text-[22px] font-bold tracking-[-0.04em] lg:inline", theme.text)}>
                  {brandName}
                </span>
              </LinkComp>
            </div>

            {/* Center: 5 Category Tabs */}
            <div className="relative flex h-12 items-center justify-center">
              <nav
                ref={categoryNavRef}
                aria-label="Primary categories"
                aria-hidden={isCompactDesktop}
                className={cn(
                  "relative flex items-center gap-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:gap-7",
                  isCompactDesktop
                    ? "pointer-events-none -translate-y-6 scale-95 opacity-0"
                    : "pointer-events-auto translate-y-0 scale-100 opacity-100",
                )}
              >
                <span
                  aria-hidden="true"
                  style={{ left: tabLineRect.left, width: tabLineRect.width }}
                  className="pointer-events-none absolute -bottom-0.5 h-[2.5px] rounded-full bg-[#222222] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                />
                {(hideAllTab ? CATEGORY_TABS.filter((t) => t.id !== "all") : CATEGORY_TABS).map((tab) => {
                  const active = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      ref={(el) => {
                        categoryTabRefs.current[tab.id] = el;
                      }}
                      type="button"
                      tabIndex={isCompactDesktop ? -1 : 0}
                      onClick={() => {
                        setActiveTab(tab.id);
                        setActiveSegment(null);
                      }}
                      className={cn(
                        "group relative flex items-center gap-2 py-2.5 text-sm font-medium transition-colors",
                        active ? "text-[#222222]" : "text-[#6A6A6A] hover:text-[#222222]",
                      )}
                    >
                      <span className="transition-transform duration-200 group-hover:scale-105">
                        <CategoryIllustration id={tab.id} />
                      </span>
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Right: Become a host + Profile Circle + Hamburger Menu Circle */}
            <div className="flex flex-1 items-center justify-end gap-2.5">
              <LinkComp
                href="#host"
                className="hidden rounded-full px-3.5 py-2 text-sm font-semibold text-[#222222] transition-colors hover:bg-[#F7F7F7] lg:inline-flex"
              >
                Become a host
              </LinkComp>

              <button
                type="button"
                aria-label="Log in or sign up"
                onClick={() => {
                  setAuthModalOpen(true);
                  setMenuOpen(false);
                }}
                className="grid size-10 place-items-center rounded-full bg-[#F2F2F2] text-[#222222] transition-colors hover:bg-[#E5E5E5]"
              >
                <UserIcon className="size-[18px]" />
              </button>

              <div ref={menuRef} className="relative">
                <button
                  type="button"
                  aria-label="Main navigation menu"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((v) => !v)}
                  className="grid size-10 place-items-center rounded-full bg-[#F2F2F2] text-[#222222] transition-colors hover:bg-[#E5E5E5]"
                >
                  <MenuIcon className="size-[18px]" />
                </button>

                {menuOpen && (
                  <div className="absolute right-0 top-12 z-50 w-64 rounded-2xl border border-[#EBEBEB] bg-white py-2 shadow-[0_6px_24px_rgba(0,0,0,0.12)]">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setLangModalOpen(true);
                      }}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-[#222222] hover:bg-[#F7F7F7]"
                    >
                      <GlobeIcon className="size-4 shrink-0 text-[#222222]" />
                      <span>Languages &amp; currency</span>
                    </button>
                    <LinkComp
                      href="#help"
                      onClick={() => setMenuOpen(false)}
                      className="flex w-full items-center gap-3 px-4 py-2.5 text-left text-sm text-[#222222] hover:bg-[#F7F7F7]"
                    >
                      <CircleHelpIcon className="size-4 shrink-0 text-[#222222]" />
                      <span>Help Center</span>
                    </LinkComp>

                    <div className="my-2 h-px bg-[#EBEBEB]" />

                    <LinkComp
                      href="#host"
                      onClick={() => setMenuOpen(false)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left hover:bg-[#F7F7F7]"
                    >
                      <div>
                        <div className="text-sm font-semibold text-[#222222]">Become a host</div>
                        <div className="mt-0.5 text-xs leading-snug text-[#717171]">
                          It&apos;s easy to start hosting and earn extra income.
                        </div>
                      </div>
                      <svg viewBox="0 0 36 44" className="size-10 shrink-0" aria-hidden="true">
                        <circle cx="18" cy="10" r="4.5" fill="#78350F" />
                        <path d="M12 20c0-3.3 2.7-5 6-5s6 1.7 6 5v7h-3v11h-2.5V28h-1v10H15V27h-3v-7z" fill="#DC2626" />
                      </svg>
                    </LinkComp>

                    <div className="my-2 h-px bg-[#EBEBEB]" />

                    <LinkComp
                      href="#refer"
                      onClick={() => setMenuOpen(false)}
                      className="block w-full px-4 py-2.5 text-left text-sm text-[#222222] hover:bg-[#F7F7F7]"
                    >
                      Refer a Host
                    </LinkComp>
                    <LinkComp
                      href="#co-host"
                      onClick={() => setMenuOpen(false)}
                      className="block w-full px-4 py-2.5 text-left text-sm text-[#222222] hover:bg-[#F7F7F7]"
                    >
                      Find a co-host
                    </LinkComp>
                    <LinkComp
                      href="#gift-cards"
                      onClick={() => setMenuOpen(false)}
                      className="block w-full px-4 py-2.5 text-left text-sm text-[#222222] hover:bg-[#F7F7F7]"
                    >
                      Gift cards
                    </LinkComp>

                    <div className="my-2 h-px bg-[#EBEBEB]" />

                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setAuthModalOpen(true);
                      }}
                      className="block w-full px-4 py-2.5 text-left text-sm font-medium text-[#222222] hover:bg-[#F7F7F7]"
                    >
                      Log in or sign up
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Collapsing height spacer for the morphing search bar */}
          <div
            aria-hidden="true"
            className={cn(
              "transition-[height] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
              isCompactDesktop ? "h-0" : "h-[90px]",
            )}
          />

          {/* Single Morphing Search Pill (Expands below top bar <-> Shrinks into top bar) */}
          <div className="pointer-events-none absolute inset-x-6 top-0 z-20 flex justify-center md:inset-x-10 lg:inset-x-14">
            <NavigationMenu
              open={activeSegment}
              onOpenChange={(next) => setActiveSegment(next as SearchSegment)}
              openOnHover={false}
              panelClassName="rounded-3xl border border-[#EBEBEB] bg-white ring-0 shadow-[0_12px_32px_rgba(0,0,0,0.15)]"
              aria-label="Search"
              className={cn(
                "pointer-events-auto relative w-full transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                isCompactDesktop ? "mt-4 max-w-[400px]" : "mt-[84px] max-w-[980px]",
              )}
            >
              <div
                className={cn(
                  "relative flex items-center overflow-hidden rounded-full border border-[#DDDDDD] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
                  isCompactDesktop
                    ? "h-12 bg-white pl-3 pr-2 shadow-[0_1px_2px_rgba(0,0,0,0.08),0_4px_12px_rgba(0,0,0,0.05)] hover:shadow-[0_2px_6px_rgba(0,0,0,0.12)]"
                    : cn("h-[66px]", activeSegment ? "bg-[#EBEBEB]" : "bg-white"),
                )}
              >
                {/* Compact inner content */}
                <div
                  aria-hidden={!isCompactDesktop}
                  className={cn(
                    "absolute inset-0 flex items-center pl-3 pr-2 transition-opacity duration-300",
                    isCompactDesktop
                      ? "pointer-events-auto opacity-100 delay-150"
                      : "pointer-events-none opacity-0",
                  )}
                >
                  <button
                    type="button"
                    tabIndex={isCompactDesktop ? 0 : -1}
                    onClick={() => {
                      setForceExpanded(true);
                      setActiveSegment("where");
                    }}
                    className="flex h-full min-w-0 flex-1 items-center gap-1.5 pr-3 text-left"
                  >
                    <span className="inline-flex shrink-0 scale-[0.8] items-center">
                      <CategoryIllustration id={activeTab} />
                    </span>
                    <span className="truncate text-sm font-medium text-[#222222]">
                      {location || "Anywhere"}
                    </span>
                  </button>
                  <span className="h-5 w-px shrink-0 bg-[#DDDDDD]" />
                  <button
                    type="button"
                    tabIndex={isCompactDesktop ? 0 : -1}
                    onClick={() => {
                      setForceExpanded(true);
                      setActiveSegment("when");
                    }}
                    className="h-full min-w-0 flex-1 truncate px-3 text-center text-sm font-medium text-[#222222]"
                  >
                    {whenLabel === "Add dates" ? "Anytime" : whenLabel}
                  </button>
                  <span className="h-5 w-px shrink-0 bg-[#DDDDDD]" />
                  <button
                    type="button"
                    tabIndex={isCompactDesktop ? 0 : -1}
                    onClick={() => {
                      setForceExpanded(true);
                      setActiveSegment("who");
                    }}
                    className="h-full min-w-0 flex-1 truncate px-3 text-center text-sm font-medium text-[#222222]"
                  >
                    {activeTab === "services" ? serviceLabel : guestLabel}
                  </button>
                  <button
                    type="button"
                    aria-label="Search"
                    tabIndex={isCompactDesktop ? 0 : -1}
                    onClick={handleSubmitSearch}
                    className={cn(
                      "grid size-8 shrink-0 place-items-center rounded-full transition-transform hover:scale-105",
                      theme.bg,
                    )}
                  >
                    <SearchIcon className="size-3.5" />
                  </button>
                </div>

                {/* Expanded inner content */}
                <NavigationMenuList
                  bare
                  aria-hidden={isCompactDesktop}
                  activePillClassName="bg-white"
                  hoverPillClassName="bg-[#E0E0E0]/50"
                  className={cn(
                    "relative flex h-full w-full items-center transition-opacity duration-300",
                    isCompactDesktop
                      ? "pointer-events-none opacity-0"
                      : "pointer-events-auto opacity-100 delay-100",
                  )}
                >
                  {/* WHERE */}
                  <NavigationMenuItem value="where" className="h-full min-w-0 flex-1">
                    <NavigationMenuTrigger
                      bare
                      renderAs="div"
                      hideChevron
                      className="relative z-10 flex h-full w-full min-w-0 cursor-pointer flex-col justify-center rounded-full pl-7 pr-9 text-left transition-colors focus:outline-none"
                    >
                      <label
                        htmlFor="airbnb-where-input"
                        className="block cursor-pointer text-xs font-semibold text-[#222222]"
                      >
                        Where
                      </label>
                      <input
                        id="airbnb-where-input"
                        type="text"
                        value={location}
                        onChange={(e) => setLocation(e.target.value)}
                        onFocus={() => setActiveSegment("where")}
                        onClick={(e) => e.stopPropagation()}
                        onKeyDown={(e) => {
                          if (["ArrowLeft", "ArrowRight", "Home", "End"].includes(e.key)) {
                            e.stopPropagation();
                          }
                        }}
                        placeholder={
                          activeTab === "experiences"
                            ? "Search by city or landmark"
                            : "Search destinations"
                        }
                        className="w-full truncate bg-transparent text-sm text-[#222222] placeholder:text-[#717171] focus:outline-none"
                      />
                      {activeSegment === "where" && location.length > 0 && (
                        <button
                          type="button"
                          aria-label="Clear location"
                          onClick={(e) => {
                            e.stopPropagation();
                            setLocation("");
                          }}
                          className="absolute right-3 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full bg-transparent text-[#222222] transition-colors hover:bg-[#EBEBEB]"
                        >
                          <XIcon className="size-3.5" animated={false} />
                        </button>
                      )}
                    </NavigationMenuTrigger>

                    <NavigationMenuContent className="w-[420px] max-w-[calc(100vw-2rem)] p-6">
                      <div className="mb-3 text-xs font-semibold text-[#222222]">
                        Suggested destinations
                      </div>
                      <div className="space-y-1">
                        {SUGGESTED_DESTINATIONS.filter((d) =>
                          !location
                            ? true
                            : d.name.toLowerCase().includes(location.toLowerCase()),
                        ).map((dest) => (
                          <button
                            key={dest.name}
                            type="button"
                            onClick={() => {
                              setLocation(dest.name);
                              setActiveSegment("when");
                            }}
                            className="flex w-full items-center gap-3.5 rounded-xl p-2.5 text-left transition-colors hover:bg-[#F7F7F7]"
                          >
                            <span
                              className={cn(
                                "grid size-12 shrink-0 place-items-center rounded-xl",
                                dest.accent,
                              )}
                            >
                              <MapPinIcon className="size-5" animated={false} />
                            </span>
                            <div>
                              <div className="text-sm font-semibold text-[#222222]">{dest.name}</div>
                              <div className="text-xs text-[#717171]">{dest.subtitle}</div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <li aria-hidden="true" className="flex items-center">
                    <div
                      className={cn(
                        "relative z-10 h-8 w-px shrink-0 bg-[#DDDDDD] transition-opacity duration-200",
                        (activeSegment === "where" || activeSegment === "when") && "opacity-0",
                      )}
                    />
                  </li>

                  {/* WHEN */}
                  <NavigationMenuItem value="when" className="h-full min-w-0 flex-1">
                    <NavigationMenuTrigger
                      bare
                      renderAs="div"
                      hideChevron
                      className="relative z-10 flex h-full w-full min-w-0 cursor-pointer flex-col justify-center rounded-full pl-7 pr-9 text-left transition-colors focus:outline-none"
                    >
                      <div className="text-xs font-semibold text-[#222222]">When</div>
                      <div
                        className={cn(
                          "truncate text-sm",
                          whenLabel !== "Add dates" ? "font-medium text-[#222222]" : "text-[#717171]",
                        )}
                      >
                        {whenLabel}
                      </div>
                      {activeSegment === "when" &&
                        (dateRange.from !== null ||
                          dateRange.to !== null ||
                          (dateMode === "flexible" && flexibleMonths.length > 0)) && (
                          <button
                            type="button"
                            aria-label="Clear dates"
                            onClick={(e) => {
                              e.stopPropagation();
                              setDateRange({ from: null, to: null });
                              setFlexibleMonths([]);
                            }}
                            className="absolute right-3 top-1/2 grid size-6 -translate-y-1/2 place-items-center rounded-full bg-transparent text-[#222222] transition-colors hover:bg-[#EBEBEB]"
                          >
                            <XIcon className="size-3.5" animated={false} />
                          </button>
                        )}
                    </NavigationMenuTrigger>

                    <NavigationMenuContent
                      className={cn(
                        "max-w-[calc(100vw-2rem)]",
                        isServiceOrExp ? "w-[660px] p-7" : "w-[850px] px-8 py-7",
                      )}
                    >
                      {isServiceOrExp ? (
                        <div className="flex flex-col gap-7 sm:flex-row">
                          {/* Left: Today / Tomorrow / This weekend */}
                          <div className="flex w-full shrink-0 flex-col gap-3 sm:w-[215px]">
                            {SERVICE_DATE_PRESETS.map((preset) => {
                              const r = mounted ? preset.range() : { from: null, to: null };
                              const isSelected =
                                !!r.from &&
                                !!r.to &&
                                !!dateRange.from &&
                                !!dateRange.to &&
                                isSameDay(dateRange.from, r.from) &&
                                isSameDay(dateRange.to, r.to);
                              const sub =
                                r.from && r.to && !isSameDay(r.from, r.to)
                                  ? `${formatShortDate(r.from)} – ${
                                      r.from.getMonth() === r.to.getMonth()
                                        ? r.to.getDate()
                                        : formatShortDate(r.to)
                                    }`
                                  : r.from
                                    ? formatShortDate(r.from)
                                    : "";
                              return (
                                <button
                                  key={preset.label}
                                  type="button"
                                  onClick={() =>
                                    setDateRange(isSelected ? { from: null, to: null } : r)
                                  }
                                  className={cn(
                                    "flex h-[106px] shrink-0 flex-col justify-center rounded-2xl border px-5 text-left transition-all duration-150 ease-out active:scale-[0.97]",
                                    isSelected
                                      ? "border-2 border-[#222222] bg-[#F7F7F7]"
                                      : "border-[#DDDDDD] bg-white hover:border-[#222222]",
                                  )}
                                >
                                  <div className="text-sm font-semibold text-[#222222]">
                                    {preset.label}
                                  </div>
                                  <div className="mt-0.5 text-xs text-[#717171]">{sub}</div>
                                </button>
                              );
                            })}
                          </div>

                          {/* Right: Single-month DateRangePicker */}
                          <div className="flex-1">
                            <DateRangePicker
                              inline
                              bare
                              hideHeader
                              months={1}
                              disablePast
                              weekStartsOn={0}
                              value={dateRange}
                              onChange={setDateRange}
                            />
                          </div>
                        </div>
                      ) : (
                        <>
                          {/* Dates / Flexible Switcher with sliding pill */}
                          <div className="mb-7 flex justify-center">
                            <div className="relative inline-grid grid-cols-2 rounded-full bg-[#EBEBEB] p-1">
                              <span
                                aria-hidden="true"
                                className={cn(
                                  "pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                                  dateMode === "flexible" && "translate-x-full",
                                )}
                              />
                              {(["dates", "flexible"] as const).map((mode) => (
                                <button
                                  key={mode}
                                  type="button"
                                  onClick={() => setDateMode(mode)}
                                  className="relative z-10 rounded-full px-8 py-1.5 text-sm font-semibold capitalize text-[#222222]"
                                >
                                  {mode}
                                </button>
                              ))}
                            </div>
                          </div>

                          {dateMode === "dates" ? (
                            <>
                              <DateRangePicker
                                inline
                                bare
                                hideHeader
                                months={2}
                                disablePast
                                weekStartsOn={0}
                                value={dateRange}
                                onChange={setDateRange}
                              />

                              {/* Bottom Tolerance Pills */}
                              <div className="mt-6 flex flex-wrap items-center gap-2">
                                {DATE_TOLERANCES.map((tol) => {
                                  const active = dateTolerance === tol;
                                  return (
                                    <button
                                      key={tol}
                                      type="button"
                                      onClick={() => setDateTolerance(tol)}
                                      className={cn(
                                        "rounded-full border px-3.5 py-1.5 text-xs font-medium text-[#222222] transition-colors",
                                        active
                                          ? "border-[#222222] bg-[#F7F7F7]"
                                          : "border-[#DDDDDD] bg-white hover:border-[#222222]",
                                      )}
                                    >
                                      {tol}
                                    </button>
                                  );
                                })}
                              </div>
                            </>
                          ) : (
                            <div className="space-y-7 pb-2 text-center">
                              <div>
                                <div className="mb-4 text-base font-semibold text-[#222222]">
                                  How long would you like to stay?
                                </div>
                                <div className="flex justify-center gap-2.5">
                                  {FLEXIBLE_DURATIONS.map((dur) => (
                                    <button
                                      key={dur}
                                      type="button"
                                      onClick={() => setFlexibleDuration(dur)}
                                      className={cn(
                                        "rounded-full border px-5 py-2 text-sm font-medium text-[#222222] transition-colors",
                                        flexibleDuration === dur
                                          ? "border-[#222222] bg-[#F7F7F7]"
                                          : "border-[#DDDDDD] bg-white hover:border-[#222222]",
                                      )}
                                    >
                                      {dur}
                                    </button>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <div className="mb-4 text-base font-semibold text-[#222222]">
                                  {flexibleMonths.length === 0
                                    ? "Go anytime"
                                    : `Go in ${flexibleMonths
                                        .map((k) => FLEXIBLE_MONTH_CARDS.find((m) => m.key === k)?.month)
                                        .filter(Boolean)
                                        .join(", ")}`}
                                </div>
                                <FlexibleMonthsCarousel
                                  flexibleMonths={flexibleMonths}
                                  onToggleMonth={(key) =>
                                    setFlexibleMonths((prev) =>
                                      prev.includes(key)
                                        ? prev.filter((k) => k !== key)
                                        : [...prev, key],
                                    )
                                  }
                                />
                              </div>
                            </div>
                          )}
                        </>
                      )}
                    </NavigationMenuContent>
                  </NavigationMenuItem>

                  <li aria-hidden="true" className="flex items-center">
                    <div
                      className={cn(
                        "relative z-10 h-8 w-px shrink-0 bg-[#DDDDDD] transition-opacity duration-200",
                        (activeSegment === "when" || activeSegment === "who") && "opacity-0",
                      )}
                    />
                  </li>

                  {/* WHO / TYPE OF SERVICE + SEARCH BUTTON */}
                  <NavigationMenuItem value="who" className="h-full min-w-0 flex-1">
                    <NavigationMenuTrigger
                      bare
                      renderAs="div"
                      hideChevron
                      className="relative z-10 flex h-full w-full min-w-0 cursor-pointer items-center justify-between rounded-full pl-7 pr-2 text-left transition-colors focus:outline-none"
                    >
                      <div className="min-w-0 flex-1 pr-2">
                        <div className="whitespace-nowrap text-xs font-semibold text-[#222222]">
                          {activeTab === "services" ? "Type of service" : "Who"}
                        </div>
                        <div
                          className={cn(
                            "truncate text-sm",
                            activeTab === "services"
                              ? selectedServices.length > 0
                                ? "font-medium text-[#222222]"
                                : "text-[#717171]"
                              : totalGuests > 0
                                ? "font-medium text-[#222222]"
                                : "text-[#717171]",
                          )}
                        >
                          {activeTab === "services" ? serviceLabel : guestLabel}
                        </div>
                      </div>

                      {activeSegment === "who" &&
                        (activeTab === "services"
                          ? selectedServices.length > 0
                          : totalGuests > 0 || guests.infants > 0 || guests.pets > 0) && (
                          <button
                            type="button"
                            aria-label={
                              activeTab === "services" ? "Clear services" : "Clear guests"
                            }
                            onClick={(e) => {
                              e.stopPropagation();
                              if (activeTab === "services") {
                                setSelectedServices([]);
                              } else {
                                setGuests({ adults: 0, children: 0, infants: 0, pets: 0 });
                              }
                            }}
                            className="mr-2.5 grid size-6 shrink-0 place-items-center rounded-full bg-transparent text-[#222222] transition-colors hover:bg-[#EBEBEB]"
                          >
                            <XIcon className="size-3.5" animated={false} />
                          </button>
                        )}

                      <button
                        type="button"
                        aria-label="Search"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSubmitSearch();
                        }}
                        className={cn(
                          "flex h-12 shrink-0 items-center justify-center gap-2 rounded-full transition-all duration-200",
                          theme.bg,
                          activeSegment ? "px-5" : "w-12",
                        )}
                      >
                        <SearchIcon className="size-[18px]" />
                        {activeSegment && (
                          <span className="text-sm font-semibold tracking-tight">Search</span>
                        )}
                      </button>
                    </NavigationMenuTrigger>

                    <NavigationMenuContent
                      className={cn(
                        "max-w-[calc(100vw-2rem)]",
                        activeTab === "services" ? "w-[490px] p-8" : "w-[400px] p-6",
                      )}
                    >
                      {activeTab === "services" ? (
                        <div className="flex flex-wrap gap-3">
                          {SERVICE_TYPES.map((service) => {
                            const active = selectedServices.includes(service);
                            return (
                              <button
                                key={service}
                                type="button"
                                onClick={() =>
                                  setSelectedServices((prev) =>
                                    prev.includes(service)
                                      ? prev.filter((s) => s !== service)
                                      : [...prev, service],
                                  )
                                }
                                className={cn(
                                  "inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-sm font-medium transition-colors",
                                  active
                                    ? "border-2 border-[#222222] bg-[#F7F7F7] font-semibold text-[#222222]"
                                    : "border-[#DDDDDD] text-[#222222] hover:border-[#222222]",
                                )}
                              >
                                <ServiceChipIcon name={service} />
                                <span>{service}</span>
                              </button>
                            );
                          })}
                        </div>
                      ) : (
                        <>
                          {(
                            [
                              { key: "adults", title: "Adults", desc: "Ages 13 or above", underline: false },
                              { key: "children", title: "Children", desc: "Ages 2 – 12", underline: false },
                              { key: "infants", title: "Infants", desc: "Under 2", underline: false },
                              {
                                key: "pets",
                                title: "Pets",
                                desc: "Bringing a service animal?",
                                underline: true,
                              },
                            ] as const
                          ).map((row, idx) => (
                            <div
                              key={row.key}
                              className={cn(
                                "flex items-center justify-between py-4",
                                idx !== 3 && "border-b border-[#EBEBEB]",
                              )}
                            >
                              <div>
                                <div className="text-sm font-semibold text-[#222222]">{row.title}</div>
                                <div
                                  className={cn(
                                    "text-xs text-[#717171]",
                                    row.underline && "underline",
                                  )}
                                >
                                  {row.desc}
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <button
                                  type="button"
                                  aria-label={`Decrease ${row.title}`}
                                  disabled={guests[row.key] === 0}
                                  onClick={() => updateGuest(row.key, -1)}
                                  className="grid size-8 place-items-center rounded-full border border-[#DDDDDD] bg-[#F7F7F7] text-[#717171] transition-colors hover:border-[#222222] hover:text-[#222222] disabled:cursor-not-allowed disabled:opacity-40"
                                >
                                  <MinusIcon className="size-3.5" animated={false} />
                                </button>
                                <span className="w-5 text-center text-sm font-medium text-[#222222]">
                                  {guests[row.key]}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Increase ${row.title}`}
                                  onClick={() => updateGuest(row.key, 1)}
                                  className="grid size-8 place-items-center rounded-full border border-[#DDDDDD] bg-[#F7F7F7] text-[#222222] transition-colors hover:border-[#222222]"
                                >
                                  <PlusIcon className="size-3.5" animated={false} />
                                </button>
                              </div>
                            </div>
                          ))}
                        </>
                      )}
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                </NavigationMenuList>
              </div>
            </NavigationMenu>
          </div>
        </div>

        {/* MOBILE HEADER (< md) */}
        <div className="px-4 pb-3 pt-3 md:hidden">
          <button
            type="button"
            onClick={() => setMobileSearchOpen(true)}
            className="flex h-[54px] w-full items-center justify-center gap-2.5 rounded-full border border-[#EBEBEB] bg-white px-5 shadow-[0_3px_12px_rgba(0,0,0,0.08)]"
          >
            <SearchIcon className="size-4 shrink-0 text-[#222222]" animated={false} />
            <span className="truncate text-[15px] font-medium text-[#222222]">
              {location || "Start your search"}
            </span>
          </button>

          {/* Mobile 5-Tab Pill Strip */}
          {!hideMobileCategories && (
            <nav
              aria-label="Mobile categories"
              className="-mx-4 mt-3.5 flex flex-row flex-nowrap items-center gap-2.5 [overflow-x:auto] px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {CATEGORY_TABS.map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "inline-flex h-10 shrink-0 items-center gap-2 rounded-full border bg-white px-4 text-sm transition-all",
                      active
                        ? "border-[#222222]/15 font-semibold text-[#222222] shadow-[inset_0_2px_4px_rgba(0,0,0,0.08),0_1px_2px_rgba(0,0,0,0.06)]"
                        : "border-[#EBEBEB] font-medium text-[#222222] shadow-[0_2px_6px_rgba(0,0,0,0.06)]",
                    )}
                  >
                    <span className="inline-flex shrink-0 scale-[0.75] items-center">
                      <CategoryIllustration id={tab.id} />
                    </span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </header>
      {!nonSticky && (
        <div
          aria-hidden="true"
          className={cn(
            "hidden shrink-0 md:block",
            alwaysCompact ? "h-[81px]" : "h-[171px]",
          )}
        />
      )}

      {/* MOBILE WISHLISTS & LOG IN VIEWS (< md) */}
      {!mobileSearchOpen && mobileNavTab === "wishlists" && (
        <div
          style={style}
          className="roamio-animate-sheet-up fixed inset-x-0 bottom-16 top-0 z-40 overflow-y-auto bg-white px-6 pt-12 md:hidden"
        >
          <h1 className="text-[32px] font-bold tracking-tight text-[#222222]">Wishlists</h1>
          <h2 className="mt-8 text-xl font-semibold text-[#222222]">
            Log in to view your wishlists
          </h2>
          <p className="mt-2 max-w-[280px] text-sm leading-relaxed text-[#717171]">
            You can create, view, or edit wishlists once you&apos;ve logged in.
          </p>
          <button
            type="button"
            onClick={() => setMobileNavTab("login")}
            className={cn(
              "mt-6 rounded-xl px-6 py-3 text-sm font-semibold transition-opacity hover:opacity-95",
              theme.bg,
            )}
          >
            Log in
          </button>
        </div>
      )}

      {!mobileSearchOpen && mobileNavTab === "login" && (
        <div
          style={style}
          className="roamio-animate-sheet-up fixed inset-x-0 bottom-16 top-0 z-40 overflow-y-auto bg-white px-6 pt-14 md:hidden"
        >
          <div className="mx-auto max-w-[400px]">
            <div className="flex flex-col items-center">
              <RoamioMark className={cn("size-10", theme.text)} />
              <h2 className="mt-4 text-2xl font-semibold tracking-tight text-[#222222]">
                Log in or sign up
              </h2>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                setMobileNavTab("explore");
              }}
              className="mt-7 space-y-4"
            >
              <input
                type="text"
                value={authInput}
                onChange={(e) => setAuthInput(e.target.value)}
                placeholder="Phone number or email"
                className="w-full rounded-xl border border-[#B0B0B0] px-4 py-3.5 text-sm text-[#222222] placeholder:text-[#717171] focus:border-[#222222] focus:outline-none"
              />
              <button
                type="submit"
                className={cn(
                  "w-full rounded-xl py-3.5 text-sm font-semibold transition-opacity hover:opacity-95",
                  theme.bg,
                )}
              >
                Continue
              </button>
            </form>

            <div className="my-5 flex items-center gap-3">
              <div className="h-px flex-1 bg-[#EBEBEB]" />
              <span className="text-xs text-[#717171]">or</span>
              <div className="h-px flex-1 bg-[#EBEBEB]" />
            </div>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                aria-label="Continue with Google"
                onClick={() => setMobileNavTab("explore")}
                className="grid h-12 w-14 place-items-center rounded-xl border border-[#DDDDDD] hover:bg-[#F7F7F7]"
              >
                <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
                  />
                  <path
                    fill="#34A853"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
                  />
                </svg>
              </button>
              <button
                type="button"
                aria-label="Continue with Apple"
                onClick={() => setMobileNavTab("explore")}
                className="grid h-12 w-14 place-items-center rounded-xl border border-[#DDDDDD] text-[#222222] hover:bg-[#F7F7F7]"
              >
                <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                  <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MOBILE BOTTOM NAVIGATION BAR (< md) */}
      {!mobileSearchOpen && !hideMobileBottomNav && (
        <nav
          aria-label="Mobile bottom navigation"
          style={style}
          className="fixed inset-x-0 bottom-0 z-50 flex h-16 items-center justify-around border-t border-[#EBEBEB] bg-white/95 px-6 backdrop-blur-md md:hidden"
        >
          <button
            type="button"
            onClick={() => {
              setMobileNavTab("explore");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className={cn(
              "flex flex-col items-center gap-1 transition-colors",
              mobileNavTab === "explore"
                ? theme.text
                : "text-[#717171] hover:text-[#222222]",
            )}
          >
            <Search className="size-6 stroke-[2]" />
            <span className="text-[11px] font-semibold">Explore</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileNavTab("wishlists")}
            className={cn(
              "flex flex-col items-center gap-1 transition-colors",
              mobileNavTab === "wishlists"
                ? theme.text
                : "text-[#717171] hover:text-[#222222]",
            )}
          >
            <Heart className="size-6 stroke-[1.75]" />
            <span
              className={cn(
                "text-[11px]",
                mobileNavTab === "wishlists" ? "font-semibold" : "font-medium",
              )}
            >
              Wishlists
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileNavTab("login")}
            className={cn(
              "flex flex-col items-center gap-1 transition-colors",
              mobileNavTab === "login"
                ? theme.text
                : "text-[#717171] hover:text-[#222222]",
            )}
          >
            <CircleUserRound className="size-6 stroke-[1.75]" />
            <span
              className={cn(
                "text-[11px]",
                mobileNavTab === "login" ? "font-semibold" : "font-medium",
              )}
            >
              Log in
            </span>
          </button>
        </nav>
      )}

      {/* LOG IN OR SIGN UP MODAL */}
      <AuthModal isOpen={authModalOpen} onClose={() => setAuthModalOpen(false)} color={color} />

      {/* LANGUAGES & CURRENCY MODAL */}
      <span ref={modalAnchorRef} aria-hidden="true" className="pointer-events-none fixed size-0 overflow-hidden opacity-0" />
      <Modal
        isOpen={langModalOpen}
        onClose={() => setLangModalOpen(false)}
        variant="custom"
        ariaLabel="Languages and currency"
        hideCloseButton
        triggerRef={modalAnchorRef}
        contentClassName="max-w-[440px] rounded-3xl bg-white p-6 shadow-[0_20px_50px_rgba(0,0,0,0.25)] ring-0"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-[#222222]">Languages &amp; currency</h2>
          <button
            type="button"
            aria-label="Close"
            onClick={() => setLangModalOpen(false)}
            className="grid size-8 place-items-center rounded-full text-[#222222] hover:bg-[#F7F7F7]"
          >
            <XIcon className="size-4" animated={false} />
          </button>
        </div>
        <div className="space-y-1.5">
          {LANGUAGES.map((item) => {
            const selected =
              selectedLang.language === item.language && selectedLang.region === item.region;
            return (
              <button
                key={`${item.language}-${item.region}`}
                type="button"
                onClick={() => {
                  setSelectedLang(item);
                  setLangModalOpen(false);
                }}
                className={cn(
                  "flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-colors",
                  selected
                    ? "border-[#222222] bg-[#F7F7F7] font-semibold"
                    : "border-transparent hover:bg-[#F7F7F7]",
                )}
              >
                <div>
                  <div className="text-[#222222]">{item.language}</div>
                  <div className="text-xs text-[#717171]">{item.region}</div>
                </div>
                <span className="text-xs font-medium text-[#717171]">{item.currency}</span>
              </button>
            );
          })}
        </div>
      </Modal>

      {/* FULL-SCREEN MOBILE SEARCH SHEET */}
      {mobileSearchOpen && (
        <div style={style} className="fixed inset-0 z-50 flex flex-col bg-[#F7F7F7] md:hidden">
          <div className="flex flex-row items-center justify-between gap-2 px-4 pb-2 pt-3">
            <div className="flex min-w-0 flex-1 flex-row flex-nowrap items-center justify-around gap-2 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:justify-center sm:gap-6">
              {CATEGORY_TABS.filter((t) => t.id !== "all").map((t) => {
                const active = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveTab(t.id)}
                    className={cn(
                      "relative flex shrink-0 flex-col items-center gap-0.5 whitespace-nowrap pb-2 text-xs font-semibold transition-colors",
                      active ? "text-[#222222]" : "text-[#717171]",
                    )}
                  >
                    <span className="inline-flex scale-[0.85] items-center">
                      <CategoryIllustration id={t.id} />
                    </span>
                    <span>{t.label}</span>
                    {active && (
                      <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#222222]" />
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              aria-label="Close search"
              onClick={() => {
                setMobileWhereFocused(false);
                setMobileSearchOpen(false);
              }}
              className="grid size-9 shrink-0 place-items-center rounded-full border border-[#EBEBEB] bg-white text-[#222222] shadow-[0_2px_8px_rgba(0,0,0,0.08)]"
            >
              <XIcon className="size-4" animated={false} />
            </button>
          </div>

          <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-4 pb-3 pt-1">
            {/* Step 1: Where */}
            {mobileStep === "where" ? (
              <div className="flex min-h-0 flex-1 flex-col rounded-3xl bg-white p-5 shadow-[0_6px_24px_rgba(0,0,0,0.08)]">
                <h2 className="shrink-0 text-[22px] font-bold tracking-tight text-[#222222]">
                  Where?
                </h2>
                <button
                  type="button"
                  onClick={() => setMobileWhereFocused(true)}
                  className="mt-3.5 flex w-full shrink-0 items-center gap-3 rounded-xl border border-[#717171] px-4 py-3 text-left"
                >
                  <SearchIcon className="size-4 shrink-0 text-[#222222]" animated={false} />
                  <span
                    className={cn(
                      "w-full truncate text-sm",
                      location ? "font-medium text-[#222222]" : "text-[#717171]",
                    )}
                  >
                    {location || "Search destinations"}
                  </span>
                </button>
                <div className="mt-4 shrink-0 text-xs font-medium text-[#222222]">
                  Suggested destinations
                </div>
                <div
                  ref={mobileWhereListRef}
                  className="mt-2 min-h-0 flex-1 space-y-1.5 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
                >
                  {SUGGESTED_DESTINATIONS.filter((d) =>
                    !location ? true : d.name.toLowerCase().includes(location.toLowerCase()),
                  ).map((d) => (
                    <button
                      key={d.name}
                      type="button"
                      onClick={() => {
                        setLocation(d.name);
                        setMobileStep("when");
                      }}
                      className="flex w-full items-center gap-3.5 rounded-xl p-2 text-left hover:bg-[#F7F7F7]"
                    >
                      <span
                        className={cn(
                          "grid size-12 shrink-0 place-items-center rounded-xl",
                          d.accent,
                        )}
                      >
                        <MapPinIcon className="size-5" animated={false} />
                      </span>
                      <div className="min-w-0">
                        <div className="truncate text-sm font-semibold text-[#222222]">
                          {d.name}
                        </div>
                        <div className="truncate text-xs text-[#717171]">{d.subtitle}</div>
                      </div>
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  aria-label="Scroll down destinations"
                  onClick={() =>
                    mobileWhereListRef.current?.scrollBy({
                      top: 180,
                      behavior: "smooth",
                    })
                  }
                  className="-mx-5 mt-2 flex shrink-0 items-center justify-center border-t border-[#EBEBEB] pt-2.5 text-[#717171] hover:text-[#222222]"
                >
                  <ChevronDown className="size-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setMobileStep("where")}
                className="flex w-full shrink-0 items-center justify-between rounded-2xl bg-white px-5 py-4 text-left shadow-[0_2px_10px_rgba(0,0,0,0.06)]"
              >
                <span className="text-sm font-medium text-[#717171]">Where</span>
                <span className="text-sm font-semibold text-[#222222]">
                  {location || "I'm flexible"}
                </span>
              </button>
            )}

            {/* Step 2: When */}
            {mobileStep === "when" ? (
              <div className="flex min-h-0 flex-1 flex-col rounded-3xl bg-white p-5 shadow-[0_6px_24px_rgba(0,0,0,0.08)]">
                <h2 className="shrink-0 text-[22px] font-bold tracking-tight text-[#222222]">
                  When?
                </h2>

                {isServiceOrExp ? (
                  <div className="mt-4 flex min-h-0 flex-1 flex-col gap-5">
                    <div className="grid shrink-0 grid-cols-3 gap-2.5">
                      {SERVICE_DATE_PRESETS.map((preset) => {
                        const r = mounted ? preset.range() : { from: null, to: null };
                        const isSelected =
                          !!r.from &&
                          !!r.to &&
                          !!dateRange.from &&
                          !!dateRange.to &&
                          isSameDay(dateRange.from, r.from) &&
                          isSameDay(dateRange.to, r.to);
                        const sub =
                          r.from && r.to && !isSameDay(r.from, r.to)
                            ? `${formatShortDate(r.from)} – ${
                                r.from.getMonth() === r.to.getMonth()
                                  ? r.to.getDate()
                                  : formatShortDate(r.to)
                              }`
                            : r.from
                              ? formatShortDate(r.from)
                              : "";
                        return (
                          <button
                            key={preset.label}
                            type="button"
                            onClick={() =>
                              setDateRange(isSelected ? { from: null, to: null } : r)
                            }
                            className={cn(
                              "flex flex-col items-start justify-center rounded-2xl border px-3 py-3 text-left transition-all duration-150 active:scale-[0.97]",
                              isSelected
                                ? "border-2 border-[#222222] bg-[#F7F7F7]"
                                : "border-[#DDDDDD] bg-white",
                            )}
                          >
                            <div className="text-xs font-semibold text-[#222222]">
                              {preset.label}
                            </div>
                            <div className="mt-0.5 text-[11px] text-[#717171]">{sub}</div>
                          </button>
                        );
                      })}
                    </div>

                    <div className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                      <DateRangePicker
                        inline
                        bare
                        hideHeader
                        months={4}
                        vertical
                        disablePast
                        weekStartsOn={0}
                        value={dateRange}
                        onChange={setDateRange}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="mt-4 flex min-h-0 flex-1 flex-col gap-4">
                    <div className="relative grid w-full shrink-0 grid-cols-2 rounded-full bg-[#EBEBEB] p-1">
                      <span
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-full bg-white shadow-xs transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
                          dateMode === "flexible" && "translate-x-full",
                        )}
                      />
                      {(["dates", "flexible"] as const).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setDateMode(mode)}
                          className="relative z-10 rounded-full py-2 text-center text-xs font-semibold capitalize text-[#222222]"
                        >
                          {mode}
                        </button>
                      ))}
                    </div>

                    {dateMode === "dates" ? (
                      <div className="flex min-h-0 flex-1 flex-col">
                        <div className="min-h-0 flex-1 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                          <DateRangePicker
                            inline
                            bare
                            hideHeader
                            months={4}
                            vertical
                            disablePast
                            weekStartsOn={0}
                            value={dateRange}
                            onChange={setDateRange}
                          />
                        </div>
                        <div className="-mx-5 mt-2 shrink-0 border-t border-[#EBEBEB] px-5 pt-3">
                          <div className="flex items-center gap-2 [overflow-x:auto] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {DATE_TOLERANCES.map((tol) => {
                              const active = dateTolerance === tol;
                              return (
                                <button
                                  key={tol}
                                  type="button"
                                  onClick={() => setDateTolerance(tol)}
                                  className={cn(
                                    "shrink-0 rounded-full border px-4 py-2 text-xs font-medium text-[#222222] transition-colors",
                                    active
                                      ? "border-[#222222] bg-[#F7F7F7]"
                                      : "border-[#DDDDDD] bg-white hover:border-[#222222]",
                                  )}
                                >
                                  {tol}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    ) : (
                      <div className="min-h-0 flex-1 space-y-5 overflow-y-auto pt-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                        <div className="h-px bg-[#EBEBEB]" />

                        <div>
                          <div className="mb-3 text-sm font-semibold text-[#222222]">
                            How long would you like to stay?
                          </div>
                          <div className="flex flex-wrap gap-2.5">
                            {FLEXIBLE_DURATIONS.map((dur) => (
                              <button
                                key={dur}
                                type="button"
                                onClick={() => setFlexibleDuration(dur)}
                                className={cn(
                                  "rounded-full border px-4 py-2 text-xs font-medium text-[#222222] transition-colors",
                                  flexibleDuration === dur
                                    ? "border-[#222222] bg-[#F7F7F7]"
                                    : "border-[#DDDDDD] bg-white",
                                )}
                              >
                                {dur}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="h-px bg-[#EBEBEB]" />

                        <div>
                          <div className="mb-3 text-sm font-semibold text-[#222222]">
                            {flexibleMonths.length === 0
                              ? "Go anytime"
                              : `Go in ${flexibleMonths
                                  .map((k) => FLEXIBLE_MONTH_CARDS.find((m) => m.key === k)?.month)
                                  .filter(Boolean)
                                  .join(", ")}`}
                          </div>
                          <div className="-mx-1 flex gap-2.5 [overflow-x:auto] px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                            {FLEXIBLE_MONTH_CARDS.map((m) => {
                              const selected =
                                dateMode === "flexible" && flexibleMonths.includes(m.key);
                              return (
                                <button
                                  key={m.key}
                                  type="button"
                                  onClick={() =>
                                    setFlexibleMonths((prev) =>
                                      prev.includes(m.key)
                                        ? prev.filter((k) => k !== m.key)
                                        : [...prev, m.key],
                                    )
                                  }
                                  className={cn(
                                    "flex w-[108px] shrink-0 flex-col items-center justify-center rounded-2xl border px-3 py-4 text-center transition-colors",
                                    selected
                                      ? "border-2 border-[#222222] bg-[#F7F7F7]"
                                      : "border-[#DDDDDD] bg-white",
                                  )}
                                >
                                  <CalendarIcon
                                    className="mb-2 size-6 text-[#484848]"
                                    animated={false}
                                  />
                                  <span className="text-xs font-semibold text-[#222222]">
                                    {m.month}
                                  </span>
                                  <span className="mt-0.5 text-[11px] text-[#717171]">
                                    {m.year}
                                  </span>
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setMobileStep("when")}
                className="flex w-full shrink-0 items-center justify-between rounded-2xl bg-white px-5 py-4 text-left shadow-[0_2px_10px_rgba(0,0,0,0.06)]"
              >
                <span className="text-sm font-medium text-[#717171]">When</span>
                <span className="text-sm font-semibold text-[#222222]">{whenLabel}</span>
              </button>
            )}

            {/* Step 3: Who / Type of service */}
            {mobileStep === "who" ? (
              <div className="flex min-h-0 flex-1 flex-col rounded-3xl bg-white p-5 shadow-[0_6px_24px_rgba(0,0,0,0.08)]">
                <h2 className="shrink-0 text-[22px] font-bold tracking-tight text-[#222222]">
                  {activeTab === "services" ? "What service?" : "Who's coming?"}
                </h2>

                {activeTab === "services" ? (
                  <div className="mt-4 flex min-h-0 flex-1 flex-wrap content-start gap-2.5 overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {SERVICE_TYPES.map((service) => {
                      const active = selectedServices.includes(service);
                      return (
                        <button
                          key={service}
                          type="button"
                          onClick={() =>
                            setSelectedServices((prev) =>
                              prev.includes(service)
                                ? prev.filter((s) => s !== service)
                                : [...prev, service],
                            )
                          }
                          className={cn(
                            "inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors",
                            active
                              ? "border-2 border-[#222222] bg-[#F7F7F7] font-semibold text-[#222222]"
                              : "border-[#DDDDDD] text-[#222222]",
                          )}
                        >
                          <ServiceChipIcon name={service} />
                          <span>{service}</span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="mt-2 min-h-0 flex-1 divide-y divide-[#EBEBEB] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                    {(
                      [
                        { key: "adults", title: "Adults", desc: "Ages 13 or above" },
                        { key: "children", title: "Children", desc: "Ages 2–12" },
                        { key: "infants", title: "Infants", desc: "Under 2" },
                        { key: "pets", title: "Pets", desc: "Bringing a service animal?" },
                      ] as const
                    ).map((r) => (
                      <div key={r.key} className="flex items-center justify-between py-3.5">
                        <div>
                          <div className="text-sm font-semibold text-[#222222]">{r.title}</div>
                          <div className="text-xs text-[#717171]">{r.desc}</div>
                        </div>
                        <div className="flex items-center gap-3">
                          <button
                            type="button"
                            disabled={guests[r.key] === 0}
                            onClick={() => updateGuest(r.key, -1)}
                            className="grid size-8 place-items-center rounded-full border border-[#B0B0B0] disabled:opacity-35"
                          >
                            <MinusIcon className="size-3.5" animated={false} />
                          </button>
                          <span className="w-4 text-center text-sm font-medium">
                            {guests[r.key]}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateGuest(r.key, 1)}
                            className="grid size-8 place-items-center rounded-full border border-[#B0B0B0]"
                          >
                            <PlusIcon className="size-3.5" animated={false} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setMobileStep("who")}
                className="flex w-full shrink-0 items-center justify-between rounded-2xl bg-white px-5 py-4 text-left shadow-[0_2px_10px_rgba(0,0,0,0.06)]"
              >
                <span className="text-sm font-medium text-[#717171]">
                  {activeTab === "services" ? "Type of service" : "Who"}
                </span>
                <span className="text-sm font-semibold text-[#222222]">
                  {activeTab === "services" ? serviceLabel : guestLabel}
                </span>
              </button>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-[#EBEBEB] bg-white px-5 py-3.5">
            {mobileStep === "when" ? (
              <>
                <button
                  type="button"
                  onClick={() => setMobileStep("who")}
                  className="text-sm font-semibold text-[#222222]"
                >
                  Skip
                </button>
                <button
                  type="button"
                  onClick={() => setMobileStep("who")}
                  className="rounded-xl bg-[#222222] px-6 py-2.5 text-sm font-semibold text-white"
                >
                  Next
                </button>
              </>
            ) : (
              <>
                <button
                  type="button"
                  onClick={() => {
                    setLocation("");
                    setDateRange({ from: null, to: null });
                    setDateMode("dates");
                    setSelectedServices([]);
                    setGuests({ adults: 0, children: 0, infants: 0, pets: 0 });
                  }}
                  className="text-sm font-semibold text-[#222222] underline"
                >
                  Clear all
                </button>
                <button
                  type="button"
                  onClick={handleSubmitSearch}
                  className={cn("flex items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold", theme.bg)}
                >
                  <SearchIcon className="size-4" animated={false} />
                  <span>Search</span>
                </button>
              </>
            )}
          </div>

          {/* BOTTOM-UP DESTINATION SEARCH SHEET */}
          {mobileWhereFocused && (
            <div className="roamio-animate-sheet-up fixed inset-x-0 bottom-0 top-3 z-[60] flex flex-col rounded-t-3xl bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.16)]">
              <div className="border-b border-[#EBEBEB] px-4 pb-3.5 pt-4">
                <div className="flex items-center gap-3 rounded-xl border border-[#717171] px-3.5 py-3">
                  <button
                    type="button"
                    aria-label="Back"
                    onClick={() => setMobileWhereFocused(false)}
                    className="grid size-6 shrink-0 place-items-center rounded-full text-[#222222] hover:bg-[#F7F7F7]"
                  >
                    <ArrowLeft className="size-4" />
                  </button>
                  <input
                    type="text"
                    autoFocus
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Search destinations"
                    className="w-full text-sm text-[#222222] placeholder:text-[#717171] focus:outline-none"
                  />
                  {location.length > 0 && (
                    <button
                      type="button"
                      aria-label="Clear destination"
                      onClick={() => setLocation("")}
                      className="grid size-6 shrink-0 place-items-center rounded-full text-[#222222] hover:bg-[#F7F7F7]"
                    >
                      <XIcon className="size-3.5" animated={false} />
                    </button>
                  )}
                </div>
              </div>

              <div className="flex-1 space-y-1.5 overflow-y-auto px-4 py-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {SUGGESTED_DESTINATIONS.filter((d) =>
                  !location ? true : d.name.toLowerCase().includes(location.toLowerCase()),
                ).map((d) => (
                  <button
                    key={d.name}
                    type="button"
                    onClick={() => {
                      setLocation(d.name);
                      setMobileWhereFocused(false);
                      setMobileStep("when");
                    }}
                    className="flex w-full items-center gap-3.5 rounded-xl p-2 text-left hover:bg-[#F7F7F7]"
                  >
                    <span
                      className={cn(
                        "grid size-12 shrink-0 place-items-center rounded-xl",
                        d.accent,
                      )}
                    >
                      <MapPinIcon className="size-5" animated={false} />
                    </span>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[#222222]">{d.name}</div>
                      <div className="truncate text-xs text-[#717171]">{d.subtitle}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </>
  );
}

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onComplete?: (contact: string) => void;
  color?: "primary" | "indigo" | "rose" | "emerald" | "zinc" | (string & {});
}

export function AuthModal({ isOpen, onClose, onComplete, color = "primary" }: AuthModalProps) {
  const { theme, style } = getThemeStyles(color);
  const [authInput, setAuthInput] = useState("");
  const anchorRef = useRef<HTMLSpanElement>(null);

  const finish = () => {
    onComplete?.(authInput);
    onClose();
  };

  return (
    <>
      <span ref={anchorRef} aria-hidden="true" className="pointer-events-none fixed size-0 overflow-hidden opacity-0" />
      <Modal
        isOpen={isOpen}
        onClose={onClose}
        variant="custom"
        ariaLabel="Log in or sign up"
        hideCloseButton
        triggerRef={anchorRef}
        contentClassName="max-w-[440px] rounded-3xl bg-white px-7 py-7 shadow-[0_20px_50px_rgba(0,0,0,0.25)] ring-0"
      >
      <button
        type="button"
        aria-label="Close"
        onClick={onClose}
        className="absolute -right-3 -top-3 grid size-8 place-items-center rounded-full text-[#222222] transition-colors hover:bg-[#F7F7F7]"
      >
        <XIcon className="size-4" animated={false} />
      </button>

      <div style={style}>
        <div className="flex flex-col items-center">
          <RoamioMark className={cn("size-9", theme.text)} />
          <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#222222]">
            Log in or sign up
          </h2>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            finish();
          }}
          className="mt-6 space-y-4"
        >
          <input
            type="text"
            value={authInput}
            onChange={(e) => setAuthInput(e.target.value)}
            placeholder="Phone number or email"
            className="w-full rounded-xl border border-[#B0B0B0] px-4 py-3.5 text-sm text-[#222222] placeholder:text-[#717171] focus:border-[#222222] focus:outline-none"
          />
          <button
            type="submit"
            className={cn(
              "w-full rounded-xl py-3.5 text-sm font-semibold transition-opacity hover:opacity-95",
              theme.bg,
            )}
          >
            Continue
          </button>
        </form>
      </div>

      <div className="my-5 flex items-center gap-3">
        <div className="h-px flex-1 bg-[#EBEBEB]" />
        <span className="text-xs text-[#717171]">or</span>
        <div className="h-px flex-1 bg-[#EBEBEB]" />
      </div>

      <div className="flex items-center justify-center gap-3">
        <button
          type="button"
          aria-label="Continue with Google"
          onClick={finish}
          className="grid h-12 w-14 place-items-center rounded-xl border border-[#DDDDDD] hover:bg-[#F7F7F7]"
        >
          <svg viewBox="0 0 24 24" className="size-5" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
            />
          </svg>
        </button>
        <button
          type="button"
          aria-label="Continue with Apple"
          onClick={finish}
          className="grid h-12 w-14 place-items-center rounded-xl border border-[#DDDDDD] text-[#222222] hover:bg-[#F7F7F7]"
        >
          <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
            <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
          </svg>
        </button>
      </div>
      </Modal>
    </>
  );
}

export default NavbarRoamioBlock;
