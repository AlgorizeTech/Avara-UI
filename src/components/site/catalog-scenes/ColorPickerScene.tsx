"use client";

import { useEffect, useState } from "react";

import { ColorPicker } from "@/components/custom/color-picker";

/**
 * The Color Picker catalog card's scene: the studio picker closed for a beat,
 * then blurring open on its own so the card shows the panel, not a lone pill.
 * Card-only; lives with the catalog, not the registry.
 */
export default function ColorPickerScene() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const id = setTimeout(() => setOpen(true), 700);
    return () => clearTimeout(id);
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-sm justify-center p-4">
      <ColorPicker variant="studio" open={open} onOpenChange={setOpen} />
    </div>
  );
}
