/** @type {import('next').NextConfig} */
const path = require('path')

const nextConfig = {
  turbopack: {
    root: path.resolve(__dirname),
  },
  serverExternalPackages: ['ws', '@neondatabase/serverless'],
  devIndicators: false,
}

module.exports = nextConfig