import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // Inbox replies carry attachments (up to 18 MB, lib/inbox-format.ts). The inbox runs under npm run dev only, so the
  // live site keeps the 1 MB default for its forms.
  ...(process.env.NODE_ENV === "development" ? { experimental: { serverActions: { bodySizeLimit: "20mb" } } } : {}),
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
