"use client";

import ProfileHeader from "./verify-badge-examples/profile";
import BadgeSizes from "./verify-badge-examples/sizes";
import VerifiedLabels from "./verify-badge-examples/labels";
import VerificationTiers from "./verify-badge-examples/tiers";
import CommentThread from "./verify-badge-examples/comments";

/**
 * Each docs example shows one of the files in ./verify-badge-examples, and its
 * Usage tab is that same file. Edit the example there, not here, so the preview
 * and the code a reader copies cannot drift apart.
 */
const EXAMPLES = {
  profile: ProfileHeader,
  sizes: BadgeSizes,
  labels: VerifiedLabels,
  tiers: VerificationTiers,
  comments: CommentThread,
} as const;

export default function VerifyBadgeDemo({
  example = "profile",
}: {
  example?: keyof typeof EXAMPLES;
}) {
  const Example = EXAMPLES[example] ?? ProfileHeader;
  return <Example />;
}
