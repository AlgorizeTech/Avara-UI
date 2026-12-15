"use client";

import {
  useState,
  type CSSProperties,
} from "react";
import {
  hslToHsva,
  toHex,
  round2,
  formatColor,
  parseColor,
  sameColor,
  useDisclosure,
  useColor,
  useRecents,
  Cell,
  CHECKER,
  Shell,
  ColorArea,
  TrackSlider,
  HueSlider,
  EyeDropperButton,
  ColorField,
  Swatch,
  GroupLabel,
  type ColorFormat,
  type ColorPickerProps,
  type ColorPickerVariant,
  type Hsva,
} from "@/components/custom/ui/color-math";
import { GradientPicker } from "@/components/custom/gradient-picker";

export type { ColorFormat, ColorPickerProps, ColorPickerVariant } from "@/components/custom/ui/color-math";
export { Cell, Shell } from "@/components/custom/ui/color-math";

// ==========================================
// 6. VARIANT: STUDIO
// ==========================================

const DEFAULT_SWATCHES = ["#ef4444", "#f97316", "#eab308", "#22c55e", "#06b6d4", "#3b82f6", "#8b5cf6", "#ec4899"];

function StudioPicker({
  value,
  defaultValue = "#8b5cf6",
  onChange,
  format = "hex",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  label = "Color",
  swatches = DEFAULT_SWATCHES,
  showAlpha = true,
  showEyeDropper = true,
  className,
}: ColorPickerProps) {
  const [color, setColor] = useColor(value, defaultValue, format, onChange);
  const [view, setView] = useState<ColorFormat>(format);
  const [recents, remember] = useRecents();
  const [open, setOpen] = useDisclosure(openProp, defaultOpen, (next) => {
    if (!next) remember(color);
    onOpenChange?.(next);
  });
  const swatchColors = swatches.map(parseColor).filter((c): c is Hsva => c !== null);
  const alphaTrack: CSSProperties = {
    background: `linear-gradient(to right, transparent, ${toHex({ ...color, a: 1 })}), ${CHECKER.background}`,
  };

  return (
    <Shell open={open} setOpen={setOpen} label={label} note={formatColor(color, view)} fill={formatColor(color, "rgb")} className={className}>
      <Cell row={0}>
        <ColorArea color={color} onChange={setColor} className="h-32" />
      </Cell>
      <div className="flex items-center gap-3 px-1">
        {showEyeDropper && <EyeDropperButton row={1} onPick={(c) => setColor({ ...c, a: color.a })} />}
        <Cell row={1} col={1} x className="flex min-w-0 flex-1 flex-col gap-3 py-0.5">
          <HueSlider color={color} onChange={setColor} />
          {showAlpha && (
            <TrackSlider
              label="Opacity"
              value={color.a}
              max={1}
              onChange={(a) => setColor({ ...color, a: round2(a) })}
              track={alphaTrack}
              thumb={formatColor(color, "rgb")}
            />
          )}
        </Cell>
      </div>
      <ColorField color={color} view={view} onView={setView} onChange={setColor} row={2} />
      <div>
        <GroupLabel row={3}>Presets</GroupLabel>
        <div className="grid grid-cols-8 gap-2 px-1">
          {swatchColors.map((c, i) => (
            <Swatch
              key={i}
              color={c}
              selected={sameColor(c, color)}
              onSelect={() => setColor({ ...c, a: color.a })}
              row={3}
              col={i}
              step={25}
            />
          ))}
        </div>
        {recents.length > 0 && (
          <div className="mt-2.5">
            <GroupLabel row={4}>Recent · {recents.length}</GroupLabel>
            <div className="grid grid-cols-8 gap-2 px-1">
              {recents.map((c, i) => (
                <Swatch
                  key={toHex(c)}
                  color={c}
                  selected={sameColor(c, color)}
                  onSelect={() => setColor(c)}
                  row={4}
                  col={i}
                  step={25}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </Shell>
  );
}

// ==========================================
// 7. VARIANT: PALETTE
// ==========================================
// Eight hue families by five tones, plus a neutral column. Built from HSL so the
// grid reads as one family, then handed to the same `Swatch` the other variants use.

const FAMILY_HUES = [2, 24, 44, 142, 174, 214, 262, 330];
const TONE_LIGHTNESS = [0.88, 0.74, 0.6, 0.46, 0.32];
const NEUTRALS = [0.96, 0.78, 0.58, 0.36, 0.16];

/** Row-major: one row per tone, the neutral last in each row. */
const PALETTE: Hsva[] = TONE_LIGHTNESS.flatMap((l, row) => [
  ...FAMILY_HUES.map((h) => hslToHsva(h, 0.74, l)),
  hslToHsva(240, 0.04, NEUTRALS[row]),
]);

function PalettePicker({
  value,
  defaultValue = "#3b82f6",
  onChange,
  format = "hex",
  open: openProp,
  defaultOpen = false,
  onOpenChange,
  label = "Palette",
  showEyeDropper = true,
  className,
}: ColorPickerProps) {
  const [color, setColor] = useColor(value, defaultValue, format, onChange);
  const [view, setView] = useState<ColorFormat>(format);
  const [open, setOpen] = useDisclosure(openProp, defaultOpen, onOpenChange);

  return (
    <Shell open={open} setOpen={setOpen} label={label} note={formatColor(color, view)} fill={formatColor(color, "rgb")} className={className}>
      <div>
        <GroupLabel row={0}>Tones</GroupLabel>
        <div className="grid grid-cols-9 gap-1.5 px-1">
          {PALETTE.map((c, i) => (
            <Swatch key={i} color={c} selected={sameColor(c, color)} onSelect={() => setColor(c)} row={0} col={i} step={10} />
          ))}
        </div>
      </div>
      <ColorField
        color={color}
        view={view}
        onView={setView}
        onChange={setColor}
        row={1}
        leading={showEyeDropper ? <EyeDropperButton row={1} onPick={setColor} /> : undefined}
      />
    </Shell>
  );
}

// ==========================================
// 9. EXPORT
// ==========================================

export function ColorPicker({ variant = "studio", ...props }: ColorPickerProps) {
  if (variant === "palette") return <PalettePicker {...props} />;
  if (variant === "gradient") return <GradientPicker {...props} />;
  return <StudioPicker {...props} />;
}
