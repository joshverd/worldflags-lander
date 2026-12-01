import type { NextConfig } from "next";
import { SITE_PREFIX } from "./src/lib/prefix";

// Assets load from /site/_next/... in production; see src/lib/prefix.ts.

const nextConfig: NextConfig = {
  // Static site: `next build` writes plain HTML/CSS/JS to ./out
  output: "export",
  assetPrefix: SITE_PREFIX || undefined,
};

export default nextConfig;
