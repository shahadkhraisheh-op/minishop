const baseUrl = "https://dummyjson.com/products";

import type { Category } from "../types/Category";

import type { Product, ProductResponse } from "../types/Product";
const BASE_URL = "https://dummyjson.com/products";

export function getProducts(signal?: AbortSignal): Promise<ProductResponse> {
  return fetch(`${BASE_URL}?limit=24`, { signal }).then((response) => {
    if (!response.ok) {
      throw new Error("Couldn't load products.");
    }
    return response.json();
  });
}
export function getCategories(signal?: AbortSignal): Promise<Category[]> {
  return fetch(`${BASE_URL}/categories`, { signal }).then((response) => {
    if (!response.ok) {
      throw new Error("Couldn't load categories.");
    }
    return response.json();
  });
}
export function searchProducts(
  query: string,
  signal?: AbortSignal,
): Promise<ProductResponse> {
  return fetch(`${BASE_URL}/search?q=${encodeURIComponent(query)}&limit=0`, {
    signal,
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Couldn't search products.");
    }

    return response.json();
  });
}

// Get products by category

export function getProductsByCategory(
  category: string,
  signal?: AbortSignal,
): Promise<ProductResponse> {
  return fetch(
    `${BASE_URL}/category/${encodeURIComponent(category)}?limit=24`,
    { signal },
  ).then((response) => {
    if (!response.ok) {
      throw new Error("Couldn't load category products.");
    }

    return response.json();
  });
}

// Get product by ID

export function getProductById(
  id: string | number,
  signal?: AbortSignal,
): Promise<Product> {
  return fetch(`${BASE_URL}/${encodeURIComponent(String(id))}`, {
    signal,
  }).then((response) => {
    if (!response.ok) {
      throw new Error("Product not found.");
    }

    return response.json();
  });
}
