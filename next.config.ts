import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  // Two root layouts (site and admin) leave no shared one for 404.
  experimental: {
    globalNotFound: true,
  },
  // Built Storybook lives in public/storybook; serve its index at /storybook and /storybook/.
  // The trailing slash must stay: Storybook's index.html uses relative paths.
  skipTrailingSlashRedirect: true,
  async rewrites() {
    return [
      { source: "/storybook", destination: "/storybook/index.html" },
      { source: "/storybook/", destination: "/storybook/index.html" },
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
