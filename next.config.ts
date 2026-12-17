import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [{ protocol: "https", hostname: "admin.venturacars.my", pathname: "/media/**" }],
  },
  async redirects() {
    return [
      // Old variant spellings people may still link to.
      { source: "/booking", destination: "/booking-form", permanent: true },
      // Old customer agreement links (www.venturacars.my/booking/<id>) now live on the booking site.
      { source: "/booking/:id", destination: "https://booking.venturacars.my/:id", permanent: false },
      { source: "/about", destination: "/about-us", permanent: true },
      { source: "/contact", destination: "https://wa.me/60173167403", permanent: false },
    ];
  },
};

export default nextConfig;
