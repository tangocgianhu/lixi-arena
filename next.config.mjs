/** @type {import('next').NextConfig} */
const repoBase = process.env.PAGES_BASE_PATH ?? ""

const nextConfig = {
  // Static HTML export so the demo can be hosted on GitHub Pages
  output: "export",
  basePath: repoBase,
  images: { unoptimized: true },
  devIndicators: false,
}

export default nextConfig
