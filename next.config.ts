import type { NextConfig } from "next";

// Every page is built ahead of time into ./out and served as a static file.
// The only server code is worker/index.ts (checkout and order saving).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" },
    },
  },
};

export default nextConfig;
