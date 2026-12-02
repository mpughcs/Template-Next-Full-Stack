import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactCompiler: true,
  // Without this, Next picks /Users/maxpugh/package-lock.json as the workspace
  // root and Turbopack scans the entire home tree (very slow compiles).
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
