import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 31536000,
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
  },
  experimental: {
    optimizePackageImports: ["lucide-react"],
  },
  async headers() {
    return [
      {
        source: "/media/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
      {
        source: "/en",
        headers: [
          {
            key: "Content-Language",
            value: "en",
          },
        ],
      },
      {
        source: "/en/:path*",
        headers: [
          {
            key: "Content-Language",
            value: "en",
          },
        ],
      },
      {
        source: "/ar",
        headers: [
          {
            key: "Content-Language",
            value: "ar",
          },
        ],
      },
      {
        source: "/ar/:path*",
        headers: [
          {
            key: "Content-Language",
            value: "ar",
          },
        ],
      },
      {
        source: "/(.*)",
        headers: [
          {
            key: "X-Content-Type-Options",
            value: "nosniff",
          },
          {
            key: "Referrer-Policy",
            value: "strict-origin-when-cross-origin",
          },
          {
            key: "X-Frame-Options",
            value: "SAMEORIGIN",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/:locale(en|ar)/visit",
        destination: "/:locale/contact",
        permanent: true,
      },
      {
        source: "/:locale(en|ar)/private-events",
        destination: "/:locale/experiences#private-events",
        permanent: true,
      },
      {
        source: "/:locale(en|ar)/book",
        destination: "/:locale/experiences?reserve=1",
        permanent: true,
      },
      {
        source: "/:locale(en|ar)/experiences/:slug(main-restaurant|boat|private-yacht|elite)",
        destination: "/:locale/experiences?venue=:slug",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return [
      {
        source: "/api/bookings",
        destination: "/api/concierge?kind=booking",
      },
      {
        source: "/api/events",
        destination: "/api/concierge?kind=event",
      },
    ];
  },
};

export default nextConfig;
