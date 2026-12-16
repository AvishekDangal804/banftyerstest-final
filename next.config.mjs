/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // AVIF first (smallest), WebP as the fallback.
    formats: ["image/avif", "image/webp"],
    remotePatterns: [],
  },
};

export default nextConfig;
