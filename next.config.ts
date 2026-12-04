import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // SPA port: pages render on demand (localStorage auth, time-dependent UI),
  // so the Cache Components defaults are off — `dynamic = 'force-dynamic'`
  // on the routes opts them out of static prerendering.
  cacheComponents: false,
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
