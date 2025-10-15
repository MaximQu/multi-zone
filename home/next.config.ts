import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      // Blog zone rewrites (port 3001)
      {
        source: "/blog",
        destination: "http://localhost:3001/blog",
      },
      {
        source: "/blog/:path*",
        destination: "http://localhost:3001/blog/:path*",
      },
      // Shop zone rewrites (port 3002)
      {
        source: "/shop",
        destination: "http://localhost:3002/shop",
      },
      {
        source: "/shop/:path*",
        destination: "http://localhost:3002/shop/:path*",
      },
      // Docs zone rewrites (port 3003)
      {
        source: "/docs",
        destination: "http://localhost:3003/docs",
      },
      {
        source: "/docs/:path*",
        destination: "http://localhost:3003/docs/:path*",
      },
      // Dashboard zone rewrites (port 3004)
      {
        source: "/dashboard",
        destination: "http://localhost:3004/dashboard",
      },
      {
        source: "/dashboard/:path*",
        destination: "http://localhost:3004/dashboard/:path*",
      },
    ];
  },
};

export default nextConfig;
