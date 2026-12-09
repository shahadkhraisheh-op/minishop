import { get } from "./apiClinet";

import type { Category } from "../types/Category";
import type { Product, ProductResponse } from "../types/Product";

export const PAGE_SIZE = 12;


export function getProducts(
  page: number = 1,
  signal?: AbortSignal,
): Promise<ProductResponse> {
  const skip = (page - 1) * PAGE_SIZE;

  return get<ProductResponse>(
    `/products?limit=${PAGE_SIZE}&skip=${skip}`,
    signal,
    "Couldn't load products.",
  );
}


export function getCategories(signal?: AbortSignal): Promise<Category[]> {
  return get<Category[]>(
    "/products/categories",
    signal,
    "Couldn't load categories.",
  );
}


export function searchProducts(
  query: string,
  page: number = 1,
  signal?: AbortSignal,
): Promise<ProductResponse> {
  const skip = (page - 1) * PAGE_SIZE;

  return get<ProductResponse>(
    `/products/search?q=${encodeURIComponent(query)}&limit=${PAGE_SIZE}&skip=${skip}`,
    signal,
    "Couldn't search products.",
  );
}


export function getProductsByCategory(
  category: string,
  page: number = 1,
  signal?: AbortSignal,
): Promise<ProductResponse> {
  const skip = (page - 1) * PAGE_SIZE;

  return get<ProductResponse>(
    `/products/category/${encodeURIComponent(category)}?limit=${PAGE_SIZE}&skip=${skip}`,
    signal,
    "Couldn't load category products.",
  );
}


export function getProductById(
  id: string | number,
  signal?: AbortSignal,
): Promise<Product> {
  return get<Product>(
    `/products/${encodeURIComponent(String(id))}`,
    signal,
    "Product not found.",
  );
}


export function getFilteredProducts(
  search: string,
  category: string,
  page: number,
  signal?: AbortSignal,
): Promise<ProductResponse> {
  const query = search.trim();

  const skip = (page - 1) * PAGE_SIZE;


  if (query !== "" && category !== "all") {
    return get<ProductResponse>(
      `/products/search?q=${encodeURIComponent(query)}&limit=0`,
      signal,
      "Couldn't load products.",
    ).then((data) => {
      const filteredProducts = data.products.filter(
        (product) => product.category === category,
      );

      return {
        products: filteredProducts.slice(skip, skip + PAGE_SIZE),
        total: filteredProducts.length,
        skip: skip,
        limit: PAGE_SIZE,
      };
    });
  }


  if (query !== "") {
    return searchProducts(query, page, signal);
  }


  if (category !== "all") {
    return getProductsByCategory(category, page, signal);
  }


  return getProducts(page, signal);
}
