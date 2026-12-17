import type { NextConfig } from "next";

const API_ORIGIN = process.env.DJANGO_API_ORIGIN || "https://admin.venturacars.my";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "admin.venturacars.my", pathname: "/media/**" }],
  },
  async rewrites() {
    return [{ source: "/api/home/:path*", destination: `${API_ORIGIN}/api/home/:path*` }];
  },
  async redirects() {
    return [
      // Old variant spellings people may still link to.
      { source: "/booking", destination: "/booking-form", permanent: true },
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/contact", destination: "https://wa.me/60173167403", permanent: false },
    ];
  },
};

export default nextConfig;
