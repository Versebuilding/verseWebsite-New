import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  // Keep Amplify exports from replacing chunks used by the running dev server.
  return {
    ...(phase === PHASE_DEVELOPMENT_SERVER
      ? { distDir: ".next-dev" }
      : { output: "export" }),
    trailingSlash: true,
    images: { unoptimized: true },
  };
}
