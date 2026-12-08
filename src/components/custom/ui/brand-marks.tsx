import * as React from "react";

/**
 * Small logo marks for option rows and tiles. Plain SVG in the brand's own
 * colours, so they read the same in light and dark mode. The plan marks
 * (starter, pro, team) are original artwork; the rest are simplified drawings
 * of the well-known payment and framework logos.
 */

export type BrandMarkName =
  | "visa"
  | "mastercard"
  | "paypal"
  | "bank"
  | "starter"
  | "pro"
  | "team"
  | "react"
  | "nextjs"
  | "vite"
  | "vue"
  | "typescript"
  | "tailwind"
  | "json";

type MarkProps = React.SVGProps<SVGSVGElement>;

const svg = (props: MarkProps, children: React.ReactNode, viewBox = "0 0 32 32") => (
  <svg viewBox={viewBox} fill="none" aria-hidden="true" focusable="false" {...props}>
    {children}
  </svg>
);

const MARKS: Record<BrandMarkName, (props: MarkProps) => React.JSX.Element> = {
  visa: (p) =>
    svg(
      p,
      <text x="16" y="21" textAnchor="middle" fontSize="12.5" fontWeight="800" fontStyle="italic" fontFamily="Arial, Helvetica, sans-serif" fill="#1434CB" letterSpacing="-0.4">
        VISA
      </text>,
    ),
  mastercard: (p) =>
    svg(
      p,
      <>
        <defs>
          <clipPath id="rb-mc-lens">
            <circle cx="12" cy="16" r="8" />
          </clipPath>
        </defs>
        <circle cx="12" cy="16" r="8" fill="#EB001B" />
        <circle cx="20" cy="16" r="8" fill="#F79E1B" />
        <circle cx="20" cy="16" r="8" fill="#FF5F00" clipPath="url(#rb-mc-lens)" />
      </>,
    ),
  paypal: (p) =>
    svg(
      p,
      <>
        <text x="11.5" y="25" textAnchor="middle" fontSize="25" fontWeight="800" fontStyle="italic" fontFamily="Arial, Helvetica, sans-serif" fill="#179BD7">
          P
        </text>
        <text x="14.5" y="23" textAnchor="middle" fontSize="25" fontWeight="800" fontStyle="italic" fontFamily="Arial, Helvetica, sans-serif" fill="#253B80">
          P
        </text>
      </>,
    ),
  bank: (p) =>
    svg(
      p,
      <>
        <path d="M16 5 5 11v2h22v-2L16 5Z" fill="#0F172A" />
        <rect x="7.5" y="14.5" width="3" height="8" rx="1" fill="#0F172A" opacity=".75" />
        <rect x="14.5" y="14.5" width="3" height="8" rx="1" fill="#0F172A" opacity=".75" />
        <rect x="21.5" y="14.5" width="3" height="8" rx="1" fill="#0F172A" opacity=".75" />
        <rect x="5" y="24" width="22" height="3" rx="1.5" fill="#0F172A" />
      </>,
    ),
  starter: (p) =>
    svg(
      p,
      <>
        <defs>
          <linearGradient id="rb-starter" x1="6" y1="4" x2="26" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7DD3FC" />
            <stop offset="1" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="16" r="11" fill="url(#rb-starter)" />
        <circle cx="16" cy="16" r="4.5" fill="#fff" opacity=".92" />
      </>,
    ),
  pro: (p) =>
    svg(
      p,
      <>
        <defs>
          <linearGradient id="rb-pro-a" x1="4" y1="4" x2="22" y2="24" gradientUnits="userSpaceOnUse">
            <stop stopColor="#A78BFA" />
            <stop offset="1" stopColor="#7C3AED" />
          </linearGradient>
          <linearGradient id="rb-pro-b" x1="10" y1="10" x2="28" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F0ABFC" />
            <stop offset="1" stopColor="#C026D3" />
          </linearGradient>
        </defs>
        <rect x="4" y="4" width="17" height="17" rx="5" fill="url(#rb-pro-a)" />
        <rect x="11" y="11" width="17" height="17" rx="5" fill="url(#rb-pro-b)" opacity=".9" />
      </>,
    ),
  team: (p) =>
    svg(
      p,
      <>
        <defs>
          <linearGradient id="rb-team" x1="4" y1="4" x2="28" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#FDBA74" />
            <stop offset="1" stopColor="#F97316" />
          </linearGradient>
        </defs>
        <circle cx="16" cy="9.5" r="5" fill="url(#rb-team)" />
        <circle cx="9" cy="21.5" r="5" fill="url(#rb-team)" opacity=".85" />
        <circle cx="23" cy="21.5" r="5" fill="url(#rb-team)" opacity=".7" />
      </>,
    ),
  react: (p) =>
    svg(
      p,
      <g stroke="#61DAFB" strokeWidth="1.6">
        <ellipse cx="16" cy="16" rx="12" ry="4.6" />
        <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(60 16 16)" />
        <ellipse cx="16" cy="16" rx="12" ry="4.6" transform="rotate(120 16 16)" />
        <circle cx="16" cy="16" r="2.2" fill="#61DAFB" stroke="none" />
      </g>,
    ),
  nextjs: (p) =>
    svg(
      p,
      <>
        <circle cx="16" cy="16" r="13" fill="#0A0A0A" />
        <path d="M12.2 10.500v11M12.2 10.500l9 11.5" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
        <path d="M20.8 10.500v6" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" />
      </>,
    ),
  vite: (p) =>
    svg(
      p,
      <>
        <defs>
          <linearGradient id="rb-vite" x1="6" y1="4" x2="24" y2="28" gradientUnits="userSpaceOnUse">
            <stop stopColor="#41D1FF" />
            <stop offset="1" stopColor="#BD34FE" />
          </linearGradient>
        </defs>
        <path d="M19 3 6 18h8l-2 11 14-17h-8l1-8Z" fill="url(#rb-vite)" strokeLinejoin="round" stroke="url(#rb-vite)" strokeWidth="1.5" />
      </>,
    ),
  vue: (p) =>
    svg(
      p,
      <>
        <path d="M25 6h-4.700L16 13.4 11.7 6H7l9 15.600L25 6Z" fill="#41B883" />
        <path d="M20.3 6 16 13.4 11.7 6H15.200L16 7.4 16.8 6h3.500Z" fill="#35495E" />
      </>,
      "0 0 32 32",
    ),
  typescript: (p) =>
    svg(
      p,
      <>
        <rect x="3" y="3" width="26" height="26" rx="6" fill="#3178C6" />
        <text x="16" y="23" textAnchor="middle" fontSize="13" fontWeight="800" fontFamily="Arial, Helvetica, sans-serif" fill="#fff" letterSpacing="-0.3">
          TS
        </text>
      </>,
    ),
  tailwind: (p) =>
    svg(
      p,
      <>
        <path d="M16 8c-3.2 0-5.200 1.600-6 4.800 1.200-1.600 2.600-2.200 4.200-1.800.9.200 1.600.9 2.300 1.600 1.200 1.200 2.600 2.600 5.500 2.600 3.200 0 5.200-1.600 6-4.800-1.200 1.600-2.600 2.200-4.200 1.800-.9-.2-1.600-.9-2.300-1.600C20.300 9.400 18.900 8 16 8Z" fill="#38BDF8" />
        <path d="M10 15.200c-3.200 0-5.200 1.600-6 4.800 1.200-1.600 2.600-2.200 4.200-1.800.9.200 1.600.9 2.300 1.600 1.200 1.200 2.600 2.600 5.500 2.600 3.200 0 5.200-1.600 6-4.800-1.200 1.600-2.600 2.200-4.200 1.800-.9-.2-1.600-.9-2.300-1.600-1.200-1.200-2.600-2.600-5.500-2.600Z" fill="#38BDF8" transform="translate(6 -0.200)" />
      </>,
    ),
  json: (p) =>
    svg(
      p,
      <>
        <rect x="3" y="3" width="26" height="26" rx="6" fill="#F5B83D" />
        <text x="16" y="22" textAnchor="middle" fontSize="14" fontWeight="800" fontFamily="ui-monospace, Menlo, monospace" fill="#3B2A00">
          {"{ }"}
        </text>
      </>,
    ),
};

export interface BrandMarkProps extends MarkProps {
  name: BrandMarkName;
}

/** One of the built-in marks, sized by its parent (`className="size-5"`). */
export function BrandMark({ name, ...props }: BrandMarkProps) {
  return MARKS[name](props);
}
