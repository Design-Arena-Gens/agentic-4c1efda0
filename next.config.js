/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Using data URLs for local uploads; no external domains needed
    unoptimized: true
  },
  experimental: {}
};

module.exports = nextConfig;

