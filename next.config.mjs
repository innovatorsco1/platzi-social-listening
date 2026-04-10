/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  basePath: '/platzi-social-listening',
  assetPrefix: '/platzi-social-listening/',
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
