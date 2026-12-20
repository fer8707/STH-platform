/** @type {import('next').NextConfig} */
const nextConfig = {
  // Genera .next/standalone: imagen Docker pequeña (menor costo en Cloud Run)
  output: 'standalone',
};

export default nextConfig;
