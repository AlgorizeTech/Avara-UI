"use client";

/**
 * @deprecated Use one item per button: `async-button`, `waitlist-button`, `hold-to-confirm`, `star-button`, `follow-button`,
 * `split-button`, `add-to-cart-button`, `payment-button`, `interactive-button` or `slide-to-confirm`.
 * This wrapper keeps every old export working and installs all ten.
 */
export { AsyncButton } from "@/components/custom/blocks/AsyncButtonBlock";
export type { AsyncButtonProps } from "@/components/custom/blocks/AsyncButtonBlock";
export { WaitlistButton } from "@/components/custom/blocks/WaitlistButtonBlock";
export type { WaitlistResult, WaitlistButtonProps } from "@/components/custom/blocks/WaitlistButtonBlock";
export { HoldToConfirm } from "@/components/custom/blocks/HoldToConfirmBlock";
export type { HoldToConfirmProps } from "@/components/custom/blocks/HoldToConfirmBlock";
export { StarButton } from "@/components/custom/blocks/StarButtonBlock";
export type { StarButtonProps } from "@/components/custom/blocks/StarButtonBlock";
export { FollowButton } from "@/components/custom/blocks/FollowButtonBlock";
export type { FollowButtonProps } from "@/components/custom/blocks/FollowButtonBlock";
export { SplitButton } from "@/components/custom/blocks/SplitButtonBlock";
export type { SplitOption, SplitButtonProps } from "@/components/custom/blocks/SplitButtonBlock";
export { AddToCart } from "@/components/custom/blocks/AddToCartButtonBlock";
export type { AddToCartProps } from "@/components/custom/blocks/AddToCartButtonBlock";
export { PaymentButton } from "@/components/custom/blocks/PaymentButtonBlock";
export type { PaymentButtonProps } from "@/components/custom/blocks/PaymentButtonBlock";
export { InteractiveButton } from "@/components/custom/blocks/InteractiveButtonBlock";
export type { InteractiveButtonProps } from "@/components/custom/blocks/InteractiveButtonBlock";
export { SlideToConfirm } from "@/components/custom/blocks/SlideToConfirmBlock";
export type { SlideToConfirmProps } from "@/components/custom/blocks/SlideToConfirmBlock";
