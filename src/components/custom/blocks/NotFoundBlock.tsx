"use client";

/**
 * @deprecated Not Found is now six separate registry items, one per design:
 * not-found-hyperspace, not-found-animated-beam, not-found-quantum-hologram,
 * not-found-kinetic-wireframe, not-found-aurora-glass and
 * not-found-component-wall. This file keeps `NotFoundSection` and its twelve
 * `variant` values (including the six aliases) working for one release by
 * rendering the matching item. Import from the per-design files in new code.
 */
import { AnimatedBeamNotFoundSection } from "./NotFoundAnimatedBeamBlock";
import { AuroraGlassNotFoundSection } from "./NotFoundAuroraGlassBlock";
import { ComponentWallNotFoundSection } from "./NotFoundComponentWallBlock";
import { HyperspaceNotFoundSection } from "./NotFoundHyperspaceBlock";
import { KineticWireframeNotFoundSection } from "./NotFoundKineticWireframeBlock";
import { QuantumHologramNotFoundSection } from "./NotFoundQuantumHologramBlock";
import type {
  NotFoundBaseProps,
  NotFoundShortcutProps,
} from "@/components/custom/ui/not-found-types";

export type {
  NotFoundAction,
  ShortcutItem,
} from "@/components/custom/ui/not-found-types";
export {
  AnimatedBeamNotFoundSection,
  type AnimatedBeamNotFoundSectionProps,
} from "./NotFoundAnimatedBeamBlock";
export {
  AuroraGlassNotFoundSection,
  type AuroraGlassNotFoundSectionProps,
} from "./NotFoundAuroraGlassBlock";
export {
  ComponentWallNotFoundSection,
  type ComponentWallNotFoundSectionProps,
} from "./NotFoundComponentWallBlock";
export {
  HyperspaceNotFoundSection,
  type HyperspaceNotFoundSectionProps,
} from "./NotFoundHyperspaceBlock";
export {
  KineticWireframeNotFoundSection,
  KineticWireframeNotFoundSection as SpatialPortalNotFoundSection,
  type KineticWireframeNotFoundSectionProps,
} from "./NotFoundKineticWireframeBlock";
export {
  QuantumHologramNotFoundSection,
  type QuantumHologramNotFoundSectionProps,
} from "./NotFoundQuantumHologramBlock";

export type NotFoundVariant =
  | "hyperspace"
  | "animated-beam-border"
  | "quantum-hologram"
  | "spatial-portal"
  | "kinetic-wireframe"
  | "infinite-horizon"
  | "dimensional-portal"
  | "portal"
  | "aurora-glass"
  | "component-wall"
  | "mosaic-wall"
  | "card-wall";

export interface NotFoundSectionProps extends NotFoundBaseProps, NotFoundShortcutProps {
  /**
   * @deprecated Import the design you want instead:
   * "hyperspace" (HyperspaceNotFoundSection), "animated-beam-border" (AnimatedBeamNotFoundSection),
   * "quantum-hologram" (QuantumHologramNotFoundSection), "kinetic-wireframe" / "spatial-portal" /
   * "infinite-horizon" / "dimensional-portal" / "portal" (KineticWireframeNotFoundSection),
   * "aurora-glass" (AuroraGlassNotFoundSection), "component-wall" / "mosaic-wall" / "card-wall"
   * (ComponentWallNotFoundSection). Defaults to "hyperspace".
   */
  variant?: NotFoundVariant;
}

export function NotFoundSection({ variant = "hyperspace", ...props }: NotFoundSectionProps) {
  switch (variant) {
    case "component-wall":
    case "mosaic-wall":
    case "card-wall": {
      // The wall is decoration only: it reads no copy props.
      const {
        code: _code,
        badge: _badge,
        description: _description,
        primaryAction: _primary,
        secondaryAction: _secondary,
        shortcutsTitle: _shortcutsTitle,
        shortcuts: _shortcuts,
        showShortcuts: _showShortcuts,
        ...rest
      } = props;
      void [_code, _badge, _description, _primary, _secondary, _shortcutsTitle, _shortcuts, _showShortcuts];
      return <ComponentWallNotFoundSection {...rest} />;
    }
    case "aurora-glass":
    case "kinetic-wireframe":
    case "spatial-portal":
    case "infinite-horizon":
    case "dimensional-portal":
    case "portal": {
      // These two designs have no shortcuts card.
      const {
        shortcutsTitle: _shortcutsTitle,
        shortcuts: _shortcuts,
        showShortcuts: _showShortcuts,
        ...rest
      } = props;
      void [_shortcutsTitle, _shortcuts, _showShortcuts];
      return variant === "aurora-glass" ? (
        <AuroraGlassNotFoundSection {...rest} />
      ) : (
        <KineticWireframeNotFoundSection {...rest} />
      );
    }
    case "animated-beam-border":
      return <AnimatedBeamNotFoundSection {...props} />;
    case "quantum-hologram":
      return <QuantumHologramNotFoundSection {...props} />;
    default:
      return <HyperspaceNotFoundSection {...props} />;
  }
}

export default NotFoundSection;
