"use client";

import { FooterQuantumParticleBeam } from "@/components/custom/blocks/FooterQuantumParticleBeamBlock";
import { accentStyle } from "@/lib/accent";

export default function FooterQuantumParticleBeamDemo({
  color,
  ...props
}: React.ComponentProps<typeof FooterQuantumParticleBeam>) {
  return (
    <div
      style={accentStyle(color)}
      className="w-full flex items-center justify-center transition-colors"
    >
      <FooterQuantumParticleBeam color={color} {...props} />
    </div>
  );
}
