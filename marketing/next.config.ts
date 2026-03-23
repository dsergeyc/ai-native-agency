import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  /** Set for GitHub Project Pages: basePath: "/ai-native-agency" */
};

export default nextConfig;
