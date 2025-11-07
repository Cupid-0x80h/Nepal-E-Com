/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost', 'supabase.co', 'via.placeholder.com'],
    unoptimized: true,
  },
}

module.exports = nextConfig

