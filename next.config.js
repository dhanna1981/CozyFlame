/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // appDir is enabled by default in current Next.js versions
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: []
  }
}

module.exports = nextConfig
