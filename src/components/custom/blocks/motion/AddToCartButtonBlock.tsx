"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useAnimate,
  useReducedMotion,
} from "motion/react";
import {
  Minus,
  Plus,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/components/custom/ui/action-button-base";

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
  return (
    <span className="relative grid size-4 place-items-center">
      <AnimatePresence>
        {drops > 0 && !reduce && (
          <motion.span
            key={drops}
            aria-hidden
            className="absolute top-[1px] left-[6.5px] size-[5px] rounded-[1px] bg-current"
            initial={{ y: -11, opacity: 0, scale: 0.6 }}
            animate={{
              y: [-11, -11, 4.5],
              opacity: [0, 1, 1],
              scale: [0.6, 1, 1],
              transition: {
                duration: 0.42,
                times: [0, 0.3, 1],
                ease: [0.5, 0, 0.75, 0],
              },
            }}
            exit={{ opacity: 0, transition: { duration: 0.08 } }}
          />
        )}
      </AnimatePresence>
      <motion.svg
        key={`cart-${drops}`}
        viewBox="0 0 16 16"
        className="size-4 overflow-visible"
        fill="none"
        aria-hidden
        initial={drops && !reduce ? { y: 0 } : false}
        animate={drops && !reduce ? { y: [0, 0, 1.6, 0] } : { y: 0 }}
        transition={{
          duration: 0.62,
          times: [0, 0.62, 0.78, 1],
          ease: EASE_OUT,
        }}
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
      </motion.svg>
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
      <AnimatePresence initial={false} custom={direction}>
        <motion.span
          key={value}
          custom={direction}
          variants={{
            enter: (d: number) => ({
              y: reduce ? 0 : `${d * 100}%`,
              opacity: reduce ? 0 : 1,
            }),
            center: { y: "0%", opacity: 1 },
            exit: (d: number) => ({
              y: reduce ? 0 : `${d * -100}%`,
              opacity: reduce ? 0 : 1,
            }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.28, ease: EASE_OUT }}
          className="col-start-1 row-start-1 leading-[1.25em]"
        >
          {value}
        </motion.span>
      </AnimatePresence>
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
  const reduce = Boolean(useReducedMotion());
  const [own, setOwn] = React.useState(defaultQuantity);
  const [drops, setDrops] = React.useState(0);
  const [scope, animateScope] = useAnimate<HTMLDivElement>();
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
  }, [inCart, scope]);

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
      if (!reduce && scope.current) {
        animateScope(
          scope.current,
          { x: [0, -4, 4, -3, 3, 0] },
          { duration: 0.36, ease: "easeOut" },
        );
      }
    }
  };

  const step =
    "grid h-full w-11 shrink-0 cursor-pointer place-items-center text-primary-foreground transition-colors duration-150 hover:bg-primary-foreground/[0.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground/45 disabled:cursor-default disabled:hover:bg-transparent";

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

      <AnimatePresence initial={false}>
        {!inCart ? (
          <motion.button
            key="add"
            ref={addButton}
            type="button"
            onClick={() => change(1)}
            aria-label={price ? `${label}, ${price}` : label}
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: {
                duration: 0.2,
                delay: reduce ? 0 : 0.14,
                ease: EASE_OUT,
              },
            }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            className="col-start-1 row-start-1 flex cursor-pointer items-center justify-center gap-2 px-8 whitespace-nowrap transition-[background-color,transform,scale] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-primary-foreground/[0.04] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-foreground/45"
          >
            <CartIcon drops={0} reduce={reduce} />
            {label}
            {price && (
              <span className="ml-1 text-primary-foreground/65">· {price}</span>
            )}
          </motion.button>
        ) : (
          <motion.div
            key="stepper"
            role="group"
            aria-label="Quantity in cart"
            initial={{ opacity: 0 }}
            animate={{
              opacity: 1,
              transition: {
                duration: 0.2,
                delay: reduce ? 0 : 0.12,
                ease: EASE_OUT,
              },
            }}
            exit={{ opacity: 0, transition: { duration: 0.12 } }}
            className="col-start-1 row-start-1 flex items-center justify-between"
          >
            <motion.button
              ref={minusButton}
              type="button"
              aria-label={quantity === 1 ? "Remove from cart" : "Remove one"}
              onClick={() => change(quantity - 1)}
              initial={{ x: reduce ? 0 : 14, opacity: 0 }}
              animate={{
                x: 0,
                opacity: 1,
                transition: {
                  duration: 0.32,
                  delay: reduce ? 0 : 0.22,
                  ease: EASE_OUT,
                },
              }}
              className={step}
            >
              <Minus className="size-4" strokeWidth={2} />
            </motion.button>

            <span className="flex items-center gap-2">
              <CartIcon drops={drops} reduce={reduce} />
              <span className="flex items-center gap-1 whitespace-nowrap">
                <CartCount value={quantity} reduce={reduce} />
                <span className="leading-[1.25em] text-primary-foreground/65">
                  in cart
                </span>
              </span>
            </span>

            <motion.button
              ref={plusButton}
              type="button"
              aria-label="Add one"
              onClick={() => change(quantity + 1)}
              disabled={atMax}
              initial={{ x: reduce ? 0 : -14, opacity: 0 }}
              animate={{
                x: 0,
                opacity: atMax ? 0.4 : 1,
                transition: {
                  duration: 0.32,
                  delay: reduce ? 0 : 0.22,
                  ease: EASE_OUT,
                },
              }}
              className={step}
            >
              <Plus className="size-4" strokeWidth={2} />
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <span className="sr-only" aria-live="polite">
        {inCart ? `${quantity} in cart` : ""}
      </span>
    </div>
  );
}
