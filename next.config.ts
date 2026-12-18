import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";

/**
 * Canonical URLs, Open Graph and JSON-LD all use the site's own address, so a
 * production build without one (or with localhost) would publish broken links
 * to search engines. Stop the build instead, with a clear message.
 */
function checkSiteUrl() {
  const url = process.env.NEXT_PUBLIC_SITE_URL?.trim() || process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (!url) {
    throw new Error("NEXT_PUBLIC_SITE_URL is not set. Set it to the live address (e.g. https://www.yourdomain.in) before building for production.");
  }
  if (/(^|\/\/)(localhost|127\.0\.0\.1|0\.0\.0\.0)([:/]|$)/i.test(url)) {
    throw new Error(`NEXT_PUBLIC_SITE_URL is "${url}". Use the live address (e.g. https://www.yourdomain.in), not localhost, for a production build.`);
  }
  if (/your-domain\.com/i.test(url)) {
    throw new Error("NEXT_PUBLIC_SITE_URL is still the example value from .env.example. Set it to the live address.");
  }
}

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Dev only: lets a phone on the same Wi-Fi open http://<this-pc-ip>:3000.
  // Without it Next blocks the dev endpoints and the page never hydrates.
  allowedDevOrigins: ["192.168.*.*", "10.*.*.*", "172.*.*.*"],
  images: {
    formats: ["image/avif", "image/webp"],
    // The widest slot is 1280px: nothing needs the 3840px default.
    deviceSizes: [360, 420, 640, 750, 828, 1080, 1280, 1600, 1920],
    qualities: [75, 90],
    remotePatterns: [
      // Thumbnails uploaded from the admin (Vercel Blob)
      { protocol: "https", hostname: "*.public.blob.vercel-storage.com" },
      // Auto thumbnails for YouTube links
      { protocol: "https", hostname: "i.ytimg.com" },
    ],
  },
  // PGlite (the local dev database) ships a WASM build of Postgres; load it with
  // Node's own require instead of bundling it.
  serverExternalPackages: ["@electric-sql/pglite"],
  experimental: {
    serverActions: {
      // Thumbnail uploads go through a server action. Vercel functions accept
      // up to 4.5 MB, so 4 MB leaves room for the multipart overhead.
      bodySizeLimit: "4mb",
    },
  },
  async redirects() {
    return [
      // Old routes from the previous version of the site. /projects/:slug is in
      // src/proxy.ts (withdrawn slugs must 410, not redirect) and /showreel in
      // src/app/showreel/route.ts (it depends on whether a reel exists).
      { source: "/projects", destination: "/work", permanent: true },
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

export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD) checkSiteUrl();
  return nextConfig;
}
