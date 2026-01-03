/** @type {import('next').NextConfig} */
const nextConfig = {
  // 1. Create a standalone build (more robust for Azure)
  output: "standalone",
  
  // 2. Ignore all TypeScript errors during build
  typescript: {
    ignoreBuildErrors: true,
  },

  // 3. Ignore all ESLint errors during build
  eslint: {
    ignoreDuringBuilds: true,
  },
};

export default nextConfig;