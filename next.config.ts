import type { NextConfig } from "next";

const pages = process.env.NEXT_PUBLIC_PAGES_PREVIEW === "true";

const nextConfig: NextConfig = {
  ...(pages && {
    output: "export",
    basePath: process.env.NEXT_PUBLIC_PAGES_BASE_PATH ?? "",
    trailingSlash: true,
  }),
  images: { formats: ["image/avif", "image/webp"], unoptimized: pages },
  turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
};
export default nextConfig;
