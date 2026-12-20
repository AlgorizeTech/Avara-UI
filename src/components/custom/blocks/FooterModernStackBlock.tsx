"use client";

import { SnapshotFooterRoot, type FooterSnapshotProps } from "@/components/custom/ui/footer-snapshot-kit";

export type { SnapshotFooterContent, SnapshotCardData } from "@/components/custom/ui/footer-snapshot-kit";

export type FooterModernStackProps = FooterSnapshotProps;

/** Studio footer with multi-coloured cards and spring hover physics, in the style of a scroll stack. */
export function FooterModernStack(props: FooterModernStackProps) {
  return <SnapshotFooterRoot {...props} isModernStack />;
}
