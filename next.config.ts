import type { NextConfig } from "next";

/**
 * Static export for GitHub Pages (thedgarg31.github.io).
 * - `output: "export"` writes plain HTML/CSS/JS to `out/`.
 * - `trailingSlash` makes every route a folder with index.html, which GitHub Pages serves directly.
 * - Images are pre-sized JPEGs in /public, so the runtime image optimiser is not needed.
 * See docs/DEPLOYMENT.md.
 */
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  turbopack: {
    root: __dirname,
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
