import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Gói gọn để chạy trên VPS: node .next/standalone/server.js
  output: "standalone",
  experimental: {
    // Cho phép tải video nền (tối đa 40MB) lên qua trang admin.
    serverActions: { bodySizeLimit: "45mb" },
    proxyClientMaxBodySize: "45mb",
  },
};

export default nextConfig;
