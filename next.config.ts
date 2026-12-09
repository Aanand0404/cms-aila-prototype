import { existsSync } from "node:fs";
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
  // Option B links only show when its folder is present in the project.
  env: { NEXT_PUBLIC_BASE_PATH: basePath, NEXT_PUBLIC_SHOW_OPTION_B: existsSync("src/app/option-b") ? "1" : "0" },
};

export default nextConfig;
