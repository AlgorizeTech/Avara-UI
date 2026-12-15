"use client";

/**
 * @deprecated Carousel is now five separate registry items, one per design:
 * image-carousel, carousel-hero, thumbnail-carousel, radial-carousel and
 * fluid-glass-slider (the shared parts are in ui/carousel-kit). This file keeps
 * the old exports and the `variant` dispatcher working for one release by
 * rendering the matching item. Import from the per-design files in new code.
 */
import { CarouselHero, type CarouselHeroProps } from "./blocks/CarouselHeroBlock";
import { FluidGlassSlider, type FluidGlassSliderProps } from "./blocks/FluidGlassSliderBlock";
import { ImageCarousel, type ImageCarouselProps } from "./blocks/ImageCarouselBlock";
import { RadialCarousel, type RadialCarouselProps } from "./blocks/RadialCarouselBlock";
import { ThumbnailCarousel, type ThumbnailCarouselProps } from "./blocks/ThumbnailCarouselBlock";

export { ImageCarousel, type ImageCarouselProps } from "./blocks/ImageCarouselBlock";
export {
  CarouselHero as HeroCarousel,
  type CarouselHeroProps as HeroCarouselProps,
  type CarouselHeroSlide as HeroSlide,
} from "./blocks/CarouselHeroBlock";
export {
  ThumbnailCarousel as CustomCarousel,
  type ThumbnailCarouselProps as CustomCarouselProps,
  type ThumbnailCarouselItem as CustomItem,
} from "./blocks/ThumbnailCarouselBlock";
export {
  FanCarousel,
  RadialCarousel,
  type FanCarouselItem,
  type FanCarouselProps,
  type RadialCarouselItem,
  type RadialCarouselProps,
} from "./blocks/RadialCarouselBlock";
export {
  FluidGlassSlider,
  type FluidGlassSlide,
  type FluidGlassSliderProps,
} from "./blocks/FluidGlassSliderBlock";

export type CarouselVariant = "image" | "hero" | "thumbnails" | "radial" | "glass" | "fluid";

/**
 * Discriminated on `variant`, so each one takes exactly the props its
 * carousel takes. The old shape accepted `any[]` for `slides`/`items` plus a
 * catch-all index signature, which meant nothing you passed was checked and
 * a slide array meant for one variant compiled fine against another.
 */
export type CarouselComponentProps =
  | ({ variant?: "image"; className?: string } & Omit<
      ImageCarouselProps,
      "rootClassName"
    >)
  | ({ variant: "hero" } & CarouselHeroProps)
  | ({ variant: "thumbnails" } & ThumbnailCarouselProps)
  | ({ variant: "radial" } & RadialCarouselProps)
  | ({ variant: "glass" | "fluid" } & FluidGlassSliderProps);

/** @deprecated Use the item for the design you need (see the file comment). */
export default function Carousel(props: CarouselComponentProps) {
  if (props.variant === "glass" || props.variant === "fluid") {
    return <FluidGlassSlider {...props} />;
  }
  if (props.variant === "hero") {
    return <CarouselHero {...props} />;
  }
  if (props.variant === "thumbnails") {
    return <ThumbnailCarousel {...props} />;
  }
  if (props.variant === "radial") {
    return <RadialCarousel {...props} />;
  }
  return <ImageCarousel {...props} rootClassName={props.className} />;
}
