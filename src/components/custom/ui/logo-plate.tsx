import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const hueOf = (text: string) =>
  [...text].reduce((sum, ch) => (sum * 31 + ch.charCodeAt(0)) % 360, 7);

const initialsOf = (text: string) =>
  text
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase())
    .join("");

/**
 * A round plate for a brand logo: an image URL or any node you pass, or the
 * title's initials on a colour that stays the same for the same title.
 * Size it with `className` (`size-10`).
 */
export function LogoPlate({
  title,
  logo,
  className,
}: {
  title: string;
  logo?: string | ReactNode;
  className?: string;
}) {
  const base = "grid shrink-0 place-items-center overflow-hidden rounded-full";
  if (logo === undefined || logo === null) {
    return (
      <span
        aria-hidden
        className={cn(base, "text-[0.7rem] font-semibold text-white sm:text-xs", className)}
        style={{ background: `oklch(0.62 0.15 ${hueOf(title)})` }}
      >
        {initialsOf(title)}
      </span>
    );
  }
  return (
    <span aria-hidden className={cn(base, "bg-card dark:bg-[#F7F7F6]", className)}>
      {typeof logo === "string" ? (
        <img src={logo} alt="" draggable={false} loading="lazy" className="size-1/2 object-contain" />
      ) : (
        logo
      )}
    </span>
  );
}
