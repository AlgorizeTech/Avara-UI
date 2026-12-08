"use client";

import { useRef, useState } from "react";
import {
  Pagination,
  PaginationSummary,
  type PaginationProps,
} from "@/components/custom/blocks/PaginationBlock";
import { useSwapBlur } from "@/lib/animate";

const STUDIOS = [
  { name: "Northwind", kind: "Fintech", city: "Berlin" },
  { name: "Lumen Labs", kind: "Climate", city: "Lisbon" },
  { name: "Orbit & Co", kind: "Logistics", city: "Austin" },
  { name: "Fable Works", kind: "Gaming", city: "Seoul" },
  { name: "Tidepool", kind: "Health", city: "Oslo" },
  { name: "Kindred", kind: "Social", city: "Toronto" },
  { name: "Mosaic", kind: "Design", city: "Milan" },
  { name: "Paperplane", kind: "Travel", city: "Dublin" },
  { name: "Quarry", kind: "Data", city: "Denver" },
  { name: "Saffron", kind: "Food", city: "Mumbai" },
  { name: "Vesper", kind: "Music", city: "Nashville" },
  { name: "Halcyon", kind: "Wellness", city: "Sydney" },
  { name: "Ironwood", kind: "Hardware", city: "Munich" },
  { name: "Juniper", kind: "Education", city: "Boston" },
  { name: "Cobalt", kind: "Security", city: "Tel Aviv" },
  { name: "Driftwood", kind: "Outdoors", city: "Vancouver" },
  { name: "Ember", kind: "Energy", city: "Reykjavik" },
  { name: "Foxglove", kind: "Biotech", city: "Cambridge" },
  { name: "Glasshouse", kind: "Proptech", city: "Madrid" },
  { name: "Harbor", kind: "Payments", city: "Singapore" },
  { name: "Inkwell", kind: "Media", city: "Paris" },
  { name: "Lattice", kind: "Dev tools", city: "Seattle" },
  { name: "Meridian", kind: "Mapping", city: "Cape Town" },
  { name: "Nimbus", kind: "Cloud", city: "Amsterdam" },
];

// A generated logo: a gradient tile and one of five simple marks.
function LogoMark({ index }: { index: number }) {
  const hue = (index * 47 + 20) % 360;
  const shape = index % 5;
  return (
    <span
      className="grid size-10 shrink-0 place-items-center rounded-[0.9rem]"
      style={{
        background: `linear-gradient(135deg, oklch(0.74 0.14 ${hue}), oklch(0.55 0.17 ${(hue + 40) % 360}))`,
      }}
    >
      <svg viewBox="0 0 24 24" className="size-5 text-white" fill="currentColor" aria-hidden>
        {shape === 0 && <circle cx="12" cy="12" r="6" />}
        {shape === 1 && <path d="M12 4 20 19H4Z" />}
        {shape === 2 && <path d="M12 3 21 12 12 21 3 12Z" />}
        {shape === 3 && (
          <>
            <circle cx="9" cy="12" r="5" opacity="0.9" />
            <circle cx="15" cy="12" r="5" opacity="0.6" />
          </>
        )}
        {shape === 4 && <path d="M5 5h6v6H5ZM13 5h6v6h-6ZM13 13h6v6h-6Z" />}
      </svg>
    </span>
  );
}

function StudioDirectory() {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(4);
  const listRef = useRef<HTMLUListElement>(null);
  const totalPages = Math.ceil(STUDIOS.length / pageSize);
  const start = (page - 1) * pageSize;

  // The rows blur in each time the page changes.
  useSwapBlur(listRef, page, 0, 1.7);

  return (
    <div className="rounded-[1.75rem] bg-card p-3 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-4">
      <ul ref={listRef} className="m-0 grid list-none gap-1 p-0">
        {STUDIOS.slice(start, start + pageSize).map((studio, i) => (
          <li
            key={studio.name}
            data-swap
            className="flex items-center gap-3 rounded-[1.25rem] px-2 py-1.5 transition-colors duration-500 hover:bg-muted/50"
          >
            <LogoMark index={start + i} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-medium text-foreground">{studio.name}</p>
              <p className="truncate text-xs text-muted-foreground">{studio.kind}</p>
            </div>
            <span className="hidden text-xs text-muted-foreground sm:block">{studio.city}</span>
          </li>
        ))}
      </ul>

      <div className="mt-3 flex flex-col items-center gap-3 px-1 sm:flex-row sm:justify-between">
        <PaginationSummary page={page} pageSize={pageSize} totalItems={STUDIOS.length} noun="studios" />
        <Pagination
          className="sm:w-auto"
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
          siblingCount={1}
          showPageSize
          pageSize={pageSize}
          pageSizeOptions={[4, 6, 8]}
          onPageSizeChange={(size) => {
            setPageSize(size);
            setPage(1);
          }}
        />
      </div>
    </div>
  );
}

type DemoProps = Pick<
  PaginationProps,
  "variant" | "size" | "layout" | "siblingCount" | "showPageJump" | "pageJumpVariant" | "totalPages" | "currentPage"
> & {
  /** `bare` is the control on its own; `directory` is the full results list. */
  example?: "bare" | "directory";
};

export default function PaginationDemo({
  example = "bare",
  currentPage: initialPage = 8,
  totalPages = 20,
  ...props
}: DemoProps) {
  const [page, setPage] = useState(initialPage);
  if (example === "directory") return <StudioDirectory />;
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-xl p-4 sm:p-6 md:p-8">
        <Pagination {...props} currentPage={page} totalPages={totalPages} onPageChange={setPage} />
      </div>
    </div>
  );
}
