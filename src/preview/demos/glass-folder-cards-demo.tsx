"use client";

import { GlassFolderCards } from "@/components/custom/blocks/GlassFolderCardsBlock";

// Each folder below is its own example on the docs page. Hover one to lean its
// glass toward you, click it to open it.

// #region notes
function FieldNotes() {
  return (
    <div className="flex justify-center px-6 pb-10 pt-4">
      <GlassFolderCards
        label="Field Notes"
        art="verdant"
        seed={7}
        files={[
          { name: "Trail map", meta: "24 pins", art: "glacier" },
          { name: "Sketchbook", meta: "18 pages", art: "verdant" },
          { name: "Packing list.txt", meta: "TXT · 3 KB" },
        ]}
      />
    </div>
  );
}
// #endregion notes

// #region receipts
function Receipts() {
  return (
    <div className="flex justify-center px-6 pb-10 pt-4">
      <GlassFolderCards
        label="Receipts"
        art="none"
        action="more"
        labelPlacement="top-left"
        files={[
          { name: "Studio rent", meta: "PDF · 210 KB" },
          { name: "Film stock", meta: "9 invoices", art: "dusk" },
          { name: "Travel — Oslo", meta: "PDF · 1.4 MB" },
          { name: "Insurance.pdf", meta: "PDF · 460 KB" },
        ]}
        menu={[{ label: "Rename" }, { label: "Share…" }, { label: "Move to Trash", danger: true }]}
      />
    </div>
  );
}
// #endregion receipts

// #region night
function NightShoots() {
  return (
    <div className="flex justify-center px-6 pb-10 pt-4">
      <GlassFolderCards
        label="Night Shoots"
        meta="Fri 4 Sep"
        tone="dark"
        art="dusk"
        seed={5}
        action="none"
        labelPlacement="top-right"
        files={[
          { name: "Neon alley", meta: "72 frames", art: "ember" },
          { name: "Shot list", meta: "TXT · 6 KB" },
          { name: "Grade v2", meta: "DRX · 22 MB", art: "aurora" },
        ]}
      />
    </div>
  );
}
// #endregion night

export default function GlassFolderCardsDemo({
  example = "notes",
}: {
  example?: "notes" | "receipts" | "night";
}) {
  if (example === "receipts") return <Receipts />;
  if (example === "night") return <NightShoots />;
  return <FieldNotes />;
}
