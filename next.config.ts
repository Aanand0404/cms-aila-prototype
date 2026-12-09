import { existsSync } from "node:fs";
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
  // Option B links only show when its folder is present in the project.
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SHOW_OPTION_B: existsSync("src/app/option-b") ? "1" : "0" },
};

export default nextConfig;
