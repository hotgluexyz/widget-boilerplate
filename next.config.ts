import type { NextConfig } from "next";
import path from 'path';

const nextConfig: NextConfig = {
  /* config options here */
  transpilePackages: ['@hotglue/widget'],
  outputFileTracingRoot: path.join(__dirname, '../'),
  output: 'export'
};

export default nextConfig;
