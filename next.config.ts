import type { NextConfig } from "next";

// Host-agnostic export. BASE_PATH is empty by default (site root: Netlify, Vercel, any static server,
// EnsembleOn preview). Only the GitHub Pages workflow sets BASE_PATH=/cms-aila-prototype.
const raw = (process.env.BASE_PATH ?? "").trim().replace(/\/+$/, "");
const basePath = raw && !raw.startsWith("/") ? `/${raw}` : raw;

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
