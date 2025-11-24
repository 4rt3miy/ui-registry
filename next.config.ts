import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Force output file tracing to stay within this workspace to avoid picking up parent lockfiles.
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
