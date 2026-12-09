import { VerifyBadge } from "@/components/custom/blocks/VerifyBadgeBlock";

export default function ProfileHeader() {
  return (
    <div className="mx-auto w-full max-w-sm rounded-[1.75rem] bg-card p-4 ring-1 ring-[#F7F7F6] shadow-[0_1px_2px_rgb(0_0_0/0.04),0_18px_40px_-24px_rgb(0_0_0/0.22)] dark:ring-border/60 sm:p-5">
      <div className="flex items-center gap-3 sm:gap-4">
        <img
          src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1036623-1790145143487.jpg"
          alt="Ana Reyes"
          className="size-12 shrink-0 rounded-full object-cover sm:size-14"
        />
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <span className="truncate text-sm font-semibold tracking-tight text-foreground sm:text-base">
              Ana Reyes
            </span>
            <VerifyBadge size="md" />
          </div>
          <p className="truncate text-xs text-muted-foreground">@ana.reyes</p>
        </div>
        <button
          type="button"
          className="h-9 shrink-0 rounded-full bg-primary px-4 text-xs font-medium text-primary-foreground transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring sm:text-sm"
        >
          Follow
        </button>
      </div>
      <p className="mt-4 text-xs leading-relaxed text-muted-foreground sm:text-sm">
        Product designer at Northwind. Writing about calm interfaces, design
        systems and the small details that make software feel considered.
      </p>
      <div className="mt-4 flex gap-5 text-xs text-muted-foreground">
        <span>
          <strong className="font-semibold text-foreground">1.2k</strong> following
        </span>
        <span>
          <strong className="font-semibold text-foreground">48.6k</strong> followers
        </span>
      </div>
    </div>
  );
}
