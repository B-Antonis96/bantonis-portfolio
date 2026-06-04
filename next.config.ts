import type { NextConfig } from "next";

/////////////////////
//// NEXT CONFIG ///
/////////////////////

// Block nextConfig: Sets the Next.js runtime options for strict React checks and headers.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  output: "export",
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
