import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // We need this to allow the library to run in the server action
  serverExternalPackages: ["pdf2json"], 
  typescript: {
    ignoreBuildErrors: true,
  },
};

export default nextConfig;