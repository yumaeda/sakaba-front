/** @type {import('next').NextConfig} */
const nextConfig = {
     output: 'standalone',
     reactStrictMode: true,
     images: {
         remotePatterns: [
             {
                 protocol: 'https',
                 hostname: 'd1ds2m6k69pml3.cloudfront.net',
             },
         ],
         },
      }

module.exports = nextConfig
