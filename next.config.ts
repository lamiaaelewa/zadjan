import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

const nextConfig: NextConfig = {
  // Each page becomes <path>/index.html, which a static host serves directly.
  trailingSlash: true,
  // A static site has no image server.
  images: { unoptimized: true },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default function config(phase: string): NextConfig {
  // The build is a static export. A static export cannot redirect, so this is left
  // off in development, where "/" has to lead to the English home page.
  // (On Netlify, the redirect in netlify.toml does that.)
  if (phase !== PHASE_DEVELOPMENT_SERVER) return { ...nextConfig, output: "export" };

  return {
    ...nextConfig,
    async redirects() {
      return [{ source: "/", destination: "/en/", permanent: false }];
    },
  };
}
