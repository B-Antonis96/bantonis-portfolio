import type { NextConfig } from "next";

/////////////////////
//// NEXT CONFIG ///
/////////////////////

// Block nextConfig: Sets the Next.js runtime options for strict React checks and headers.
const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
};

export default nextConfig;
