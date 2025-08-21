
import type {NextConfig} from 'next';
import path from 'path';

const nextConfig: NextConfig = {
  experimental: {
    //
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  eslint: {
    ignoreDuringBuilds: true,
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        port: '',
        pathname: '/**',
      },
    ],
  },
  webpack: (config, { isServer }) => {
    // Add a rule to ignore the scripts directory
    config.module.rules.forEach((rule) => {
      if (rule && typeof rule === 'object' && rule.exclude) {
        if (Array.isArray(rule.exclude)) {
          rule.exclude.push(path.resolve(__dirname, 'scripts'));
        } else {
          rule.exclude = [rule.exclude, path.resolve(__dirname, 'scripts')];
        }
      }
    });

    return config;
  },
};

export default nextConfig;
