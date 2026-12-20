"use client";

import { SnapshotFooterRoot, type FooterSnapshotProps } from "@/components/custom/ui/footer-snapshot-kit";

export type { FooterSnapshotProps, SnapshotFooterContent, SnapshotCardData, SnapshotPhoto } from "@/components/custom/ui/footer-snapshot-kit";

/** Modern studio footer with sunken interactive cards and a say-hi sticker that lifts out on hover. */
export function FooterSnapshot(props: FooterSnapshotProps) {
  return <SnapshotFooterRoot {...props} isModernStack={false} />;
}
