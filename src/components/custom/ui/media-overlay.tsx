/**
 * Title and subtitle laid over the frame, following the convention YouTube set.
 *
 * Before anything has played the copy sits at the FOOT of the frame and stays
 * there: nothing is happening yet, so it is free to introduce the video, and a
 * viewer should not have to hover to find out what they are about to watch.
 * Its bottom padding keeps it clear of the control bar, so the gradient reaches
 * the bottom edge but the text stops above the scrubber.
 *
 * Once playback has started that is no longer true — the picture is the point,
 * and a permanent caption is in the way. So the copy moves to the TOP of the
 * frame and only appears on hover, where it overlaps nothing that matters and
 * stays available for anyone who wants to check what they are watching. Shared by the video player items.
 *
 * `pointer-events-none` keeps every click going through to the player in both
 * positions.
 */
export function MediaOverlay({
  title,
  subtitle,
  hasPlayed,
}: {
  title?: string;
  subtitle?: string;
  /** Whether the viewer has started watching. Drives the whole treatment. */
  hasPlayed?: boolean;
}) {
  if (!title && !subtitle) return null;

  const copy = (
    <>
      {title && (
        <h3 className="line-clamp-1 text-base font-semibold tracking-tight text-white drop-shadow-sm sm:text-xl md:text-2xl">
          {title}
        </h3>
      )}
      {subtitle && (
        <p className="mt-0.5 line-clamp-1 text-[11px] text-zinc-300 sm:text-xs md:text-sm">
          {subtitle}
        </p>
      )}
    </>
  );

  if (hasPlayed) {
    return (
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-black/85 via-black/40 to-transparent px-4 pt-4 pb-16 opacity-0 transition-opacity duration-300 group-hover/frame:opacity-100 group-focus-within/frame:opacity-100 sm:px-6 sm:pt-5 sm:pb-20">
        {copy}
      </div>
    );
  }

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent px-4 pt-16 pb-14 transition-opacity duration-300 sm:px-6 sm:pt-24 sm:pb-16">
      {copy}
    </div>
  );
}
