"use client";

import { useEffect, useRef, useState } from "react";

/** Shared by the reviews items that swap text or images with a blur: the stacked carousel and the logo carousel. */
export const EASE_OUT = "cubic-bezier(0, 0, 0.58, 1)";
export const EXPO_OUT = "cubic-bezier(0.16, 1, 0.3, 1)";

// How each swapping piece of text or image comes in (CSS) and goes out (WAAPI).
export const SWAP_KEYFRAMES = `
	@keyframes reviews-rating-in { from { opacity: 0; translate: 0 8px; filter: blur(4px); } }
	@keyframes reviews-name-in { from { opacity: 0; translate: 0 12px; filter: blur(4px); } }
	@keyframes reviews-role-in { from { opacity: 0; translate: 0 10px; filter: blur(4px); } }
	@keyframes reviews-quote-in { from { opacity: 0; translate: 0 14px; filter: blur(6px); } }
	@keyframes reviews-logo-quote-in { from { opacity: 0; translate: 0 28px; } }
	@keyframes reviews-logo-image-in { from { opacity: 0; scale: 1.08; } }
`;

export type SwapMotion = {
	/** Values the element rests at once it has come in. */
	rest: Record<string, string>;
	/** Values the leaving element animates to. */
	exit: Record<string, string>;
	/** ms */
	duration: number;
	/** ms, applied to the way out as well as the way in */
	delay?: number;
	easing: string;
};

/** From the element's current computed values to `to`, as WAAPI keyframes. */
function fromCurrent(el: Element, to: Record<string, string>) {
	const style = getComputedStyle(el);
	const frames: Record<string, string[]> = {};
	for (const key of Object.keys(to)) {
		frames[key] = [style.getPropertyValue(key), to[key]];
	}
	return frames;
}

/**
 * One element swapped in "wait" order: when `itemKey` changes, the element on
 * screen animates out from wherever it is, and only once that ends is the
 * latest item rendered (it comes in with its own CSS animation). If the key
 * comes back mid-exit, the element settles back to rest from where it got to.
 * `ref` must be attached to the swapped element.
 */
export function useWaitSwap<T, E extends HTMLElement>(
	ref: React.RefObject<E | null>,
	item: T,
	itemKey: string,
	motion: SwapMotion,
) {
	const [shownKey, setShownKey] = useState(itemKey);
	const leaving = shownKey !== itemKey;

	// The leaving element keeps showing the item it had; otherwise it follows
	// the current one. Held in state (synced during render while not leaving)
	// so render never reads a ref.
	const [lastShown, setLastShown] = useState(item);
	if (!leaving && lastShown !== item) setLastShown(item);
	const latestKey = useRef(itemKey);
	const motionRef = useRef(motion);
	useEffect(() => {
		latestKey.current = itemKey;
		motionRef.current = motion;
	});

	useEffect(() => {
		if (!leaving) return;
		const el = ref.current;
		if (!el) {
			setShownKey(latestKey.current);
			return;
		}
		const { exit, duration, delay = 0, easing } = motionRef.current;
		let done = false;
		const animation = el.animate(fromCurrent(el, exit), {
			duration,
			delay,
			easing,
			fill: "both",
		});
		animation.finished
			.then(() => {
				done = true;
				setShownKey(latestKey.current);
			})
			.catch(() => {});
		return () => {
			if (done) return;
			// The key came back before the exit finished: settle back from here.
			const { rest } = motionRef.current;
			el.animate(fromCurrent(el, rest), {
				duration,
				delay,
				easing,
				fill: "backwards",
			});
			animation.cancel();
		};
	}, [leaving, ref]);

	return { shown: leaving ? lastShown : item, shownKey };
}
