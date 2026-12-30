import createMDX from "@next/mdx";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
    // The root layout is below [lang], so there is none for unknown addresses.
    globalNotFound: true,
  },
  // Without mdx here, the pages of the docs get another copy of React and fail in `next dev`.
  pageExtensions: ["ts", "tsx", "mdx"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  redirects: async () => [
    // Browsers ask for this by themselves, and [lang] would take it for a language.
    { source: "/favicon.ico", destination: "/icon.svg", permanent: false },
    {
      source: "/",
      // Android still sends the old code "in" for Indonesian in places.
      has: [{ type: "header", key: "accept-language", value: "(id|in)\\b.*" }],
      destination: "/id",
      permanent: false,
    },
    { source: "/", destination: "/en", permanent: false },
  ],
};

const withMDX = createMDX({
  options: { remarkPlugins: ["remark-gfm"], rehypePlugins: ["rehype-slug"] },
});

export default withMDX(nextConfig);
