import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    // 90 for the photos in public/images/photos; 75 is the next/image default used everywhere else.
    qualities: [75, 90],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920, 2048, 3840],
  },
  // Dev only (Windows): `next dev` runs generateStaticParams in a child process, which can fail to start with
  // 0xC0000142 (STATUS_DLL_INIT_FAILED) and crash every [param] route. Worker threads run it in-process instead.
  // Production builds (Vercel, Linux) keep Next's defaults.
  ...(process.env.NODE_ENV === "development" && { experimental: { workerThreads: true, cpus: 1 } }),
};

export default nextConfig;
