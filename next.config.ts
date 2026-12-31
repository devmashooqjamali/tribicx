import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Graphic Design and Social Media Marketing used to share /services/digital-marketing
  async redirects() {
    return [
      // The list of industries lives under Resources; each industry has its own page below /industries
      { source: "/industries", destination: "/resources/industries", permanent: false },
      {
        source: "/services/digital-marketing/:sub(brand-identity-guidelines|ui-ux-product-mockups|ad-creatives-carousels|print-pitch-materials)",
        destination: "/services/graphic-design/:sub",
        permanent: true,
      },
      // This service is no longer offered
      { source: "/services/blockchain-development/:path*", destination: "/services", permanent: false },
      { source: "/services/digital-marketing/:sub", destination: "/services/social-media-marketing/:sub", permanent: true },
      { source: "/services/digital-marketing", destination: "/services/social-media-marketing", permanent: true },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
