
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
    const ignored = config.watchOptions.ignored;
    const ignoredPaths = Array.isArray(ignored) ? ignored : [ignored].filter(Boolean);

    config.watchOptions.ignored = [
        ...ignoredPaths,
        '**/scripts/**',
    ];
    
    return config;
  },
};

export default nextConfig;
