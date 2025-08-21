
import type {NextConfig} from 'next';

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
    // Exclude the scripts directory from webpack's file watching to improve performance.
    config.watchOptions = {
      ...config.watchOptions,
      ignored: [
        ...(config.watchOptions.ignored || []),
        '**/scripts/**',
      ],
    };
    return config;
  },
};

export default nextConfig;
