import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Static export — GitHub Pages serves plain files, no Node server.
  // `next build` now emits an `out/` directory.
  output: "export",
  // No next/image today; this guards against a future <Image> import
  // silently breaking the static build.
  images: { unoptimized: true },
  // Emits directory-style paths (/foo/index.html) — friendlier for static hosts.
  trailingSlash: true,
};

export default nextConfig;
