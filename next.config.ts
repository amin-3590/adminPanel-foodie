import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: process.env.API_PROTOCOL as 'http' || 'https',
        hostname: process.env.API_HOSTNAME as string,
      },
    ],
  },
  experimental: {
    serverActions: {
      bodySizeLimit: '100mb', // یا بیشتر، بسته به نیازت
    },
  },
};

export default nextConfig;
