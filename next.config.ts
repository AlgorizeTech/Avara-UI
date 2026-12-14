import type { NextConfig } from "next";
import createMDX from "@next/mdx";
import { formatComponentCount } from "./src/lib/component-count";
import { getInstallCounts } from "./src/lib/install-counts";

// Bundle analyzer for performance monitoring
const withBundleAnalyzer = require("@next/bundle-analyzer")({
  enabled: process.env.ANALYZE === "true",
});

const nextConfig: NextConfig = {
  /* config options here */
  output: "export", // Force static export - no server functions

  // Stamped into both bundles at build time. src/constants/navigation.ts judges
  // time-limited "New" badges against it so server and client always agree.
  env: {
    NEXT_PUBLIC_BUILD_TIME: new Date().toISOString(),
    // Counted from registry.json, which `npm run build` regenerates before
    // `next build`. Read it as COMPONENT_COUNT from src/config/site.ts.
    NEXT_PUBLIC_REGISTRY_COMPONENT_COUNT: formatComponentCount(),
    // Separate installations per docs page, shown in the sidebar.
    NEXT_PUBLIC_INSTALL_COUNTS: JSON.stringify(getInstallCounts()),
  },
  trailingSlash: false,
  reactStrictMode: true,
  pageExtensions: ["js", "jsx", "ts", "tsx", "md", "mdx"],

  // Type and lint checks are skipped here because they exhaust memory on the
  // deploy hosts. They are enforced in CI (.github/workflows/registry.yml) and
  // locally by `npm run build:full`. This repo publishes source code as a
  // shadcn registry, so keep that CI job a required check on main.
  typescript: {
    ignoreBuildErrors: true,
  },

  // SEO and Performance Optimizations
  compress: true,
  poweredByHeader: false,

  // Image optimization for static export
  images: {
    loader: "custom",
    loaderFile: "./image-loader.js",
    remotePatterns: [
      { protocol: "https", hostname: "i.postimg.cc" },
      { protocol: "https", hostname: "i.pinimg.com" },
      { protocol: "https", hostname: "avatars.githubusercontent.com" },
    ],
  },

  // Static export doesn't support headers() or redirects()
  // These will be handled by your hosting provider (Vercel)

  // Experimental features for better performance
  experimental: {
    optimizePackageImports: [
      "lucide-react",
      "motion/react",
      "@radix-ui/react-icons",
    ],
    scrollRestoration: true,
  },
};

const withMDX = createMDX({
  extension: /\.(md|mdx)$/,
  options: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
});

export default withBundleAnalyzer(withMDX(nextConfig));
