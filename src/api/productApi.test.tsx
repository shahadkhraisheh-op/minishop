import { describe, it, expect, vi } from "vitest";
import { getProducts, getProductById, getCategories } from "../api/ProductApi";
import { mockProduct, mockCategories } from "../test/mockData";

describe("Product API", () => {
  it("should return products", async () => {
    const mockResponse = {
      products: [mockProduct],
      total: 1,
      skip: 0,
      limit: 24,
    };

    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockResponse,
      }),
    );

    const result = await getProducts();

    expect(result).toEqual(mockResponse);
  });

  it("should return a product by ID", async () => {
    const fetchMock = vi.fn().mockResolvedValue({
      ok: true,
      json: async () => mockProduct,
    });

    vi.stubGlobal("fetch", fetchMock);

    const result = await getProductById(9);

    expect(result).toEqual(mockProduct);

    expect(fetchMock).toHaveBeenCalledWith(
      "https://dummyjson.com/products/9",
      expect.any(Object),
    );
  });

  it("should return categories", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: async () => mockCategories,
      }),
    );

    const result = await getCategories();

    expect(result).toEqual(mockCategories);
  });

  it("should throw error when API fails", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: false,
        status: 500,
      }),
    );

    await expect(getProducts()).rejects.toThrow("Couldn't load products.");
  });
});
