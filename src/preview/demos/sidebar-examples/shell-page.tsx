import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const BAR = "block rounded-full bg-foreground/10";
const COLUMNS = [38, 62, 48, 80, 56, 92, 70, 44, 66, 84, 52, 74];

/**
 * The page that sits beside every sidebar example: a header, four figure tiles, a
 * chart and a list, all as grey blocks so only the sidebar draws the eye. It is
 * stand-in content. Replace it with your own page.
 */
export function SidebarShellPage({ leading, className }: { leading?: ReactNode; className?: string }) {
  return (
    <div className={cn("min-w-0 flex-1 p-4 @3xl/shell:p-6", className)}>
      <div className="flex items-center gap-3">
        {leading}
        <div className="flex min-w-0 flex-1 flex-col gap-2">
          <span className={cn(BAR, "h-3 w-36 bg-foreground/20")} />
          <span className={cn(BAR, "h-2 w-56 max-w-full")} />
        </div>
        <span className="hidden h-9 w-48 rounded-full bg-card @4xl/shell:block" />
        <span className="size-9 shrink-0 rounded-full bg-card" />
      </div>

      <div className="mt-5 grid grid-cols-2 gap-3 @4xl/shell:grid-cols-4">
        {["w-16", "w-20", "w-14", "w-24"].map((width, index) => (
          <div key={index} className="rounded-xl bg-card p-4">
            <div className="flex items-center justify-between">
              <span className={cn(BAR, "h-2 w-14")} />
              <span className={cn("size-6 rounded-full", index === 0 ? "bg-primary/15" : "bg-foreground/[0.06]")} />
            </div>
            <span className={cn(BAR, "mt-4 h-4 bg-foreground/20", width)} />
            <span className={cn(BAR, "mt-3 h-1.5 w-10", index === 0 && "bg-primary/30")} />
          </div>
        ))}
      </div>

      <div className="mt-3 grid gap-3 @4xl/shell:grid-cols-3">
        <div className="rounded-xl bg-card p-4 @4xl/shell:col-span-2">
          <div className="flex items-center justify-between">
            <span className={cn(BAR, "h-2.5 w-28 bg-foreground/20")} />
            <span className={cn(BAR, "h-6 w-20")} />
          </div>
          <div className="mt-5 flex h-44 items-end gap-2" aria-hidden>
            {COLUMNS.map((height, index) => (
              <span
                key={index}
                className={cn("flex-1 rounded-t-md", index === 5 ? "bg-primary" : "bg-primary/15")}
                style={{ height: `${height}%` }}
              />
            ))}
          </div>
        </div>
        <div className="rounded-xl bg-card p-4">
          <span className={cn(BAR, "h-2.5 w-24 bg-foreground/20")} />
          <div className="mt-4 flex flex-col gap-4">
            {[0, 1, 2, 3].map((row) => (
              <div key={row} className="flex items-center gap-3">
                <span className="size-8 shrink-0 rounded-full bg-foreground/[0.06]" />
                <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                  <span className={cn(BAR, "h-2 w-3/4")} />
                  <span className={cn(BAR, "h-1.5 w-1/2 bg-foreground/[0.06]")} />
                </div>
                <span className={cn(BAR, "h-2 w-8")} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
