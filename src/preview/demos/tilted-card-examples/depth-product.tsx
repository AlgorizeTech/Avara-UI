"use client";

import { useState } from "react";
import { TiltedCard } from "@/components/custom/blocks/TiltedCardBlock";
import { HeartIcon, ShoppingBagIcon, StarIcon } from "@/components/custom/ui/animated-icons";

export default function DepthProductCard() {
  const [liked, setLiked] = useState(false);

  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-md p-4 sm:p-6 md:p-8">
        <div className="mx-auto w-full max-w-[340px]">
          <TiltedCard tiltIntensity={14} glareOpacity={0.08} scaleOnHover={1.03} innerClassName="rounded-[1.75rem]">
            {/* No overflow-hidden on the face: layers lifted with translateZ must stay in 3D. */}
            <div data-icon-host className="relative w-full rounded-[1.75rem] bg-card p-4 ring-1 ring-[#F7F7F6] dark:ring-border/60" style={{ transformStyle: "preserve-3d" }}>
              {/* Stage: the product floats on its own layers above the well. */}
              <div className="relative h-64" style={{ transformStyle: "preserve-3d" }}>
                <div className="absolute inset-0 rounded-[1.25rem] bg-[#F7F7F6] dark:bg-background/50" style={{ transform: "translateZ(10px)" }} />
                <div
                  aria-hidden
                  className="absolute left-1/2 top-[22%] size-40 rounded-full bg-sky-400/20"
                  style={{ transform: "translateX(-50%) translateZ(30px)" }}
                />
                <div
                  aria-hidden
                  className="absolute bottom-6 left-1/2 h-5 w-32 rounded-full bg-foreground/25 blur-xl"
                  style={{ transform: "translateX(-50%) translateZ(40px)" }}
                />
                <img
                  src="https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto/v1796913074/3d-rendering-of-a-sports-shoes-on-transparent-background-png-1-1796913168409.png"
                  alt="Sky blue trail running shoe"
                  className="pointer-events-none absolute left-1/2 top-[15%] w-[64%] drop-shadow-[0_28px_28px_rgb(0_0_0/0.28)]"
                  style={{ transform: "translateX(-50%) translateZ(100px)" }}
                />
                <span
                  className="absolute left-4 top-4 rounded-full bg-card px-3 py-1.5 text-xs font-medium text-foreground shadow-[0_1px_2px_rgba(0,0,0,0.04),0_12px_32px_-16px_rgba(0,0,0,0.18)]"
                  style={{ transform: "translateZ(70px)" }}
                >
                  New season
                </span>
              </div>

              {/* Details */}
              <div className="px-2 pb-2 pt-5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium uppercase tracking-[0.14em] text-muted-foreground">Trail running</span>
                  <span className="flex items-center gap-1 font-medium text-foreground">
                    <StarIcon className="size-3.5 text-amber-500" /> 4.8
                    <span className="font-normal text-muted-foreground">(1,204)</span>
                  </span>
                </div>

                <h3 className="mt-2 text-xl font-semibold tracking-tight text-foreground">Trail Runner X</h3>

                <div className="mt-4 flex items-end justify-between">
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-semibold tracking-tight text-foreground">$139</span>
                    <span className="text-sm text-muted-foreground line-through">$169</span>
                  </div>
                  <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">-18%</span>
                </div>

                <div className="mt-4 flex gap-2" style={{ transform: "translateZ(24px)" }}>
                  <button
                    type="button"
                    aria-label="Save to wishlist"
                    aria-pressed={liked}
                    onClick={() => setLiked((v) => !v)}
                    className={"flex size-11 shrink-0 items-center justify-center rounded-full bg-[#F7F7F6] transition-colors duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFEFED] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring dark:bg-background/50 dark:hover:bg-background/70 " + (liked ? "text-rose-500" : "text-foreground")}
                  >
                    <HeartIcon className={"size-5 " + (liked ? "fill-current" : "")} />
                  </button>
                  <button
                    type="button"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-full bg-primary text-sm font-medium text-primary-foreground transition-[opacity,transform] duration-200 hover:opacity-90 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                  >
                    <ShoppingBagIcon className="size-4" /> Add to bag
                  </button>
                </div>
              </div>
            </div>
          </TiltedCard>
        </div>
      </div>
    </div>
  );
}
