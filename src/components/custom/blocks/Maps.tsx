"use client";

import CoverageMap from "./CoverageMapBlock";
import DispatchMap from "./DispatchMapBlock";
import HeatMap from "./HeatMapBlock";
import IncidentMap from "./IncidentMapBlock";
import PropertyMap from "./PropertyMapBlock";
import RouteMap from "./RouteMapBlock";
import StoreLocator from "./StoreLocatorBlock";
import type { LngLat, MapAccent } from "@/components/custom/ui/map-kit";

export type MapsVariant =
  | "route-planner"
  | "property-listings"
  | "live-tracking"
  | "store-locator"
  | "fleet-dispatch"
  | "coverage-zones"
  | "heatmap"
  | "incident-monitor";

export type MapsColor = MapAccent;

export interface MapsProps {
  variant?: MapsVariant;
  color?: MapsColor;
  center?: LngLat;
  zoom?: number;
  height?: number | string;
  className?: string;
  lightStyleUrl?: string;
  darkStyleUrl?: string;
}

/**
 * @deprecated Replaced by one component per map: StoreLocator, PropertyMap, RouteMap,
 * DispatchMap, CoverageMap, HeatMap and IncidentMap. This wrapper maps the old
 * `variant` values onto them and will be removed in a later release.
 */
export default function Maps({ variant = "route-planner", ...props }: MapsProps) {
  switch (variant) {
    case "route-planner":
      return <RouteMap {...props} />;
    case "live-tracking":
      return <RouteMap live {...props} />;
    case "property-listings":
      return <PropertyMap {...props} />;
    case "store-locator":
      return <StoreLocator {...props} />;
    case "fleet-dispatch":
      return <DispatchMap {...props} />;
    case "coverage-zones":
      return <CoverageMap {...props} />;
    case "heatmap":
      return <HeatMap {...props} />;
    case "incident-monitor":
      return <IncidentMap {...props} />;
  }
}
