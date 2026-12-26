import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["three"],
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    const to = (source: string, destination: string, permanent = true) => ({ source, destination, permanent });
    return [
      to("/services/duct-cleaning-dubai", "/services/duct-cleaning"),
      to("/services/ac-duct-cleaning", "/services/duct-cleaning"),
      to("/services/hvac-duct-cleaning", "/services/duct-cleaning"),
      to("/services/air-duct-inspection", "/services/duct-inspection"),
      to("/services/residential-duct-cleaning", "/villa-apartment-ducts"),
      to("/services/commercial-duct-cleaning", "/office-shop-ducts"),
      // Pages that need the backend or real content are parked until those exist.
      to("/account", "/booking", false),
      to("/account/report", "/booking", false),
      to("/booking/manage", "/booking", false),
      to("/reviews", "/", false),
      to("/gallery", "/3d-experience", false),
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
      {
        source: "/models/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
};

export default nextConfig;
