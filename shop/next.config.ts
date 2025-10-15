import type { NextConfig } from "next";

const assetPrefix = process.env.SHOP_ASSET_PREFIX ?? "http://localhost:3002";

const nextConfig: NextConfig = {
  basePath: "/shop",
  assetPrefix,
};

export default nextConfig;
