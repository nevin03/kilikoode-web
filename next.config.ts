import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // Dish photos live on Cloudinary, which already resizes and compresses images.
    // This loader asks Cloudinary for the right size instead of using Vercel's image optimizer.
    loader: "custom",
    loaderFile: "./src/lib/image-loader.ts",
  },
};

export default nextConfig;
