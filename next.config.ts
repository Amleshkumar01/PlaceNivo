import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  // One canonical host. www and the old domain permanently redirect (308) to https://placenivo.in,
  // keeping the path, once those domains are attached to this Vercel project.
  async redirects() {
    return ["www.placenivo.in", "placementsaathi.in", "www.placementsaathi.in"].map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],
      destination: "https://placenivo.in/:path*",
      permanent: true,
    }));
  },
  partialPrefetching: true,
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
