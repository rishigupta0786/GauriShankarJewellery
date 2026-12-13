import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // A stray package.json higher up (C:\Users\Rishi) can make Turbopack pick the wrong
  // workspace root and fail to resolve "tailwindcss". Pin it to this project.
  turbopack: { root: path.resolve(process.cwd()) },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dv10rj7fg/**", // Your specific cloud name
      },
    ],
  },
};

export default nextConfig;
