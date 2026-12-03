"use client";

type LoaderProps = { src: string; width: number; quality?: number };

// Used by every <Image> in the app (see next.config.ts).
// Cloudinary URLs get a resize + auto format/quality transformation,
// e.g. .../upload/abc.jpg -> .../upload/f_auto,q_auto,w_640/abc.jpg
export default function imageLoader({ src, width, quality }: LoaderProps) {
  if (src.includes("res.cloudinary.com") && src.includes("/upload/")) {
    const q = quality ? `q_${quality}` : "q_auto";
    return src.replace("/upload/", `/upload/f_auto,${q},w_${width}/`);
  }
  // Any other image host: use the original image as it is
  return src;
}
