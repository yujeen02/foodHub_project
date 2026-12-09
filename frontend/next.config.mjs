const backend = process.env.BACKEND_URL || "http://localhost:3000";

/** @type {import('next').NextConfig} */
const nextConfig = {
  turbopack: { root: process.cwd() },
  async rewrites() {
    return [
      { source: "/api/:path*", destination: `${backend}/api/:path*` },
      { source: "/uploads/:path*", destination: `${backend}/uploads/:path*` },
      { source: "/config", destination: `${backend}/config` },
      { source: "/save/:path*", destination: `${backend}/save/:path*` },
    ];
  },
};

export default nextConfig;
