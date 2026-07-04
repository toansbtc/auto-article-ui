import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  rewrites() {
    return [
      {
        source: "/bai-viet/:slug",
        destination: "/myArticle/:slug",
      },
    ];
  },
  /* config options here */
};

export default nextConfig;
