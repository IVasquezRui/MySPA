import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: process.env.DOCKER_BUILD === "true" ? "standalone" : undefined,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/projects",
        destination: "/proyectos",
        permanent: true,
      },
      {
        source: "/projects/:slug",
        destination: "/proyectos/:slug",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
