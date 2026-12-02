import type { NextConfig } from "next";

/**
 * Static export: `npm run build` outputs a fully static site to /out that can
 * be hosted anywhere (Vercel, Netlify, GitHub Pages, Cloudflare Pages, S3...).
 *
 * Hosting in a sub-folder (e.g. GitHub Pages at username.github.io/repo)?
 * Build with NEXT_PUBLIC_BASE_PATH=/repo.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || undefined;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  devIndicators: false,
};

export default nextConfig;
