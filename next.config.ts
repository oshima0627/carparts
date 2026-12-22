import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // 完全静的出力（out/）。Cloudflare Workers Static Assets で配信する。
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  reactStrictMode: true,
};

export default nextConfig;
