/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  // Next.js 15 optimized logging for debugging agentic cycles in development
  logging: {
    fetches: {
      fullUrl: true,
    },
  },

  // Ensure heavy libraries used in document processing/legal logic don't break the build
  serverExternalPackages: [
    'canvas',
    'pdf-parse',
    '@pinecone-database/pinecone',
    'langchain',
  ],

  // Configuration for handling document uploads and Supabase storage icons
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.supabase.co',
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },

  // Proxying requests to the FastAPI Orchestrator to avoid CORS issues and maintain secure session handling
  async rewrites() {
    return [
      {
        source: '/api/v1/:path*',
        destination: process.env.NODE_ENV === 'development' 
          ? 'http://127.0.0.1:8000/api/v1/:path*' 
          : `${process.env.API_GATEWAY_URL}/api/v1/:path*`,
      },
    ];
  },

  // Hardened security headers for VideshFlow compliance standards
  async headers() {
    const securityHeaders = [
      {
        key: 'X-DNS-Prefetch-Control',
        value: 'on',
      },
      {
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains; preload',
      },
      {
        key: 'X-Frame-Options',
        value: 'SAMEORIGIN',
      },
      {
        key: 'X-Content-Type-Options',
        value: 'nosniff',
      },
      {
        key: 'Referrer-Policy',
        value: 'origin-when-cross-origin',
      },
      {
        key: 'Permissions-Policy',
        value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()',
      },
    ];

    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },

  // Optimization for large legal text chunks and JSONB schema handling
  experimental: {
    optimizePackageImports: [
      '@tabler/icons-react',
      'lucide-react',
      'framer-motion',
      '@tanstack/react-query',
    ],
    // Helps with heavy computation if agentic logic leaks into Server Components
    serverSourceMaps: false,
  },

  // Production-ready compression
  compress: true,

  // Ensure IEC codes and FEMA circulars are handled as static assets if necessary
  staticPageGenerationTimeout: 120,
};

export default nextConfig;