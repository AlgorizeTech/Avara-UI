"use client";

import DesignsToolkitBlock, {
  ROADMAP_TOOLKIT_ITEMS,
} from "@/components/custom/blocks/DesignsToolkitBlock";

/** The first three stops of the pathway, then the "design partner" note it ends on. */
const FIRST_THREE = ROADMAP_TOOLKIT_ITEMS.slice(0, 3);

/**
 * The Designs Toolkit catalog card's scene: the winding roadmap with three of
 * its cards and the closing "your all in one design partner" note. All six
 * cards would shrink the text past reading inside a card.
 */
export default function DesignsToolkitRoadmapScene() {
  return (
    <div className="w-full p-4">
      <DesignsToolkitBlock
        variant="roadmap"
        items={FIRST_THREE}
        showLines
        showDashedLine
        interactive={false}
      />
    </div>
  );
}
