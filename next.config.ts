import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'tajysjunoobjmyncpdft.supabase.co',
      },
      // Temporary: 35 real FinerWorks artworks added in the Nov 2026 catalog
      // rebuild are hotlinked straight from FinerWorks' own CDN since no
      // local file has been uploaded for them yet. Remove once those are
      // downloaded into public/images/works/.
      {
        protocol: 'https',
        hostname: 'finerworks-inventory-files.s3.us-east-1.amazonaws.com',
      },
      {
        protocol: 'https',
        hostname: 'inventory.finerworks.com',
      },
    ],
  },
  // This project lives nested inside the protolabsglobal-main-shell repo,
  // which has its own package-lock.json — Turbopack otherwise infers that
  // as the workspace root instead of this directory. Pinning it here
  // avoids the ambiguity (and the build warning it produces).
  turbopack: {
    root: path.join(__dirname),
  },
};

export default nextConfig;
