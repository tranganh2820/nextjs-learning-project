import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // ISSUE: No strict mode enabled (should enable for development warnings)
  // reactStrictMode: true,
  
  // ISSUE: No image optimization configuration
  // images: {
  //   remotePatterns: [
  //     {
  //       protocol: 'https',
  //       hostname: '**',
  //     },
  //   ],
  // },

  // ISSUE: No caching strategy defined
  // headers: async () => {
  //   return [
  //     {
  //       source: '/:path*',
  //       headers: [
  //         {
  //           key: 'Cache-Control',
  //           value: 'public, max-age=3600, s-maxage=86400',
  //         },
  //       ],
  //     },
  //   ];
  // },

  // ISSUE: No environment validation
  // env: {
  //   NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  // },
};

export default nextConfig;
