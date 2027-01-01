import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Standalone output bundles only required dependencies for lean Docker/Railway deploys
  output: "standalone",
};

export default nextConfig;
