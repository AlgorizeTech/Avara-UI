"use client";

/**
 * @deprecated Error is now five separate registry items, one per design:
 * error-terminal, error-modern-radar, error-service-pipeline,
 * error-quantum-glitch and error-prismatic-glass. This file keeps
 * `ErrorSection` and its `variant` values (including the five old aliases)
 * working for one release by rendering the matching item. Import from the
 * per-design files in new code.
 */
import { ErrorModernRadar, type ErrorModernRadarProps } from "./ErrorModernRadarBlock";
import { ErrorPrismaticGlass, type ErrorPrismaticGlassProps } from "./ErrorPrismaticGlassBlock";
import { ErrorQuantumGlitch, type ErrorQuantumGlitchProps } from "./ErrorQuantumGlitchBlock";
import { ErrorServicePipeline, type ErrorServicePipelineProps } from "./ErrorServicePipelineBlock";
import { ErrorTerminal, type ErrorTerminalProps } from "./ErrorTerminalBlock";

export type { ServiceStatusItem } from "@/components/custom/ui/error-kit";
export { ErrorModernRadar, type ErrorModernRadarProps } from "./ErrorModernRadarBlock";
export { ErrorPrismaticGlass, type ErrorPrismaticGlassProps } from "./ErrorPrismaticGlassBlock";
export { ErrorQuantumGlitch, type ErrorQuantumGlitchProps } from "./ErrorQuantumGlitchBlock";
export { ErrorServicePipeline, type ErrorServicePipelineProps } from "./ErrorServicePipelineBlock";
export { ErrorTerminal, type ErrorTerminalProps } from "./ErrorTerminalBlock";

export type ErrorVariant =
  | "terminal"
  | "modern-animated"
  | "cosmic-pulse"
  | "service-pipeline"
  | "pipeline"
  | "quantum-glitch"
  | "quantum-hud"
  | "prismatic-glass"
  | "prismatic"
  | "aurora-prism";

export type ErrorSectionProps = ErrorTerminalProps &
  ErrorModernRadarProps &
  ErrorServicePipelineProps &
  ErrorQuantumGlitchProps &
  ErrorPrismaticGlassProps & {
    /**
     * @deprecated Import the design you want instead:
     * "terminal" (ErrorTerminal), "modern-animated" / "cosmic-pulse" (ErrorModernRadar),
     * "service-pipeline" / "pipeline" (ErrorServicePipeline),
     * "quantum-glitch" / "quantum-hud" (ErrorQuantumGlitch),
     * "prismatic-glass" / "prismatic" / "aurora-prism" (ErrorPrismaticGlass).
     * Defaults to "terminal".
     */
    variant?: ErrorVariant;
  };

export function ErrorSection({ variant = "terminal", ...props }: ErrorSectionProps) {
  switch (variant) {
    case "modern-animated":
    case "cosmic-pulse": {
      // The orbital radar has no error-code badge, so the old prop is dropped here.
      const { errorCode: _ignored, ...rest } = props;
      void _ignored;
      return <ErrorModernRadar {...rest} />;
    }
    case "service-pipeline":
    case "pipeline":
      return <ErrorServicePipeline {...props} />;
    case "quantum-glitch":
    case "quantum-hud":
      return <ErrorQuantumGlitch {...props} />;
    case "prismatic-glass":
    case "prismatic":
    case "aurora-prism":
      return <ErrorPrismaticGlass {...props} />;
    default:
      return <ErrorTerminal {...props} />;
  }
}

export default ErrorSection;
