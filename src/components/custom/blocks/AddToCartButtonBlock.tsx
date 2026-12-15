"use client";

import * as React from "react";
import gsap from "gsap";
import {
  MinusIcon as Minus,
  PlusIcon as Plus,
} from "@/components/custom/ui/animated-icons";
import { cn } from "@/lib/utils";
import {
  CSS_OUT,
  CSS_STANDARD,
  gEase,
  usePrefersReducedMotion,
  transition,
  shake,
  Presence,
} from "@/components/custom/ui/action-button-kit";

/* -------------------------------------------------------------------------- */
/* 8. AddToCart                                                               */
/* -------------------------------------------------------------------------- */

export type AddToCartProps = {
  price?: string;
  label?: string;
  quantity?: number;
  defaultQuantity?: number;
  onQuantityChange?: (quantity: number) => void | Promise<void>;
  max?: number;
  className?: string;
};

function CartIcon({ drops, reduce }: { drops: number; reduce: boolean }) {
  const parcel = React.useRef<HTMLSpanElement>(null);
  const cart = React.useRef<SVGSVGElement>(null);

  // A parcel falls into the basket, then the basket dips.
  React.useEffect(() => {
    const box = parcel.current;
    const basket = cart.current;
    if (!drops || reduce || !box || !basket) return;
    const timeline = gsap.timeline();
    timeline
      .set(box, { y: -11, opacity: 0, scale: 0.6 })
      .to(box, { opacity: 1, scale: 1, duration: 0.126, ease: gEase.drop }, 0)
      .to(box, { y: 4.5, duration: 0.294, ease: gEase.drop }, 0.126)
      .to(box, { opacity: 0, duration: 0.08 }, 0.42)
      .set(basket, { y: 0 }, 0)
      .to(basket, { y: 1.6, duration: 0.0992, ease: gEase.out }, 0.3844)
      .to(basket, { y: 0, duration: 0.1364, ease: gEase.out }, 0.4836);
    return () => {
      timeline.kill();
      gsap.set(box, { opacity: 0 });
      gsap.set(basket, { y: 0 });
    };
  }, [drops, reduce]);

  return (
    <span className="relative grid size-4 place-items-center">
      <span
        ref={parcel}
        aria-hidden
        className="absolute top-[1px] left-[6.5px] size-[5px] rounded-[1px] bg-current"
        style={{ opacity: 0 }}
      />
      <svg
        ref={cart}
        viewBox="0 0 16 16"
        className="size-4 overflow-visible"
        fill="none"
        aria-hidden
      >
        <path
          d="M1.5 2h1.6l1.6 8.2c.08.43.45.74.89.74h6.3c.42 0 .78-.29.88-.7L14 5H4"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx={6.2} cy={13.6} r={1.1} fill="currentColor" />
        <circle cx={11.6} cy={13.6} r={1.1} fill="currentColor" />
      </svg>
    </span>
  );
}

function CartCount({ value, reduce }: { value: number; reduce: boolean }) {
  const [previous, setPrevious] = React.useState(value);
  const [direction, setDirection] = React.useState(1);
  if (value !== previous) {
    setDirection(value > previous ? 1 : -1);
    setPrevious(value);
  }
  return (
    <span className="relative inline-grid h-[1.25em] overflow-clip tabular-nums">
      <Presence
        id={value}
        className="col-start-1 row-start-1 leading-[1.25em]"
        from={{
          yPercent: reduce ? 0 : direction * 100,
          opacity: reduce ? 0 : 1,
        }}
        to={{
          yPercent: 0,
          opacity: 1,
          duration: 0.28,
          ease: gEase.out,
          clearProps: "transform",
        }}
        out={{
          yPercent: reduce ? 0 : direction * -100,
          opacity: reduce ? 0 : 1,
          duration: 0.28,
          ease: gEase.out,
        }}
      >
        {value}
      </Presence>
    </span>
  );
}

export function AddToCart({
  price = "$48.00",
  label = "Add to cart",
  quantity: controlled,
  defaultQuantity = 0,
  onQuantityChange,
  max,
  className,
}: AddToCartProps) {
  const reduce = usePrefersReducedMotion();
  const [own, setOwn] = React.useState(defaultQuantity);
  const [drops, setDrops] = React.useState(0);
  const scope = React.useRef<HTMLDivElement>(null);
  const addButton = React.useRef<HTMLButtonElement>(null);
  const plusButton = React.useRef<HTMLButtonElement>(null);
  const minusButton = React.useRef<HTMLButtonElement>(null);
  const quantity = controlled ?? own;
  const inCart = quantity > 0;
  const atMax = max !== undefined && quantity >= max;
  const wasInCart = React.useRef(inCart);

  React.useEffect(() => {
    if (wasInCart.current === inCart) return;
    const focusedInside = scope.current?.contains(document.activeElement);
    wasInCart.current = inCart;
    if (!focusedInside) return;
    (inCart ? plusButton : addButton).current?.focus({ preventScroll: true });
  }, [inCart]);

  const change = async (next: number) => {
    const clamped = Math.max(
      0,
      max === undefined ? next : Math.min(max, next),
    );
    if (clamped === quantity) return;
    const before = quantity;
    const handOff =
      max !== undefined &&
      clamped >= max &&
      document.activeElement === plusButton.current;
    if (clamped > before) setDrops((n) => n + 1);
    if (controlled === undefined) setOwn(clamped);
    if (handOff)
      requestAnimationFrame(() =>
        minusButton.current?.focus({ preventScroll: true }),
      );
    try {
      await onQuantityChange?.(clamped);
    } catch {
      if (controlled === undefined) setOwn(before);
      if (!reduce) shake(scope.current, 4, 0.36);
    }
  };

  const step =
    "grid h-full w-11 shrink-0 cursor-pointer place-items-center text-primary-foreground hover:bg-primary-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground/45 disabled:cursor-default disabled:hover:bg-transparent";

  /** Both faces stay mounted and trade places with a delayed cross-fade. */
  const face = (shown: boolean, lead: number): React.CSSProperties => ({
    opacity: shown ? 1 : 0,
    visibility: shown ? "visible" : "hidden",
    ...transition(
      ["opacity", shown ? 200 : 120, CSS_OUT, shown && !reduce ? lead : 0],
      ["visibility", 0, "linear", shown ? 0 : 120],
    ),
  });

  /** The − and + buttons slide in from the sides once the stepper shows. */
  const stepSlide = (from: number, opacity: number): React.CSSProperties => ({
    opacity: inCart ? opacity : 0,
    transform: `translateX(${inCart || reduce ? 0 : from}px)`,
    ...transition(
      ["opacity", inCart ? 320 : 120, CSS_OUT, inCart && !reduce ? 220 : 0],
      ["transform", inCart ? 320 : 120, CSS_OUT, inCart && !reduce ? 220 : 0],
      ["background-color", 150, CSS_STANDARD],
    ),
  });

  return (
    <div
      ref={scope}
      className={cn(
        "relative inline-grid h-12 overflow-clip rounded-full keep-rounded bg-primary text-sm font-medium text-primary-foreground select-none",
        "bg-[linear-gradient(to_bottom,rgba(255,255,255,0.10),rgba(255,255,255,0)_55%)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),inset_0_-1px_0_rgba(0,0,0,0.08),0_0_1px_rgba(0,0,0,0.08),0_0_2px_rgba(0,0,0,0.04)]",
        "dark:bg-[linear-gradient(to_bottom,rgba(255,255,255,0),rgba(0,0,0,0.06))] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.08),inset_0_-1px_0_rgba(0,0,0,0.08)]",
        className,
      )}
    >
      <span
        aria-hidden
        className="invisible col-start-1 row-start-1 flex items-center gap-2 px-8 whitespace-nowrap"
      >
        <span className="size-4" />
        {label}
        {price && <span className="ml-1">· {price}</span>}
      </span>

      <div
        aria-hidden={inCart}
        className="col-start-1 row-start-1 grid"
        style={face(!inCart, 140)}
      >
        <button
          ref={addButton}
          type="button"
          tabIndex={inCart ? -1 : 0}
          onClick={() => change(1)}
          aria-label={price ? `${label}, ${price}` : label}
          className="flex cursor-pointer items-center justify-center gap-2 px-8 whitespace-nowrap transition-[background-color,transform,scale] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-primary-foreground/[0.04] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground/45"
        >
          <CartIcon drops={0} reduce={reduce} />
          {label}
          {price && (
            <span className="ml-1 text-primary-foreground/65">· {price}</span>
          )}
        </button>
      </div>

      <div
        role="group"
        aria-label="Quantity in cart"
        aria-hidden={!inCart}
        className="col-start-1 row-start-1 flex items-center justify-between"
        style={face(inCart, 120)}
      >
        <button
          ref={minusButton}
          type="button"
          tabIndex={inCart ? 0 : -1}
          aria-label={quantity === 1 ? "Remove from cart" : "Remove one"}
          onClick={() => change(quantity - 1)}
          className={step}
          style={stepSlide(14, 1)}
        >
          <Minus className="size-4" strokeWidth={2} />
        </button>

        <span className="flex items-center gap-2">
          <CartIcon drops={drops} reduce={reduce} />
          <span className="flex items-center gap-1 whitespace-nowrap">
            <CartCount value={quantity} reduce={reduce} />
            <span className="leading-[1.25em] text-primary-foreground/65">
              in cart
            </span>
          </span>
        </span>

        <button
          ref={plusButton}
          type="button"
          tabIndex={inCart ? 0 : -1}
          aria-label="Add one"
          onClick={() => change(quantity + 1)}
          disabled={atMax}
          className={step}
          style={stepSlide(-14, atMax ? 0.4 : 1)}
        >
          <Plus className="size-4" strokeWidth={2} />
        </button>
      </div>

      <span className="sr-only" aria-live="polite">
        {inCart ? `${quantity} in cart` : ""}
      </span>
    </div>
  );
}
