import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Адмінка Keystatic відкривається і з 127.0.0.1 (потрібно для GitHub App).
  allowedDevOrigins: ["127.0.0.1"],
  cacheComponents: true,
  partialPrefetching: true,
  // Two root layouts (site and admin) leave no shared one for 404.
  experimental: {
    globalNotFound: true,
  },
  // Case pages read content files; keep them in the server bundle so that
  // an unknown or draft address can be answered with 404 at runtime.
  // "/" and "/work" need them too: in preview mode they are read per request.
  outputFileTracingIncludes: {
    "/": ["./src/content/work/**/*"],
    "/work": ["./src/content/work/**/*"],
    "/work/[slug]": ["./src/content/work/**/*"],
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
