import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Event cover images uploaded through Django (Phase 1: served by Django while developing).
    remotePatterns: [
      { protocol: "http", hostname: "localhost", port: "8000", pathname: "/media/**" },
    ],
  },
};

export default nextConfig;
