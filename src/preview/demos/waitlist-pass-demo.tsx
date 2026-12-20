"use client";

import { WaitlistPass, type WaitlistMember } from "@/components/custom/blocks/WaitlistPassBlock";

// Faces from Pexels, free to use.
const FACES = [
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-2379004-1790158812208.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158810/pexels-photo-220453-1790158812206.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-2381069-1790158812209.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-1130626-1790158812207.jpg",
  "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_160,c_limit/v1790158812/pexels-photo-3785079-1790158812209.jpg",
];

// Stand-ins for your API. Swap each body for a fetch to your own endpoint:
// POST /api/waitlist saves the address and returns { position, referrals, shareUrl },
// GET /api/waitlist/status returns the same numbers for a returning member.
let invited = 0;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function join(email: string): Promise<WaitlistMember> {
  await wait(900);
  if (!email.includes("@")) throw new Error("We couldn't add that address. Please retry.");
  invited = 0;
  return { position: 2341, referrals: invited, shareUrl: "https://tidewell.app/?ref=k7x2q" };
}

async function checkSpot(member: WaitlistMember): Promise<WaitlistMember> {
  await wait(700);
  // Pretend one more friend joined through this link.
  invited = Math.min(invited + 1, 5);
  return { ...member, referrals: invited, position: 2341 - invited * 50 };
}

export default function WaitlistPassDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-4xl p-4 sm:p-6 md:p-8">
        <WaitlistPass
          reveal="immediate"
          eyebrow="Batch 4 opens on 14 January"
          title="Get early access to Tidewell"
          description="The calmest way to plan your week. We let people in a batch at a time, and every friend you bring moves you closer to the front."
          placeholder="you@company.com"
          action="Join the list"
          note="One email when your invite is ready. No spam."
          avatars={FACES}
          proof="4,120 people are already in"
          placesPerReferral={50}
          shareText="I'm on the waitlist for Tidewell, a calmer way to plan your week. Join me:"
          tiers={[
            { title: "Priority access", description: "Skip ahead to the next batch.", referrals: 1 },
            { title: "6 months of Pro", description: "Free when we launch.", referrals: 3 },
            { title: "Founding member", description: "Lifetime discount and a say in the roadmap.", referrals: 5 },
          ]}
          onJoin={join}
          onRefresh={checkSpot}
        />
      </div>
    </div>
  );
}
