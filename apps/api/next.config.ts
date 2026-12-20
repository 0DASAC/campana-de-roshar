import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@roshar/contracts', '@roshar/database'],
};

export default nextConfig;
