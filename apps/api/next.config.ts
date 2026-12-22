import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@roshar/contracts', '@roshar/database', '@roshar/dominio'],
};

export default nextConfig;
