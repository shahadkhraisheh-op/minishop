import { useEffect, useState } from "react";

import Header from "../shared/Header";
import ProductGrid from "./ProductGrid";
import CategoryFilter from "./CategoryFilter";

import Loading from "../shared/Loading";
import ErrorMessage from "../shared/ErrorMessage";
import EmptyState from "../shared/EmptyState";

import Cart from "../cart/Cart";

import type { Category } from "../types/Category";
import type { ShopProps } from "../types/shopProps";

import type {
    Product,
    ProductResponse
} from "../types/Product";

import "./Dashboard.css";

export default function Dashboard({
    cartItems,
    cartCount,
    isCartOpen,
    onAddToCart,
    onOpenCart,
    onCloseCart,
    onIncrease,
    onDecrease,
    onRemove,
    onCheckout
}: ShopProps) {

    const [products, setProducts] = useState<Product[]>([]);

    const [search, setSearch] = useState("");

    const [debouncedSearch, setDebouncedSearch] = useState("");

    const [categories, setCategories] = useState<Category[]>([]);

    const [selectedCategory, setSelectedCategory] = useState("all");

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState<string | null>(null);

    const [retryCount, setRetryCount] = useState(0);


    // Fetch categories

    useEffect(() => {

        const controller = new AbortController();

        async function fetchCategories() {

            try {

                const response = await fetch(
                    "https://dummyjson.com/products/categories",
                    { signal: controller.signal }
                );

                if (!response.ok) {
                    throw new Error("Couldn't load categories");
                }

                const data: Category[] = await response.json();

                if (!controller.signal.aborted) {
                    setCategories(data);
                }

            } catch (err) {

                if (!controller.signal.aborted) {
                    console.error(err);
                }

            }
        }

        fetchCategories();

        return () => controller.abort();

    }, []);


    // Debounce search

    useEffect(() => {

        const timer = setTimeout(() => {
            setDebouncedSearch(search);
        }, 400);

        return () => clearTimeout(timer);

    }, [search]);


    // Fetch products

    useEffect(() => {

        const controller = new AbortController();

        async function fetchProducts() {

            try {

                setLoading(true);
                setError(null);

                const query = debouncedSearch.trim();

                let url = "https://dummyjson.com/products?limit=24";

                if (query !== "") {

                    url =
                        `https://dummyjson.com/products/search?q=${encodeURIComponent(query)}&limit=0`;

                } else if (selectedCategory !== "all") {

                    url =
                        `https://dummyjson.com/products/category/${encodeURIComponent(selectedCategory)}?limit=24`;

                }

                const response = await fetch(url, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error("Couldn't load products.");
                }

                const data: ProductResponse = await response.json();

                let result = data.products;

                if (
                    query !== "" &&
                    selectedCategory !== "all"
                ) {

                    result = result.filter(product =>
                        product.category === selectedCategory
                    );

                }

                if (!controller.signal.aborted) {
                    setProducts(result);
                }

            } catch (err) {

                if (!controller.signal.aborted) {

                    setError(
                        err instanceof Error
                            ? err.message
                            : "Something went wrong."
                    );

                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }

            }
        }

        fetchProducts();

        return () => controller.abort();

    }, [debouncedSearch, selectedCategory, retryCount]);


    function handleRetry(): void {
        setRetryCount(previous => previous + 1);
    }


    function clearFilters(): void {

        setSearch("");
        setDebouncedSearch("");
        setSelectedCategory("all");

    }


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
                    onCategoryChange={setSelectedCategory}
                />

                {loading ? (

                    <Loading message="Loading products..." />

                ) : error ? (

                    <ErrorMessage
                        message={error}
                        onRetry={handleRetry}
                    />

                ) : products.length === 0 ? (

                    <EmptyState onAction={clearFilters} />

                ) : (

                    <>
                        <p>
                            Showing {products.length} products
                        </p>

                        <ProductGrid
                            products={products}
                            cartItems={cartItems}
                            onAddToCart={onAddToCart}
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
);}