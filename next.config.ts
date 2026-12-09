import type { NextConfig } from "next";

// GitHub Pages serves the site from /cms-aila-prototype. The workflow sets BASE_PATH;
// locally it is empty so the app runs at http://localhost:3000/.
const basePath = process.env.BASE_PATH ?? "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  assetPrefix: basePath || undefined,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
