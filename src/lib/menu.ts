// Shared types and helpers (safe to use in both server and client components)

// Your public menu API. Can be changed with the NEXT_PUBLIC_API_URL environment variable.
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "https://my-kilikoode.vercel.app";

// GET /api/menu
export type MenuItem = {
  id: number;
  name: string;
  shortDescription: string;
  price: number;
  offerPrice: number;
  image: string;
};

// GET /api/menu/:id
export type MenuItemDetail = {
  id: number;
  name: string;
  longDescription: string;
  price: number;
  offerPrice: number;
  images: string[];
};

export const hasOffer = (d: { price: number; offerPrice: number }) =>
  d.offerPrice != null && Number(d.offerPrice) < Number(d.price);

export const rupee = (n: number) => "₹" + Number(n).toLocaleString("en-IN");
