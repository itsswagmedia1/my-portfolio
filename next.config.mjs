// NEXT_PUBLIC_BASE_PATH is set by GitHub Actions to /<repo-name>
// Leave it empty for local dev
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",          // static HTML export — required for GitHub Pages
  trailingSlash: true,       // each page → its own folder (GitHub Pages needs this)
  images: { unoptimized: true },
  basePath,
  assetPrefix: basePath,
};

export default nextConfig;
