import path from 'node:path'

/** @type {import('next').NextConfig} */
const nextConfig = {
  // A folder of plain files, out/, that any static host can serve.
  output: 'export',
  // Set BASE_PATH=/folder when the page will live in a subfolder.
  basePath: process.env.BASE_PATH || '',
  // Keep the build inside this folder when it sits in a larger repo.
  turbopack: { root: path.resolve('.') },
  outputFileTracingRoot: path.resolve('.'),
}

export default nextConfig
