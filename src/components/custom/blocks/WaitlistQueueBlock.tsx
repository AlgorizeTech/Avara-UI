"use client";

import {
  Waitlist,
  type WaitlistFormProps,
  type WaitlistProofProps,
  type WaitlistProps,
  type WaitlistSpotsProps,
} from "./WaitlistBlock";

export type { WaitlistFormProps, WaitlistProofProps, WaitlistSpotsProps };

export type WaitlistQueueProps = Omit<WaitlistProps, "variant">;

/** Sign-up as a pill on a soft ground, with the faces already in line and a bar of early spots claimed. */
export function WaitlistQueue(props: WaitlistQueueProps) {
  return <Waitlist {...props} variant="queue" />;
}

WaitlistQueue.Heading = Waitlist.Heading;
WaitlistQueue.Intro = Waitlist.Intro;
WaitlistQueue.Form = Waitlist.Form;
WaitlistQueue.Proof = Waitlist.Proof;
WaitlistQueue.Spots = Waitlist.Spots;

export default WaitlistQueue;
