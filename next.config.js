
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['cdn.sanity.io'],
  },
  sassOptions: {
    includePaths: ["styles"],
  },
}

module.exports = nextConfig
