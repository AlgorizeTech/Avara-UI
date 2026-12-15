"use client";

/**
 * @deprecated Use one item per button: `async-button`, `waitlist-button`, `hold-to-confirm`, `star-button`, `follow-button`,
 * `split-button`, `add-to-cart-button`, `payment-button`, `interactive-button` or `slide-to-confirm`.
 * This wrapper keeps every old export working and installs all ten.
 */
export { AsyncButton } from "./AsyncButtonBlock";
export type { AsyncButtonProps } from "./AsyncButtonBlock";
export { WaitlistButton } from "./WaitlistButtonBlock";
export type { WaitlistResult, WaitlistButtonProps } from "./WaitlistButtonBlock";
export { HoldToConfirm } from "./HoldToConfirmBlock";
export type { HoldToConfirmProps } from "./HoldToConfirmBlock";
export { StarButton } from "./StarButtonBlock";
export type { StarButtonProps } from "./StarButtonBlock";
export { FollowButton } from "./FollowButtonBlock";
export type { FollowButtonProps } from "./FollowButtonBlock";
export { SplitButton } from "./SplitButtonBlock";
export type { SplitOption, SplitButtonProps } from "./SplitButtonBlock";
export { AddToCart } from "./AddToCartButtonBlock";
export type { AddToCartProps } from "./AddToCartButtonBlock";
export { PaymentButton } from "./PaymentButtonBlock";
export type { PaymentButtonProps } from "./PaymentButtonBlock";
export { InteractiveButton } from "./InteractiveButtonBlock";
export type { InteractiveButtonProps } from "./InteractiveButtonBlock";
export { SlideToConfirm } from "./SlideToConfirmBlock";
export type { SlideToConfirmProps } from "./SlideToConfirmBlock";
