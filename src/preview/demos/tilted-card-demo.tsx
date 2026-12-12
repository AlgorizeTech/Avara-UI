"use client";

import AccessKeyCard from "./tilted-card-examples/access-key";
import GlassBankCard from "./tilted-card-examples/glass-card";
import EventTicket from "./tilted-card-examples/event-ticket";
import DepthProductCard from "./tilted-card-examples/depth-product";

export type TiltedCardFace = "depth-product" | "access-key" | "glass-card" | "event-ticket";

/**
 * Each docs example shows one of the files in ./tilted-card-examples, and its
 * Usage tab is that same file. Edit the example there, not here, so the
 * preview and the code a reader copies cannot drift apart.
 */
const FACES: Record<TiltedCardFace, React.ComponentType> = {
  "access-key": AccessKeyCard,
  "glass-card": GlassBankCard,
  "event-ticket": EventTicket,
  "depth-product": DepthProductCard,
};

export default function TiltedCardDemo({ face = "depth-product" }: { face?: TiltedCardFace }) {
  const Face = FACES[face] ?? DepthProductCard;
  return <Face />;
}
