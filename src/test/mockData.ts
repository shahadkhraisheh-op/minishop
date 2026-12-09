import type { Product } from "../types/Product";
import type { CartItem } from "../types/CartItem";

export const mockProduct: Product = {
  id: 9,
  title: "Red Nail Polish",
  description: "A rich and glossy red nail polish.",
  category: "beauty",
  price: 8.99,
  discountPercentage: 10,
  rating: 4.3,
  stock: 79,
  brand: "Essence",
  thumbnail: "nail-polish.png",
  images: ["nail-polish.png"],
};

export const mockProduct2: Product = {
  id: 5,
  title: "Eyeshadow Palette",
  description: "A colorful eyeshadow palette.",
  category: "beauty",
  price: 19.99,
  discountPercentage: 12,
  rating: 4.5,
  stock: 20,
  brand: "Essence",
  thumbnail: "eyeshadow.png",
  images: ["eyeshadow.png"],
};

export const mockCartItems: CartItem[] = [
  {
    product: mockProduct,
    quantity: 2,
  },
  {
    product: mockProduct2,
    quantity: 1,
  },
];

export const mockCategories = [
  {
    slug: "beauty",
    name: "Beauty",
    url: "https://dummyjson.com/products/category/beauty",
  },
  {
    slug: "fragrances",
    name: "Fragrances",
    url: "https://dummyjson.com/products/category/fragrances",
  },
];
