import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required for Docker deployment
  output: "standalone",

  // Remove console log on production
  compiler: {
    removeConsole: process.env.NODE_ENV === "production",
  },

  // Optional: React Compiler for better performance (React 19 compatible)
  reactCompiler: true,

  // Optional: Development preferences
  devIndicators: false,
};

export default nextConfig;
