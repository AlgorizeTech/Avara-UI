import localFont from "next/font/local";

/**
 * Site typography follows the sans-body / serif-heading pairing: DM Sans for
 * body and UI text, Cooper for headings. Both are exposed only as CSS
 * variables (no `.className`) and wired to Tailwind's `--font-sans` /
 * `--font-serif` in globals.css, so the theme customizer can swap the body
 * family by overriding `--font-sans` on <html> without fighting a class
 * selector on <body>.
 */
export const dmSans = localFont({
  src: [
    {
      path: "../../../public/fonts/google/dm-sans-variable.woff2",
      weight: "100 1000",
      style: "normal",
    },
  ],
  variable: "--font-dm-sans",
  display: "swap",
});

/**
 * Cooper* — the heading font, self-hosted from /public/fonts. Both files are
 * variable fonts spanning wght 400–900, so one face per style covers every
 * weight the site uses. The italic lives in ./cooper-italic.ts so it isn't
 * preloaded with the upright.
 */
export const cooper = localFont({
  src: [
    {
      path: "../../../public/fonts/Cooperwght.woff",
      weight: "400 900",
      style: "normal",
    },
  ],
  variable: "--font-cooper",
  display: "swap",
});

export const geistSans = localFont({
  src: [
    {
      path: "../../../public/fonts/google/geist-variable.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-geist-sans",
});

export const geistMono = localFont({
  src: [
    {
      path: "../../../public/fonts/google/geist-mono-variable.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-geist-mono",
});

export const poppins = localFont({
  src: [
    {
      path: "../../../public/fonts/google/poppins-400.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/google/poppins-500.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/fonts/google/poppins-600.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../../public/fonts/google/poppins-700.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-poppins",
  display: "swap",
});

export const plusJakartaSans = localFont({
  src: [
    {
      path: "../../../public/fonts/google/plus-jakarta-sans-variable.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

export const inter = localFont({
  src: [
    {
      path: "../../../public/fonts/google/inter-variable.woff2",
      weight: "300 700",
      style: "normal",
    },
  ],
  variable: "--font-inter",
  display: "swap",
});

export const audiowide = localFont({
  src: [
    {
      path: "../../../public/fonts/google/audiowide-400.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-audiowide",
  display: "swap",
});

export const oswald = localFont({
  src: [
    {
      path: "../../../public/fonts/google/oswald-variable.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  variable: "--font-oswald",
  display: "swap",
});

export const generalSans = localFont({
  src: [
    {
      path: "../../../public/fonts/general-sans/GeneralSans-Extralight.woff2",
      weight: "200",
      style: "normal",
    },
    {
      path: "../../../public/fonts/general-sans/GeneralSans-Light.woff2",
      weight: "300",
      style: "normal",
    },
    {
      path: "../../../public/fonts/general-sans/GeneralSans-Regular.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../../../public/fonts/general-sans/GeneralSans-Medium.woff2",
      weight: "500",
      style: "normal",
    },
    {
      path: "../../../public/fonts/general-sans/GeneralSans-Semibold.woff2",
      weight: "600",
      style: "normal",
    },
    {
      path: "../../../public/fonts/general-sans/GeneralSans-Bold.woff2",
      weight: "700",
      style: "normal",
    },
  ],
  variable: "--font-general-sans",
  display: "swap",
});
