import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "s4.anilist.co",
      },
      {
        protocol: "https",
        hostname: "s1.anilist.co",
      },
      {
        protocol: "https",
        hostname: "s2.anilist.co",
      },
      {
        protocol: "https",
        hostname: "s3.anilist.co",
      },
      {
        protocol: "https",
        hostname: "live.staticflickr.com",
      },
    ],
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
