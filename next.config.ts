import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // "standalone" menghasilkan server mandiri di .next/standalone,
  // dipakai oleh Dockerfile (VPS + Coolify). Vercel mengabaikan opsi ini.
  output: "standalone",
  poweredByHeader: false,
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    formats: ["image/avif", "image/webp"],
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
