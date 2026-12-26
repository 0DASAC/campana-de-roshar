import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  serverExternalPackages: ["@node-rs/argon2"],
  transpilePackages: ['@roshar/contracts', '@roshar/database', '@roshar/dominio'],
};

export default nextConfig;
