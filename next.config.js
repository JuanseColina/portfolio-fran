// Archivo convertido desde next.config.ts

const nextConfig = {
  // Optimize images
  images: {
    formats: ['image/webp', 'image/avif'],
  },
  
  // Enable compression
  compress: true,
  
  // Optimize bundle
  experimental: {
    // optimizeCss: true, // Disabled due to critters dependency
  },
  
  // Webpack optimizations
  webpack: (config, { isServer }) => {
    if (!isServer) {
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
  
  // Performance optimizations
  poweredByHeader: false,
  generateEtags: false,
  
  // Output configuration
  output: 'standalone',
};

module.exports = nextConfig; 