import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Local assets are used by default. Remote placeholder photography
    // (e.g. Unsplash) can be referenced from src/data/images.ts.
    remotePatterns: [new URL("https://images.unsplash.com/**")],
    qualities: [75, 85],
  },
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
