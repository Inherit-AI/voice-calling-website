import type { NextConfig } from "next";

const repoName = "voice-calling-website";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  output: "export",
  basePath: `/${repoName}`,
  images: {
    unoptimized: true,
  },
  experimental: {
    ppr: false,
  },
};

export default nextConfig;
