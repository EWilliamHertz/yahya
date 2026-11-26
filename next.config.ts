import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Allow Google Cloud Shell Web Preview URLs to use the dev server (HMR etc.)
  allowedDevOrigins: ["**.cloudshell.dev"],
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
};

export default nextConfig;
