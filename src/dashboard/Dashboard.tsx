import { useEffect, useState } from "react";
import Header from "../shared/Header";
import ProductGrid from "./ProductGrid";
import CategoryFilter from "./CategoryFilter";
import Pagination from "./Pagination";
import Loading from "../shared/loding/Loading";
import ErrorMessage from "../shared//errorMassage/ErrorMessage";
import EmptyState from "../shared/EmptyState";
import Cart from "../cart/Cart";
import type { Category } from "../types/Category";
import type { Product } from "../types/Product";
import type { ShopProps } from "../types/shopProps";
import { getCategories, getFilteredProducts, PAGE_SIZE,} from "../api/ProductApi";
import "./Dashboard.css";

export default function Dashboard({
  cartItems,
  cartCount,
  onAddToCart,
  onOpenCart,
  onCloseCart,
  onIncrease,
  onDecrease,
  onRemove,
  onCheckout,
}: ShopProps) {
  // Products

  const [products, setProducts] = useState<Product[]>([]);

  // Search

  const [search, setSearch] = useState("");

  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Categories

  const [categories, setCategories] = useState<Category[]>([]);

  const [selectedCategory, setSelectedCategory] = useState("all");

  // Loading and error

  const [loading, setLoading] = useState(true);

  const [error, setError] = useState<string | null>(null);

  const [retryCount, setRetryCount] = useState(0);

  // Pagination

  const [currentPage, setCurrentPage] = useState(1);

  const [totalProducts, setTotalProducts] = useState(0);

  const totalPages = Math.ceil(totalProducts / PAGE_SIZE);

  // ==========================
  // Fetch categories
  // ==========================

  useEffect(() => {
    const controller = new AbortController();

    getCategories(controller.signal)
      .then((data) => {
        if (!controller.signal.aborted) {
          setCategories(data);
        }
      })

      .catch((err) => {
        if (!controller.signal.aborted) {
          console.error(err);
        }
      });

    return () => controller.abort();
  }, []);

  // ==========================
  // Debounce search
  // ==========================

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
      setCurrentPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [search]);

  // ==========================
  // Fetch products
  // ==========================

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError(null);

    getFilteredProducts(
      debouncedSearch,
      selectedCategory,
      currentPage,
      controller.signal,
    )
      .then((data) => {
        if (!controller.signal.aborted) {
          const lastPage = Math.max(1, Math.ceil(data.total / PAGE_SIZE));

          if (currentPage > lastPage) {
            setCurrentPage(lastPage);
            return;
          }

          setProducts(data.products);
          setTotalProducts(data.total);
        }
      })

      .catch((err) => {
        if (!controller.signal.aborted) {
          setError(
            err instanceof Error ? err.message : "Something went wrong.",
          );
        }
      })

      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, [debouncedSearch, selectedCategory, currentPage, retryCount]);

  // ==========================
  // Change category
  // ==========================

  function handleCategoryChange(category: string): void {
    setSelectedCategory(category);
    setCurrentPage(1);
  }

  // ==========================
  // Change page
  // ==========================

  function handlePageChange(page: number): void {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    }
  }

  // ==========================
  // Retry API request
  // ==========================

  function handleRetry(): void {
    setRetryCount((previous) => previous + 1);
  }

  // ==========================
  // Clear filters
  // ==========================

  function clearFilters(): void {
    setSearch("");
    setDebouncedSearch("");
    setSelectedCategory("all");
    setCurrentPage(1);
  }

  // ==========================
  // Render Dashboard
  // ==========================

  return (
    <div className="dashboard">
      <div className="dashboard-left">
        <Header
          search={search}
          onSearch={setSearch}
          cartCount={cartCount}
          onOpenCart={onOpenCart}
        />

        <main className="dashboard-content">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={handleCategoryChange}
          />

          {loading ? (
            <Loading message="Loading products..." />
          ) : error ? (
            <ErrorMessage message={error} onRetry={handleRetry} />
          ) : products.length === 0 ? (
            <EmptyState onAction={clearFilters} />
          ) : (
            <>
              <p className="product-count">
                Showing {(currentPage - 1) * PAGE_SIZE + 1}
                {" – "}
                {(currentPage - 1) * PAGE_SIZE + products.length}
                {" of "}
                {totalProducts} products
              </p>

              <ProductGrid
                products={products}
                cartItems={cartItems}
                onAddToCart={onAddToCart}
              />

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
              />
            </>
          )}
        </main>
      </div>

      <Cart
        cartItems={cartItems}
        isOpen={true}
        onClose={onCloseCart}
        onIncrease={onIncrease}
        onDecrease={onDecrease}
        onRemove={onRemove}
        onCheckout={onCheckout}
      />
    </div>
  );
}
