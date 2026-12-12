import {
  Audiowide,
  DM_Sans,
  Geist,
  Geist_Mono,
  Inter,
  Plus_Jakarta_Sans,
  Poppins,
} from "next/font/google";
import localFont from "next/font/local";

/**
 * Site typography follows the sans-body / serif-heading pairing: DM Sans for
 * body and UI text, Cooper for headings. Both are exposed only as CSS
 * variables (no `.className`) and wired to Tailwind's `--font-sans` /
 * `--font-serif` in globals.css, so the theme customizer can swap the body
 * family by overriding `--font-sans` on <html> without fighting a class
 * selector on <body>.
 */
export const dmSans = DM_Sans({
  subsets: ["latin"],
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

export const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
export const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
  display: "swap",
});

export const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-jakarta",
  display: "swap",
});

export const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});

export const audiowide = Audiowide({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-audiowide",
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
