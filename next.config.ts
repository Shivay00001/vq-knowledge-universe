import type { NextConfig } from "next";

// The normal build serves through `next start`. Set KU_STATIC_EXPORT=1 (or run
// `npm run build:export`) to write a static site to out/ for static hosting.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  ...(process.env.KU_STATIC_EXPORT === "1"
    ? { output: "export" as const, images: { unoptimized: true } }
    : {}),
};

export default nextConfig;
