"use client";

import { CtaSignup } from "@/components/custom/blocks/CtaSignupBlock";

// Each function below is its own example on the docs page: real copy and data
// shaped like a live landing page, ready to paste and wire to your own endpoint.

// #region devtool
function DeveloperToolBeta() {
  return (
    <CtaSignup
      badge="Private beta · 312 spots left"
      note="One email when your invite is ready. Nothing else."
      audiences={[
        {
          id: "developers",
          label: "Developers",
          heading: "Deploy in seconds, debug in minutes",
          accent: "debug in minutes",
          description:
            "Push to Git and get a preview URL, traces and rollbacks without writing a single pipeline file.",
          points: ["Preview every pull request", "Roll back with one click", "Logs and traces in one view"],
          action: "Request an invite",
          preview: {
            title: "Last 24 hours",
            metric: { label: "Deploys", value: 86, change: "-42% build time" },
            series: [8, 14, 11, 19, 16, 25, 22, 30],
            activity: [
              { name: "web · main", note: "Deployed in 14s", badge: "Live" },
              { name: "api · feat/billing", note: "Preview ready", badge: "Preview" },
              { name: "docs · fix/typo", note: "Build passed", badge: "Passed" },
            ],
          },
        },
      ]}
      proof={{
        avatars: [
          { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145142/pexels-photo-2043590-1790145143488.jpg", alt: "Tom" },
          { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790145139/pexels-photo-1587009-1790145143488.jpg", alt: "Ana" },
          { src: "https://res.cloudinary.com/dodndg7ai/image/upload/f_webp,q_auto,w_120,h_120,c_fill/v1790166049/pexels-photo-7658387-1790166052226.jpg", alt: "Ivy" },
        ],
        label: "Used by 1,800 developers at 140 companies",
      }}
      ticker={[
        { name: "Kai", action: "deployed to production" },
        { name: "Noor", action: "rolled back in 3 s" },
      ]}
      successTitle="You're in the queue"
      successMessage="We'll send your invite to {email} as soon as a spot opens."
    />
  );
}
// #endregion devtool

export default function CtaSignupDemo() {
  return (
    <div className="w-full">
      <div className="mx-auto w-full max-w-6xl p-4 sm:p-6 md:p-8">
        <DeveloperToolBeta />
      </div>
    </div>
  );
}
