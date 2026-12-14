import type { NextConfig } from "next";

// Static export: the whole site is plain files served by Cloudflare Pages.
// The only server code is functions/api/access.ts (a Cloudflare Pages Function with D1).
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: false,
  images: { unoptimized: true },
  reactCompiler: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
