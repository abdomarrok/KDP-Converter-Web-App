/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    swcMinify: true,
    // Enable the App Router (default in Next 14)
    experimental: {
        appDir: true,
    },
};

module.exports = nextConfig;
