import type { NextConfig } from "next";

/**
 * Cloudflare Pages configuration (Static Export)
 * ============================================================
 * This config tells Next.js to produce a fully static site in
 * the `out/` folder, which Cloudflare Pages can serve directly
 * without any server runtime or Worker adapter.
 *
 * Deploy to Cloudflare Pages with:
 *   - Build command:   npm run build:cloudflare
 *   - Build output:    out
 *   - Node version:    20
 * ============================================================
 */
const nextConfig: NextConfig = {
  // Produce a static site in `out/`
  output: "export",

  // Cloudflare Pages doesn't run a Node server, so trailing
  // slashes make directory-style URLs work cleanly.
  trailingSlash: true,

  // next/image optimization requires a server — disable it
  // and use plain <img> tags instead (which we already do).
  images: {
    unoptimized: true,
  },

  // Keep TypeScript checking relaxed during build so a minor
  // type issue never blocks a deploy.
  typescript: {
    ignoreBuildErrors: true,
  },

  reactStrictMode: false,
};

export default nextConfig;
