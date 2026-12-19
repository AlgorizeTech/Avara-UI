"use client";

import { useTheme } from "next-themes";
import {
  LogisticsDashboard,
  type LogisticsDashboardData,
  type LogisticsLabels,
} from "@/components/custom/blocks/LogisticsDashboardBlock";
import {
  CompactSidebar,
  CompactSidebarFooter,
  CompactSidebarProvider,
  CompactSidebarTrigger,
  type CompactSidebarGroup,
} from "@/components/custom/blocks/SidebarCompactBlock";
import {
  BellIcon,
  BoxIcon,
  ChevronsRightIcon,
  GiftIcon,
  GlobeIcon,
  HomeIcon,
  MailIcon,
  MessageCircleIcon,
  RouteIcon,
  SearchIcon,
  SettingsIcon,
  TruckIcon,
} from "@/components/custom/ui/animated-icons";

// SAMPLE DATA: replace with the response of your API. Nothing below is read by the component itself.
const SIDEBAR_GROUPS: CompactSidebarGroup[] = [
  {
    id: "main",
    items: [
      { id: "dashboard", label: "Dashboard", icon: <HomeIcon /> },
      { id: "orders", label: "Orders", icon: <TruckIcon /> },
      { id: "shipments", label: "Shipments", icon: <RouteIcon /> },
      { id: "map", label: "Map Overview", icon: <GlobeIcon /> },
      { id: "messages", label: "Messages", icon: <MailIcon />, badge: "2" },
      { id: "settings", label: "Settings", icon: <SettingsIcon /> },
    ],
  },
];

const LABELS: LogisticsLabels = {
  createOrder: "Create new order",
  loading: "Loading",
  viewMore: "View more",
  receiver: "Receiver",
  callReceiver: "Call",
  departure: "Departure",
  arrival: "Arrival",
  completed: "Completed",
  deliveries: "Deliveries",
  emptyDeliveries: "No deliveries yet",
  routeProgress: "Route progress",
  speedRings: "Speed",
  vehiclePrevious: "Previous vehicle",
  vehicleNext: "Next vehicle",
  zoomIn: "Zoom in",
  zoomOut: "Zoom out",
  fullscreen: "Full screen",
  dialog: {
    title: "Create new order",
    description: "Add the receiver and the route. The order is queued for dispatch.",
    receiver: "Receiver",
    receiverPlaceholder: "Full name",
    origin: "From",
    destination: "To",
    weight: "Weight (lbs)",
    cancel: "Cancel",
    action: "Create order",
  },
};

// A neutral stand-in for the vehicle illustration. Pass your own image URL as `imageSrc`.
const VEHICLE_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 170"><ellipse cx="140" cy="150" rx="112" ry="9" fill="#000" opacity=".08"/><rect x="118" y="38" width="130" height="86" rx="16" fill="#d9d9de"/><rect x="118" y="38" width="130" height="14" rx="7" fill="#c4c4cb"/><path d="M14 124V82c0-26 22-46 52-46s52 20 52 46v42z" fill="#ececf0"/><path d="M30 80c0-18 16-32 36-32s36 14 36 32z" fill="#3a3a44"/><rect x="14" y="100" width="104" height="24" rx="8" fill="#c9c9d1"/><circle cx="58" cy="128" r="20" fill="#4a4a55"/><circle cx="58" cy="128" r="8" fill="#a3a3ad"/><circle cx="200" cy="128" r="20" fill="#4a4a55"/><circle cx="200" cy="128" r="8" fill="#a3a3ad"/></svg>`,
)}`;

const DATA: LogisticsDashboardData = {
  greeting: { title: "Welcome back, Jordan!", subtitle: "You have 1 new delivered parcels." },
  topActions: [
    { id: "notifications", label: "Notifications", icon: <BellIcon /> },
    { id: "search", label: "Search", icon: <SearchIcon /> },
    { id: "chat", label: "Chat", icon: <MessageCircleIcon /> },
  ],
  stats: [
    {
      id: "orders",
      label: "This month order",
      icon: <GiftIcon />,
      value: 132,
      change: 25,
      series: {
        type: "bars",
        values: [8, 24, 18, 30, 40],
        labels: ["Jun", "Jul", "Aug", "Sep", "Oct"],
        ariaLabel: "Orders per month",
      },
    },
    {
      id: "weight",
      label: "Average weight",
      icon: <BoxIcon />,
      value: 32,
      unit: "lbs",
      change: -12,
      series: {
        type: "range",
        values: [[10, 24], [8, 28], [6, 20], [14, 30], [18, 36], [16, 40]],
        labels: ["04", "05", "06", "07", "08", "09"],
        ariaLabel: "Weight range per day",
      },
    },
    {
      id: "distance",
      label: "Average distance",
      icon: <ChevronsRightIcon />,
      value: 872,
      unit: "mi",
      series: {
        type: "dots",
        values: [3, 6, 4, 8, 5, 10],
        labels: ["04", "05", "06", "07", "08", "09"],
        ariaLabel: "Distance per day",
      },
    },
  ],
  package: {
    title: "Package Details",
    subtitle: ["Electronics", "In progress"],
    measures: [
      { id: "weight", label: "Weight", value: 28, unit: "lbs" },
      { id: "width", label: "Width", value: 10.2, unit: "in" },
      { id: "length", label: "Length", value: 8.5, unit: "in" },
    ],
    receiver: {
      name: "Marco Reyes",
      phone: "+1 800 456 2456",
      image:
        "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-3775534-1790145143488.jpg",
    },
  },
  order: {
    title: "Order Info",
    id: "LGX4523",
    origin: { code: "NYC", at: "2026-06-08T14:33:00" },
    destination: { code: "PHI", at: "2026-06-08T16:13:00" },
    icon: <TruckIcon animated={false} strokeWidth={1.4} />,
    progress: 0.6,
    progressLabel: "1 : 40",
    steps: [
      { id: "receipt", label: "Receipt", at: "2026-06-08T10:07:00" },
      { id: "preparation", label: "Preparation", at: "2026-06-08T13:18:00" },
      { id: "dispatch", label: "Dispatch", at: "2026-06-08T14:33:00" },
      { id: "receiving", label: "Receiving", at: "2026-06-08T16:13:00" },
    ],
    activeStep: 2,
    deliveries: [
      { id: "d1", label: "Parcel 1 of 3", detail: "Newark, NJ", at: "2026-06-08T15:05:00" },
      { id: "d2", label: "Parcel 2 of 3", detail: "Trenton, NJ", at: "2026-06-08T15:40:00" },
      { id: "d3", label: "Parcel 3 of 3", detail: "Philadelphia, PA", at: "2026-06-08T16:13:00" },
    ],
  },
  speed: {
    title: "Speed Statistic",
    value: 65,
    average: 58,
    max: 120,
    unit: "miles / hour",
    currentLabel: "Current Speed",
    averageLabel: "Average Speed",
  },
  map: {
    title: "Map Overview",
    center: [-74.596, 40.359],
    zoom: 6.67,
    markers: [
      { id: "nyc", label: "NYC", lngLat: [-74.006, 40.7128], kind: "origin" },
      { id: "phi", label: "PHI", lngLat: [-75.166, 39.9443], kind: "destination" },
    ],
    done: [
      [-74.4755, 40.3559], [-74.4134, 40.4191], [-74.3167, 40.5346], [-74.1648, 40.6552], [-74.0612, 40.7023], [-74.006, 40.7128],
    ],
    remaining: [
      [-75.166, 39.9443], [-74.9934, 40.0342], [-74.8898, 40.1187], [-74.8208, 40.1187], [-74.7448, 40.0818], [-74.5998, 40.1715], [-74.517, 40.2454], [-74.4755, 40.3559],
    ],
    distance: { travelled: 44.7, total: 93.9, unit: "mi" },
  },
  vehicle: {
    title: "Wheeled Robot Trailer",
    model: "WRT-67 Max",
    specs: [
      { id: "payload", label: "Payload", value: "568 lbs" },
      { id: "volume", label: "Load Volume", value: "70 243 in³" },
      { id: "length", label: "Load Length", value: "24 in" },
      { id: "width", label: "Load Width", value: "12 in" },
    ],
    imageSrc: VEHICLE_IMAGE,
    imageAlt: "Wheeled robot trailer",
  },
};

export default function DashboardLogisticsDemo() {
  const { resolvedTheme, setTheme } = useTheme();
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-7xl">
        <CompactSidebarProvider className="overflow-hidden rounded-[1.4rem] bg-card shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)]">
          <CompactSidebar
            groups={SIDEBAR_GROUPS}
            defaultActiveId="orders"
            labels={{
              navigation: "Main navigation",
              collapse: "Collapse sidebar",
              expand: "Expand sidebar",
              openMenu: "Open menu",
              menuTitle: "Menu",
            }}
            brand={{
              name: "Cargoly",
              logo: <span aria-hidden className="size-[18px] rounded-full border-[5px] border-primary" />,
            }}
            footer={({ collapsed }) => (
              <CompactSidebarFooter
                collapsed={collapsed}
                user={{
                  name: "Jordan Lee",
                  caption: "Austin, TX",
                  image:
                    "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg",
                  online: true,
                }}
                labels={{ light: "Light", dark: "Dark", theme: "Theme" }}
                theme={resolvedTheme === "dark" ? "dark" : "light"}
                onThemeChange={setTheme}
              />
            )}
          />
          <LogisticsDashboard
            data={DATA}
            labels={LABELS}
            locale="en-US"
            leading={<CompactSidebarTrigger label="Open menu" />}
          />
        </CompactSidebarProvider>
      </div>
    </div>
  );
}
